// Lo que recuerda el Visor, en localStorage de este navegador (se borra con «Borrar todos mis datos»).
import { VIEWER_KEY, parseMemory, remember, type ViewerMemory } from '../core/viewerMemory'

export function loadMemory(): ViewerMemory {
  try {
    return parseMemory(localStorage.getItem(VIEWER_KEY))
  } catch {
    return parseMemory(null)
  }
}

function save(memory: ViewerMemory) {
  try {
    localStorage.setItem(VIEWER_KEY, JSON.stringify(memory))
  } catch {
    /* navegación privada o sin espacio: el visor funciona igual, sin recordar */
  }
}

// Se vuelve a leer antes de escribir: otra pestaña pudo guardar mientras tanto.
export const saveDoc = (key: string, doc: { page: number; marks: number[] }) => save(remember(loadMemory(), key, doc))
export const saveDark = (dark: boolean) => save({ ...loadMemory(), dark })
