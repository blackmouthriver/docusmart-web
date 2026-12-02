"""Clasificador del asistente (W-151.10): n-gramas de caracteres + modelo lineal, uno por idioma.

Entrena con las filas `split = train` de data/<idioma>.jsonl y mide:
  - `variantes`: las filas `split = eval` (variantes escritas a mano que nunca vio).
  - la evaluación de W-151.1 (tests/unit/features/assistant/eval), con las mismas reglas que la
    capa 1: acierta si la primera respuesta es correcta y con confianza; en las preguntas fuera de
    tema, si no responde con confianza. La comparación justa con la capa 1 son los grupos de
    control: sus preguntas de evaluación se usaron para ajustarla.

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


def measure(clf, cases: list, intents: set[str], ratio: float) -> dict:
    texts = [q for q, _, _ in cases]
    proba = clf.predict_proba(texts)
    classes = clf.classes_
    tally = {"n": 0, "top1": 0, "none": 0, "wrong": 0}
    misses = []
    for (q, accepted, cat), p in zip(cases, proba):
        order = np.argsort(p)[::-1]
        best = int(order[0])
        # Seguro si la primera intención es al menos `ratio` veces más probable que la segunda: con 120
        # intenciones la probabilidad se reparte y un umbral fijo deja sin respuesta al chino y al japonés.
        sure = p[best] >= ratio * p[order[1]]
        tally["n"] += 1
        ok = {i for i in (to_intent(a, intents) for a in accepted) if i}
        if not accepted:
            if sure:
                tally["wrong"] += 1
                misses.append(f"[{cat}] {q} → {classes[best]} (no debía responder)")
            else:
                tally["top1"] += 1
            continue
        if sure and classes[best] in ok:
            tally["top1"] += 1
            continue
        tally["none" if not sure else "wrong"] += 1
        misses.append(f"[{cat}] {q} → {classes[best]} ({p[best]:.2f})")
    pct = lambda k: round(100 * tally[k] / tally["n"], 1)  # noqa: E731
    return {"n": tally["n"], "top1": pct("top1"), "none": pct("none"), "wrong": pct("wrong"), "misses": misses}


def eval_sets() -> dict:
    out = subprocess.run(["node", str(HERE / "export-eval.mjs")], cwd=ROOT, capture_output=True, text=True, encoding="utf8", check=True)
    return json.loads(out.stdout)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--langs", default="", help="idiomas separados por coma (por defecto, todos)")
    ap.add_argument("--c", type=float, default=50.0, help="regularización de la regresión logística")
    ap.add_argument("--ratio", type=float, default=2.0, help="ventaja mínima de la primera intención sobre la segunda")
    ap.add_argument("--misses", action="store_true", help="muestra las preguntas falladas")
    args = ap.parse_args()

    intents = set(json.loads((DATA / "intents.json").read_text(encoding="utf8"))["intents"])
    langs = [x for x in args.langs.split(",") if x] or sorted(p.stem for p in DATA.glob("*.jsonl"))
    sets = eval_sets()
    baseline = json.loads((ROOT / "tests/unit/features/assistant/eval/baseline.json").read_text(encoding="utf8"))

    print(f"C={args.c} ventaja={args.ratio}")
    print(f"{'conjunto':<22}{'n':>5}{'capa 3':>9}{'capa 1':>9}{'sin resp.':>11}{'equivocada':>12}")
    for lang in langs:
        rows = load(lang)
        train = [r for r in rows if r["split"] == "train"]
        clf = model(args.c, lang).fit([r["text"] for r in train], [r["intent"] for r in train])
        held = [(r["text"], [r["intent"]], "variante") for r in rows if r["split"] == "eval"]
        named = {f"variantes-{lang}": held} if held else {}
        named.update({k: [tuple(c) for c in v] for k, v in sets.items() if re.sub(r"^control-(errores-)?", "", k) == lang})
        for name, cases in named.items():
            m = measure(clf, cases, intents, args.ratio)
            base = baseline.get(name, {}).get("top1")
            print(f"{name:<22}{m['n']:>5}{m['top1']:>8}%{(f'{base}%' if base is not None else '—'):>9}{m['none']:>10}%{m['wrong']:>11}%")
            if args.misses:
                for miss in m["misses"]:
                    print(f"    {miss}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
