export type InfoPage = 'terms' | 'about' | 'contact' | 'verify'
export const INFO_PAGES: InfoPage[]
export const INFO_UPDATED: Record<InfoPage, string>
export const infoIn: (lang: string) => unknown
export const infoPath: (id: InfoPage, lang: string) => string
export const infoFile: (id: InfoPage, lang: string) => string
export const infoHtmlFiles: () => string[]
