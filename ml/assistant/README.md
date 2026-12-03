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

## Entrenamiento (W-151.10)

```
python -m venv ml/assistant/.venv
ml/assistant/.venv/Scripts/python -m pip install -r ml/assistant/requirements.txt   # Windows
ml/assistant/.venv/Scripts/python ml/assistant/train.py [--misses] [--langs es,en]
```

`train.py` entrena un modelo por idioma: n-gramas de caracteres (2 a 4 letras dentro de cada
palabra; 1 a 3 sobre todo el texto en chino, japonés y coreano) y de palabras (1 y 2), con regresión
logística (C = 50). Responde solo si la primera intención es al menos **el doble** de probable que
la segunda: con 120 intenciones la probabilidad se reparte y un umbral fijo dejaba sin respuesta al
chino y al japonés. Mide con las variantes apartadas y con la evaluación de W-151.1, que
`export-eval.mjs` pasa a JSON (sin guardarla).

Primera medición (2026-12-02), acierto con confianza:

| Conjunto | Capa 3 | Capa 1 |
|---|---|---|
| Total (663 preguntas) | 83,6 % | — |
| Control es / en | 75 % / 66,7 % | 75 % / 80 % |
| Control pt / zh / ru / de | 90 % / 90 % / 100 % / 100 % | 70 % / 100 % / 100 % / 100 % |
| Errores frecuentes es / en | 100 % / 87,5 % | 75 % / 50 % |
| Variantes apartadas es / en | 51,8 % / 66,7 % | — |

Con variantes en pt, zh y ja (2026-12-02), en las 547 preguntas de W-151.1: capa 3 **89,4 %**
(antes 88,7 %), capa 1 89,6 %. ja 83,3 % → 90 % (capa 1: 86,7 %), zh 70 % → 80 % (83,3 %),
control pt 90 % → 100 % (70 %). Variantes apartadas: pt 60 %, ja 54 % (solo 4 % equivocadas),
zh 48 %. En el control zh baja a 70 % porque dos frases que coincidían con la evaluación se
cambiaron (el modelo las había visto al entrenar); las tres que falla las elige bien, pero sin
confianza.

Con ru y ko también (2026-12-02): capa 3 **89,6 %**, igual que la capa 1. ru 80 % → 83,3 %
(capa 1: 86,7 %), ko 90 % (igual). Variantes apartadas: ru 59 %, ko 53 %, pero con un 24 % de
respuestas equivocadas con confianza: hay que ajustar la confianza por idioma antes de usarla
(W-151.12).

Con variantes en los 12 idiomas (2026-12-02): capa 3 **89,6 %** en las 547 preguntas de W-151.1,
igual que la capa 1 (de y fr suben a 96,7 %; it y ca bajan una pregunta cada uno). En las 633
variantes apartadas acierta el 57,3 % y se equivoca con confianza en el 17,7 %. Con este tamaño de
datos, más variantes del mismo tipo ya no mueven la evaluación: lo siguiente es ajustar la
confianza por idioma y combinarla con la capa 1.

Las preguntas de evaluación (no las de control) se usaron para ajustar la capa 1, así que ahí la
comparación la favorece. La capa 3 todavía se equivoca con confianza entre un 3 % y un 20 % según el
conjunto: se usará solo cuando la capa 1 no esté segura (W-151.12), y le faltan variantes en los
otros 10 idiomas.

## Las dos capas juntas (2026-12-02)

`export-eval.mjs` también pasa lo que responde la capa 1 a cada pregunta, y `train.py` mide la
capa 1, la capa 3 y las dos juntas con esta regla (`combine()`, ajustable con `--hi`, `--lo` y
`--dis`):

1. Si la capa 3 está muy segura (su primera intención es 10 veces más probable que la segunda),
   responde ella.
2. Si no, responde la capa 1 si está segura, **salvo** que la capa 3 apunte a otra intención con
   ventaja de 2: se contradicen y es mejor no responder (el panel muestra sugerencias y «Enviar esta
   pregunta») que equivocarse.
3. Si no, responde la capa 3 con ventaja de 5.

| | Capa 1 (la de hoy) | Capa 3 sola | Las dos juntas |
|---|---|---|---|
| W-151.1 (547 preguntas): acierto / equivocada | 89,8 % / 6,6 % | 89,6 % / 3,3 % | **93,2 % / 2,7 %** |
| Variantes apartadas (633): acierto / equivocada | 67,3 % / 22,9 % | 57,3 % / 17,7 % | 64,6 % / **17,4 %** |

Juntas mejoran a la capa 1 en todo menos en el acierto con frases nuevas (−2,7 puntos), porque
prefieren no responder antes que equivocarse. Otras reglas medidas: sin la de desacuerdo,
94,1 % / 4,6 % y 68,6 % / 23,9 %; no responder ante cualquier desacuerdo, 91,8 % / 1,3 % y
57,7 % / 10,1 %. La regla se eligió con estas mismas preguntas, así que la mejora real puede ser
algo menor.

