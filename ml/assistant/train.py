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


def score(cases: list, answers: list, intents: set[str]) -> dict:
    """Acierto (primera respuesta correcta), sin respuesta y equivocada, como la capa 1 en W-151.1:
    en las preguntas fuera de tema acierta si no responde."""
    tally = {"n": 0, "top1": 0, "none": 0, "wrong": 0}
    misses = []
    for (q, accepted, cat), ans in zip(cases, answers):
        tally["n"] += 1
        ok = {i for i in (to_intent(a, intents) for a in accepted) if i}
        if not accepted:
            tally["top1" if ans is None else "wrong"] += 1
            if ans is not None:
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
    ap.add_argument("--misses", action="store_true", help="muestra las preguntas falladas por las capas juntas")
    args = ap.parse_args()

    intents = set(json.loads((DATA / "intents.json").read_text(encoding="utf8"))["intents"])
    langs = [x for x in args.langs.split(",") if x] or sorted(p.stem for p in DATA.glob("*.jsonl"))
    exported = eval_sets()
    sets, layer1 = exported["sets"], exported["layer1"]
    lang_of = lambda name: re.sub(r"^(control-(errores-)?|variantes-)", "", name)  # noqa: E731

    print(f"C={args.c} · capa 3 sola: ventaja {args.ratio} · juntas: hi {args.hi}, lo {args.lo}, desacuerdo {args.dis}")
    print(f"{'conjunto':<22}{'n':>5}{'capa 1':>14}{'capa 3':>14}{'capas 1+3':>14}   (acierto / equivocada)")
    totals = {g: {k: {"n": 0, "top1": 0, "none": 0, "wrong": 0} for k in ("1", "3", "13")} for g in ("W-151.1", "variantes")}
    for lang in langs:
        train = [r for r in load(lang) if r["split"] == "train"]
        clf = model(args.c, lang).fit([r["text"] for r in train], [r["intent"] for r in train])
        for name in sorted(n for n in sets if lang_of(n) == lang):
            cases = [tuple(c) for c in sets[name]]
            tops = [top(p) for p in clf.predict_proba([q for q, _, _ in cases])]
            one = [("1", i) if sure else None for i, sure in layer1[name]]
            three = [("3", clf.classes_[b]) if r >= args.ratio else None for b, r in tops]
            both = [combine(i, sure, clf.classes_[b], r, args, intents) for (i, sure), (b, r) in zip(layer1[name], tops)]
            res = {"1": score(cases, one, intents), "3": score(cases, three, intents), "13": score(cases, both, intents)}
            group = totals["variantes" if name.startswith("variantes") else "W-151.1"]
            for k, m in res.items():
                for f in ("n", "top1", "none", "wrong"):
                    group[k][f] += m[f]
            cell = lambda m: f"{pct(m, 'top1'):>5}/{pct(m, 'wrong'):>4}"  # noqa: E731
            print(f"{name:<22}{len(cases):>5}{cell(res['1']):>14}{cell(res['3']):>14}{cell(res['13']):>14}")
            if args.misses:
                for miss in res["13"]["misses"]:
                    print(f"    {miss}")
    print()
    for g, ms in totals.items():
        print(f"{'Total ' + g:<22}{ms['1']['n']:>5}" + "".join(f"{pct(ms[k], 'top1'):>8}/{pct(ms[k], 'wrong'):>4}" for k in ("1", "3", "13")))
    return 0


if __name__ == "__main__":
    sys.exit(main())
