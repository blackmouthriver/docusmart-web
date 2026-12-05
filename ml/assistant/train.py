"""Clasificador del asistente (W-151.10): n-gramas de caracteres + modelo lineal, uno por idioma.

Entrena con las filas `split = train` de data/<idioma>.jsonl y mide:
  - `variantes`: las filas `split = eval` (variantes escritas a mano que nunca vio).
  - la evaluación de W-151.1 (tests/unit/features/assistant/eval), con las mismas reglas que la
    capa 1: acierta si la primera respuesta es correcta y con confianza; en las preguntas fuera de
    tema, si no responde con confianza. La comparación justa con la capa 1 son los grupos de
    control: sus preguntas de evaluación se usaron para ajustarla.
Para cada conjunto muestra la capa 1 (el buscador actual), la capa 3 sola y las dos juntas con la
regla de combine().

    ml/assistant/.venv/Scripts/python ml/assistant/train.py            (Windows)
    ml/assistant/.venv/bin/python ml/assistant/train.py                (Linux o Mac)
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import FeatureUnion, make_pipeline

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
DATA = HERE / "data"
ALIAS = {"hash": "tool:calcular-hash"}  # igual que build-data.mjs
SEED = 7


def normalize(text: str) -> str:
    """Igual que normalize() de build-data.mjs: sin tildes latinas, minúsculas y un solo espacio."""
    text = unicodedata.normalize("NFD", text)
    text = re.sub("[̀-ͯ]", "", text)
    text = unicodedata.normalize("NFC", text).lower()
    return " ".join(re.sub(r"[^\w]+|_", " ", text).split())


def load(lang: str) -> list[dict]:
    with open(DATA / f"{lang}.jsonl", encoding="utf8") as f:
        return [json.loads(line) for line in f if line.strip()]


CJK = {"ja", "zh", "ko"}


def model(c: float, lang: str):
    # Chino, japonés y coreano no separan (o separan poco) las palabras: n-gramas sobre todo el texto.
    chars = ("char", (1, 3)) if lang in CJK else ("char_wb", (2, 4))
    features = FeatureUnion(
        [
            ("chars", TfidfVectorizer(preprocessor=normalize, analyzer=chars[0], ngram_range=chars[1], sublinear_tf=True, min_df=1)),
            ("words", TfidfVectorizer(preprocessor=normalize, analyzer="word", token_pattern=r"(?u)\b\w+\b", ngram_range=(1, 2), sublinear_tf=True)),
        ]
    )
    return make_pipeline(features, LogisticRegression(C=c, max_iter=3000, random_state=SEED))


MODEL_DIR = ROOT / "public" / "assistant" / "model"
PRUNE = 0.2  # pesos menores se descartan: 14 millones → 388 000 en los 12 idiomas, sin perder acierto


def compact(clf, lang: str, args) -> dict:
    """Deja el modelo como se publica (pesos podados y en 8 bits, idf con 4 decimales) y lo devuelve
    en JSON para src/features/assistant/core/classifier.ts. Se mide después de esto, así que las
    cifras son las del modelo publicado."""
    lr = clf[-1]
    w = lr.coef_
    w[np.abs(w) < PRUNE] = 0
    scale = float(np.abs(w).max() / 127)
    q = np.round(w / scale).astype(int)
    lr.coef_ = q * scale
    lr.intercept_ = np.round(lr.intercept_, 4)
    out = {"v": 1, "lang": lang, "classes": [str(c) for c in lr.classes_], "scale": scale, "bias": lr.intercept_.tolist(),
           "rule": {"hi": args.hi, "lo": args.lo, "dis": args.dis, "ask": args.ask}}
    offset = 0
    for name, vec in clf[0].transformer_list:
        vec.idf_ = np.round(vec.idf_, 4)
        terms = sorted(vec.vocabulary_.items(), key=lambda kv: kv[1])
        rows = []
        for term, col in terms:
            nz = np.nonzero(q[:, offset + col])[0]
            rows.append([term, float(vec.idf_[col]), [int(v) for k in nz for v in (k, q[k, offset + col])]])
        out[name] = {"analyzer": vec.analyzer, "ngram": list(vec.ngram_range), "terms": rows}
        offset += len(terms)
    return out


def to_intent(kb_id: str, intents: set[str]) -> str | None:
    """Respuesta aceptada de la evaluación (id de la base) → intención del clasificador."""
    kb_id = re.sub(r"^(tool:[^:]+):faq\d+$", r"\1", kb_id)
    if kb_id in ALIAS:
        return ALIAS[kb_id]
    if kb_id in intents:
        return kb_id
    return f"tool:{kb_id}" if f"tool:{kb_id}" in intents else None


def top(p: np.ndarray) -> tuple[int, float]:
    """Intención más probable y su ventaja sobre la segunda (cuántas veces más probable)."""
    order = np.argsort(p)[::-1]
    return int(order[0]), float(p[order[0]] / max(p[order[1]], 1e-12))


def combine(id1: str | None, sure1: bool, intent3: str, ratio: float, args, intents: set[str]):
    """Regla para usar las dos capas juntas (W-151.12). Devuelve ('1', id de la base), ('3', intención)
    o None (no responde: el panel muestra sugerencias y «Enviar esta pregunta»).
      1. La capa 3 muy segura (ventaja ≥ --hi) responde.
      2. Si no, la capa 1 segura responde, salvo que la capa 3 apunte a otra intención con ventaja
         ≥ --dis: se contradicen y es mejor no responder que equivocarse.
      3. Si no, la capa 3 responde con ventaja ≥ --lo."""
    if ratio >= args.hi:
        return ("3", intent3)
    if sure1:
        if to_intent(id1 or "", intents) != intent3 and ratio >= args.dis:
            return None
        return ("1", id1)
    return ("3", intent3) if ratio >= args.lo else None


OFF_TOPIC = "fuera-de-tema"


def score(cases: list, answers: list, intents: set[str]) -> dict:
    """Acierto (primera respuesta correcta), sin respuesta y equivocada, como la capa 1 en W-151.1:
    en las preguntas fuera de tema acierta si no responde o si dice que no es su tema (OFF_TOPIC);
    decir eso ante una pregunta de DocuSmart cuenta como equivocada."""
    tally = {"n": 0, "top1": 0, "none": 0, "wrong": 0}
    misses = []
    for (q, accepted, cat), ans in zip(cases, answers):
        tally["n"] += 1
        ok = {i for i in (to_intent(a, intents) for a in accepted) if i}
        if not accepted:
            fine = ans is None or ans[1] == OFF_TOPIC
            tally["top1" if fine else "wrong"] += 1
            if not fine:
                misses.append(f"[{cat}] {q} → {ans[1]} (no debía responder)")
            continue
        if ans is None:
            tally["none"] += 1
            misses.append(f"[{cat}] {q} → sin respuesta")
            continue
        good = ans[1] in accepted or to_intent(ans[1] or "", intents) in ok
        tally["top1" if good else "wrong"] += 1
        if not good:
            misses.append(f"[{cat}] {q} → {ans[1]} (capa {ans[0]})")
    return {**tally, "misses": misses}


def pct(m: dict, k: str) -> float:
    return round(100 * m[k] / m["n"], 1) if m["n"] else 0.0


def eval_sets() -> dict:
    """La evaluación de W-151.1, las variantes apartadas y lo que responde la capa 1 a cada una."""
    out = subprocess.run(["node", str(HERE / "export-eval.mjs")], cwd=ROOT, capture_output=True, text=True, encoding="utf8", check=True)
    return json.loads(out.stdout)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--langs", default="", help="idiomas separados por coma (por defecto, todos)")
    ap.add_argument("--c", type=float, default=50.0, help="regularización de la regresión logística")
    ap.add_argument("--ratio", type=float, default=2.0, help="capa 3 sola: ventaja mínima sobre la segunda intención")
    ap.add_argument("--hi", type=float, default=10.0, help="capas juntas: ventaja con la que la capa 3 responde primero")
    ap.add_argument("--lo", type=float, default=5.0, help="capas juntas: ventaja con la que la capa 3 responde si la 1 no sabe")
    ap.add_argument("--dis", type=float, default=2.0, help="capas juntas: ventaja de la capa 3 para no responder si contradice a la 1")
    ap.add_argument("--ask", type=float, default=0.3, help="sin respuesta: probabilidad de las dos primeras intenciones para preguntar «¿Te refieres a…?»")
    ap.add_argument("--misses", action="store_true", help="muestra las preguntas falladas por las capas juntas")
    ap.add_argument("--export", action="store_true", help=f"publica los modelos en {MODEL_DIR.relative_to(ROOT).as_posix()}/")
    ap.add_argument("--check", action="store_true", help="falla si el modelo publicado no sale de los datos actuales (CI, W-151.11)")
    ap.add_argument("--log", metavar="NOTA", help=f"con --export o --check: anota la versión y su acierto en {CHATBOT.relative_to(ROOT).as_posix()} (W-151.13)")
    args = ap.parse_args()
    if args.log is not None and not (args.export or args.check):
        ap.error("--log va con --export (modelo nuevo) o --check (el publicado)")

    intents = set(json.loads((DATA / "intents.json").read_text(encoding="utf8"))["intents"])
    langs = [x for x in args.langs.split(",") if x] or sorted(p.stem for p in DATA.glob("*.jsonl"))
    exported = eval_sets()
    sets, layer1 = exported["sets"], exported["layer1"]
    lang_of = lambda name: re.sub(r"^(control-(errores-)?|variantes-)", "", name)  # noqa: E731

    print(f"C={args.c} · capa 3 sola: ventaja {args.ratio} · juntas: hi {args.hi}, lo {args.lo}, desacuerdo {args.dis}")
    print(f"{'conjunto':<22}{'n':>5}{'capa 1':>14}{'capa 3':>14}{'capas 1+3':>14}   (acierto / equivocada)")
    expected = {}
    totals = {g: {k: {"n": 0, "top1": 0, "none": 0, "wrong": 0} for k in ("1", "3", "13")} for g in ("W-151.1", "variantes")}
    for lang in langs:
        train = [r for r in load(lang) if r["split"] == "train"]
        clf = model(args.c, lang).fit([r["text"] for r in train], [r["intent"] for r in train])
        # Se mide el modelo tal como se publica (podado): para publicarlo y para compararlo con el publicado.
        if args.export or args.check:
            payload = compact(clf, lang, args)
        if args.export:
            MODEL_DIR.mkdir(parents=True, exist_ok=True)
            (MODEL_DIR / f"{lang}.json").write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf8", newline="\n")
        for name in sorted(n for n in sets if lang_of(n) == lang):
            cases = [tuple(c) for c in sets[name]]
            tops = [top(p) for p in clf.predict_proba([q for q, _, _ in cases])]
            one = [("1", i) if sure else None for i, sure in layer1[name]]
            three = [("3", clf.classes_[b]) if r >= args.ratio else None for b, r in tops]
            both = [combine(i, sure, clf.classes_[b], r, args, intents) for (i, sure), (b, r) in zip(layer1[name], tops)]
            res = {"1": score(cases, one, intents), "3": score(cases, three, intents), "13": score(cases, both, intents)}
            expected[name] = {k: res["3"][k] for k in ("n", "top1", "wrong")}
            group = totals["variantes" if name.startswith("variantes") else "W-151.1"]
            for k, m in res.items():
                for f in ("n", "top1", "none", "wrong"):
                    group[k][f] += m[f]
            cell = lambda m: f"{pct(m, 'top1'):>5}/{pct(m, 'wrong'):>4}"  # noqa: E731
            print(f"{name:<22}{len(cases):>5}{cell(res['1']):>14}{cell(res['3']):>14}{cell(res['13']):>14}")
            if args.misses:
                for miss in res["13"]["misses"]:
                    print(f"    {miss}")
    if args.export:
        # Lo que debe dar la capa 3 sola en el navegador (la prueba de paridad lo comprueba). No depende
        # de la base: editar sus textos no obliga a reentrenar.
        summary = {"version": 1, "ratio": args.ratio, "expected": expected}
        (MODEL_DIR / "index.json").write_text(json.dumps(summary, ensure_ascii=False, indent=1) + "\n", encoding="utf8", newline="\n")
    print()
    for g, ms in totals.items():
        print(f"{'Total ' + g:<22}{ms['1']['n']:>5}" + "".join(f"{pct(ms[k], 'top1'):>8}/{pct(ms[k], 'wrong'):>4}" for k in ("1", "3", "13")))
    if args.check:
        failed = check_published(expected, langs)
        if failed:
            return failed
    if args.log is not None:
        rows = sum(1 for lang in langs for r in load(lang) if r["split"] == "train")
        log_version(args.log, totals, rows, len(intents), langs)
    return 0


CHATBOT = ROOT / "docs" / "CHATBOT.md"
LOG_TITLE = "### Registro de versiones del modelo (W-151.13)"


def log_version(note: str, totals: dict, rows: int, n_intents: int, langs: list[str]) -> None:
    """Agrega una fila a la tabla del registro en docs/CHATBOT.md: fecha, datos y acierto de las capas
    juntas (las que usa el panel) en la evaluación de W-151.1 y en las variantes apartadas."""
    from datetime import date

    text = CHATBOT.read_text(encoding="utf8")
    if LOG_TITLE not in text:
        raise SystemExit(f"Falta la sección «{LOG_TITLE}» en {CHATBOT.name}")
    both = lambda g: f"{pct(totals[g]['13'], 'top1')} % / {pct(totals[g]['13'], 'wrong')} %"  # noqa: E731
    scope = "12 idiomas" if len(langs) == 12 else ", ".join(langs)
    row = f"| {date.today().isoformat()} | {scope} | {rows} | {n_intents} | {both('W-151.1')} | {both('variantes')} | {note.replace('|', '/')} |"
    head, rest = text.split(LOG_TITLE, 1)
    lines = rest.split("\n")
    # La tabla es lo primero que hay después del título: la fila nueva va al final de la tabla.
    first = next(i for i, l in enumerate(lines) if l.startswith("|"))
    last = first
    while last + 1 < len(lines) and lines[last + 1].startswith("|"):
        last += 1
    lines.insert(last + 1, row)
    CHATBOT.write_text(head + LOG_TITLE + "\n".join(lines), encoding="utf8", newline="\n")
    print(f"\nAnotado en {CHATBOT.relative_to(ROOT).as_posix()}: {row}")


def check_published(expected: dict, langs: list[str]) -> int:
    """W-151.11: el modelo publicado es el que sale de los datos actuales. Se compara lo que acierta y
    se equivoca la capa 3 en cada conjunto, con margen de una pregunta: el redondeo en Linux y en
    Windows puede mover un caso límite. Si no coincide, alguien cambió los datos sin reentrenar."""
    published = json.loads((MODEL_DIR / "index.json").read_text(encoding="utf8"))["expected"]
    # Solo los idiomas entrenados en esta corrida (--langs).
    published = {k: v for k, v in published.items() if re.sub(r"^(control-(errores-)?|variantes-)", "", k) in langs}
    problems = [f"{name}: falta en uno de los dos" for name in sorted(set(published) ^ set(expected))]
    for name in sorted(set(published) & set(expected)):
        a, b = published[name], expected[name]
        if a["n"] != b["n"] or abs(a["top1"] - b["top1"]) > 1 or abs(a["wrong"] - b["wrong"]) > 1:
            problems.append(f"{name}: publicado {a['top1']}/{a['wrong']} de {a['n']}, reentrenado {b['top1']}/{b['wrong']} de {b['n']}")
    if problems:
        print("\nEl modelo publicado no corresponde a los datos actuales:")
        print("\n".join(f"  {p}" for p in problems))
        print("Reentrena y publica: ml/assistant/.venv/Scripts/python ml/assistant/train.py --export")
        return 1
    print("\nEl modelo publicado corresponde a los datos actuales.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
