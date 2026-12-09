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
]
