/** Qué puede abrir el Visor (W-179) y cómo lo muestra. */
import { isHeicName, kindOf } from '../../../shared/files/files'

export type ViewerKind = 'pdf' | 'image' | 'heic' | 'text' | 'word' | 'excel' | 'powerpoint' | 'other'

const OFFICE_MIME: Array<[string, ViewerKind]> = [
  ['wordprocessingml', 'word'],
  ['spreadsheetml', 'excel'],
  ['presentationml', 'powerpoint'],
  ['msword', 'word'],
  ['ms-excel', 'excel'],
  ['ms-powerpoint', 'powerpoint'],
]

/** La extensión manda en Office: Windows sin Office instalado entrega los archivos sin tipo. */
export function viewerKind(file: File): ViewerKind {
  const name = file.name.toLowerCase()
  if (/\.docx?$/.test(name)) return 'word'
  if (/\.xlsx?$/.test(name)) return 'excel'
  if (/\.pptx?$/.test(name)) return 'powerpoint'
  if (isHeicName(file)) return 'heic'
  const kind = kindOf(file)
  if (kind !== 'other') return kind
  return OFFICE_MIME.find(([part]) => file.type.includes(part))?.[1] ?? 'other'
}

/** Formatos antiguos (.doc, .xls, .ppt): se reconocen para explicar qué hacer, pero no se pueden leer. */
export const isOldOffice = (file: Pick<File, 'name'>) => /\.(doc|xls|ppt)$/i.test(file.name)

export const isOfficeKind = (kind: ViewerKind): kind is 'word' | 'excel' | 'powerpoint' => kind === 'word' || kind === 'excel' || kind === 'powerpoint'

/** Para el selector de archivos: los antiguos también, así la persona ve la explicación en vez de no poder elegirlos. */
export const VIEWER_ACCEPT = 'application/pdf,.pdf,image/*,.heic,.heif,text/plain,.txt,.csv,.md,.docx,.xlsx,.pptx,.doc,.xls,.ppt'
