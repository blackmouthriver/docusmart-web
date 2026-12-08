// Guías ilustradas por herramienta (W-101), lote 6: quitar la contraseña de un PDF, foto tamaño
// documento, resumir un PDF, marca de agua en fotos, PDF a PowerPoint, unir videos, video a GIF y
// comparar textos. Mismo formato que tools/guides.mjs. Se publican primero en español; cada idioma
// las suma al traducirlas.

const UPDATED = '2026-12-05'

export const TOOL_GUIDES_6 = [
  {
    slug: 'quitar-la-contrasena-de-un-pdf',
    updated: UPDATED,
    title: 'Cómo quitar la contraseña de un PDF, gratis y sin subirlo | DocuSmart',
    description:
      'Quita la contraseña de un PDF del que conoces la contraseña, o las restricciones que no dejan imprimir ni copiar. Gratis, sin registro y sin subir el archivo a internet.',
    h1: 'Cómo quitar la contraseña de un PDF',
    lead: 'Los extractos, las facturas y los certificados suelen llegar con contraseña. Si el PDF es tuyo y ya conoces la contraseña, aquí la quitas una vez y dejas de escribirla cada vez que lo abres.',
    minutes: 3,
    icon: 'unlock',
    tools: ['desbloquear-pdf', 'proteger-pdf', 'comprimir-pdf'],
    sections: [
      {
        h2: 'Para qué sirve',
        body: [
          'Escribir la contraseña cada vez que abres un documento cansa, y algunos programas ni siquiera la piden: simplemente no abren el archivo. También hay PDF que abren sin problema pero no dejan imprimir ni copiar el texto. Desbloquear PDF te deja una copia que se abre, se imprime y se copia como cualquier otro PDF.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Desbloquear PDF](/desbloquear-pdf) y toca para seleccionar un PDF, o arrástralo a la página. DocuSmart revisa enseguida qué protección tiene.',
          'Si pide contraseña para abrirse, escríbela en **Contraseña del PDF** (con el ícono del ojo ves lo que escribes) y pulsa **Desbloquear PDF**. Verás **Así quedó tu PDF desbloqueado**, con el original y la copia lado a lado, como en la imagen.',
          'Revisa la copia, cambia el nombre si quieres y pulsa **Descargar**, o envíala con **Compartir**, **Google Drive** o **Dropbox**. Por defecto se llama como el original, con «-desbloqueado» al final.',
        ],
      },
      {
        h2: 'Contraseña o restricciones',
        body: [
          'Al elegir el archivo, DocuSmart te dice cuál de estos casos es el tuyo:',
          { ul: [
            '**Contraseña para abrir**: sin ella el PDF no se puede leer. Tienes que conocerla: DocuSmart no la adivina ni la salta.',
            '**Solo restricciones**: el PDF se abre sin contraseña, pero no deja imprimir o copiar. Te lo avisa y basta con pulsar **Desbloquear PDF**, sin escribir nada.',
            '**Sin protección**: te dice que no hace falta desbloquearlo.',
          ] },
          'En los dos primeros casos, la copia queda sin contraseña y sin restricciones.',
          { tip: 'Si aparece «La contraseña no es correcta.», revisa las mayúsculas y minúsculas y que no sobren espacios, y vuelve a intentarlo. Si no la recuerdas, búscala en el correo o el mensaje con el que te llegó el PDF.' },
        ],
      },
      {
        h2: 'Cuándo conviene quitarla',
        body: [
          'Quítala de los documentos que guardas en tu equipo y abres seguido, o antes de usar otra herramienta: si al convertir, extraer o pasar el OCR un PDF te sale «Este PDF tiene contraseña», desbloquéalo primero aquí.',
          'Si vas a reenviar el documento por correo o por chat, piénsalo dos veces: sin contraseña, cualquiera que lo reciba lo puede abrir. Puedes ponerle una nueva con [Proteger PDF](/proteger-pdf). Usa esta herramienta solo con documentos tuyos o que tengas derecho a modificar.',
        ],
      },
      {
        h2: 'Tu PDF y tu contraseña no salen de tu equipo',
        body: [
          'El desbloqueo se hace dentro de tu navegador: ni el PDF ni la contraseña se envían a ningún servidor.',
        ],
      },
    ],
    steps: [
      { name: 'Elige el PDF', text: 'Entra a docusmart.online/desbloquear-pdf y elige el PDF protegido.' },
      { name: 'Escribe la contraseña', text: 'Solo si el PDF la pide para abrirse.' },
      { name: 'Desbloquea', text: 'Pulsa Desbloquear PDF.' },
      { name: 'Descarga', text: 'Revisa la copia sin contraseña y descárgala.' },
    ],
    faq: [
      ['¿Puedo abrir un PDF si no sé la contraseña?', 'No. Para quitar la contraseña de apertura necesitas conocerla. Lo que sí se quita sin contraseña son las restricciones de imprimir y copiar.'],
      ['¿Se modifica el PDF original?', 'No. Se descarga una copia sin contraseña; el original queda igual.'],
      ['¿La contraseña se envía a algún lado?', 'No. Todo ocurre en tu navegador: ni el PDF ni la contraseña salen de tu equipo.'],
    ],
  },
  {
    slug: 'hacer-una-foto-tamano-documento',
    updated: UPDATED,
    title: 'Cómo hacer una foto tamaño documento o pasaporte, con fondo blanco | DocuSmart',
    description:
      'Haz tu foto para pasaporte, visa, cédula o carné: 3,5 × 4,5 cm, 2 × 2 in u otra medida, con fondo blanco y una hoja de 10 × 15 cm para imprimir. Gratis y sin subirla.',
    h1: 'Cómo hacer una foto tamaño documento',
    lead: 'Para el pasaporte, una visa, la cédula o el carné del trabajo te piden una foto de medida exacta, casi siempre con fondo blanco. Aquí la haces con una foto del celular y la dejas lista para enviar o imprimir.',
    minutes: 4,
    icon: 'user',
    tools: ['foto-tamano-documento', 'quitar-fondo', 'comprimir-imagen'],
    sections: [
      {
        h2: 'Para qué sirve',
        body: [
          'Ir a un estudio de fotos toma tiempo, y muchos trámites en línea piden subir la foto en archivo. Con Foto tamaño documento recortas tu foto a la proporción exacta, cambias el fondo y obtienes un JPG que se imprime a la medida correcta, solo o con varias copias en una hoja.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Foto tamaño documento](/foto-tamano-documento) y toca para elegir una imagen: una foto de frente, con buena luz y la cara despejada. Sirve una del celular.',
          'En **Medida** escoge la que te piden y encuadra la cara: la cabeza centrada, con los hombros y un poco de espacio arriba. Arrastra el recuadro o pulsa **Encuadrar automáticamente** para que la IA lo ubique, como en la imagen. Debajo ves cómo se imprime, por ejemplo «35 × 45 mm (413 × 531 px a 300 ppp)».',
          'Elige el **Fondo** y el **Resultado**, y pulsa **Crear foto**. Verás **Así quedó tu foto para documento**: revísala y pulsa **Descargar**.',
          { tip: 'Si el encuadre automático no encuentra a una persona, te lo avisa: ajusta el recuadro a mano. Con **Restablecer** vuelve a su posición inicial.' },
        ],
      },
      {
        h2: 'Qué medida elegir',
        body: [
          { ul: [
            '**3,5 × 4,5 cm**: la más usada para pasaportes y visas.',
            '**5 × 5 cm (2 × 2 in)**: la que pide la visa de EE. UU.',
            '**3 × 4 cm**: muchas cédulas y carnés.',
            '**4 × 5 cm** y **2,5 × 3 cm**: otras medidas frecuentes.',
            '**Otra medida**: escribe el **Ancho (mm)** y el **Alto (mm)**, entre 10 y 150 mm.',
          ] },
          'Cada entidad tiene sus reglas: algunas exigen una medida, un fondo o una expresión específicos. Revísalas antes de crear la foto.',
        ],
      },
      {
        h2: 'El fondo y la hoja para imprimir',
        body: [
          { ul: [
            '**Blanco**: la IA separa a la persona del fondo y pone uno blanco.',
            '**Color**: lo mismo, con el **Color del fondo** que elijas, por ejemplo azul claro.',
            '**Original**: deja el fondo de tu foto, si ya es el que te piden.',
          ] },
          'Con **Blanco**, **Color** o **Encuadrar automáticamente**, la primera vez se descarga el modelo de IA (unos 86 MB) desde docusmart.online y queda guardado en tu navegador para las próximas. Con **Original** no se descarga nada.',
          'En **Resultado**, **Foto sola** te da una sola foto, ideal para subir a un formulario. **Hoja 10 × 15 cm** pone todas las copias que caben en papel fotográfico de ese tamaño, con una línea suave para recortar: con la medida de 3,5 × 4,5 cm salen 8. Las dos se guardan en JPG a 300 ppp, con la resolución marcada en el archivo, para que se impriman a la medida exacta.',
          { tip: 'Al imprimir la hoja, elige el tamaño real (100 %) y no «ajustar a la página», o las fotos saldrán más pequeñas o más grandes.' },
        ],
      },
      {
        h2: 'Tu foto no sale de tu equipo',
        body: [
          'Todo, incluida la IA que cambia el fondo, se hace dentro de tu navegador: la foto no se sube a ningún servidor. Además se quitan los datos ocultos de la foto (EXIF), como la ubicación GPS.',
        ],
      },
    ],
    steps: [
      { name: 'Elige la foto', text: 'Entra a docusmart.online/foto-tamano-documento y elige una foto de frente.' },
      { name: 'Escoge la medida', text: '3,5 × 4,5 cm, 5 × 5 cm, 3 × 4 cm u otra, y encuadra la cara.' },
      { name: 'Elige el fondo', text: 'Blanco, de color u original, y si quieres la foto sola o la hoja de 10 × 15 cm.' },
      { name: 'Crea la foto', text: 'Pulsa Crear foto y descárgala.' },
    ],
    faq: [
      ['¿Qué medida necesito?', 'Depende del documento y del país. 3,5 × 4,5 cm es la más usada para pasaportes y visas; la visa de EE. UU. pide 5 × 5 cm (2 × 2 in). Revisa siempre los requisitos de la entidad.'],
      ['¿Cuántas fotos salen en la hoja de 10 × 15 cm?', 'Todas las que caben según la medida: con 3,5 × 4,5 cm son 8. La herramienta te dice cuántas copias saldrán antes de crearla.'],
      ['¿Por qué tarda la primera vez?', 'Porque descarga el modelo de IA que cambia el fondo. Después queda guardado en tu navegador. Si eliges el fondo Original, no se descarga.'],
    ],
  },
  {
    slug: 'resumir-un-pdf',
    updated: UPDATED,
    title: 'Cómo resumir un PDF: ideas principales y palabras clave, gratis | DocuSmart',
    description:
      'Resume un PDF, un Word o un texto en segundos: elige el largo, mira las palabras clave y descarga el resumen en .txt o Word. Gratis y sin subir el documento.',
    h1: 'Cómo resumir un PDF',
    lead: 'Un informe de 30 páginas, un artículo para clase, unas actas largas: con Resumir PDF sacas las oraciones que concentran las ideas principales y decides qué vale la pena leer completo.',
    minutes: 3,
    icon: 'note',
    tools: ['resumir-pdf', 'pdf-a-texto', 'ocr-pdf'],
    sections: [
      {
        h2: 'Para qué sirve',
        body: [
          'No siempre hay tiempo de leer un documento entero para saber de qué trata. Un resumen te da la idea general en un par de minutos, te ayuda a repasar antes de un examen o a decidir qué partes de un informe leer con calma.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Resumir PDF](/resumir-pdf) y toca para seleccionar un PDF, un Word (.docx) o un .txt, o arrástralo a la página. Si tienes el texto copiado, pégalo en **O pega el texto**.',
          'Elige el **Largo del resumen** y pulsa **Resumir**. En segundos aparece el **Resumen**, con cuántas palabras tenía el documento, cuántas quedaron y los minutos de lectura, como en la imagen.',
          'Arriba del resumen verás las **Palabras clave**. Elige el **Formato**, **Viñetas** o **Párrafos**, y pulsa **Copiar** o descárgalo en **.txt** o **Word (.docx)**.',
        ],
      },
      {
        h2: 'Qué largo elegir',
        body: [
          { ul: [
            '**Corto**: de 3 a 7 oraciones, para saber de qué trata.',
            '**Medio**: de 5 a 15 oraciones, el punto de partida.',
            '**Largo**: de 8 a 30 oraciones, para repasar con más detalle.',
          ] },
          'La cantidad exacta depende del tamaño del documento. Si cambias el largo después de resumir, el resumen se actualiza al instante, sin volver a pulsar **Resumir**.',
        ],
      },
      {
        h2: 'Cómo se arma el resumen',
        body: [
          'Es un resumen extractivo: DocuSmart elige las oraciones más representativas del propio documento, sin inventar texto. Las muestra en el mismo orden en que aparecen en el original y se salta las que repiten casi lo mismo. En un PDF, además, deja por fuera los encabezados, los pies y los números de página que se repiten en cada hoja.',
          'Necesita al menos 20 palabras; con menos, te avisa que no hay suficiente texto para resumir.',
          { tip: 'Úsalo para orientarte, no para firmar o decidir: en un contrato o una factura, lee completas las partes con fechas, valores y condiciones.' },
        ],
      },
      {
        h2: 'Si el PDF está escaneado',
        body: [
          'Un PDF escaneado no tiene texto, solo imágenes de las páginas. DocuSmart lo detecta y te ofrece **Reconocer y resumir**: lee el texto con OCR en tu navegador y lo resume en el mismo paso. Si además quieres el texto completo, usa [OCR: reconocer texto](/ocr-pdf), y si el PDF ya tiene texto, [PDF a texto](/pdf-a-texto).',
        ],
      },
      {
        h2: 'Tu documento no sale de tu equipo',
        body: [
          'El resumen se hace en tu navegador: el documento no se sube a ningún servidor ni se guarda. Eso importa con lo que se suele resumir, como informes internos, contratos o apuntes.',
        ],
      },
    ],
    steps: [
      { name: 'Elige el documento', text: 'Entra a docusmart.online/resumir-pdf y elige un PDF, un Word o un .txt, o pega el texto.' },
      { name: 'Elige el largo', text: 'Corto, Medio o Largo.' },
      { name: 'Resume', text: 'Pulsa Resumir y lee las ideas principales y las palabras clave.' },
      { name: 'Guárdalo', text: 'Cópialo o descárgalo en .txt o Word.' },
    ],
    faq: [
      ['¿Inventa texto?', 'No. Es un resumen extractivo: cada oración del resumen está en el documento original.'],
      ['¿Funciona con PDF escaneados?', 'Sí. Pulsa Reconocer y resumir: lee el texto con OCR en tu navegador y lo resume en el mismo paso.'],
      ['¿Qué archivos acepta?', 'PDF, Word (.docx) y .txt. También puedes pegar el texto directamente.'],
    ],
  },
  {
    slug: 'poner-marca-de-agua-a-una-foto',
    updated: UPDATED,
    title: 'Cómo poner marca de agua a una foto: texto o logo, gratis | DocuSmart',
    description:
      'Pon tu nombre o tu logo sobre tus fotos: en una esquina, en el centro, en diagonal o en mosaico, con el tamaño y la opacidad que quieras, en muchas a la vez. Sin subirlas.',
    h1: 'Cómo poner marca de agua a una foto',
    lead: 'Las fotos de tus productos, de un inmueble que arriendas o de tu trabajo circulan por redes y chats. Con una marca de agua quedan con tu nombre o tu logo, y aquí se la pones a todas de una vez.',
    minutes: 3,
    icon: 'stamp',
    tools: ['marca-de-agua-imagen', 'comprimir-imagen', 'marca-de-agua-pdf'],
    sections: [
      {
        h2: 'Para qué sirve',
        body: [
          'Una marca de agua deja claro de quién es la foto y hace más difícil que otro la use como propia. También sirve para marcar la copia de un documento que envías, por ejemplo con «Solo para trámite de arriendo», para que no se use en otra cosa.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Marca de agua en imágenes](/marca-de-agua-imagen) y toca para elegir una o varias imágenes: JPG, PNG, WebP, HEIC, GIF o BMP.',
          'En **Marca**, elige **Texto** y escríbelo en **Texto de la marca**, con su **Color**; o elige **Logo** y pulsa **Elegir logo**. Ajusta la **Posición**, el **Tamaño** y la **Opacidad** mirando la vista previa, como en la imagen.',
          'Pulsa **Aplicar marca de agua** (con varias fotos, el botón dice cuántas son). Compara el antes y el después, y descarga cada imagen con su botón o todas juntas en un ZIP.',
        ],
      },
      {
        h2: 'Dónde ponerla',
        body: [
          { ul: [
            '**Una esquina o un borde**: arriba, al centro o abajo, a la izquierda o a la derecha. Viene en **Abajo a la derecha**; molesta poco, pero es fácil de recortar.',
            '**En diagonal**: una sola marca grande, inclinada en el centro de la foto.',
            '**En mosaico (repetida)**: la marca se repite inclinada sobre toda la foto. Es la más difícil de quitar, por eso se usa en fotos de productos, inmuebles y copias de documentos.',
          ] },
          'El **Tamaño** va de 5 % a 90 % del ancho de la foto, y la **Opacidad**, de 10 % a 100 %: con menos opacidad la marca se ve más transparente.',
          { tip: 'El texto lleva una sombra suave del color contrario, para que se lea tanto en fotos claras como oscuras. Puedes escribir hasta 80 caracteres.' },
        ],
      },
      {
        h2: 'Con tu logo y en muchas fotos',
        body: [
          'El logo puede ser PNG, WebP, JPG o SVG; uno en PNG con fondo transparente queda mejor. Con varias fotos, la vista previa muestra la primera y la misma marca se aplica a todas. Como el tamaño se calcula según el ancho de cada imagen, la marca se ve igual en fotos grandes y pequeñas, verticales u horizontales.',
          'Cada foto conserva sus medidas en píxeles. Los JPG, PNG y WebP mantienen su formato, las HEIC del iPhone se guardan en JPG y los demás formatos, en PNG. Si después necesitas que pesen menos, usa [Comprimir imagen](/comprimir-imagen). Para marcar un documento en PDF, usa [Marca de agua en PDF](/marca-de-agua-pdf).',
        ],
      },
      {
        h2: 'Tus fotos no salen de tu equipo',
        body: [
          'La marca se pone dentro de tu navegador: ni tus fotos ni tu logo se suben a ningún servidor. Además se quitan los datos ocultos de la foto (EXIF), como la ubicación GPS.',
        ],
      },
    ],
    steps: [
      { name: 'Elige las fotos', text: 'Entra a docusmart.online/marca-de-agua-imagen y elige una o varias imágenes.' },
      { name: 'Crea la marca', text: 'Escribe el texto o elige tu logo.' },
      { name: 'Ajústala', text: 'Elige la posición, el tamaño y la opacidad mirando la vista previa.' },
      { name: 'Aplícala', text: 'Pulsa Aplicar marca de agua y descarga las imágenes.' },
    ],
    faq: [
      ['¿Puedo usar mi logo?', 'Sí. Elige Logo y súbelo; un PNG con fondo transparente queda mejor.'],
      ['¿Qué posición protege más?', 'En mosaico: la marca se repite sobre toda la foto y es mucho más difícil de quitar que una en una esquina.'],
      ['¿Puedo ponerla a varias fotos a la vez?', 'Sí. Elígelas todas: la misma marca se aplica a cada una y las descargas juntas en un ZIP.'],
    ],
  },
  {
    slug: 'convertir-un-pdf-a-powerpoint',
    updated: UPDATED,
    title: 'Cómo convertir un PDF a PowerPoint para presentarlo, gratis | DocuSmart',
    description:
      'Pasa un PDF a PowerPoint (.pptx): cada página queda como una diapositiva que se ve igual que el original, lista para presentar. Gratis y sin subir el archivo.',
    h1: 'Cómo convertir un PDF a PowerPoint',
    lead: 'Te mandaron un informe o una clase en PDF y tienes que presentarlo en una reunión. Aquí lo conviertes en una presentación de PowerPoint, con una diapositiva por página.',
    minutes: 3,
    icon: 'convert',
    tools: ['pdf-a-powerpoint', 'powerpoint-a-pdf', 'pdf-a-jpg'],
    sections: [
      {
        h2: 'Para qué sirve',
        body: [
          'Un PDF no se presenta cómodo: hay que hacer zoom y desplazarse por la página. En PowerPoint avanzas diapositiva por diapositiva a pantalla completa, y además puedes agregar una portada, notas para ti o diapositivas nuevas entre las páginas.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [PDF a PowerPoint](/pdf-a-powerpoint) y toca para seleccionar un PDF, o arrástralo a la página. Aparece en la lista con su nombre y su peso.',
          'Pulsa **Convertir**. Al terminar verás **Así quedó tu presentación de PowerPoint**, con el PDF original al lado y el archivo .pptx con su peso, como en la imagen.',
          'Cambia el nombre si quieres y pulsa **Descargar**, o envíalo directo con **Compartir**, **Google Drive** o **Dropbox**.',
        ],
      },
      {
        h2: 'Cómo queda la presentación',
        body: [
          { ul: [
            '**Una diapositiva por página**: todas las páginas del PDF, en el mismo orden.',
            '**Igual que el PDF**: cada página se pone como una imagen, así que las letras, los colores y el diseño se ven como en el original.',
            '**Tamaño de la diapositiva**: toma la forma de las páginas del PDF, horizontal o vertical. Si hay páginas de distintas formas, manda la que más se repite y las demás quedan centradas, sin deformarse.',
          ] },
          'Como cada página es una imagen, el texto no se puede editar directamente. Sí puedes poner encima cuadros de texto, flechas o resaltados, y agregar diapositivas nuevas.',
          { tip: 'Si lo que necesitas es cambiar el texto, convierte el PDF con [PDF a Word](/pdf-a-word) y copia de ahí lo que vayas a usar en tus diapositivas.' },
        ],
      },
      {
        h2: 'Dónde abrirla',
        body: [
          'El archivo .pptx se abre en PowerPoint, Google Slides y LibreOffice Impress. Para hacer el camino inverso, de una presentación a PDF, usa [PowerPoint a PDF](/powerpoint-a-pdf). Y si solo quieres las páginas como fotos, por ejemplo para una publicación, usa [PDF a JPG](/pdf-a-jpg).',
        ],
      },
      {
        h2: 'Tu PDF no sale de tu equipo',
        body: [
          'La conversión se hace dentro de tu navegador: el PDF no se sube a ningún servidor. Eso importa con informes internos, propuestas o material de clase que todavía no es público.',
        ],
      },
    ],
    steps: [
      { name: 'Elige el PDF', text: 'Entra a docusmart.online/pdf-a-powerpoint y elige el archivo.' },
      { name: 'Convierte', text: 'Pulsa Convertir.' },
      { name: 'Revisa', text: 'Mira el resultado junto al PDF original.' },
      { name: 'Descarga', text: 'Descarga el .pptx o compártelo.' },
    ],
    faq: [
      ['¿Puedo editar el texto en PowerPoint?', 'No directamente: cada página va como imagen para que se vea igual que el PDF. Puedes agregar cuadros de texto y diapositivas nuevas encima.'],
      ['¿De qué tamaño quedan las diapositivas?', 'Con la forma de las páginas del PDF: horizontales si el PDF es horizontal y verticales si es vertical.'],
      ['¿Funciona en Google Slides?', 'Sí. El .pptx se abre en PowerPoint, Google Slides y LibreOffice Impress.'],
    ],
  },
  {
    slug: 'unir-varios-videos-en-uno',
    updated: UPDATED,
    title: 'Cómo unir varios videos en uno solo, gratis y sin marca de agua | DocuSmart',
    description:
      'Junta hasta 20 videos en un solo MP4, en el orden que elijas, con el sonido de cada uno en su lugar. Gratis, sin marca de agua y sin subir tus videos.',
    h1: 'Cómo unir varios videos en uno',
    lead: 'Los clips de un viaje, las partes de una grabación que se cortó o varias tomas de una presentación: con Unir videos los pones uno detrás de otro y te queda un solo archivo.',
    minutes: 3,
    icon: 'merge',
    tools: ['unir-videos', 'recortar-audio-video', 'comprimir-video'],
    sections: [
      {
        h2: 'Para qué sirve',
        body: [
          'Mandar diez videos sueltos por chat es incómodo y llegan desordenados. Un solo video se envía, se sube y se ve de corrido, en el orden que tú decidiste.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Unir videos](/unir-videos) y toca **Elige o arrastra los videos** para escoger dos o más: MP4, MOV o WebM. Cada uno aparece en la lista con su nombre y su peso. Para sumar otros, usa **Agregar más archivos**.',
          'Ordénalos con las flechas de subir y bajar, como en la imagen: el primero de la lista es el comienzo del video. Con la X quitas uno de la lista.',
          'Pulsa **Unir videos**. Al terminar verás **Listo**, con un reproductor para revisar el resultado antes de descargarlo con **Descargar**.',
        ],
      },
      {
        h2: 'Cómo queda el video',
        body: [
          { ul: [
            '**Formato**: un solo archivo MP4.',
            '**Tamaño de la imagen**: el del primer video de la lista, hasta 1080 píxeles de alto. Los videos que tienen otra forma se ajustan sin deformarse, con bandas negras.',
            '**Sonido**: cada video conserva el suyo en su lugar. Si uno no tiene sonido, ese tramo queda en silencio y lo demás sigue sincronizado.',
            '**Cantidad**: hasta 20 videos a la vez.',
          ] },
          'Como el primer video decide la forma del resultado, pon primero uno con la orientación que quieres: vertical si es para historias, horizontal si es para una pantalla o un televisor.',
          { tip: 'Los videos se vuelven a codificar uno por uno, así que unir varios largos puede tardar unos minutos. Deja la pestaña abierta mientras ves el avance; si te arrepientes, **Cancelar** lo detiene.' },
        ],
      },
      {
        h2: 'Antes y después de unir',
        body: [
          'Si a un clip le sobran segundos al comienzo o al final, recórtalo primero con [Recortar audio o video](/recortar-audio-video). Y si el video unido pesa demasiado para WhatsApp o el correo, bájale el peso después con [Comprimir video](/comprimir-video).',
        ],
      },
      {
        h2: 'Tus videos no salen de tu equipo',
        body: [
          'Los videos se unen dentro de tu navegador: no se suben a ningún servidor y el resultado sale sin marca de agua. No necesitas crear una cuenta ni instalar un editor de video.',
        ],
      },
    ],
    steps: [
      { name: 'Elige los videos', text: 'Entra a docusmart.online/unir-videos y elige dos o más videos.' },
      { name: 'Ordénalos', text: 'Usa las flechas: el primero de la lista es el comienzo.' },
      { name: 'Únelos', text: 'Pulsa Unir videos y revisa el resultado en el reproductor.' },
      { name: 'Descarga', text: 'Descarga el MP4 o compártelo.' },
    ],
    faq: [
      ['¿Cuántos videos puedo unir?', 'Hasta 20 a la vez.'],
      ['¿Se desincroniza el sonido?', 'No. Cada video conserva su sonido en su lugar, y los que no tienen sonido quedan en silencio.'],
      ['¿Puedo unir videos verticales y horizontales?', 'Sí. El resultado toma la forma del primero y los demás se ajustan sin deformarse, con bandas negras.'],
    ],
  },
  {
    slug: 'convertir-un-video-en-gif',
    updated: UPDATED,
    title: 'Cómo convertir un video en GIF animado, gratis y sin marca de agua | DocuSmart',
    description:
      'Haz un GIF animado con un tramo de hasta 30 segundos de un video: elige el inicio, el final, el ancho y la fluidez. Gratis, sin marca de agua y sin subir el video.',
    h1: 'Cómo convertir un video en GIF',
    lead: 'Una reacción para el chat, un paso a paso corto para un correo o una animación para una presentación: con Video a GIF eliges el momento del video y lo conviertes en un GIF que se repite solo.',
    minutes: 3,
    icon: 'image',
    tools: ['video-a-gif', 'recortar-audio-video', 'girar-video'],
    sections: [
      {
        h2: 'Para qué sirve',
        body: [
          'Un GIF se reproduce solo y se repite sin fin, sin botón de play, en casi cualquier lugar donde se puede poner una imagen: chats, correos, documentos o presentaciones. A cambio, no tiene sonido y sirve para tramos cortos.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Video a GIF](/video-a-gif) y elige un video: MP4, MOV o WebM. Verás su nombre, su peso, su duración y sus medidas, y un reproductor.',
          'Escribe el tramo en **Inicio** y **Final**, y elige el **Ancho del GIF** y la **Fluidez**, como en la imagen. Debajo verás la **Duración del recorte**.',
          'Pulsa **Crear GIF**. Al terminar verás **Listo** con el GIF ya en movimiento; descárgalo con **Descargar**.',
        ],
      },
      {
        h2: 'Elegir el tramo',
        body: [
          'El **Final** viene puesto en la duración total del video. Escribe los tiempos como **1:23** (un minuto y 23 segundos) o **1:23,5** si necesitas medio segundo más. Si no sabes el segundo exacto, reproduce el video, pausa en el punto y pulsa **Marcar inicio aquí** o **Marcar final aquí**.',
          'Un GIF puede durar hasta 30 segundos. Si el tramo es más largo, se usan sus primeros 30 segundos, y la herramienta te lo avisa antes de crearlo.',
        ],
      },
      {
        h2: 'Ancho y fluidez',
        body: [
          { ul: [
            '**320 px**: el más liviano, para chats y correos.',
            '**480 px**: viene elegido.',
            '**640 px**: más nítido, pero pesa más.',
            '**10 cuadros/s** viene elegido; **15 cuadros/s** se ve más fluido y pesa más.',
          ] },
          'El alto se calcula solo, sin deformar la imagen. Si el video es más angosto que el ancho elegido, el GIF conserva el ancho del video: no se agranda. Cada cuadro usa hasta 256 colores, el máximo del formato GIF, así que los degradados suaves pueden verse un poco escalonados.',
          { tip: 'Un GIF pesa mucho más que un video de la misma duración. Si el tuyo queda pesado, acorta el tramo, baja a 320 px o deja 10 cuadros/s. Si el video está de lado, enderézalo antes con [Girar video](/girar-video).' },
        ],
      },
      {
        h2: 'Tu video no sale de tu equipo',
        body: [
          'El GIF se crea dentro de tu navegador: el video no se sube a ningún servidor y el resultado sale sin marca de agua. Si lo que quieres es un pedazo del video con sonido, usa [Recortar audio o video](/recortar-audio-video).',
        ],
      },
    ],
    steps: [
      { name: 'Elige el video', text: 'Entra a docusmart.online/video-a-gif y elige el video.' },
      { name: 'Marca el tramo', text: 'Escribe el inicio y el final o márcalos mientras lo reproduces.' },
      { name: 'Elige ancho y fluidez', text: '320, 480 o 640 px, y 10 o 15 cuadros por segundo.' },
      { name: 'Crea el GIF', text: 'Pulsa Crear GIF y descárgalo.' },
    ],
    faq: [
      ['¿Cuánto puede durar el GIF?', 'Hasta 30 segundos. Si eliges un tramo más largo, se usan sus primeros 30 segundos.'],
      ['¿El GIF tiene sonido?', 'No: el formato GIF no guarda sonido. Para un pedazo con sonido, recorta el video.'],
      ['¿Se repite solo?', 'Sí. El GIF se repite sin fin, sin marca de agua.'],
    ],
  },
  {
    slug: 'comparar-dos-textos',
    updated: UPDATED,
    title: 'Cómo comparar dos textos y encontrar las diferencias, gratis | DocuSmart',
    description:
      'Pega dos versiones de un texto y mira qué se agregó y qué se borró, palabra por palabra o línea por línea, juntos o lado a lado. Gratis y sin enviar tus textos.',
    h1: 'Cómo comparar dos textos',
    lead: 'Te devuelven un contrato, un ensayo o un correo «con unos cambios» y no dicen cuáles. Con Comparar textos pegas las dos versiones y ves cada diferencia marcada en su lugar.',
    minutes: 3,
    icon: 'compare',
    tools: ['comparar-textos', 'comparar-pdf', 'contador-de-palabras'],
    sections: [
      {
        h2: 'Para qué sirve',
        body: [
          'Leer dos versiones lado a lado buscando qué cambió es lento, y un número o una palabra suelta se escapan fácil. La comparación los encuentra todos, también una coma o una letra.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Comparar textos](/comparar-textos). Pega la versión anterior en **Texto original** y la nueva en **Texto modificado**. También puedes usar **Abrir archivo** en cada lado para cargar un .txt, un Word (.docx) o un PDF.',
          'Elige **Por palabras** o **Por líneas** y, si quieres, marca **Ignorar mayúsculas**, **Ignorar espacios** o **Ignorar tildes**. Luego pulsa **Comparar textos**.',
          'En **Diferencias**, lo borrado aparece tachado en rojo y lo agregado en verde, como en la imagen. Arriba verás cuántas palabras se agregaron y cuántas se borraron, y el porcentaje de parecido.',
          { tip: 'Si pegaste los textos al revés, **Intercambiar** los cambia de lugar.' },
        ],
      },
      {
        h2: 'Qué opciones elegir',
        body: [
          { ul: [
            '**Por palabras**: muestra qué palabras cambiaron dentro de cada frase. Es lo mejor para contratos, trabajos y correos.',
            '**Por líneas**: marca las líneas completas que cambiaron. Sirve para listas, datos o código.',
            '**Ignorar mayúsculas** y **Ignorar espacios**: para que un cambio de «Pago» a «pago» o un espacio de más no cuenten como diferencia.',
            '**Ignorar tildes**: «Canción» y «Cancion» cuentan como iguales. La ñ sí se respeta, porque es otra letra.',
          ] },
          'Si ya comparaste, al cambiar una opción el resultado se actualiza solo. Y cuando una palabra cambia en pocas letras, por ejemplo «contrato» por «contratos», se marca solo la letra que cambió.',
        ],
      },
      {
        h2: 'Ver y guardar el resultado',
        body: [
          'En **Vista**, **Juntos** muestra un solo texto con los cambios marcados en su lugar, y **Lado a lado** pone las dos versiones en columnas, con las líneas numeradas y cada línea cambiada frente a su reemplazo. Si los textos no tienen ninguna diferencia, verás **Los dos textos son iguales.**',
          'Con **Copiar diferencias** copias el resultado como texto, con lo borrado entre [- -] y lo agregado entre {+ +}, para pegarlo en un correo o un documento.',
          { tip: 'Para dos versiones de un PDF también tienes [Comparar PDF](/comparar-pdf), que te dice en qué página está cada cambio. Si el PDF es escaneado no tiene texto, y Abrir archivo te avisa para que lo pases primero por OCR.' },
        ],
      },
      {
        h2: 'Tus textos no salen de tu equipo',
        body: [
          'La comparación se hace dentro de tu navegador: los textos no se envían a ningún servidor ni se guardan. Eso importa con lo que más se suele comparar, como contratos, propuestas o trabajos sin entregar.',
        ],
      },
    ],
    steps: [
      { name: 'Pega los textos', text: 'Entra a docusmart.online/comparar-textos y pega el original y el modificado, o abre los archivos.' },
      { name: 'Elige las opciones', text: 'Por palabras o por líneas y, si quieres, ignorar mayúsculas, espacios o tildes.' },
      { name: 'Compara', text: 'Pulsa Comparar textos.' },
      { name: 'Revisa', text: 'Lo borrado sale tachado en rojo y lo agregado en verde, juntos o lado a lado.' },
    ],
    faq: [
      ['¿Qué significa el porcentaje de parecido?', 'Es la proporción de palabras que los dos textos tienen en común. 100 % es idéntico; cuanto más bajo, más cambios hay.'],
      ['¿Puedo comparar archivos de Word o PDF?', 'Sí: con Abrir archivo cargas un .docx o un PDF con texto en cada lado. Para PDF también tienes Comparar PDF.'],
      ['¿Mis textos se envían a algún servidor?', 'No. La comparación se hace en tu navegador y los textos no salen de tu dispositivo.'],
    ],
  },
]
