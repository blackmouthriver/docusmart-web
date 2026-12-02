# Clasificador del asistente (capa 3, W-151.9 a W-151.12)

Modelo propio que entiende frases libres («hacerlo más liviano», «bajarle los MB») y las lleva a
una **intención**: una respuesta general de la base (`privacidad`, `precio`…) o una herramienta
(`tool:comprimir-pdf`…). Corre en el navegador, sin enviar nada a ningún servidor.

## Datos (W-151.9)

```
npm run ml:data          # escribe ml/assistant/data/
```

- `variants/<idioma>.mjs`: variantes **escritas a mano** por intención. Frases como las escribe la
  gente: coloquiales, sin tildes, con errores de tipeo o contando el problema. Se pueden ampliar con
  un modelo de lenguaje **local** (por ejemplo, Ollama en la computadora del desarrollador), pero
  cada frase se revisa antes de entrar. **Nunca** datos de usuarios ni preguntas de la evaluación
  de `tests/unit/features/assistant/eval` (la prueba lo comprueba).
- `build-data.mjs`: junta esas variantes con las preguntas que ya tiene la base
  (`tools/assistant/<idioma>.mjs` y las páginas de cada herramienta) y escribe:
  - `data/<idioma>.jsonl`: una frase por línea, `{"text", "intent", "source", "split"}`.
    `source` es `base` o `manual`; `split` es `train` o `eval`. Un 15 % fijo de las variantes,
    elegido por un hash del texto, queda **solo para evaluar**; la base siempre entrena.
  - `data/intents.json`: la lista de intenciones (la misma en los 12 idiomas) y cuántas frases hay.
- Intenciones: las respuestas propias de la base más una por herramienta. Las preguntas frecuentes
  de cada herramienta no entran (se repiten entre herramientas: «¿se suben mis archivos?»), y las
  respuestas propias que hablan de una herramienta se unen a ella (`heic-a-jpg` → `tool:heic-a-jpg`).

`tests/unit/ml/assistant-data.test.ts` falla si los datos no están al día, si una variante copia
una pregunta de la evaluación, si cambia el porcentaje separado para evaluar o si el español o el
inglés dejan una intención sin variantes.

## Lo que sigue

- W-151.10: `train.py` (n-gramas de caracteres + modelo lineal con scikit-learn) y su exportación.
- W-151.11: medir en el CI con `split = eval` y con la evaluación de W-151.1.
- W-151.12: usarlo en el navegador cuando no esté seguro la capa 1 o 2.
