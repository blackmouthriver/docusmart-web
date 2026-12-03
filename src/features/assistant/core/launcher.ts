/**
 * Botón flotante del asistente (W-70d): textos (disponibles antes de descargar la base) y cuándo
 * llamar la atención. Regla de UX: la burbuja de bienvenida sale una vez por visita y, cuando el
 * usuario ya abrió el asistente, halo y destellos pasan a un modo tranquilo (siguen, más espaciados).
 */

export const LAUNCHER_TEXT: Readonly<Record<string, { label: string; teaser: string; dismiss: string }>> = {
  es: { label: "Smarthy, el asistente de DocuSmart", teaser: "¿Necesitas ayuda? Soy Smarthy, pregúntame.", dismiss: 'Cerrar' },
  en: { label: "Smarthy, the DocuSmart assistant", teaser: "Need help? I'm Smarthy, ask me.", dismiss: 'Close' },
  pt: { label: "Smarthy, assistente do DocuSmart", teaser: "Precisa de ajuda? Sou Smarthy, pergunte.", dismiss: 'Fechar' },
  fr: { label: "Smarthy, l’assistant DocuSmart", teaser: "Besoin d’aide ? Je suis Smarthy, demande-moi.", dismiss: 'Fermer' },
  it: { label: "Smarthy, l’assistente di DocuSmart", teaser: "Ti serve aiuto? Sono Smarthy, chiedimi.", dismiss: 'Chiudi' },
  de: { label: "Smarthy, der DocuSmart-Assistent", teaser: "Brauchst du Hilfe? Ich bin Smarthy, frag mich.", dismiss: 'Schließen' },
  ca: { label: "Smarthy, l’assistent de DocuSmart", teaser: "Necessites ajuda? Soc Smarthy, pregunta’m.", dismiss: 'Tancar' },
  eu: { label: "Smarthy, DocuSmart-en laguntzailea", teaser: "Laguntza behar duzu? Smarthy naiz, galdetu.", dismiss: 'Itxi' },
  ru: { label: "Smarthy, помощник DocuSmart", teaser: "Нужна помощь? Я Smarthy, спросите меня.", dismiss: 'Закрыть' },
  ja: { label: "Smarthy（DocuSmart アシスタント）", teaser: "お困りですか？Smarthy です。聞いてください。", dismiss: '閉じる' },
  ko: { label: "Smarthy (DocuSmart 도우미)", teaser: "도움이 필요하세요? Smarthy예요, 물어보세요.", dismiss: '닫기' },
  zh: { label: "Smarthy（DocuSmart 助手）", teaser: "需要帮助吗？我是 Smarthy，问我吧。", dismiss: '关闭' },
}

export const launcherText = (lang: string) => LAUNCHER_TEXT[lang] ?? LAUNCHER_TEXT.en

/** Clave en sessionStorage: '' (nada), 'teased' (ya vio la burbuja) u 'opened' (ya abrió el asistente). */
export const SEEN_KEY = 'ds-assistant-seen'

type Store = Pick<Storage, 'getItem' | 'setItem'> | null | undefined

function read(store: Store): string {
  try {
    return store?.getItem(SEEN_KEY) ?? ''
  } catch {
    return ''
  }
}

/** Qué llamados de atención mostrar en esta visita. */
export function attentionState(store: Store): { teaser: boolean; sparkle: boolean } {
  const seen = read(store)
  return { teaser: seen === '', sparkle: seen !== 'opened' }
}

/** Recuerda (solo en esta visita) que ya vio la burbuja o que abrió el asistente. */
export function markSeen(store: Store, what: 'teased' | 'opened'): void {
  if (what === 'teased' && read(store) === 'opened') return
  try {
    store?.setItem(SEEN_KEY, what)
  } catch {
    /* almacenamiento bloqueado: solo se repetirá la burbuja */
  }
}

/** Tiempos de la burbuja: aparece tras un momento y se va sola. */
export const TEASER_DELAY_MS = 3500
export const TEASER_VISIBLE_MS = 8000

/**
 * Pausa de "escribiendo…" antes de mostrar una respuesta: la conversación se siente atendida, no
 * instantánea. Crece con el largo de la respuesta, con un mínimo y un tope para que no aburra.
 */
export const TYPING_MIN_MS = 700
export const TYPING_MAX_MS = 1700
export function typingDelay(answerLength: number): number {
  return Math.round(Math.min(TYPING_MAX_MS, TYPING_MIN_MS + Math.max(0, answerLength) * 4))
}
