// Página de trámites (W-176): solo en español, para quien busca cómo preparar los documentos de un trámite.
// Se arma desde la portada española (mismo encabezado, héroe, herramientas y pie) con estos textos,
// aprobados por el usuario el 2026-12-09. La portada no cambia.
export const TRAMITES_PATH = '/tramites'
export const TRAMITES_FILE = 'tramites.html'

export const TRAMITES = {
  title: 'Documentos para trámites: escanear, comprimir, unir y firmar gratis',
  description:
    'Prepara los documentos de tu trámite en minutos: escanea tu cédula, une los soportes, comprime el PDF al peso que pide el portal y fírmalo. Gratis y sin subir tus archivos.',
  pill: '<b>Web · Android</b> Trámites sin subir tus documentos',
  h1: 'Tus documentos de trámite, listos en minutos.',
  // Palabras del título; las de `em` van resaltadas, como en la portada. `br` parte la línea en pantallas anchas.
  h1Words: ['Tus', 'documentos', 'de', 'trámite,', { br: true }, 'listos', { em: 'en' }, { em: 'minutos.' }],
  lead: 'Escanea tu cédula, une los soportes, comprime el PDF al peso que pide el portal y fírmalo sin subir nada a ningún lado: todo se procesa en tu celular o en tu navegador. Y además, todo lo de PDF, imagen, audio y video.',
  tasksEyebrow: 'Para tu trámite',
  tasksTitle: 'Seis tareas que resuelven casi cualquier trámite.',
  tasks: [
    { slug: 'escanear-documento', name: 'Escanear documento', text: 'Tu cédula o un certificado en PDF, con la hoja enderezada y el papel blanco.' },
    { slug: 'comprimir-pdf', name: 'Comprimir para un trámite', text: 'Al peso máximo que pide el portal, de 2 MB, 5 MB o el que sea.' },
    { slug: 'unir-pdf', name: 'Unir PDF', text: 'Todos los soportes en un solo archivo, en el orden que pide la entidad.' },
    { slug: 'cuenta-de-cobro', name: 'Cuenta de cobro', text: 'Con numeración, IVA, retención y valor en letras, lista para firmar.' },
    { slug: 'pdf-a-word', name: 'PDF a Word', text: 'Para corregir un formato o llenar una plantilla que te llegó en PDF.' },
    { slug: 'firmar-pdf', name: 'Firmar PDF', text: 'Dibuja tu firma o sube una foto de ella, sin imprimir ni escanear.' },
  ],
  allTools: 'Todas las herramientas',
  // Guías de trámites enlazadas debajo de las tareas.
  guides: [
    { slug: 'preparar-un-pdf-para-secop-ii', label: 'Guía: cómo preparar un PDF para SECOP II' },
    { slug: 'cedula-por-ambas-caras-en-una-hoja', label: 'Guía: cómo poner la cédula por ambas caras en una sola hoja' },
    { slug: 'hacer-una-cuenta-de-cobro', label: 'Guía: cómo hacer una cuenta de cobro en PDF' },
    { slug: 'enviar-documentos-por-correo-sin-que-reboten', label: 'Guía: cómo enviar los documentos de un trámite por correo sin que reboten' },
    { slug: 'documentos-para-arriendo-en-un-solo-pdf', label: 'Guía: cómo armar en un solo PDF los documentos para un arriendo o un crédito' },
    { slug: 'legalizar-gastos-con-recibos-en-un-pdf', label: 'Guía: cómo legalizar gastos con tus recibos y facturas en un solo PDF' },
    { slug: 'soportes-de-la-hoja-de-vida-para-una-convocatoria', label: 'Guía: cómo preparar los soportes de la hoja de vida para una convocatoria' },
    { slug: 'certificados-para-la-declaracion-de-renta-en-un-pdf', label: 'Guía: cómo reunir los certificados para la declaración de renta en un solo PDF' },
    { slug: 'documentos-para-una-solicitud-de-visa-en-pdf', label: 'Guía: cómo preparar en PDF los documentos para una solicitud de visa' },
    { slug: 'enviar-una-incapacidad-medica-en-pdf', label: 'Guía: cómo enviar una incapacidad médica en PDF a tu empresa o a tu EPS' },
    { slug: 'documentos-para-la-matricula-en-pdf', label: 'Guía: cómo preparar en PDF los documentos para una matrícula escolar o universitaria' },
  ],
  toolsEyebrow: 'Y además',
  footLink: 'Trámites',
}