## Publicado en el navegador (W-151.12)

```
ml/assistant/.venv/Scripts/python ml/assistant/train.py --export
```

escribe `public/assistant/model/<idioma>.json` (pesos menores de 0,2 descartados y el resto en 8
bits: unos 400 KB por idioma, 116 KB comprimido; el acierto no cambia) e `index.json` con lo que
debe dar la capa 3. El entrenamiento es determinista: con los mismos datos sale el mismo archivo.

- `src/features/assistant/core/classifier.ts` calcula el modelo igual que scikit-learn
  (n-gramas, TF-IDF, regresión logística) y aplica la regla de las dos capas (`combine`).
- `infra/kbLoader.ts` (`loadClassifier`) lo pide al abrir el asistente, después de la base; el
  service worker lo guarda como el resto de `/assistant/` (funciona sin conexión en Desktop). Si no
  llega, el asistente sigue con el buscador solo.
- `core/reply.ts` usa las dos capas cuando el modelo está cargado.

Pruebas (`tests/unit/features/assistant/classifier.test.ts`):
- los n-gramas son los de scikit-learn;
- **paridad**: la capa 3 acierta y se equivoca exactamente igual que en Python en los 32
  conjuntos de evaluación (depende solo del modelo, no de la base);
- **no empeorar (W-151.11)**: con la base actual, las dos capas juntas aciertan al menos lo mismo que
  el buscador solo y se equivocan como mucho lo mismo. Si un cambio en la base lo rompe, hay que
  reentrenar.

## «¿Te refieres a…?» (2026-12-02)

Cuando las dos capas juntas no responden, el asistente pregunta entre la opción del buscador y la
del modelo (`clarify` en `classifier.ts`) si el modelo reparte al menos el 30 % de la probabilidad
entre sus dos primeras intenciones (`--ask`, en la regla publicada). Medido con las preguntas de
W-151.1 y las variantes apartadas: de 164 «no sé», pregunta en 79; la buena está entre las opciones
en 60 de esas 79 (76 %) y nunca pregunta ante algo fuera de tema. Con un umbral de 0,2 preguntaría
en 107, pero también ante 6 preguntas fuera de tema. Ejemplo: «pasar png a jpeg» ofrece «PNG a JPG»
y «JPG a PNG». La prueba exige que la buena esté entre las opciones al menos 7 de cada 10 veces.

**Dentro del analizador de pedidos (probado y descartado).** El analizador (capa 2) ya entiende
293 de 300 pedidos de prueba. Con la regla de las dos capas entendía 279 (el desacuerdo lo hacía
callar en pedidos que sí entendía); usando el modelo solo para rescatar o corregir cuando está muy
seguro, 293: sin ganancia. Se dejó como estaba.

## En el CI (W-151.11)

`.github/workflows/asistente-modelo.yml` corre en los PR que cambian `ml/`, el modelo publicado o la
evaluación: instala las versiones fijas, comprueba que los datos estén al día y corre
`train.py --check`, que reentrena (como se publica, podado) y falla si el modelo publicado no sale de
los datos actuales, con margen de una pregunta por conjunto (el redondeo puede variar entre Linux y
Windows). La tabla de acierto queda en el resumen del job. Si falla, se reentrena con `--export` y
se sube el modelo nuevo; la prueba de Vitest del CI principal sigue exigiendo que las dos capas
juntas no empeoren al buscador.

## Revisión mensual y registro de versiones (W-151.13)

```
npm run ml:inbox -- <correos.mbox | carpeta | archivos .eml>   # hoja de revisión, local
ml/assistant/.venv/Scripts/python ml/assistant/train.py --export --log "<qué cambió>"
```

- `inbox.mjs` (con las funciones de `inbox-parse.mjs`) lee los correos de «Enviar esta pregunta»
  exportados de Gmail, quita correos, enlaces y números largos, junta las repetidas y anota qué
  responde hoy Smarthy. Escribe en `ml/assistant/inbox/`, que git ignora: **el repositorio es
  público y las preguntas de los usuarios nunca se suben**. Lo que se aprende de ellas entra como
  variantes escritas con otras palabras.
- `train.py --log` (con `--export`, o con `--check` para el modelo ya publicado) agrega una fila al
  registro de versiones de `docs/CHATBOT.md` con la fecha, los datos y el acierto de las capas juntas.

Los pasos completos están en `docs/CHATBOT.md`, «Revisión mensual».

## Lo que sigue

- Revisar las variantes de es y en.
- Problemas conocidos de la capa 3: confunde el sentido de la conversión («png a jpeg» frente a
  «jpg a png») porque no ve el orden de las palabras; en ese caso la regla prefiere no responder.
