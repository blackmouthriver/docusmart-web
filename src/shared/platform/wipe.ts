/**
 * «Borrar todos mis datos de este navegador» (W-174). Todo lo personal vive solo aquí (hoja de vida,
 * cuentas de cobro, firma, historial de QR con claves Wi-Fi, notas y todo lo de Estudio): en un
 * computador compartido, esto lo deja limpio.
 *
 * Se mantienen el idioma, la apariencia, la elección de cookies y lo descargado (modelos y la copia
 * sin conexión): no son datos de la persona y volver a bajarlos pesa.
 */

/** Claves de localStorage que NO se borran (preferencias, no datos). */
export const KEEP_KEYS: ReadonlySet<string> = new Set([
  'ds-lang',
  'ds-appearance',
  'ds-sidebar',
  'ds-consent',
  'ds-consent-scope',
  'ds-offline-ready',
  'ds-assistant-next',
])

/** Bases IndexedDB con datos de la persona. */
export const PERSONAL_DATABASES = ['docusmart-study'] as const

/** Marca en sessionStorage para avisar «Listo» después de recargar. */
export const WIPED_FLAG = 'ds-wiped'

type KeyStore = Pick<Storage, 'length' | 'key' | 'removeItem'>

/** Borra de un Storage todo menos las claves que se conservan. Devuelve cuántas borró. */
export function clearStorage(store: KeyStore | null | undefined, keep: ReadonlySet<string> = new Set()): number {
  if (!store) return 0
  const doomed: string[] = []
  for (let i = 0; i < store.length; i++) {
    const k = store.key(i)
    if (k !== null && !keep.has(k)) doomed.push(k)
  }
  for (const k of doomed) store.removeItem(k)
  return doomed.length
}

/** Borra una base IndexedDB; no se queda esperando si otra pestaña la tiene abierta. */
function deleteDatabase(idb: IDBFactory, name: string): Promise<void> {
  return new Promise((resolve) => {
    let done = false
    const finish = () => {
      if (!done) {
        done = true
        resolve()
      }
    }
    try {
      const req = idb.deleteDatabase(name)
      req.onsuccess = finish
      req.onerror = finish
      req.onblocked = () => setTimeout(finish, 1500)
    } catch {
      finish()
    }
  })
}

const safe = <T>(get: () => T): T | null => {
  try {
    return get()
  } catch {
    return null
  }
}

/** Borra los datos de la persona en este navegador (localStorage, sessionStorage e IndexedDB). */
export async function wipeLocalData(win: Window = window): Promise<void> {
  clearStorage(safe(() => win.localStorage), KEEP_KEYS)
  clearStorage(safe(() => win.sessionStorage))
  const idb = safe(() => win.indexedDB)
  if (idb) await Promise.all(PERSONAL_DATABASES.map((name) => deleteDatabase(idb, name)))
}

/** Borra y recarga, para que nada de lo que estaba en pantalla se vuelva a guardar. */
export async function wipeAndReload(win: Window = window): Promise<void> {
  await wipeLocalData(win)
  safe(() => win.sessionStorage.setItem(WIPED_FLAG, '1'))
  win.location.reload()
}

/** ¿Se acaba de borrar todo? (lee y quita la marca: el aviso sale una sola vez) */
export function takeWipedFlag(win: Window = window): boolean {
  return (
    safe(() => {
      const was = win.sessionStorage.getItem(WIPED_FLAG) === '1'
      if (was) win.sessionStorage.removeItem(WIPED_FLAG)
      return was
    }) ?? false
  )
}

let justWiped: boolean | null = null
/** Igual que takeWipedFlag, pero se calcula una sola vez por carga (StrictMode llama dos veces a los useState). */
export function wasJustWiped(): boolean {
  return (justWiped ??= takeWipedFlag())
}
