// Guías de trámites (W-176, W-118): solo en español, enlazadas desde /tramites. Mismo formato que tools/guides.mjs.
// Textos aprobados por el usuario el 2026-12-09. El peso máximo de SECOP II no se afirma como norma: el único
// dato encontrado (50 MB por documento) viene de un material de formación de Colombia Compra Eficiente.

const UPDATED = '2026-12-09'

export const TRAMITE_GUIDES = [
  {
    slug: 'preparar-un-pdf-para-secop-ii',
    updated: UPDATED,
    title: 'Cómo preparar un PDF para SECOP II | DocuSmart',
    description:
      'Une los soportes, deja el PDF por debajo del peso que acepta SECOP II y nómbralo sin caracteres especiales. Gratis y sin subir tus documentos.',
    h1: 'Cómo preparar un PDF para cargarlo en SECOP II',
    lead: 'Vas a presentar una oferta o cargar los documentos de un contrato en SECOP II y la plataforma rechaza el archivo. Casi siempre es por el peso, el formato o el nombre. Así lo dejas listo.',
    minutes: 4,
    icon: 'compress',
    tools: ['unir-pdf', 'comprimir-pdf', 'escanear-documento'],
    sections: [
      {
        h2: 'Qué revisa SECOP II al cargar un documento',
        body: [
          'SECOP II muestra un error cuando un documento no cumple sus condiciones. Las tres causas más comunes son:',
          { ul: [
            '**El peso:** cada documento tiene un peso máximo. En el material de formación de Colombia Compra Eficiente aparece 50 MB por documento, pero puede cambiar: revísalo en la ventana de cargue o en el pliego del proceso, que puede pedir otro.',
            '**El formato:** Colombia Compra recomienda cargar los documentos en PDF.',
            '**El nombre:** evita tildes, la ñ, los signos y los caracteres especiales en el nombre del archivo.',
          ] },
          { tip: 'Cada proceso puede fijar sus propias reglas en el pliego de condiciones. Si el pliego dice algo distinto de esta guía, sigue el pliego.' },
        ],
      },
      {
        h2: 'Paso 1: reúne los soportes en un solo PDF',
        body: [
          'Si te piden un solo documento con varios soportes, por ejemplo el RUT, la cédula y los certificados, ábrelos en [Unir PDF](/unir-pdf), ordénalos con las flechas en el orden que pide el pliego y pulsa **Unir**.',
          'Si algún soporte está en papel, primero pásalo a PDF con [Escanear documento](/escanear-documento): endereza la hoja y blanquea el papel para que se lea bien y pese menos.',
        ],
      },
      {
        h2: 'Paso 2: déjalo por debajo del peso máximo',
        body: [
          'Abre [Comprimir PDF](/comprimir-pdf), elige el archivo y, en **Tamaño máximo**, escoge un tamaño por debajo del límite que viste en SECOP II o en el pliego. DocuSmart prueba de menos a más compresión hasta que el archivo entra, y te dice con qué nivel lo logró.',
          { tip: 'Si el PDF tiene texto, como un formato o una propuesta, «Recomendada» comprime solo las fotos y deja el texto seleccionable. Los escaneos son los que más pesan y los que más se reducen.' },
        ],
      },
      {
        h2: 'Paso 3: ponle un nombre que SECOP II acepte',
        body: [
          'Antes de descargar el resultado puedes cambiarle el nombre. Usa letras sin tildes, números y guiones, por ejemplo **oferta-tecnica-proceso-123.pdf**.',
        ],
      },
      {
        h2: 'Tus documentos no salen de tu equipo',
        body: [
          'Todo se hace en tu navegador: tu cédula, el RUT y tu propuesta no se suben a ningún servidor. DocuSmart no ve ni guarda tus documentos. Así puedes preparar tu cédula y tus certificados sin dejar copias en ningún otro lado.',
        ],
      },
    ],
    steps: [
      { name: 'Une los soportes', text: 'En docusmart.online/unir-pdf, ordena los PDF como pide el pliego y únelos.' },
      { name: 'Comprime al peso máximo', text: 'En docusmart.online/comprimir-pdf, elige un tamaño máximo por debajo del límite de SECOP II.' },
      { name: 'Ponle un buen nombre', text: 'Sin tildes, ñ ni caracteres especiales.' },
      { name: 'Cárgalo en SECOP II', text: 'Súbelo en la sección de documentos del proceso o de la oferta.' },
    ],
    faq: [
      ['¿Cuánto puede pesar un documento en SECOP II?', 'En el material de formación de Colombia Compra Eficiente aparece 50 MB por documento. El límite puede cambiar y cada pliego puede pedir otro, así que confírmalo en la ventana de cargue de la plataforma.'],
      ['¿Y si no logro bajar el peso lo suficiente?', 'Si ni el nivel más fuerte alcanza, DocuSmart te avisa y te da el resultado más liviano. Puedes dividir el documento en partes con [Dividir PDF](/dividir-pdf) y cargarlas por separado, si el pliego lo permite.'],
      ['¿Mis documentos se suben a DocuSmart?', 'No. Todo se procesa en tu navegador y nada sale de tu equipo.'],
    ],
  },
  {
    slug: 'cedula-por-ambas-caras-en-una-hoja',
    updated: UPDATED,
    title: 'Cédula por ambas caras en una sola hoja | DocuSmart',
    description:
      'Escanea tu cédula por las dos caras y ponlas en una sola hoja carta o A4, a tamaño real y lista para imprimir o enviar. Gratis y sin subir tu documento.',
    h1: 'Cómo poner la cédula por ambas caras en una sola hoja',
    lead: 'Para muchos trámites te piden la cédula por ambas caras en una sola hoja. Con el celular o el computador puedes hacerlo en un par de minutos, sin fotocopiadora y sin subir tu documento a ningún lado.',
    minutes: 3,
    icon: 'camera',
    tools: ['escanear-documento', 'comprimir-pdf', 'unir-pdf'],
    sections: [
      {
        h2: 'Qué te van a pedir',
        body: [
          'Cuando una entidad, un banco o una empresa te pide la "cédula por ambas caras", casi siempre espera una hoja con la cara de adelante arriba y la de atrás abajo, del tamaño real del documento, como una fotocopia ampliada al 100 %. Así se lee bien y se puede imprimir sin que la cédula quede gigante o diminuta.',
          { tip: 'Si el trámite pide otra cosa, por ejemplo dos archivos separados o una cédula ampliada, sigue esa instrucción.' },
        ],
      },
      {
        h2: 'Paso 1: toma las fotos',
        body: [
          'Abre [Escanear documento](/escanear-documento) y pulsa **Tomar foto**, o **Elegir imágenes** si ya tienes las fotos. Primero la cara de adelante y después la de atrás.',
          'Pon la cédula sobre una superficie oscura y con buena luz, sin reflejos. DocuSmart encuentra los bordes y endereza la imagen; si no los encuentra bien, arrastra las esquinas hasta las puntas de la cédula y pulsa **Listo** en cada cara.',
          { tip: 'Si quedaron al revés, cámbialas de orden con las flechas: la primera página es la que va arriba en la hoja.' },
        ],
      },
      {
        h2: 'Paso 2: ponlas en una sola hoja',
        body: [
          'En **Tamaño de página** elige **Carta** o **A4**, la que use tu impresora o la que pida el trámite. Marca **Las dos caras en una sola hoja, a tamaño real** y pulsa **Crear PDF**.',
          'El resultado es una sola hoja con las dos caras centradas, una debajo de la otra, cada una de 85,6 × 54 mm, el tamaño estándar de las tarjetas de identidad.',
        ],
      },
      {
        h2: 'Paso 3: imprímela o envíala',
        body: [
          'Para imprimirla del tamaño real, en la ventana de impresión elige **Tamaño real** o **100 %**, no "Ajustar a la página". Si la vas a enviar por correo o a un portal que pide un peso máximo, pásala antes por [Comprimir PDF](/comprimir-pdf).',
        ],
      },
      {
        h2: 'Tu cédula no sale de tu equipo',
        body: [
          'Las fotos y el PDF se hacen en tu navegador: tu cédula no se sube a ningún servidor y DocuSmart no la ve ni la guarda. Es importante, porque es uno de los documentos más sensibles que tienes.',
        ],
      },
    ],
    steps: [
      { name: 'Escanea las dos caras', text: 'En docusmart.online/escanear-documento, toma la foto de adelante y después la de atrás.' },
      { name: 'Revisa los bordes', text: 'Ajusta las esquinas si hace falta y pulsa Listo en cada cara.' },
      { name: 'Únelas en una hoja', text: 'Elige Carta o A4, marca Las dos caras en una sola hoja y pulsa Crear PDF.' },
      { name: 'Imprime al 100 %', text: 'En la impresión elige Tamaño real para que salga del tamaño de la cédula.' },
    ],
    faq: [
      ['¿Sale del tamaño real de la cédula?', 'Sí. Cada cara mide 85,6 × 54 mm, el tamaño estándar de las tarjetas de identidad. Al imprimir, elige Tamaño real o 100 %.'],
      ['¿Sirve para otros documentos?', 'Sí, para cualquier tarjeta de ese tamaño: la tarjeta de identidad, el pase de conducción o una tarjeta profesional, entre otras.'],
      ['¿Mi cédula se sube a internet?', 'No. Todo se procesa en tu navegador y nada sale de tu equipo.'],
    ],
  },
  {
    slug: 'enviar-documentos-por-correo-sin-que-reboten',
    updated: UPDATED,
    title: 'Enviar documentos por correo sin que reboten | DocuSmart',
    description:
      'Si tu correo con documentos no sale o rebota por pesado, reduce el peso de tus PDF y fotos, únelos en un solo archivo y envíalos. Gratis y sin subir tus archivos.',
    h1: 'Cómo enviar los documentos de un trámite por correo sin que reboten',
    lead: 'Armaste los documentos del trámite y el correo no sale, o te llega un aviso de que rebotó. Casi siempre es por el peso de los adjuntos. Con unos pocos pasos lo dejas listo para enviar, sin instalar nada.',
    minutes: 4,
    icon: 'mail',
    tools: ['comprimir-pdf', 'unir-pdf', 'comprimir-imagen'],
    sections: [
      {
        h2: 'Por qué rebota el correo',
        body: [
          'Cada servicio de correo tiene un peso máximo por mensaje: en Gmail son 25 MB y en Outlook unos 20 MB, sumando todos los adjuntos, no cada uno por separado. Además, muchas entidades tienen un límite menor en el buzón que recibe, y ese límite no siempre se anuncia. Si el correo pasa de ahí, no sale o te devuelven un aviso de rebote.',
          { tip: 'Si el trámite dice cuánto puede pesar el correo o cada archivo, ese es el número que manda. Si no lo dice, apunta a menos de 10 MB en total: casi todos los buzones lo aceptan.' },
        ],
      },
      {
        h2: 'Paso 1: mira cuánto pesa todo',
        body: [
          'Antes de adjuntar, revisa el peso de cada archivo: en el celular aparece en los detalles del archivo y en el computador, en la carpeta. Súmalos. Si ya estás por debajo del límite y aun así rebota, puede ser otra cosa, como un archivo con contraseña o un tipo de archivo que el buzón bloquea.',
        ],
      },
      {
        h2: 'Paso 2: reduce el peso',
        body: [
          'Los PDF escaneados suelen ser los más pesados. Pásalos por [Comprimir PDF](/comprimir-pdf): elige el nivel y revisa que el texto se siga leyendo bien. Si mandas fotos sueltas, redúcelas con [Comprimir imagen](/comprimir-imagen); una foto del celular puede pesar más de 3 MB y casi nunca necesita tanto.',
          { tip: 'No sirve meter los archivos en un ZIP para que pesen menos: los PDF y las fotos ya vienen comprimidos y casi no bajan. El ZIP sirve para ordenar muchos archivos en uno, no para reducir el peso.' },
        ],
      },
      {
        h2: 'Paso 3: únelos en un solo PDF',
        body: [
          'Si el trámite lo permite, junta todo en un solo archivo con [Unir PDF](/unir-pdf), en el orden que pide la entidad. Es más fácil de revisar para quien lo recibe y evitas que se pierda un adjunto. Después vuelve a mirar el peso: si pasó del límite, comprímelo otra vez.',
        ],
      },
      {
        h2: 'Paso 4: si aun así pesa demasiado',
        body: [
          'Divide el envío en dos o tres correos y numéralos en el asunto, por ejemplo "Documentos (1 de 2)". Otra opción es compartir un enlace de tu nube, pero muchas entidades no lo aceptan: úsalo solo si el trámite lo permite.',
        ],
      },
      {
        h2: 'Tus documentos no se suben',
        body: [
          'Comprimir y unir se hace en tu navegador: tus archivos no se suben a ningún servidor y DocuSmart no los ve ni los guarda. Solo salen de tu equipo cuando tú los envías.',
        ],
      },
    ],
    steps: [
      { name: 'Mira el peso', text: 'Suma el peso de todos los adjuntos y compáralo con el límite del correo o del trámite.' },
      { name: 'Comprime', text: 'Reduce los PDF con Comprimir PDF y las fotos con Comprimir imagen.' },
      { name: 'Une', text: 'Junta todo en un solo PDF con Unir PDF, en el orden que pide la entidad.' },
      { name: 'Envía o divide', text: 'Si sigue pesando demasiado, mándalo en varios correos numerados.' },
    ],
    faq: [
      ['¿Cuánto puede pesar un correo?', 'En Gmail, 25 MB; en Outlook, unos 20 MB, contando todos los adjuntos. El buzón de la entidad puede aceptar menos.'],
      ['¿Comprimir el PDF le quita calidad?', 'Un poco, según el nivel que elijas. Revisa el resultado antes de enviarlo: si el texto se lee bien, sirve.'],
      ['¿Mis documentos se suben a internet?', 'No. Se procesan en tu navegador y no salen de tu equipo hasta que los envías.'],
    ],
  },
  {
    slug: 'documentos-para-arriendo-en-un-solo-pdf',
    updated: UPDATED,
    title: 'Documentos para arriendo en un solo PDF | DocuSmart',
    description:
      'Arma en un solo PDF los papeles que piden para arrendar o pedir un crédito: cédula, certificados y extractos, con marca de agua y liviano para enviar. Gratis.',
    h1: 'Cómo armar en un solo PDF los documentos para un arriendo o un crédito',
    lead: 'Para arrendar un apartamento o pedir un crédito te piden varios papeles: la cédula, un certificado laboral, extractos, desprendibles de pago. Si los mandas sueltos y pesados, es fácil que falte uno o que el correo rebote. Así los juntas en un solo PDF ordenado, sin subirlos a ningún lado.',
    minutes: 4,
    icon: 'merge',
    tools: ['escanear-documento', 'unir-pdf', 'marca-de-agua-pdf'],
    sections: [
      {
        h2: 'Qué suelen pedir',
        body: [
          'Cada inmobiliaria, banco o cooperativa tiene su propia lista, pero casi siempre aparecen la cédula por ambas caras, un certificado laboral o de ingresos, los últimos extractos bancarios o desprendibles de pago y, a veces, los datos de un codeudor. Revisa la lista que te dieron y anota el orden en que la piden.',
          { tip: 'Si te piden los documentos del codeudor, ármalos en un PDF aparte con su nombre: así es más fácil de revisar.' },
        ],
      },
      {
        h2: 'Paso 1: reúne y escanea lo que está en papel',
        body: [
          'Los certificados y extractos que descargaste ya están en PDF. Lo que tengas en papel, escanéalo con [Escanear documento](/escanear-documento). Para la cédula, sigue la guía [Cómo poner la cédula por ambas caras en una sola hoja](/guias/cedula-por-ambas-caras-en-una-hoja): queda a tamaño real, como la piden casi siempre.',
        ],
      },
      {
        h2: 'Paso 2: únelos en el orden que piden',
        body: [
          'Abre [Unir PDF](/unir-pdf), agrega todos los archivos y ordénalos con las flechas según la lista. Así quien revisa encuentra cada papel sin buscar y no se pierde ningún adjunto. Ponle al archivo un nombre claro, por ejemplo "Documentos arriendo - tu nombre.pdf", para que no se confunda con los de otras personas.',
        ],
      },
      {
        h2: 'Paso 3: ponle una marca de agua',
        body: [
          'Tus documentos tienen datos que alguien podría usar para otra cosa. Con [Poner marca de agua](/marca-de-agua-pdf) agrega un texto como **"Solo para estudio de arriendo — diciembre 2026"**: el documento se sigue leyendo bien, pero es más difícil reutilizarlo en otro trámite.',
          { tip: 'Pon el nombre de la inmobiliaria o del banco en la marca. Si alguien reenvía el archivo, se sabe para qué era.' },
        ],
      },
      {
        h2: 'Paso 4: revisa el peso y envíalo',
        body: [
          'Si el PDF unido pesa mucho, pásalo por [Comprimir PDF](/comprimir-pdf) y revisa que se siga leyendo. Si lo vas a mandar por correo, la guía [Cómo enviar los documentos de un trámite por correo sin que reboten](/guias/enviar-documentos-por-correo-sin-que-reboten) explica los límites y qué hacer si aun así pesa demasiado.',
        ],
      },
      {
        h2: 'Tus papeles no se suben',
        body: [
          'Escanear, unir, poner la marca de agua y comprimir se hace en tu navegador: tus documentos no se suben a ningún servidor y DocuSmart no los ve ni los guarda.',
        ],
      },
    ],
    steps: [
      { name: 'Reúne los papeles', text: 'Junta los PDF que descargaste y escanea los que tengas en papel.' },
      { name: 'Únelos en orden', text: 'Con Unir PDF, ponlos en el orden de la lista que te dieron.' },
      { name: 'Marca de agua', text: 'Agrega un texto que diga para qué es el documento.' },
      { name: 'Revisa el peso', text: 'Comprime si hace falta y envíalo.' },
    ],
    faq: [
      ['¿Qué documentos piden para arrendar?', 'Depende de quién arrienda, pero lo usual es la cédula, un certificado laboral o de ingresos y extractos o desprendibles recientes. Pide siempre la lista exacta.'],
      ['¿Por qué ponerle marca de agua?', 'Porque el documento lleva datos personales: con una marca que diga para qué es, cuesta más usarlo en otro trámite.'],
      ['¿Mis documentos se suben a internet?', 'No. Todo se procesa en tu navegador y no sale de tu equipo hasta que lo envías.'],
    ],
  },
  {
    slug: 'legalizar-gastos-con-recibos-en-un-pdf',
    updated: UPDATED,
    title: 'Legalizar gastos: recibos en un solo PDF | DocuSmart',
    description:
      'Pasa las fotos de tus recibos y facturas a un solo PDF ordenado y numerado para legalizar gastos o pedir un reembolso. Gratis y sin subir tus documentos.',
    h1: 'Cómo legalizar gastos: tus recibos y facturas en un solo PDF',
    lead: 'Después de un viaje de trabajo o de una compra con dinero de la empresa, te piden legalizar los gastos con sus soportes: recibos, facturas, tiquetes. Si los tienes en papel o como fotos sueltas en el celular, así los conviertes en un solo PDF ordenado, listo para entregar.',
    minutes: 4,
    icon: 'images',
    tools: ['escanear-documento', 'imagen-a-pdf', 'numerar-paginas-pdf'],
    sections: [
      {
        h2: 'Qué suele pedir la empresa',
        body: [
          'Cada empresa tiene su formato, pero casi siempre piden un soporte por cada gasto, legible y con la fecha, el valor y el nombre de quien vendió. Muchas piden además que los soportes vayan en el mismo orden de la relación de gastos que llenas, para poder revisarlos uno por uno.',
          { tip: 'Los recibos de papel térmico, los de los datáfonos y muchos tiquetes, se borran con el tiempo. Escanéalos el mismo día y guarda el PDF.' },
        ],
      },
      {
        h2: 'Paso 1: pasa los recibos a imagen',
        body: [
          'Si los tienes en papel, usa [Escanear documento](/escanear-documento): pon cada recibo sobre una superficie oscura, toma la foto y ajusta las esquinas. El filtro **Documento** blanquea el papel y hace que se lea mejor. Si ya tienes fotos en el celular o facturas que te llegaron como imagen, pásalas a PDF con [Imagen a PDF](/imagen-a-pdf).',
        ],
      },
      {
        h2: 'Paso 2: ordénalos como en tu relación',
        body: [
          'Abre [Unir PDF](/unir-pdf) y agrega todo: los recibos escaneados y las facturas electrónicas que ya te llegaron en PDF. Ordénalos con las flechas en el mismo orden de tu relación de gastos: el primer gasto de la lista, primero.',
        ],
      },
      {
        h2: 'Paso 3: numera las páginas',
        body: [
          'Con [Numerar páginas](/numerar-paginas-pdf) cada hoja lleva su número. Así, en la relación de gastos puedes escribir al lado de cada gasto en qué página está su soporte, y quien revisa lo encuentra sin buscar.',
          { tip: 'Si un gasto no tiene recibo, no lo inventes: la mayoría de las empresas tiene un formato aparte para gastos sin soporte.' },
        ],
      },
      {
        h2: 'Paso 4: revisa el peso y entrégalo',
        body: [
          'Si el PDF pesa mucho para el correo o la plataforma de la empresa, pásalo por [Comprimir PDF](/comprimir-pdf) y revisa que los valores se sigan leyendo. Si lo mandas por correo, la guía [Cómo enviar los documentos de un trámite por correo sin que reboten](/guias/enviar-documentos-por-correo-sin-que-reboten) te ayuda con los límites.',
        ],
      },
      {
        h2: 'Tus recibos no se suben',
        body: [
          'Escanear, unir, numerar y comprimir se hace en tu navegador: tus recibos y facturas no se suben a ningún servidor y DocuSmart no los ve ni los guarda.',
        ],
      },
    ],
    steps: [
      { name: 'Escanea los recibos', text: 'Toma la foto de cada recibo o pasa a PDF las imágenes que ya tienes.' },
      { name: 'Ordénalos', text: 'Con Unir PDF, ponlos en el orden de tu relación de gastos.' },
      { name: 'Numera', text: 'Agrega el número de página para referenciar cada soporte.' },
      { name: 'Entrega', text: 'Comprime si hace falta y envíalo.' },
    ],
    faq: [
      ['¿Sirve una foto del recibo como soporte?', 'Depende de la empresa, pero casi siempre sí, si se lee bien la fecha, el valor y quién vendió. Escanearlo con el filtro Documento ayuda a que se lea mejor.'],
      ['¿Qué hago con un recibo que se está borrando?', 'Escanéalo cuanto antes con el filtro Documento o B/N, que aumentan el contraste. Si ya no se lee, avisa a la empresa.'],
      ['¿Mis recibos se suben a internet?', 'No. Todo se procesa en tu navegador y no sale de tu equipo hasta que lo envías.'],
    ],
  },
  {
    slug: 'soportes-de-la-hoja-de-vida-para-una-convocatoria',
    updated: UPDATED,
    title: 'Soportes de la hoja de vida en PDF | DocuSmart',
    description:
      'Escanea y organiza los certificados de estudio y laborales que respaldan tu hoja de vida para una convocatoria: un PDF por soporte, con buen nombre y liviano. Gratis.',
    h1: 'Cómo preparar los soportes de la hoja de vida para una convocatoria',
    lead: 'En las convocatorias de empleo, sobre todo las públicas, no basta con la hoja de vida: cada estudio y cada experiencia que pones ahí debe tener su soporte. Si falta uno o no se lee, ese punto no te cuenta. Así los dejas listos, ordenados y fáciles de cargar.',
    minutes: 4,
    icon: 'split',
    tools: ['escanear-documento', 'dividir-pdf', 'renombrar-archivos'],
    sections: [
      {
        h2: 'Qué es un soporte',
        body: [
          'Es el documento que prueba algo que escribiste en la hoja de vida: el diploma o el acta de grado de cada estudio, y el certificado laboral de cada trabajo, con las fechas de inicio y fin y las funciones. Casi siempre se pide también la cédula por ambas caras.',
          { tip: 'Lee bien la convocatoria: muchas dicen exactamente qué debe tener un certificado laboral para que cuente, por ejemplo las fechas exactas o la jornada.' },
        ],
      },
      {
        h2: 'Paso 1: escanea lo que está en papel',
        body: [
          'Con [Escanear documento](/escanear-documento) toma la foto de cada diploma, acta o certificado y ajusta las esquinas. El filtro **Documento** deja el papel blanco y el texto nítido. Para la cédula, sigue la guía [Cómo poner la cédula por ambas caras en una sola hoja](/guias/cedula-por-ambas-caras-en-una-hoja).',
        ],
      },
      {
        h2: 'Paso 2: un PDF por soporte',
        body: [
          'Muchas plataformas piden cargar cada soporte por separado, en el lugar del estudio o del trabajo que respalda. Si escaneaste varios en un mismo PDF, sepáralos con [Dividir PDF](/dividir-pdf). Si la convocatoria pide un solo archivo con todo, haz lo contrario: júntalos con [Unir PDF](/unir-pdf) en el mismo orden de la hoja de vida.',
        ],
      },
      {
        h2: 'Paso 3: ponles un nombre claro',
        body: [
          'Un archivo llamado "IMG_2034.pdf" no dice nada. Con [Renombrar archivos](/renombrar-archivos) cámbiales el nombre a todos de una vez, por ejemplo "02 Certificado laboral - Empresa ABC.pdf". Así no subes uno en el lugar equivocado.',
          { tip: 'Pon un número al principio del nombre: los archivos quedan en el mismo orden de tu hoja de vida.' },
        ],
      },
      {
        h2: 'Paso 4: revisa el peso de cada archivo',
        body: [
          'Las plataformas de convocatorias suelen tener un peso máximo por archivo. Si un soporte pasa del límite, redúcelo con [Comprimir PDF](/comprimir-pdf) y ábrelo para confirmar que las fechas y los sellos se siguen leyendo. Guarda también una copia de todos los soportes en una carpeta de tu equipo: te servirán para la próxima convocatoria y para la verificación de requisitos si pasas a la siguiente etapa.',
        ],
      },
      {
        h2: 'Tus documentos no se suben',
        body: [
          'Escanear, dividir, renombrar y comprimir se hace en tu navegador: tus certificados no se suben a ningún servidor y DocuSmart no los ve ni los guarda.',
        ],
      },
    ],
    steps: [
      { name: 'Escanea', text: 'Toma la foto de cada diploma, acta y certificado.' },
      { name: 'Separa o une', text: 'Un PDF por soporte con Dividir PDF, o uno solo con Unir PDF si así lo piden.' },
      { name: 'Renombra', text: 'Ponle a cada archivo un nombre claro y numerado.' },
      { name: 'Revisa el peso', text: 'Comprime los que pasen del límite de la plataforma.' },
    ],
    faq: [
      ['¿Qué pasa si un soporte no se lee bien?', 'Ese estudio o esa experiencia puede no contarte. Escanéalo de nuevo con buena luz y el filtro Documento antes de cargarlo.'],
      ['¿Cargo los soportes juntos o separados?', 'Como diga la convocatoria. Muchas plataformas piden uno por cada estudio o experiencia; otras, un solo PDF con todo.'],
      ['¿Mis documentos se suben a internet?', 'No. Todo se procesa en tu navegador y no sale de tu equipo hasta que lo cargas en la convocatoria.'],
    ],
  },
  {
    slug: 'certificados-para-la-declaracion-de-renta-en-un-pdf',
    updated: UPDATED,
    title: 'Certificados para la declaración de renta en PDF | DocuSmart',
    description:
      'Reúne en un solo PDF los certificados de ingresos y retenciones, los bancarios y tus facturas electrónicas para hacer la declaración de renta o enviarlos al contador. Gratis.',
    h1: 'Cómo reunir los certificados para la declaración de renta en un solo PDF',
    lead: 'Para hacer la declaración de renta, tú o tu contador necesitan los certificados del año: el de ingresos y retenciones, los de los bancos y, muchas veces, facturas y otros soportes. Llegan por correo, se descargan de varias páginas y algunos están en papel. Así los juntas en un archivo ordenado, liviano y protegido.',
    minutes: 4,
    icon: 'merge',
    tools: ['unir-pdf', 'descomprimir-archivos', 'proteger-pdf'],
    sections: [
      {
        h2: 'Qué certificados suelen pedirse',
        body: [
          'Los más comunes son el certificado de ingresos y retenciones que entrega tu empleador, los certificados de los bancos con los saldos y los rendimientos del año, y los de los aportes a pensión voluntaria o a las cuentas AFC si los tienes. También pueden servir las facturas de gastos médicos o de intereses de vivienda. Cada caso es distinto: si tienes dudas sobre qué te sirve, pregúntale a tu contador o revisa la información oficial de la DIAN.',
          { tip: 'Empieza a pedirlos con tiempo: algunos bancos y empresas tardan unos días en entregarlos.' },
        ],
      },
      {
        h2: 'Paso 1: abre las facturas que llegan en ZIP',
        body: [
          'Las facturas electrónicas suelen llegar por correo en un archivo ZIP que trae el PDF y un archivo XML. Con [Descomprimir archivos](/descomprimir-archivos) lo abres en el navegador y sacas el PDF. Guarda también el XML por si te lo piden.',
        ],
      },
      {
        h2: 'Paso 2: escanea lo que está en papel',
        body: [
          'Si algún certificado te lo entregaron impreso, tómale la foto con [Escanear documento](/escanear-documento). El filtro **Documento** deja el papel blanco y los valores legibles.',
        ],
      },
      {
        h2: 'Paso 3: únelos en un solo PDF',
        body: [
          'Con [Unir PDF](/unir-pdf) junta todos los certificados en el orden que prefieras, por ejemplo primero el de ingresos y retenciones, luego los bancarios y al final las facturas. Así tu contador lo revisa de una sola vez. Si el archivo quedó pesado para el correo, redúcelo con [Comprimir PDF](/comprimir-pdf).',
          { tip: 'Ponle un nombre claro, por ejemplo "Certificados renta 2026 - tu nombre.pdf".' },
        ],
      },
      {
        h2: 'Paso 4: protégelo con contraseña antes de enviarlo',
        body: [
          'Estos documentos tienen tu número de identificación, tus ingresos y tus cuentas. Con [Proteger PDF](/proteger-pdf) le pones una contraseña y se la das a tu contador por otro medio, por ejemplo por llamada, no en el mismo correo. Guarda también una copia del PDF y de los archivos originales en una carpeta de tu equipo: si la DIAN o tu contador te piden un soporte más adelante, lo tendrás a la mano sin volver a pedirlo al banco o a la empresa.',
        ],
      },
      {
        h2: 'Tus documentos no se suben',
        body: [
          'Descomprimir, escanear, unir, comprimir y proteger se hace en tu navegador: tus certificados no se suben a ningún servidor y DocuSmart no los ve ni los guarda.',
        ],
      },
    ],
    steps: [
      { name: 'Abre los ZIP', text: 'Saca el PDF de las facturas electrónicas.' },
      { name: 'Escanea', text: 'Toma la foto de los certificados en papel.' },
      { name: 'Une', text: 'Junta todo en un solo PDF, en orden.' },
      { name: 'Protege', text: 'Ponle contraseña antes de enviarlo.' },
    ],
    faq: [
      ['¿DocuSmart hace la declaración de renta?', 'No. DocuSmart te ayuda a reunir y ordenar los documentos; la declaración la haces tú en los servicios de la DIAN o con tu contador.'],
      ['¿Qué hago con el archivo XML de la factura?', 'Guárdalo junto al PDF. El PDF es para leerla; el XML es la factura electrónica en sí y a veces te lo pueden pedir.'],
      ['¿Mis certificados se suben a internet?', 'No. Todo se procesa en tu navegador y no sale de tu equipo hasta que tú lo envías.'],
    ],
  },
  {
    slug: 'documentos-para-una-solicitud-de-visa-en-pdf',
    updated: UPDATED,
    title: 'Documentos para la visa en PDF | DocuSmart',
    description:
      'Escanea y prepara el pasaporte, los extractos y las cartas para una solicitud de visa: un PDF claro por documento, liviano y listo para cargar. Gratis, sin subir tus archivos.',
    h1: 'Cómo preparar en PDF los documentos para una solicitud de visa',
    lead: 'Para pedir una visa casi siempre hay que cargar o enviar documentos: la hoja de datos del pasaporte, extractos bancarios, una carta laboral, reservas o cartas de invitación. Si un archivo no se lee o pesa demasiado, la solicitud se demora. Así los dejas listos antes de empezar el formulario.',
    minutes: 4,
    icon: 'camera',
    tools: ['escanear-documento', 'comprimir-pdf', 'dividir-pdf'],
    sections: [
      {
        h2: 'Primero, la lista oficial',
        body: [
          'Cada país, consulado y tipo de visa pide cosas distintas, y los requisitos cambian. Antes de escanear nada, revisa la página oficial de la embajada o del consulado y anota qué documentos piden, en qué formato (PDF o imagen) y si ponen un peso máximo por archivo.',
          { tip: 'Desconfía de páginas que cobran por "agilizar" la visa: la información y el formulario oficiales siempre están en el sitio del gobierno del país que la otorga.' },
        ],
      },
      {
        h2: 'Paso 1: escanea el pasaporte y los papeles',
        body: [
          'Con [Escanear documento](/escanear-documento) toma la foto de la hoja de datos del pasaporte y de cada documento en papel, y ajusta las esquinas. El filtro **Documento** deja el texto nítido. Revisa que se lean bien el número del pasaporte y las fechas. Escanea cada documento completo, con todas sus páginas y sin cortar los bordes, sellos ni firmas. Si un extracto bancario tiene varias hojas, escanéalas todas en el mismo PDF y en orden: un documento incompleto es una de las razones más comunes para que pidan enviarlo de nuevo.',
        ],
      },
      {
        h2: 'Paso 2: separa o une según lo que pidan',
        body: [
          'Si el formulario tiene un espacio para cada documento, carga un PDF por cada uno; si escaneaste varios juntos, sepáralos con [Dividir PDF](/dividir-pdf). Si piden un solo archivo con todo, únelos con [Unir PDF](/unir-pdf) en el orden de la lista oficial.',
        ],
      },
      {
        h2: 'Paso 3: ajusta el peso o el formato',
        body: [
          'Si un archivo pasa del límite, redúcelo con [Comprimir PDF](/comprimir-pdf) y ábrelo para confirmar que todo se sigue leyendo. Si el formulario pide una imagen en vez de un PDF, conviértelo con [PDF a JPG](/pdf-a-jpg).',
        ],
      },
      {
        h2: 'Paso 4: ponles nombres claros',
        body: [
          'Con [Renombrar archivos](/renombrar-archivos) dales nombres como "Pasaporte - hoja de datos.pdf" o "Extracto bancario - marzo.pdf". Así no cargas uno en el lugar equivocado.',
          { tip: 'Guarda una carpeta con todo lo que enviaste: te sirve si te piden algo más o para la próxima solicitud.' },
        ],
      },
      {
        h2: 'Tus documentos no se suben',
        body: [
          'Escanear, dividir, comprimir y renombrar se hace en tu navegador: tu pasaporte y tus extractos no se suben a ningún servidor y DocuSmart no los ve ni los guarda.',
        ],
      },
    ],
    steps: [
      { name: 'Escanea', text: 'Toma la foto del pasaporte y de cada documento.' },
      { name: 'Separa o une', text: 'Un PDF por documento, o uno solo si así lo piden.' },
      { name: 'Ajusta', text: 'Comprime o convierte a imagen si el formulario lo exige.' },
      { name: 'Renombra', text: 'Ponle a cada archivo un nombre claro.' },
    ],
    faq: [
      ['¿DocuSmart dice qué documentos necesito para la visa?', 'No. Eso lo define cada consulado; revisa siempre su página oficial. DocuSmart te ayuda a dejar los archivos listos.'],
      ['¿Qué hago si el formulario solo acepta JPG?', 'Convierte el PDF con PDF a JPG; cada página queda como una imagen.'],
      ['¿Mi pasaporte se sube a internet?', 'No. Todo se procesa en tu navegador y no sale de tu equipo hasta que tú lo cargas en el formulario oficial.'],
    ],
  },
  {
    slug: 'enviar-una-incapacidad-medica-en-pdf',
    updated: UPDATED,
    title: 'Enviar una incapacidad médica en PDF | DocuSmart',
    description:
      'Escanea la incapacidad y sus soportes, únelos en un PDF legible y envíalo a tu empresa o a tu EPS sin que se pierda nada. Gratis y sin subir tus archivos.',
    h1: 'Cómo enviar una incapacidad médica en PDF a tu empresa o a tu EPS',
    lead: 'Cuando te dan una incapacidad, lo último que quieres es hacer filas. Muchas empresas y EPS reciben la incapacidad y sus soportes por correo o en una plataforma, pero si la foto sale torcida o falta una hoja, te la devuelven. Así la envías bien desde la primera vez, aunque estés en casa.',
    minutes: 4,
    icon: 'mail',
    tools: ['escanear-documento', 'unir-pdf', 'censurar-pdf'],
    sections: [
      {
        h2: 'Qué se suele enviar',
        body: [
          'Normalmente es el certificado de incapacidad que te dio el médico y, según el caso, la epicrisis o el resumen de la atención, la orden médica o los resultados que la respaldan. Cada empresa y cada EPS tiene su propio procedimiento y sus plazos: pregúntale a recursos humanos o revisa la página de tu EPS para saber qué piden, a dónde se envía y hasta cuándo.',
          { tip: 'Envíala apenas puedas: si esperas a volver al trabajo, puede que ya haya pasado el plazo para tramitarla.' },
        ],
      },
      {
        h2: 'Paso 1: escanea la incapacidad y los soportes',
        body: [
          'Con [Escanear documento](/escanear-documento) toma la foto de cada hoja y ajusta las esquinas. El filtro **Documento** deja el papel blanco y el texto nítido. Revisa que se lean tu nombre, tu número de identificación, las fechas de inicio y fin, el diagnóstico o su código, y la firma y el registro del médico.',
        ],
      },
      {
        h2: 'Paso 2: únelo todo en un solo PDF',
        body: [
          'Con [Unir PDF](/unir-pdf) junta la incapacidad y sus soportes en un solo archivo, con la incapacidad primero. Así quien la recibe tiene todo junto y no se pierde ninguna hoja. Si el archivo quedó pesado para el correo, redúcelo con [Comprimir PDF](/comprimir-pdf).',
          { tip: 'Ponle un nombre claro, por ejemplo "Incapacidad - tu nombre - fechas.pdf".' },
        ],
      },
      {
        h2: 'Paso 3: cuida lo que no necesitan ver',
        body: [
          'Una historia clínica puede tener información de salud que tu jefe no necesita conocer. Si te piden solo la incapacidad, envía solo eso. Si tienes que mandar un soporte con datos que no vienen al caso, tápalos de verdad con [Censurar PDF](/censurar-pdf) antes de enviarlo, solo si la empresa o la EPS acepta el documento así.',
        ],
      },
      {
        h2: 'Paso 4: envíalo y guarda la constancia',
        body: [
          'Envíalo por el medio que te indicaron y guarda el correo enviado o la constancia de la plataforma, junto con una copia del PDF. Si más adelante hay alguna duda con el pago de la incapacidad, tendrás cómo demostrar cuándo la enviaste.',
        ],
      },
      {
        h2: 'Tus documentos no se suben',
        body: [
          'Escanear, unir, comprimir y censurar se hace en tu navegador: tu incapacidad y tu historia clínica no se suben a ningún servidor y DocuSmart no los ve ni los guarda.',
        ],
      },
    ],
    steps: [
      { name: 'Escanea', text: 'Toma la foto de la incapacidad y de cada soporte.' },
      { name: 'Une', text: 'Júntalos en un solo PDF, con la incapacidad primero.' },
      { name: 'Cuida tus datos', text: 'Envía solo lo que piden y censura lo que no viene al caso.' },
      { name: 'Envía y guarda', text: 'Guarda la constancia del envío y una copia.' },
    ],
    faq: [
      ['¿A quién le envío la incapacidad, a la empresa o a la EPS?', 'Depende de tu caso y del procedimiento de tu empresa. Pregúntale a recursos humanos; muchas veces la empresa hace el trámite con la EPS.'],
      ['¿Tengo que enviar la historia clínica completa?', 'Solo si te la piden. Lo usual es la incapacidad y, si hace falta, un resumen de la atención.'],
      ['¿Mi incapacidad se sube a internet?', 'No. Todo se procesa en tu navegador y no sale de tu equipo hasta que tú la envías.'],
    ],
  },
  {
    slug: 'documentos-para-la-matricula-en-pdf',
    updated: UPDATED,
    title: 'Documentos para la matrícula en PDF | DocuSmart',
    description:
      'Escanea y organiza los documentos para matricularte o matricular a tus hijos en el colegio o la universidad: PDF legibles, livianos y con buen nombre. Gratis.',
    h1: 'Cómo preparar en PDF los documentos para una matrícula escolar o universitaria',
    lead: 'Cada año, colegios y universidades piden documentos para la matrícula: el documento de identidad, el certificado de notas o el diploma del grado anterior, el carné de vacunas o el de salud, y a veces el comprobante de pago. Cada vez más se cargan en una plataforma o se envían por correo. Así los dejas listos sin ir a una papelería.',
    minutes: 4,
    icon: 'images',
    tools: ['escanear-documento', 'imagen-a-pdf', 'comprimir-pdf'],
    sections: [
      {
        h2: 'Primero, la lista de la institución',
        body: [
          'Cada colegio y cada universidad pide cosas distintas, y a veces cambian de un año a otro. Antes de escanear, revisa la circular, el correo o la página de admisiones y anota qué documentos piden, en qué formato y si hay un peso máximo por archivo.',
          { tip: 'Si matriculas a varios hijos, prepara una carpeta por cada uno para no mezclar los documentos.' },
        ],
      },
      {
        h2: 'Paso 1: escanea los documentos en papel',
        body: [
          'Con [Escanear documento](/escanear-documento) toma la foto de cada documento y ajusta las esquinas. El filtro **Documento** deja el papel blanco y el texto nítido. En los certificados de notas y en el carné de vacunas, revisa que se lean bien los nombres, las fechas y los sellos. Si un documento tiene varias hojas, escanéalas todas en el mismo PDF y en orden.',
        ],
      },
      {
        h2: 'Paso 2: convierte las fotos que ya tienes',
        body: [
          'Si ya tomaste fotos con el celular, conviértelas con [Imagen a PDF](/imagen-a-pdf). Puedes poner varias fotos en un solo PDF, por ejemplo las dos caras del documento de identidad. Para la cédula, sigue la guía [Cómo poner la cédula por ambas caras en una sola hoja](/guias/cedula-por-ambas-caras-en-una-hoja).',
        ],
      },
      {
        h2: 'Paso 3: revisa el peso y une si lo piden',
        body: [
          'Si un archivo pasa del límite de la plataforma, redúcelo con [Comprimir PDF](/comprimir-pdf) y ábrelo para confirmar que todo se sigue leyendo. Si piden un solo archivo con todo, júntalos con [Unir PDF](/unir-pdf) en el orden de la lista.',
        ],
      },
      {
        h2: 'Paso 4: ponles nombres claros',
        body: [
          'Con [Renombrar archivos](/renombrar-archivos) dales nombres como "Certificado de notas - nombre del estudiante.pdf". Así quien los recibe sabe de quién es cada uno, y tú no cargas uno en el lugar equivocado. Guarda también una copia de todo en una carpeta de tu equipo con el año, por ejemplo "Matrícula 2027": muchos de estos documentos se vuelven a pedir el año siguiente o al cambiar de institución, y así no tendrás que buscarlos ni escanearlos otra vez.',
        ],
      },
      {
        h2: 'Tus documentos no se suben',
        body: [
          'Escanear, convertir, comprimir y renombrar se hace en tu navegador: los documentos de tu familia no se suben a ningún servidor y DocuSmart no los ve ni los guarda.',
        ],
      },
    ],
    steps: [
      { name: 'Escanea', text: 'Toma la foto de cada documento en papel.' },
      { name: 'Convierte', text: 'Pasa a PDF las fotos que ya tienes.' },
      { name: 'Ajusta', text: 'Comprime los que pesen mucho y únelos si así lo piden.' },
      { name: 'Renombra', text: 'Ponle a cada archivo el nombre del documento y del estudiante.' },
    ],
    faq: [
      ['¿Qué documentos necesito para la matrícula?', 'Los define cada colegio o universidad; revisa su circular o su página de admisiones. DocuSmart te ayuda a dejar los archivos listos.'],
      ['¿Puedo usar las fotos del celular?', 'Sí. Conviértelas en PDF con Imagen a PDF y revisa que se lean bien antes de enviarlas.'],
      ['¿Los documentos de mis hijos se suben a internet?', 'No. Todo se procesa en tu navegador y no sale de tu equipo hasta que tú los envías.'],
    ],
  },
]
