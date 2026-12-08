// Guías ilustradas por herramienta (W-101), lote 4: audio y video (sacar el audio, comprimir y
// recortar), quitar fondo, audio a texto, PowerPoint a PDF, CSV a Excel, contador de palabras y
// contraseñas. Mismo formato que tools/guides.mjs. Se publican primero en español; cada idioma las
// suma al traducirlas.

const UPDATED = '2026-11-28'

export const TOOL_GUIDES_4 = [
  {
    slug: 'sacar-el-audio-de-un-video',
    updated: UPDATED,
    title: 'Cómo sacar el audio de un video y guardarlo en MP3, gratis | DocuSmart',
    description:
      'Saca la música o la voz de un video MP4, MOV o WebM y guárdala en MP3, M4A, WAV u OGG. Gratis, sin instalar nada y sin subir el video a ningún servidor.',
    h1: 'Cómo sacar el audio de un video en MP3',
    lead: 'Una canción de un video, la grabación de una clase o una nota de voz que quedó en video: con Video a MP3 te quedas solo con el sonido, en el formato que necesites.',
    minutes: 3,
    icon: 'music',
    tools: ['video-a-mp3', 'recortar-audio-video', 'audio-a-texto'],
    sections: [
      {
        h2: 'Para qué sirve',
        body: [
          'Un archivo de audio pesa mucho menos que el video y se puede escuchar con la pantalla apagada. Sirve para guardar la grabación de una clase o una reunión, pasar a tu reproductor una canción que solo tienes en video o mandar por WhatsApp lo que se dijo sin enviar un archivo enorme.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Video a MP3](/video-a-mp3) y elige el video: MP4, MOV, WebM y otros formatos comunes. Verás su nombre, su peso, su duración y su tamaño en píxeles, y lo puedes reproducir para comprobar que es el correcto.',
          'Elige el **Formato** y la **Calidad**, como en la imagen, y pulsa **Extraer audio**. Una barra muestra el avance; los videos largos tardan un poco más.',
          'Al terminar aparece **Listo** con un reproductor para escucharlo antes de guardarlo. Cambia el nombre si quieres y pulsa **Descargar**, **Compartir**, **Google Drive** o **Dropbox**.',
        ],
      },
      {
        h2: 'Qué formato elegir',
        body: [
          { ul: [
            '**MP3**: el más compatible; se abre en cualquier celular, computador, carro o parlante.',
            '**M4A**: el de los iPhone y Mac; suena un poco mejor que el MP3 con el mismo peso.',
            '**WAV**: no se comprime. Pesa mucho más, pero no pierde calidad; úsalo si vas a editar el audio en otro programa.',
            '**OGG**: abierto y liviano, para la web y algunos reproductores.',
          ] },
          'En MP3, M4A y OGG puedes elegir calidad **Normal** (más liviano, suficiente para voz) o **Alta** (para música).',
          { tip: 'Si tienes varios videos, elígelos todos a la vez: se procesan uno tras otro con las mismas opciones y al final los descargas juntos en un ZIP.' },
        ],
      },
      {
        h2: 'Si solo necesitas una parte o el texto',
        body: [
          'Para quedarte con un pedazo (una canción dentro de un video largo, una respuesta en una entrevista), primero recorta el video con [Recortar audio o video](/recortar-audio-video) y después saca el audio. Y si lo que quieres es lo que se dijo por escrito, [Audio a texto](/audio-a-texto) lo transcribe directamente desde el video.',
        ],
      },
      {
        h2: 'Tu video no sale de tu equipo',
        body: [
          'Todo se hace en tu navegador: el video no se sube a ningún servidor, así que no hay límite de archivos por día ni esperas en una cola. Respeta los derechos de autor: saca el audio solo de videos tuyos o que tengas permiso de usar.',
        ],
      },
    ],
    steps: [
      { name: 'Abre Video a MP3', text: 'Entra a docusmart.online/video-a-mp3 y elige el video.' },
      { name: 'Elige formato y calidad', text: 'MP3 para cualquier equipo, WAV si vas a editarlo.' },
      { name: 'Extrae el audio', text: 'Pulsa Extraer audio y escúchalo en el reproductor.' },
      { name: 'Descárgalo', text: 'Descárgalo o envíalo a Drive, Dropbox o WhatsApp.' },
    ],
    faq: [
      ['¿Se pierde calidad?', 'En MP3, M4A y OGG el audio se comprime, pero con calidad Alta la diferencia casi no se nota. En WAV no se pierde nada.'],
      ['¿Sirve con videos del celular?', 'Sí: MP4 y MOV, que son los que graban Android y iPhone, funcionan directo.'],
      ['¿Puedo sacar el audio de un video de YouTube?', 'La herramienta trabaja con archivos que ya tienes en tu equipo; no descarga videos de internet.'],
    ],
  },
  {
    slug: 'comprimir-un-video-para-whatsapp',
    updated: '2026-11-29',
    title: 'Cómo comprimir un video para WhatsApp o el correo, gratis | DocuSmart',
    description:
      'Reduce el peso de un video para que entre en WhatsApp (64 MB), el correo (25 MB) o Discord (20 MB), o elige el nivel de compresión. Gratis y sin subir el video.',
    h1: 'Cómo comprimir un video para WhatsApp',
    lead: 'Los videos del celular pesan mucho y WhatsApp, el correo o Discord tienen un límite. Comprimir video los deja por debajo de ese límite sin que pierdas el video.',
    minutes: 4,
    icon: 'compress',
    tools: ['comprimir-video', 'recortar-audio-video', 'convertir-video'],
    sections: [
      {
        h2: 'Por qué un video pesa tanto',
        body: [
          'Un minuto grabado en el celular en alta resolución puede pasar de 100 MB. El peso depende de la duración, del tamaño de la imagen (1080p, 4K) y de cuánta información guarda cada segundo. Comprimir baja esas dos últimas cosas lo justo para que el video siga viéndose bien en una pantalla de celular.',
        ],
      },
      {
        h2: 'Paso a paso: comprimir a un tamaño',
        body: [
          'Abre [Comprimir video](/comprimir-video) y elige el video. En **Tamaño máximo** escoge **WhatsApp (64 MB)**, **Correo (25 MB)**, **Discord (20 MB)** u **Otro** para escribir los MB que necesitas, como en la imagen. DocuSmart calcula la calidad y el tamaño de la imagen según la duración, y si el resultado se pasa, lo vuelve a intentar.',
          'Pulsa **Comprimir video**. Al terminar verás cuánto pesaba y cuánto pesa ahora, con el porcentaje que se ahorró, y un reproductor para revisar cómo quedó antes de descargarlo.',
        ],
      },
      {
        h2: 'Comprimir por calidad',
        body: [
          'Si no tienes un límite exacto, deja **Por calidad** y elige el nivel:',
          { ul: [
            '**Ligera**: casi igual al original, con menos peso.',
            '**Recomendada**: buen equilibrio para WhatsApp, correo o redes sociales.',
            '**Máxima**: el menor peso posible; la calidad baja de forma visible.',
          ] },
          'En **Tamaño máximo** también puedes bajar la imagen a 1080p, 720p o 480p. Un video en 720p se ve bien en cualquier celular y pesa mucho menos que uno en 4K.',
          { tip: 'Si el video ya estaba bien comprimido y no se puede reducir más, DocuSmart te deja el original en vez de entregarte uno peor y del mismo peso.' },
        ],
      },
      {
        h2: 'Si todavía pesa mucho',
        body: [
          'La forma más segura de bajar el peso es acortar el video: con [Recortar audio o video](/recortar-audio-video) te quedas solo con la parte que importa. Y si quien lo recibe no lo puede abrir, [Convertir video](/convertir-video) lo pasa a MP4, que se reproduce en cualquier celular, computador o red social.',
        ],
      },
      {
        h2: 'Sin subir tus videos',
        body: [
          'La compresión se hace en tu navegador: tus videos no se suben a ningún servidor. Puedes elegir varios a la vez y se comprimen uno tras otro con las mismas opciones.',
        ],
      },
    ],
    steps: [
      { name: 'Abre Comprimir video', text: 'Entra a docusmart.online/comprimir-video y elige el video.' },
      { name: 'Elige el límite', text: 'WhatsApp (64 MB), correo (25 MB), Discord (20 MB) u otro tamaño.' },
      { name: 'Comprime', text: 'Pulsa Comprimir video y mira cuánto se ahorró.' },
      { name: 'Revisa y descarga', text: 'Reprodúcelo y descárgalo o compártelo.' },
    ],
    faq: [
      ['¿Cuánto puede pesar un video en WhatsApp?', 'Como video normal, hasta 100 MB con una buena conexión y 64 MB con una lenta; como documento, hasta 2 GB. La opción usa 64 MB para que sirva en los dos casos.'],
      ['¿El video se ve peor?', 'Depende de cuánto haya que reducirlo. Con Ligera o Recomendada casi no se nota en un celular; con Máxima sí.'],
      ['¿Qué hago si un video muy largo no entra en 64 MB?', 'Recórtalo o divídelo en partes con Recortar audio o video; a menos duración, mejor calidad con el mismo peso.'],
    ],
  },
  {
    slug: 'recortar-un-video-o-un-audio',
    updated: UPDATED,
    title: 'Cómo recortar un video o un audio en línea, gratis | DocuSmart',
    description:
      'Quédate solo con la parte que necesitas de un video o un audio: marca el inicio y el final mientras lo reproduces y descárgalo. Gratis y sin subir el archivo.',
    h1: 'Cómo recortar un video o un audio',
    lead: 'Quitar el comienzo de una grabación, sacar un pedazo de una canción o dejar solo la respuesta que importa de una entrevista: con Recortar audio o video eliges el tramo y listo.',
    minutes: 3,
    icon: 'scissors',
    tools: ['recortar-audio-video', 'comprimir-video', 'video-a-mp3'],
    sections: [
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Recortar audio o video](/recortar-audio-video) y elige el archivo: un video (MP4, MOV, WebM) o un audio (MP3, M4A, WAV, OGG, también las notas de voz de WhatsApp). Verás su nombre, su peso y su duración, un reproductor y los campos **Inicio** y **Final**, con el final ya puesto en la duración total.',
          'Escribe dónde empieza y dónde termina el tramo que quieres, como en la imagen: de **0:02** a **0:06**. Debajo verás la **Duración del recorte**.',
          'Pulsa **Recortar**, reproduce el resultado para comprobarlo y descárgalo.',
        ],
      },
      {
        h2: 'Marcar el punto exacto',
        body: [
          'Si no sabes en qué segundo empieza la parte que te interesa, reproduce el archivo y pausa justo ahí: el botón **Marcar inicio aquí** copia ese momento en el campo Inicio. Haz lo mismo con **Marcar final aquí**.',
          'También puedes escribir el tiempo a mano: **1:23** es un minuto y 23 segundos, y **1:23,5** agrega medio segundo. Si el final queda antes del inicio o pasa de la duración, la herramienta te avisa antes de recortar.',
          { tip: 'El recorte es exacto: no queda nada escondido antes del punto de inicio, como pasa con algunos programas que cortan en el fotograma clave más cercano.' },
        ],
      },
      {
        h2: 'Qué hacer con el recorte',
        body: [
          { ul: [
            'Si lo vas a mandar por WhatsApp o correo y todavía pesa mucho, pásalo por [Comprimir video](/comprimir-video).',
            'Si solo te interesa el sonido (una canción, una frase), [Video a MP3](/video-a-mp3) lo guarda como audio.',
            'Para sacar varias partes del mismo video, recorta una, descárgala y vuelve a cambiar los tiempos para la siguiente: el archivo original sigue cargado.',
          ] },
        ],
      },
      {
        h2: 'Privado y sin marcas de agua',
        body: [
          'El recorte se hace en tu navegador: el archivo no se sube a ningún servidor y el resultado sale sin marca de agua ni límite de duración. Funciona en el celular y en el computador, y no necesitas crear una cuenta ni instalar una aplicación de edición de video para algo tan sencillo como quitar unos segundos.',
        ],
      },
    ],
    steps: [
      { name: 'Abre Recortar audio o video', text: 'Entra a docusmart.online/recortar-audio-video y elige el archivo.' },
      { name: 'Marca el tramo', text: 'Escribe el inicio y el final o márcalos mientras lo reproduces.' },
      { name: 'Recorta', text: 'Pulsa Recortar y escucha o mira el resultado.' },
      { name: 'Descarga', text: 'Descárgalo o compártelo.' },
    ],
    faq: [
      ['¿Sirve para audios de WhatsApp?', 'Sí. Las notas de voz de WhatsApp (OGG u OPUS) y los audios MP3 o M4A se recortan igual que un video.'],
      ['¿El video pierde calidad?', 'El tramo recortado conserva la imagen y el sonido del original.'],
      ['¿Puedo unir varios recortes?', 'Sí, con Unir videos, dentro de la misma sección de audio y video de la app.'],
    ],
  },
  {
    slug: 'quitar-el-fondo-de-una-foto',
    updated: UPDATED,
    title: 'Cómo quitar el fondo de una foto con IA, gratis y sin subirla | DocuSmart',
    description:
      'Quita el fondo de una foto de producto, de una persona o de una mascota y déjalo transparente, blanco, de color o difuminado. Con IA en tu navegador, gratis.',
    h1: 'Cómo quitar el fondo de una foto',
    lead: 'Para la foto de un producto que vas a vender, una foto de perfil o un montaje: Quitar fondo separa a la persona o al objeto del fondo con inteligencia artificial, sin subir la imagen.',
    minutes: 4,
    icon: 'eraser',
    tools: ['quitar-fondo', 'redimensionar-imagen', 'comprimir-imagen'],
    sections: [
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Quitar fondo](/quitar-fondo) y elige la foto (JPG, PNG, WebP o HEIC del iPhone). Funciona mejor con un sujeto claro: una persona, un producto o un animal.',
          'Elige el **Fondo** que quieres y pulsa **Quitar fondo**. La primera vez se descarga el modelo de IA desde docusmart.online y queda guardado en tu navegador, así que las siguientes fotos salen mucho más rápido.',
          'Verás la foto antes y después, como en la imagen: la taza queda sola y el fondo de la pared y la mesa desaparece. Si te gusta, descárgala: el resultado se guarda en PNG, el formato que conserva la transparencia. Puedes elegir varias fotos a la vez y se procesan una tras otra con el mismo fondo.',
        ],
      },
      {
        h2: 'Qué fondo poner',
        body: [
          { ul: [
            '**Transparente**: para usar el recorte en un diseño, una presentación o sobre otra imagen.',
            '**Blanco**: el que piden las tiendas en línea y los catálogos para las fotos de producto.',
            '**Color**: eliges cualquier color, por ejemplo el de tu marca.',
            '**Difuminado**: deja el fondo original pero borroso, como el modo retrato del celular.',
            '**Imagen**: pones a la persona o al objeto sobre otra foto que elijas.',
          ] },
        ],
      },
      {
        h2: 'Corregir lo que la IA no hizo bien',
        body: [
          'Si quedó un pedazo de fondo o se cortó de más (un mechón de pelo, la punta de un zapato), pulsa **Retocar con pincel**. Con **Borrar** quitas lo que sobra y con **Recuperar** devuelves lo que se cortó; puedes cambiar el tamaño del pincel y deshacer cada trazo.',
          { tip: 'Las fotos con buena luz, el sujeto completo y un fondo que contraste (una pared lisa, una mesa) dan los bordes más limpios.' },
        ],
      },
      {
        h2: 'Para una tienda o una red social',
        body: [
          'Las tiendas suelen pedir una medida exacta, por ejemplo 1000 × 1000 píxeles: ajústala con [Redimensionar imagen](/redimensionar-imagen). Y si el PNG pesa mucho para subirlo, [Comprimir imagen](/comprimir-imagen) lo aligera sin perder la transparencia.',
        ],
      },
      {
        h2: 'Tus fotos no se suben',
        body: [
          'A diferencia de otros servicios, aquí la IA corre en tu navegador: tus fotos nunca salen de tu equipo y no hay límite de fotos ni resultados en baja resolución.',
        ],
      },
    ],
    steps: [
      { name: 'Abre Quitar fondo', text: 'Entra a docusmart.online/quitar-fondo y elige la foto.' },
      { name: 'Elige el fondo', text: 'Transparente, blanco, de color, difuminado o una imagen.' },
      { name: 'Quita el fondo', text: 'Pulsa Quitar fondo y retoca con el pincel si hace falta.' },
      { name: 'Descarga el PNG', text: 'Descarga la foto lista para usar.' },
    ],
    faq: [
      ['¿Es gratis y sin límite?', 'Sí. Como la IA corre en tu equipo, no hay que pagar por foto ni esperar en una cola.'],
      ['¿Por qué la primera vez tarda más?', 'Porque se descarga el modelo de IA. Queda guardado en el navegador y no se vuelve a descargar.'],
      ['¿Funciona con varias personas en la foto?', 'Sí, separa a todas las que estén en primer plano. Si se cuela algo del fondo, lo borras con el pincel.'],
    ],
  },
  {
    slug: 'pasar-un-audio-a-texto',
    updated: UPDATED,
    title: 'Cómo pasar un audio o una nota de voz a texto, gratis | DocuSmart',
    description:
      'Transcribe notas de voz, entrevistas, clases o videos a texto, Word o subtítulos SRT, en 12 idiomas, con IA en tu navegador y sin subir el audio. Gratis.',
    h1: 'Cómo pasar un audio a texto',
    lead: 'Una nota de voz larga que no puedes escuchar, una entrevista que hay que transcribir o una clase grabada: Audio a texto la escribe por ti, sin que el audio salga de tu equipo.',
    minutes: 5,
    icon: 'volume',
    tools: ['audio-a-texto', 'video-a-mp3', 'recortar-audio-video'],
    sections: [
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Audio a texto](/audio-a-texto) y elige un audio o un video: MP3, M4A, WAV, OGG (como las notas de voz de WhatsApp), MP4, MOV o WebM. También puedes pulsar **Grabar con el micrófono** y dictar.',
          'Deja el **Idioma del audio** en **Detectar automáticamente** o elige el idioma si lo sabes (español, inglés, portugués, francés y otros 8), y pulsa **Transcribir**. La primera vez se descarga el modelo de reconocimiento de voz y queda guardado en tu navegador para las siguientes veces.',
          'Mientras transcribe verás el porcentaje; los audios largos pueden tardar unos minutos, así que deja la pestaña abierta. Al terminar aparece el texto en un cuadro, como en la imagen, con el idioma que se detectó.',
        ],
      },
      {
        h2: 'Corregir y descargar',
        body: [
          'El texto se puede corregir en el mismo cuadro antes de copiarlo o descargarlo. Los nombres propios y las marcas son lo que más falla: en la imagen, «DocuSmart» salió como «Docu Esmart». Después elige cómo guardarlo:',
          { ul: [
            '**Copiar** o descargar en **.txt**, para pegarlo donde quieras.',
            '**Word**, para seguir editándolo como documento.',
            '**.srt** y **.vtt**, subtítulos con sus tiempos para YouTube, un reproductor o un editor de video.',
          ] },
          { tip: 'Los subtítulos usan el texto reconocido con sus tiempos; las correcciones que hagas en el cuadro van en el .txt y en el Word.' },
        ],
      },
      {
        h2: 'Reuniones y entrevistas: quién habla',
        body: [
          'Marca **Distinguir quién habla** y el texto se separa por persona (Hablante 1, Hablante 2…). Al terminar puedes ponerle nombre a cada uno, y los subtítulos los incluyen. La primera vez se descargan unos 13 MB más para reconocer las voces; funciona mejor con voces claras y sin música de fondo.',
          'Con **Traducir al inglés**, la transcripción sale directamente en inglés, sea cual sea el idioma del audio.',
        ],
      },
      {
        h2: 'Audios largos',
        body: [
          'Se pueden transcribir audios de hasta 2 horas. Si el tuyo dura más, o solo te interesa una parte, córtalo primero con [Recortar audio o video](/recortar-audio-video). Si el archivo es un video muy pesado, [Video a MP3](/video-a-mp3) saca el audio y la transcripción arranca más rápido.',
        ],
      },
      {
        h2: 'El audio nunca sale de tu dispositivo',
        body: [
          'La transcripción se hace con IA dentro de tu navegador: ni el audio ni el texto se envían a ningún servidor. Por eso sirve para entrevistas, consultas o reuniones que no deberían subirse a internet.',
        ],
      },
    ],
    steps: [
      { name: 'Abre Audio a texto', text: 'Entra a docusmart.online/audio-a-texto y elige el audio o el video.' },
      { name: 'Elige el idioma', text: 'Déjalo en automático o elige el idioma del audio.' },
      { name: 'Transcribe', text: 'Pulsa Transcribir y espera a que termine.' },
      { name: 'Corrige y descarga', text: 'Ajusta el texto y descárgalo en .txt, Word o subtítulos.' },
    ],
    faq: [
      ['¿Sirve con notas de voz de WhatsApp?', 'Sí. Guarda o comparte la nota de voz como archivo y elígela en la herramienta.'],
      ['¿Qué tan exacta es la transcripción?', 'Con buen audio acierta la gran mayoría de palabras. El ruido, la música o varias personas hablando a la vez bajan la precisión; por eso puedes corregir el texto.'],
      ['¿Necesito internet?', 'Solo la primera vez, para descargar el modelo. Después funciona aunque te quedes sin conexión.'],
    ],
  },
  {
    slug: 'convertir-un-powerpoint-a-pdf',
    updated: UPDATED,
    title: 'Cómo convertir un PowerPoint a PDF sin tener Office, gratis | DocuSmart',
    description:
      'Pasa tu presentación .pptx a PDF para enviarla, imprimirla o subirla a una plataforma, sin tener PowerPoint instalado. Gratis y sin subir el archivo.',
    h1: 'Cómo convertir un PowerPoint a PDF',
    lead: 'Un PDF se ve igual en cualquier equipo y nadie le mueve el diseño sin querer. Con PowerPoint a PDF conviertes tu presentación en segundos, sin instalar Office.',
    minutes: 3,
    icon: 'convert',
    tools: ['powerpoint-a-pdf', 'comprimir-pdf', 'pdf-a-powerpoint'],
    sections: [
      {
        h2: 'Por qué enviar la presentación en PDF',
        body: [
          'Muchas plataformas de universidades, empresas y convocatorias solo aceptan PDF. Además, el PDF se abre en cualquier celular sin PowerPoint, no cambia las fuentes ni el orden de los elementos y suele pesar menos que la presentación original. También es más cómodo para imprimir o para que el profesor o el cliente lo revise y le agregue comentarios sin dañar el diseño.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [PowerPoint a PDF](/powerpoint-a-pdf) y elige tu presentación **.pptx**. Pulsa el botón para convertir.',
          'Verás el resultado al lado del original, como en la imagen, con cuántas páginas tiene el PDF (una por diapositiva) y su peso. Pasa las páginas con las flechas para revisarlas.',
          'Cambia el nombre si quieres y pulsa **Descargar**, o envíalo directo con **Compartir**, **Google Drive** o **Dropbox**.',
        ],
      },
      {
        h2: 'Qué se conserva',
        body: [
          'Se conservan el texto, las imágenes, las formas y las tablas de cada diapositiva. Las animaciones y las transiciones no existen en un PDF, y los gráficos de PowerPoint todavía no se incluyen: si alguna diapositiva tiene uno, verás un aviso con cuántos elementos quedaron por fuera.',
          { tip: 'El texto usa Carlito, una fuente con las mismas medidas que Calibri, así los renglones no se corren. Si usaste una fuente especial, revisa esa diapositiva antes de enviar el PDF.' },
          'Si tu archivo es **.ppt** (de una versión antigua de PowerPoint), ábrelo y guárdalo como .pptx antes de convertirlo.',
        ],
      },
      {
        h2: 'Después de convertir',
        body: [
          'Si el PDF pesa mucho para el correo o la plataforma, redúcelo con [Comprimir PDF](/comprimir-pdf). Y si te mandaron un PDF y necesitas volverlo presentación, [PDF a PowerPoint](/pdf-a-powerpoint) pone cada página como una diapositiva.',
        ],
      },
      {
        h2: 'Sin subir tu presentación',
        body: [
          'La conversión se hace en tu navegador: tu presentación no se sube a ningún servidor. Sirve para propuestas, informes o trabajos que todavía no quieres compartir con nadie, y funciona igual en el celular, en una tableta o en el computador del trabajo donde no puedes instalar programas.',
        ],
      },
    ],
    steps: [
      { name: 'Abre PowerPoint a PDF', text: 'Entra a docusmart.online/powerpoint-a-pdf y elige el .pptx.' },
      { name: 'Convierte', text: 'Pulsa convertir y espera unos segundos.' },
      { name: 'Revisa las páginas', text: 'Pasa las páginas para ver que todo quedó en su sitio.' },
      { name: 'Descarga', text: 'Descarga el PDF o envíalo a Drive o Dropbox.' },
    ],
    faq: [
      ['¿Necesito tener PowerPoint?', 'No. La conversión la hace DocuSmart en tu navegador, en el celular o en el computador.'],
      ['¿Se ven las notas del orador?', 'No. El PDF lleva solo las diapositivas, una por página.'],
      ['¿Sirve con presentaciones de Google Slides o Keynote?', 'Sí, si las exportas antes como .pptx (en Google Slides: Archivo › Descargar › Microsoft PowerPoint).'],
    ],
  },
  {
    slug: 'abrir-un-csv-en-excel',
    updated: UPDATED,
    title: 'Cómo pasar un CSV a Excel sin que se dañen los datos | DocuSmart',
    description:
      'Convierte un CSV a Excel (.xlsx) con cada dato en su columna, sin perder tildes ni los ceros a la izquierda de cédulas y códigos. Gratis y sin subir el archivo.',
    h1: 'Cómo pasar un CSV a Excel',
    lead: 'Abres un CSV con doble clic y todo queda en una sola columna, las tildes salen como símbolos raros y a las cédulas se les borra el cero inicial. CSV a Excel lo evita.',
    minutes: 3,
    icon: 'convert',
    tools: ['csv-a-excel', 'excel-a-csv', 'pdf-a-excel'],
    sections: [
      {
        h2: 'Qué es un CSV y por qué se ve mal',
        body: [
          'Un CSV es una tabla guardada como texto: cada fila es un renglón y las columnas se separan con comas, punto y coma o tabulaciones. Lo exportan los bancos, las plataformas de ventas, los formularios y casi cualquier sistema. El problema es que Excel adivina el separador y la codificación según la configuración del equipo, y muchas veces se equivoca.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [CSV a Excel](/csv-a-excel) y elige el archivo .csv. El separador (coma, punto y coma o tabulación) se detecta solo, igual que la codificación, así que las tildes y las eñes quedan bien.',
          'Pulsa el botón para convertir. Verás una vista de la hoja, como en la imagen, y un resumen con cuántas filas y números encontró.',
          'Descarga el **.xlsx** y ábrelo en Excel, Google Sheets o LibreOffice: cada dato queda en su columna.',
        ],
      },
      {
        h2: 'Cédulas, teléfonos y códigos',
        body: [
          'Los datos con ceros a la izquierda se conservan como texto: el código **00125** sigue siendo 00125 y no 125, y una cédula o un teléfono largo no se convierte en notación científica. Las cantidades y los precios sí quedan como números, para que puedas sumarlos.',
          { tip: 'La vista previa es aproximada. Al abrir el archivo en Excel, revisa que las columnas sean las que esperabas, sobre todo si el CSV venía de un sistema poco común.' },
        ],
      },
      {
        h2: 'Al revés: de Excel a CSV',
        body: [
          'Si una plataforma te pide subir los datos en CSV, [Excel a CSV](/excel-a-csv) hace lo contrario. Usa punto y coma, para que Excel en español lo vuelva a abrir en columnas con doble clic, y si el libro tiene varias hojas sale un CSV por hoja, juntos en un ZIP.',
          'Y si tus datos están en un PDF (un extracto, un reporte), [PDF a Excel](/pdf-a-excel) saca las tablas directamente.',
        ],
      },
      {
        h2: 'Tus datos se quedan en tu equipo',
        body: [
          'La conversión se hace en tu navegador: listas de clientes, ventas o nóminas no se suben a ningún servidor. Es la forma más segura de abrir un archivo con datos personales de otras personas.',
        ],
      },
    ],
    steps: [
      { name: 'Abre CSV a Excel', text: 'Entra a docusmart.online/csv-a-excel y elige el archivo .csv.' },
      { name: 'Convierte', text: 'El separador y las tildes se detectan solos.' },
      { name: 'Revisa la vista previa', text: 'Comprueba las filas y las columnas.' },
      { name: 'Descarga el .xlsx', text: 'Ábrelo en Excel con cada dato en su columna.' },
    ],
    faq: [
      ['¿Por qué Excel me muestra todo en una columna?', 'Porque el CSV usa un separador distinto del que espera tu Excel (coma o punto y coma). Al convertirlo a .xlsx ya no depende de eso.'],
      ['¿Qué pasa con las tildes que salen como Ã©?', 'Es un problema de codificación. DocuSmart la detecta (UTF-8 o Windows-1252) y las tildes quedan bien.'],
      ['¿Hay límite de filas?', 'El límite es el de Excel, algo más de un millón de filas por hoja.'],
    ],
  },
  {
    slug: 'contar-las-palabras-de-un-texto',
    updated: UPDATED,
    title: 'Cómo contar las palabras y caracteres de un texto, gratis | DocuSmart',
    description:
      'Cuenta palabras, caracteres con y sin espacios, frases y párrafos, el tiempo de lectura y el nivel de lectura de tu texto. Gratis, al instante y sin enviarlo.',
    h1: 'Cómo contar las palabras de un texto',
    lead: 'Un ensayo con mínimo de palabras, un resumen con máximo de caracteres o una publicación que no puede pasarse del límite: el Contador de palabras te da las cifras mientras escribes.',
    minutes: 3,
    icon: 'text',
    tools: ['contador-de-palabras', 'comparar-textos', 'pdf-a-texto'],
    sections: [
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Contador de palabras](/contador-de-palabras) y escribe o pega tu texto en el cuadro. También puedes pulsar **Abrir archivo** para cargar un .txt.',
          'Las cifras se actualizan mientras escribes, como en la imagen: **Palabras**, **Caracteres**, **Caracteres sin espacios**, **Frases**, **Párrafos**, **Líneas**, **Tiempo de lectura** y **Tiempo en voz alta**.',
        ],
      },
      {
        h2: 'Cuenta como la universidad o la revista',
        body: [
          'Un enlace, un correo o una palabra con guion (como «socio-económico») cuentan como una sola palabra, y abreviaturas como «Sr.» no cortan la frase. Así la cifra coincide con la de los procesadores de texto.',
          'El **Tiempo en voz alta** sirve para preparar una exposición o un discurso: te dice cuánto vas a tardar leyéndolo a ritmo normal.',
        ],
      },
      {
        h2: 'Nivel de lectura y límites de caracteres',
        body: [
          'En **Nivel de lectura** verás una barra con un puntaje: cuanto más alto, más fácil de leer, como en la imagen. En español se usa la fórmula de Fernández Huerta; también funciona en inglés y en otros idiomas, según el idioma del texto. Si sale difícil, prueba con frases más cortas y palabras más comunes.',
          'En **Límites de caracteres** ves de un vistazo si el texto cabe en X (Twitter), un mensaje de texto (SMS) o una publicación de Instagram, y cuántos caracteres te sobran si te pasas.',
          'En **Palabras más repetidas** ves cuáles usas más veces, útil para no repetir la misma palabra en cada renglón.',
        ],
      },
      {
        h2: 'Textos que están en un PDF o en dos versiones',
        body: [
          'Si el texto está dentro de un PDF, sácalo primero con [PDF a texto](/pdf-a-texto) y pégalo en el contador. Y para ver qué cambió entre dos versiones de un mismo texto, [Comparar textos](/comparar-textos) marca lo que se agregó y lo que se quitó.',
          { tip: 'Lo que escribes no se guarda: si cierras la pestaña, el texto se borra. Copia tu trabajo antes de salir.' },
        ],
      },
      {
        h2: 'Tu texto no se envía',
        body: [
          'Todo se cuenta en tu navegador: tus textos no se envían a ningún servidor. Puedes pegar un trabajo sin entregar o un documento confidencial con tranquilidad.',
        ],
      },
    ],
    steps: [
      { name: 'Abre el Contador de palabras', text: 'Entra a docusmart.online/contador-de-palabras.' },
      { name: 'Pega tu texto', text: 'Escríbelo, pégalo o abre un archivo .txt.' },
      { name: 'Mira las cifras', text: 'Palabras, caracteres, frases y tiempo de lectura al instante.' },
      { name: 'Revisa el nivel', text: 'Comprueba el nivel de lectura y los límites de caracteres.' },
    ],
    faq: [
      ['¿Cuenta los espacios como caracteres?', 'Muestra las dos cifras: Caracteres (con espacios) y Caracteres sin espacios.'],
      ['¿Cuántas palabras tiene una página?', 'Depende de la letra y el interlineado, pero una página a doble espacio tiene unas 250 a 300 palabras.'],
      ['¿Funciona en otros idiomas?', 'Sí. Cuenta textos en inglés, portugués, francés y otros idiomas, y el nivel de lectura usa la fórmula del idioma del texto.'],
    ],
  },
  {
    slug: 'crear-una-contrasena-segura',
    updated: UPDATED,
    title: 'Cómo crear una contraseña segura y fácil de recordar, gratis | DocuSmart',
    description:
      'Genera contraseñas seguras al azar o frases fáciles de recordar, elige el largo y los caracteres y mira su fuerza. Se crean en tu navegador: no se guardan ni se envían.',
    h1: 'Cómo crear una contraseña segura',
    lead: 'Una contraseña corta o que ya usaste en otro sitio se adivina en segundos. Con el Generador de contraseñas creas una nueva, larga y al azar, para cada cuenta.',
    minutes: 3,
    icon: 'lock',
    tools: ['generador-de-contrasenas', 'proteger-pdf'],
    sections: [
      {
        h2: 'Qué hace segura a una contraseña',
        body: [
          'Lo que más importa es el **largo** y que sea **al azar**: una contraseña de 16 caracteres mezclados tarda muchísimo más en adivinarse que una de 8, y una palabra del diccionario con un número al final («Colombia2026») se descubre casi al instante. La segunda regla es no repetirla: si un sitio sufre una filtración, todas las cuentas con la misma contraseña quedan expuestas.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Generador de contraseñas](/generador-de-contrasenas). Ya verás una contraseña creada al azar, con su **Fuerza** en una barra de color.',
          'Ajusta el **Largo** con la barra (de 6 a 128 caracteres) y elige qué incluir: **Minúsculas**, **Mayúsculas**, **Números** y **Símbolos**. Marca **Evitar caracteres que se confunden** si vas a copiarla a mano, como en la imagen: así no aparecen la I, la l, el 1, la O ni el 0.',
          'Pulsa **Copiar** y pégala en el sitio. Si no te gusta, **Generar otra** crea una nueva al instante.',
          { tip: 'Si un sitio no acepta ciertos símbolos, escríbelos en **Excluir caracteres** y no aparecerán.' },
        ],
      },
      {
        h2: 'Una frase fácil de recordar',
        body: [
          'Para la contraseña que tienes que escribir de memoria (la del computador, la del gestor de contraseñas), elige **Frase fácil de recordar**. Se arma con palabras al azar de una lista de más de mil, en español o en inglés, separadas por un guion, un punto, un guion bajo, un espacio o una coma. Puedes poner mayúscula inicial y agregar un número.',
          'Cuatro o cinco palabras al azar son más seguras que una contraseña corta llena de símbolos, y mucho más fáciles de recordar.',
        ],
      },
      {
        h2: 'Dónde guardarla',
        body: [
          'Usa una contraseña distinta para cada sitio y guárdala en un gestor de contraseñas (el de tu navegador o uno como Bitwarden). Para proteger un documento, [Proteger PDF](/proteger-pdf) le pone una contraseña que puedes crear aquí.',
          'Las contraseñas se generan en tu navegador con su generador criptográfico: no se guardan ni se envían a ningún servidor, ni siquiera a DocuSmart.',
        ],
      },
    ],
    steps: [
      { name: 'Abre el generador', text: 'Entra a docusmart.online/generador-de-contrasenas.' },
      { name: 'Elige largo y caracteres', text: 'Mínimo 16 caracteres, con mayúsculas, números y símbolos.' },
      { name: 'Revisa la fuerza', text: 'Busca que la barra diga fuerte o muy fuerte.' },
      { name: 'Cópiala y guárdala', text: 'Pégala en el sitio y guárdala en tu gestor de contraseñas.' },
    ],
    faq: [
      ['¿DocuSmart puede ver la contraseña que creo?', 'No. Se crea en tu navegador y no se guarda ni se envía a ningún lado.'],
      ['¿De qué largo debe ser?', 'Al menos 16 caracteres para cuentas importantes como el correo o el banco. Si es una frase, cuatro o cinco palabras.'],
      ['¿Es mejor una frase o una contraseña al azar?', 'Las dos son seguras si son largas. La frase es más fácil de recordar; la contraseña al azar es mejor para guardarla en un gestor.'],
    ],
  },
]
