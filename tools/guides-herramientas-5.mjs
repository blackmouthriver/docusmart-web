// Guías ilustradas por herramienta (W-101), lote 5: comprimir y recortar imágenes, Word y Excel a
// PDF, llenar formularios PDF, sacar las imágenes de un PDF, leer códigos QR y descomprimir
// archivos. Mismo formato que tools/guides.mjs. Se publican primero en español; cada idioma las
// suma al traducirlas.

const UPDATED = '2026-12-03'

export const TOOL_GUIDES_5 = [
  {
    slug: 'reducir-el-peso-de-una-foto',
    updated: UPDATED,
    title: 'Cómo reducir el peso de una foto o imagen, gratis y sin subirla | DocuSmart',
    description:
      'Baja el peso de tus fotos JPG, PNG, WebP o HEIC para correo, WhatsApp o un formulario que pide menos de 200 KB. Gratis, por lotes y sin subirlas a ningún servidor.',
    h1: 'Cómo reducir el peso de una foto',
    lead: 'Una foto de celular puede pesar 4 o 5 MB: demasiado para un correo, una página web o el portal que solo acepta archivos de 200 KB. Aquí la dejas liviana sin que se note la diferencia.',
    minutes: 3,
    icon: 'compress',
    tools: ['comprimir-imagen', 'redimensionar-imagen', 'imagen-a-webp'],
    sections: [
      {
        h2: 'Para qué sirve',
        body: [
          'Las fotos livianas se envían más rápido, ocupan menos espacio en el celular y hacen que una página web cargue antes. Además, muchos trámites en línea ponen un límite de peso para la foto o el documento escaneado, y si te pasas el sistema no te deja continuar.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Comprimir imagen](/comprimir-imagen) y toca para elegir una o varias imágenes: JPG, PNG, WebP, HEIC, GIF o BMP. Puedes agregar más después; cada una aparece en la lista con su peso.',
          'Elige el **Nivel de compresión**, el **Formato** y, si te piden un peso concreto, el **Tamaño máximo**, como en la imagen. Luego pulsa **Comprimir** (con varias fotos, el botón dice cuántas son).',
          'Verás la foto antes y después, y cuánto bajó: por ejemplo, «De 3,8 MB a 420 KB (89 % menos)». Descarga cada imagen con su botón o, si son varias, todas juntas en un ZIP.',
        ],
      },
      {
        h2: 'Qué nivel elegir',
        body: [
          { ul: [
            '**Ligera**: casi sin diferencia visible; conserva el tamaño original de la foto.',
            '**Recomendada**: buen equilibrio; deja la foto en hasta 2560 px de lado, ideal para enviar o publicar.',
            '**Máxima**: lo más liviano; hasta 1600 px de lado, para correo o WhatsApp.',
            '**Personalizada**: tú eliges la **Calidad** con una barra, de 10 % a 100 %.',
          ] },
          'Si una foto ya estaba optimizada y no se puede reducir más, DocuSmart te devuelve la original en lugar de una copia que pese lo mismo o más.',
        ],
      },
      {
        h2: 'Cuando te piden un peso exacto',
        body: [
          'En **Tamaño máximo** elige 50 KB, 100 KB, 200 KB, 500 KB o 1 MB, o **Otro** para escribir el número de KB que te piden. DocuSmart baja primero la calidad y, si no alcanza, también el tamaño de la imagen hasta que entre. Si una foto no puede llegar a ese peso sin dañarse demasiado, te avisa cuál es para que pruebes con un límite mayor.',
          'En **Formato**, **Igual que la original** mantiene cada imagen en su formato: un PNG sigue siendo PNG, así que conserva el fondo transparente. **JPG** es el que más se acepta en formularios, y **WebP** pesa todavía menos y sirve para páginas web.',
          { tip: 'Si lo que necesitas es una medida en píxeles (por ejemplo, 1080 de ancho), usa primero [Redimensionar imagen](/redimensionar-imagen) y después comprímela.' },
        ],
      },
      {
        h2: 'Tus fotos no salen de tu equipo',
        body: [
          'La compresión se hace dentro de tu navegador: las fotos no se suben a ningún servidor. Además, al comprimir se quitan los datos ocultos de la foto (EXIF), como la ubicación GPS, que no hace falta enviar a nadie.',
        ],
      },
    ],
    steps: [
      { name: 'Elige las fotos', text: 'Entra a docusmart.online/comprimir-imagen y elige una o varias imágenes.' },
      { name: 'Escoge el nivel', text: 'Ligera, Recomendada, Máxima o Personalizada y, si te lo piden, un tamaño máximo.' },
      { name: 'Comprime', text: 'Pulsa Comprimir y compara el antes y el después.' },
      { name: 'Descarga', text: 'Descarga cada imagen o todas juntas en un ZIP.' },
    ],
    faq: [
      ['¿Cuánto baja el peso?', 'Depende de la foto. Con el nivel Recomendada, una foto de celular suele bajar entre 60 % y 90 %.'],
      ['¿Se nota la diferencia?', 'Con los niveles Ligera y Recomendada, a simple vista casi no. El nivel Máxima también reduce las medidas, a 1600 px de lado.'],
      ['¿Puedo comprimir varias fotos a la vez?', 'Sí. Elígelas todas: se comprimen con las mismas opciones y las descargas juntas en un ZIP.'],
    ],
  },
  {
    slug: 'recortar-una-foto',
    updated: UPDATED,
    title: 'Cómo recortar una foto en cuadrado, 16:9 o a mano, gratis | DocuSmart',
    description:
      'Recorta una foto a 1:1 para tu perfil, a 16:9 para una portada o a mano alzada, arrastrando el recuadro. Gratis, sin perder calidad y sin subir la foto a internet.',
    h1: 'Cómo recortar una foto',
    lead: 'Quitar lo que sobra en los bordes, dejar una foto cuadrada para tu perfil o ajustarla a la medida de una portada: con Recortar imagen eliges el recuadro y te quedas solo con esa parte.',
    minutes: 3,
    icon: 'crop',
    tools: ['recortar-imagen', 'redimensionar-imagen', 'comprimir-imagen'],
    sections: [
      {
        h2: 'Para qué sirve',
        body: [
          'Una foto rara vez sale con el encuadre perfecto: queda un pedazo de mesa, un dedo en la esquina o demasiado cielo. Y muchas plataformas piden una forma concreta, como la foto de perfil cuadrada o la portada alargada. Recortar te deja elegir exactamente qué parte se ve, y de paso la foto queda más liviana, porque tiene menos píxeles.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Recortar imagen](/recortar-imagen) y toca para elegir una imagen. Verás su nombre y sus medidas en píxeles, y encima de la foto, un recuadro.',
          'Escoge una **Proporción** o deja **Libre**, y ajusta el recuadro arrastrando sus bordes, sus esquinas o el recuadro entero, como en la imagen. Debajo verás el tamaño que tendrá el resultado en píxeles. Si te equivocas, **Restablecer** vuelve a centrar el recuadro.',
          'Pulsa **Recortar imagen**. Compara la foto antes y después y descárgala.',
        ],
      },
      {
        h2: 'Qué proporción usar',
        body: [
          { ul: [
            '**1:1** (cuadrada): fotos de perfil en WhatsApp, Instagram y la mayoría de redes.',
            '**16:9**: portadas, miniaturas de video y pantallas anchas. **9:16** es lo mismo pero vertical, para historias.',
            '**4:3** y **3:4**: las de las fotos impresas y muchas cámaras.',
            '**Libre**: el recuadro toma la forma que quieras, para quitar solo un borde.',
          ] },
          'Con una proporción fija, al mover un borde el otro se ajusta solo para que la forma no cambie. Así no tienes que calcular nada: solo mueves el recuadro hasta que lo importante quede adentro, por ejemplo tu cara en el centro de la foto de perfil.',
          { tip: 'Si después necesitas una medida exacta, como 1080 × 1080 px, recorta primero en 1:1 y luego usa [Redimensionar imagen](/redimensionar-imagen).' },
        ],
      },
      {
        h2: 'No pierde calidad',
        body: [
          'Al recortar solo se quita la parte de afuera del recuadro: lo que conservas mantiene su resolución, sin volver a comprimirse de más. Si el archivo te queda pesado, puedes bajarle el peso después con [Comprimir imagen](/comprimir-imagen).',
        ],
      },
      {
        h2: 'Tu foto no sale de tu equipo',
        body: [
          'Todo se hace en tu navegador: la foto no se sube a ningún servidor. Además se quitan los datos ocultos de la foto (EXIF), como la ubicación GPS.',
        ],
      },
    ],
    steps: [
      { name: 'Elige la foto', text: 'Entra a docusmart.online/recortar-imagen y elige la imagen.' },
      { name: 'Escoge la proporción', text: 'Libre, 1:1, 16:9 u otra.' },
      { name: 'Ajusta el recuadro', text: 'Arrastra los bordes, las esquinas o el recuadro entero.' },
      { name: 'Recorta', text: 'Pulsa Recortar imagen y descarga el resultado.' },
    ],
    faq: [
      ['¿Qué proporción uso para una foto de perfil?', '1:1, la cuadrada. Para portadas y videos, 16:9; para historias, 9:16.'],
      ['¿Pierde calidad al recortar?', 'No: solo se quita la parte de afuera del recuadro y lo demás conserva su resolución.'],
      ['¿Puedo recortar varias fotos a la vez?', 'No: el recorte se hace foto por foto, porque cada una necesita su propio recuadro.'],
    ],
  },
  {
    slug: 'convertir-un-word-a-pdf',
    updated: UPDATED,
    title: 'Cómo convertir un Word a PDF gratis, sin Office ni registro | DocuSmart',
    description:
      'Pasa un documento de Word (.docx) a PDF con sus títulos, tablas, imágenes y números de página, desde el celular o el computador. Gratis y sin subir el archivo.',
    h1: 'Cómo convertir un Word a PDF',
    lead: 'El PDF se ve igual en cualquier equipo y nadie lo cambia por accidente. Por eso es el formato que piden para hojas de vida, trabajos y trámites. Aquí conviertes tu Word sin tener Office instalado.',
    minutes: 3,
    icon: 'file',
    tools: ['word-a-pdf', 'pdf-a-word', 'comprimir-pdf'],
    sections: [
      {
        h2: 'Para qué sirve',
        body: [
          'Un documento de Word puede verse distinto según el programa, la versión o las fuentes del equipo que lo abre: se corren las tablas, cambian los saltos de página. Un PDF queda fijo. Conviértelo antes de enviar una hoja de vida, entregar un trabajo o subir un documento a un portal.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Word a PDF](/word-a-pdf) y toca para seleccionar un documento de Word (.docx), o arrástralo a la página. Aparece en la lista con su nombre y su peso.',
          'Pulsa **Convertir**. En unos segundos verás **Así quedó tu PDF**, con la vista previa del resultado junto al documento original, como en la imagen.',
          'Revisa las páginas, cambia el nombre si quieres y pulsa **Descargar**, o envíalo directo con **Compartir**, **Google Drive** o **Dropbox**.',
        ],
      },
      {
        h2: 'Qué se conserva',
        body: [
          { ul: [
            '**Página**: el tamaño, los márgenes, el encabezado y el pie con el número de página.',
            '**Texto**: los títulos, los colores, el resaltado, las sangrías y el interlineado.',
            '**Listas y tablas**: las viñetas y la numeración, y las tablas con sus anchos, celdas combinadas y fondos.',
            '**Imágenes**: con su tamaño.',
          ] },
          'El texto usa fuentes libres con las mismas medidas que Calibri y Times New Roman, así que las líneas y las páginas cortan casi en el mismo lugar. Los gráficos, el SmartArt y las imágenes que flotan alrededor del texto pueden quedar distintos: revisa esas páginas en la vista previa.',
          { tip: 'Solo funciona con .docx (Word 2007 en adelante). Si tu archivo es un .doc antiguo, ábrelo en Word y guárdalo como .docx.' },
        ],
      },
      {
        h2: 'Y al revés',
        body: [
          'Si tienes un PDF y necesitas editarlo en Word, usa [PDF a Word](/pdf-a-word). Y si el PDF que te quedó pesa demasiado para un correo o un portal, bájale el peso con [Comprimir PDF](/comprimir-pdf).',
        ],
      },
      {
        h2: 'Tu documento no sale de tu equipo',
        body: [
          'La conversión se hace dentro de tu navegador: el documento no se sube a ningún servidor. Eso importa con lo que se convierte a PDF casi siempre, como contratos, hojas de vida o trabajos sin entregar.',
        ],
      },
    ],
    steps: [
      { name: 'Elige el Word', text: 'Entra a docusmart.online/word-a-pdf y elige el documento .docx.' },
      { name: 'Convierte', text: 'Pulsa Convertir.' },
      { name: 'Revisa', text: 'Mira la vista previa del PDF junto al original.' },
      { name: 'Descarga', text: 'Descarga el PDF o compártelo.' },
    ],
    faq: [
      ['¿Queda igual que en Word?', 'Muy parecido: conserva márgenes, encabezados, tablas, listas e imágenes. Los gráficos, el SmartArt y las imágenes flotantes pueden quedar distintos.'],
      ['¿Sirve con archivos .doc?', 'No: solo .docx. Abre el .doc en Word y guárdalo como .docx.'],
      ['¿Necesito tener Office?', 'No. La conversión la hace DocuSmart en tu navegador, en el celular o en el computador.'],
    ],
  },
  {
    slug: 'convertir-un-excel-a-pdf',
    updated: UPDATED,
    title: 'Cómo convertir un Excel a PDF con cada hoja como tabla, gratis | DocuSmart',
    description:
      'Pasa un libro de Excel (.xlsx) a PDF: cada hoja queda como una tabla con su encabezado en cada página. Gratis, sin instalar nada y sin subir el archivo.',
    h1: 'Cómo convertir un Excel a PDF',
    lead: 'Para enviar una cotización, un inventario o un reporte que nadie debe modificar, lo mejor es un PDF. Aquí conviertes tu libro de Excel y cada hoja queda como una tabla fácil de leer e imprimir.',
    minutes: 3,
    icon: 'chart',
    tools: ['excel-a-pdf', 'pdf-a-excel', 'excel-a-csv'],
    sections: [
      {
        h2: 'Para qué sirve',
        body: [
          'Una hoja de cálculo se puede modificar sin querer, y al abrirla en otro programa las columnas a veces no caben o se corta la impresión. En PDF los números quedan fijos y se ven igual en cualquier equipo, ideal para mandar una cotización, una lista de precios o un reporte.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Excel a PDF](/excel-a-pdf) y toca para seleccionar un libro de Excel (.xlsx), o arrástralo a la página.',
          'Pulsa **Convertir**. En unos segundos verás **Así quedó tu PDF**, con la vista previa junto al archivo original, como en la imagen.',
          'Revisa las páginas, cambia el nombre si quieres y pulsa **Descargar**, o envíalo directo con **Compartir**, **Google Drive** o **Dropbox**.',
        ],
      },
      {
        h2: 'Cómo queda cada hoja',
        body: [
          { ul: [
            '**Una tabla por hoja**: cada hoja del libro queda como una tabla en el PDF.',
            '**Encabezado en cada página**: si la tabla ocupa varias páginas, la fila de títulos se repite arriba, para que no tengas que volver atrás a ver qué era cada columna.',
            '**Hojas anchas**: con más de 6 columnas el PDF usa la página horizontal, y con más de 10, una letra más pequeña, para que todo quepa.',
            '**Números**: se guardan los valores (los resultados de las fórmulas), con los números alineados a la derecha.',
          ] },
          'Los colores, los bordes y los gráficos de Excel no se incluyen: el PDF muestra los datos en una tabla limpia.',
          { tip: 'Si una hoja tiene muchísimas columnas, pasa primero a otra hoja solo las que necesitas mostrar. El PDF se leerá mucho mejor.' },
        ],
      },
      {
        h2: 'Otras conversiones de Excel',
        body: [
          'Si tienes la tabla en un PDF y la necesitas en Excel para sumar o filtrar, usa [PDF a Excel](/pdf-a-excel). Y si un programa o una plataforma te pide los datos en CSV, usa [Excel a CSV](/excel-a-csv).',
        ],
      },
      {
        h2: 'Tus datos no salen de tu equipo',
        body: [
          'La conversión se hace dentro de tu navegador: el libro no se sube a ningún servidor. Eso importa con lo que suele haber en una hoja de cálculo, como precios, nóminas o datos de clientes.',
        ],
      },
    ],
    steps: [
      { name: 'Elige el Excel', text: 'Entra a docusmart.online/excel-a-pdf y elige el libro .xlsx.' },
      { name: 'Convierte', text: 'Pulsa Convertir.' },
      { name: 'Revisa', text: 'Mira cómo quedó cada hoja en la vista previa.' },
      { name: 'Descarga', text: 'Descarga el PDF o compártelo.' },
    ],
    faq: [
      ['¿Qué pasa si la hoja es muy ancha?', 'Con más de 6 columnas el PDF usa página horizontal, y con más de 10 una letra más pequeña.'],
      ['¿Se conservan las fórmulas?', 'Se conservan sus resultados. Los colores, los bordes y los gráficos no se incluyen.'],
      ['¿Sirve con archivos .xls antiguos?', 'No: solo .xlsx. Abre el archivo en Excel y guárdalo como .xlsx.'],
    ],
  },
  {
    slug: 'llenar-un-formulario-pdf',
    updated: UPDATED,
    title: 'Cómo llenar un formulario PDF sin imprimirlo, gratis | DocuSmart',
    description:
      'Llena los campos de un formulario PDF desde el celular o el computador, guarda tus respuestas y aplánalo para enviarlo. Gratis y sin subir tus datos a internet.',
    h1: 'Cómo llenar un formulario PDF sin imprimirlo',
    lead: 'Solicitudes, inscripciones, actualizaciones de datos: muchos formularios llegan en PDF con casillas para escribir. Aquí los llenas en pantalla, sin imprimir ni escanear, y los dejas listos para enviar.',
    minutes: 4,
    icon: 'edit',
    tools: ['llenar-formulario-pdf', 'firmar-pdf', 'editar-pdf'],
    sections: [
      {
        h2: 'Para qué sirve',
        body: [
          'Imprimir un formulario, llenarlo a mano y escanearlo toma tiempo y la letra a veces no se entiende. Si el PDF tiene campos rellenables, puedes escribir las respuestas directamente, revisar que no falte nada y enviarlo en minutos.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Llenar formulario PDF](/llenar-formulario-pdf) y toca para seleccionar el formulario PDF. DocuSmart encuentra sus campos, te dice cuántos tiene y los marca sobre la página.',
          'Escribe tus respuestas en la lista de campos, ordenada por página, como en la imagen. Al tocar un recuadro de la página se abre su campo, y al revés. Los obligatorios llevan un asterisco y abajo ves cuántos campos ya tienen respuesta.',
          'Si lo vas a enviar, marca **Aplanar el formulario** y pulsa **Llenar formulario**. Verás **Así quedó tu formulario**: revísalo y descárgalo.',
          { tip: 'Si falta algún campo obligatorio, DocuSmart te dice cuáles antes de que lo envíes incompleto.' },
        ],
      },
      {
        h2: 'Qué campos se pueden llenar',
        body: [
          { ul: [
            '**Cuadros de texto**: nombres, direcciones, fechas. Si el campo tiene un límite de letras, verás cuántas llevas.',
            '**Casillas**: para marcar o desmarcar.',
            '**Opciones**: eliges una entre varias; con **Quitar la selección** la dejas en blanco otra vez.',
            '**Listas desplegables**: aparece **— Elige una opción —** hasta que escojas.',
          ] },
          'Funciona con los formularios PDF con campos rellenables (AcroForm), que son la gran mayoría. Si el PDF no tiene campos, DocuSmart te lo dice y puedes crearlos tú con **Crear campos**, o escribir encima con [Editar PDF](/editar-pdf).',
        ],
      },
      {
        h2: 'Aplanar, guardar y volver a llenar',
        body: [
          '**Aplanar** convierte las respuestas en parte fija del documento: se ven igual en cualquier lector y ya no se pueden cambiar. Es lo recomendado para enviarlo. Si no lo aplanas, el formulario sigue siendo editable y lo puedes completar después aquí o en cualquier lector de PDF.',
          'Con **Guardar respuestas** descargas un archivo con lo que escribiste, y con **Cargar respuestas** lo vuelves a poner en el mismo formulario. Sirve para los formularios que llenas cada mes o cada semestre. Si además hay que firmarlo, hazlo después con [Firmar PDF](/firmar-pdf).',
        ],
      },
      {
        h2: 'Tus datos no salen de tu equipo',
        body: [
          'El formulario y tus respuestas se procesan dentro de tu navegador; nada se sube a un servidor. Eso importa, porque un formulario suele pedir tu número de documento, tu dirección o tus datos de salud.',
        ],
      },
    ],
    steps: [
      { name: 'Abre el formulario', text: 'Entra a docusmart.online/llenar-formulario-pdf y elige el PDF.' },
      { name: 'Escribe tus respuestas', text: 'Llena cada campo; los obligatorios llevan asterisco.' },
      { name: 'Aplánalo', text: 'Marca Aplanar el formulario si lo vas a enviar.' },
      { name: 'Guárdalo', text: 'Pulsa Llenar formulario y descarga el PDF.' },
    ],
    faq: [
      ['¿Qué significa aplanar?', 'Que las respuestas quedan fijas en el documento y ya no se pueden cambiar. Sin aplanar, el formulario sigue siendo editable.'],
      ['¿Qué hago si el PDF no tiene campos?', 'Puedes crearlos tú con Crear campos, o escribir encima con Editar PDF.'],
      ['¿Puedo seguir llenándolo después?', 'Sí, si no lo aplanas. También puedes guardar tus respuestas en un archivo y cargarlas otra vez.'],
    ],
  },
  {
    slug: 'sacar-las-imagenes-de-un-pdf',
    updated: UPDATED,
    title: 'Cómo sacar las imágenes de un PDF en su calidad original | DocuSmart',
    description:
      'Extrae las fotos, logos y gráficos que trae un PDF, cada uno por separado y sin perder calidad. Elige cuáles quieres y descárgalos en un ZIP. Gratis y sin subir nada.',
    h1: 'Cómo sacar las imágenes de un PDF',
    lead: 'La foto de un producto en un catálogo, el logo de un documento, un plano dentro de un informe: con Extraer imágenes los sacas tal como están en el PDF, sin capturas de pantalla borrosas.',
    minutes: 3,
    icon: 'images',
    tools: ['extraer-imagenes-pdf', 'pdf-a-jpg', 'comprimir-imagen'],
    sections: [
      {
        h2: 'Para qué sirve',
        body: [
          'Una captura de pantalla pierde resolución y se lleva lo que hay alrededor. Extraer la imagen te da el archivo original que se puso dentro del PDF, con su tamaño real, listo para usar en una presentación, una página web o una publicación. Y si el PDF trae muchas fotos, las sacas todas de una vez en lugar de capturarlas una por una.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Extraer imágenes de un PDF](/extraer-imagenes-pdf) y toca para seleccionar un PDF. Verás una vista previa de sus páginas.',
          'Pulsa **Buscar imágenes**. Aparecen todas las fotos y gráficos que contiene, cada uno con la página de donde sale, sus medidas, su formato y su peso, como en la imagen.',
          'Toca las que quieras para elegirlas, o usa **Seleccionar todas**. Descárgalas una por una con su botón o todas las elegidas juntas en un ZIP.',
        ],
      },
      {
        h2: 'Calidad y adornos',
        body: [
          { ul: [
            '**Fotos JPEG**: salen idénticas a las originales, copiadas tal cual.',
            '**Las demás**: se guardan como PNG, que no pierde calidad.',
            '**Imágenes pequeñas**: viene marcada la opción de omitir íconos, viñetas y adornos de menos de 40 px, para que no llenen la lista. Desmárcala si buscas justo un ícono.',
          ] },
          'Si alguna imagen usa un formato poco común que el navegador no puede convertir (JPEG 2000, fax o JBIG2), DocuSmart te avisa cuántas son. Encima de los resultados también te dice cuántas imágenes se guardarán en el ZIP.',
          { tip: '¿No aparece nada? Si el PDF es un documento escaneado, cada página es una sola imagen grande: para eso usa [PDF a JPG](/pdf-a-jpg).' },
        ],
      },
      {
        h2: '¿Solo las fotos o la página entera?',
        body: [
          'Extraer imágenes saca solo lo que hay dentro, sin el texto. Si quieres la página completa como imagen, con su diseño, usa [PDF a JPG](/pdf-a-jpg). Y si las fotos que sacaste pesan mucho, bájales el peso con [Comprimir imagen](/comprimir-imagen).',
        ],
      },
      {
        h2: 'Tu PDF no sale de tu equipo',
        body: [
          'Todo se hace dentro de tu navegador: el PDF no se sube a ningún servidor. Respeta los derechos de autor: usa las imágenes de documentos tuyos o que tengas permiso de usar.',
        ],
      },
    ],
    steps: [
      { name: 'Elige el PDF', text: 'Entra a docusmart.online/extraer-imagenes-pdf y elige el archivo.' },
      { name: 'Busca las imágenes', text: 'Pulsa Buscar imágenes.' },
      { name: 'Elige las que quieres', text: 'Tócalas o usa Seleccionar todas.' },
      { name: 'Descárgalas', text: 'Una por una o todas juntas en un ZIP.' },
    ],
    faq: [
      ['¿Pierden calidad las imágenes?', 'No. Las fotos JPEG salen idénticas a las originales y las demás se guardan como PNG, que no pierde calidad.'],
      ['¿Por qué no aparece nada en un PDF escaneado?', 'Porque cada página escaneada es una sola imagen. Para eso usa PDF a JPG.'],
      ['¿Qué diferencia hay con PDF a JPG?', 'PDF a JPG convierte cada página completa en una imagen; Extraer imágenes saca solo las fotos y gráficos que hay dentro.'],
    ],
  },
  {
    slug: 'leer-un-codigo-qr',
    updated: UPDATED,
    title: 'Cómo leer un código QR con la cámara o desde una foto | DocuSmart',
    description:
      'Lee un código QR con la cámara del celular o del computador, o desde una foto, una captura o un PDF. Te muestra a dónde lleva antes de abrirlo. Gratis y sin app.',
    h1: 'Cómo leer un código QR',
    lead: 'Un QR en un afiche, en la mesa de un restaurante o en una captura que te mandaron por chat: aquí lo lees desde el navegador, sin instalar una aplicación, y ves qué contiene antes de abrir nada.',
    minutes: 3,
    icon: 'qr',
    tools: ['leer-codigo-qr', 'crear-codigo-qr'],
    sections: [
      {
        h2: 'Para qué sirve',
        body: [
          'No todos los celulares leen QR desde la cámara, y un computador casi nunca. Además, muchas veces el código no está frente a ti sino en una foto, una captura de pantalla o un PDF. Con Leer código QR lo lees en cualquiera de esos casos.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Leer código QR](/leer-codigo-qr). Con **Cámara**, pulsa **Abrir cámara** y apunta al código; la primera vez el navegador te pide permiso para usarla. Con **Desde imagen**, pulsa **Elegir imagen o PDF** y escoge la foto, la captura o el documento.',
          'El código se lee solo. Verás qué tipo de dato es (**URL**, **Texto**, **Wi-Fi**, **Contacto**, **Correo**, **Teléfono** y otros) y su contenido, como en la imagen.',
          'Usa el botón que corresponda: **Abrir enlace**, **Copiar**, **Copiar contraseña** de una red Wi-Fi o **Guardar contacto (.vcf)**. Para leer otro, pulsa **Leer otro QR**.',
          { tip: 'También puedes pegar una captura con un QR (Ctrl+V) sin guardarla antes como archivo.' },
        ],
      },
      {
        h2: 'Antes de abrir un enlace',
        body: [
          'Un QR puede llevar a cualquier página, así que DocuSmart nunca la abre solo. Primero te muestra **Este enlace lleva a:** con el nombre del sitio, para que compruebes que es el que esperas, y te advierte si el enlace no está cifrado (http) o si el dominio usa letras de otros alfabetos que pueden imitar a otro sitio.',
          { ul: [
            'Desconfía de los QR pegados encima de otros en lugares públicos.',
            'No escribas contraseñas ni datos de pago en una página a la que llegaste por un QR si no estás seguro de que es la correcta.',
          ] },
        ],
      },
      {
        h2: 'Wi-Fi, contactos y QR protegidos',
        body: [
          'Con un QR de **Wi-Fi** ves el nombre de la red y puedes copiar la contraseña; el navegador no puede conectarse por ti, así que la pegas en los ajustes de Wi-Fi. Si el código fue creado con DocuSmart y tiene contraseña, te la pide para mostrar el contenido. Para hacer tus propios códigos, usa [Crear código QR](/crear-codigo-qr).',
        ],
      },
      {
        h2: 'La imagen no sale de tu equipo',
        body: [
          'El código se lee dentro de tu navegador: ni la imagen de la cámara ni tus fotos se envían a ningún servidor. Los QR que lees quedan en el historial, que se guarda solo en este navegador.',
        ],
      },
    ],
    steps: [
      { name: 'Abre el lector', text: 'Entra a docusmart.online/leer-codigo-qr.' },
      { name: 'Elige el origen', text: 'Cámara para apuntar al código o Desde imagen para una foto, una captura o un PDF.' },
      { name: 'Revisa el contenido', text: 'Mira el tipo de dato y, si es un enlace, a qué sitio lleva.' },
      { name: 'Úsalo', text: 'Abre el enlace, copia el texto o guarda el contacto.' },
    ],
    faq: [
      ['¿Necesito instalar una aplicación?', 'No. Funciona en el navegador del celular o del computador.'],
      ['¿Puedo leer un QR que está en una foto o en un PDF?', 'Sí. Elige Desde imagen y escoge la foto, la captura o el PDF, o pega la captura con Ctrl+V.'],
      ['¿Es seguro abrir el enlace de un QR?', 'Antes de abrirlo te mostramos a qué sitio lleva. Desconfía de los que te piden datos o pagos.'],
    ],
  },
  {
    slug: 'abrir-un-archivo-rar-o-zip',
    updated: UPDATED,
    title: 'Cómo abrir un archivo RAR, ZIP o 7Z sin instalar programas | DocuSmart',
    description:
      'Descomprime archivos RAR, ZIP, 7Z, TAR o GZ desde el navegador, también con contraseña. Elige qué sacar y descárgalo. Gratis, sin instalar nada y sin subirlos.',
    h1: 'Cómo abrir un archivo RAR o ZIP',
    lead: 'Te mandaron un RAR o un ZIP y tu celular o el computador del trabajo no lo abre. Aquí lo descomprimes en el navegador, ves qué trae y sacas solo lo que necesitas.',
    minutes: 3,
    icon: 'archive',
    tools: ['descomprimir-archivos', 'comprimir-archivos'],
    sections: [
      {
        h2: 'Para qué sirve',
        body: [
          'Los archivos comprimidos juntan muchos documentos en uno solo, pero para usarlos hay que abrirlos. En un celular o en un computador donde no puedes instalar programas, eso suele ser un problema, sobre todo con RAR y 7Z.',
        ],
      },
      {
        h2: 'Paso a paso',
        body: [
          'Abre [Descomprimir archivos](/descomprimir-archivos) y toca para abrir un comprimido: ZIP, RAR, 7Z, TAR, GZ, ISO, CAB y más. Si está dividido en varias partes (.001, .002…), elígelas todas a la vez.',
          'Verás la lista de archivos que contiene, con su peso, como en la imagen. Vienen todos elegidos: quita la marca de los que no quieras, o usa **Todos** y **Ninguno**.',
          'Pulsa **Extraer archivos** (o **Extraer 3 elegidos**, si no los quieres todos). Descarga cada archivo con su botón o todos juntos en un ZIP, con sus carpetas. Los PDF, las imágenes y los textos los puedes ver antes con el ícono del ojo.',
        ],
      },
      {
        h2: 'Si tiene contraseña',
        body: [
          'Si el archivo está protegido, DocuSmart te avisa con **Este archivo tiene contraseña** y te pide la **Contraseña** antes de extraerlo. En los 7Z que también ocultan los nombres de los archivos, te la pide primero para poder mostrarte la lista.',
          { tip: 'Si la contraseña no es correcta, te lo dice y puedes volver a escribirla. Revisa mayúsculas y minúsculas: cuentan.' },
        ],
      },
      {
        h2: 'Qué formatos abre',
        body: [
          { ul: [
            '**ZIP**: el más común; también lo abren Windows y los celulares.',
            '**RAR** (incluido RAR5) y **7Z**: los que normalmente necesitan WinRAR o 7-Zip.',
            '**TAR**, **GZ**, **BZ2**, **XZ** y **TAR.GZ**: frecuentes en descargas de programas y copias de seguridad.',
          ] },
          'El motor es 7-Zip, el mismo de la aplicación de escritorio. Si es muy grande, ten en cuenta que todo se procesa en la memoria del navegador. Para hacer el camino inverso y juntar archivos en un ZIP, usa [Comprimir archivos](/comprimir-archivos).',
        ],
      },
      {
        h2: 'Tus archivos no salen de tu equipo',
        body: [
          'Todo se descomprime dentro de tu navegador: el archivo no se sube a ningún servidor. Ábrelo solo si sabes de dónde viene: un comprimido puede traer programas, y eso no cambia por abrirlo aquí.',
        ],
      },
    ],
    steps: [
      { name: 'Elige el archivo', text: 'Entra a docusmart.online/descomprimir-archivos y elige el RAR, ZIP o 7Z.' },
      { name: 'Escribe la contraseña', text: 'Solo si el archivo la tiene.' },
      { name: 'Elige qué sacar', text: 'Deja marcados los archivos que quieres.' },
      { name: 'Extrae', text: 'Pulsa Extraer archivos y descárgalos.' },
    ],
    faq: [
      ['¿Qué formatos puedo abrir?', 'RAR (incluido RAR5), ZIP, 7Z, TAR, GZ, BZ2, XZ y TAR.GZ, entre otros.'],
      ['¿Funciona con archivos con contraseña?', 'Sí, si conoces la contraseña.'],
      ['¿Puedo crear un RAR?', 'No: el formato RAR es propietario. Para crear uno nuevo usa ZIP o 7Z en Comprimir archivos.'],
    ],
  },
]
