export const mapSegments: (html: string, fn: (s: string) => string) => string
export const sourceSegments: (html: string) => string[]
export const sourceHash: (html: string) => string
export const checkTranslation: (source: string[], segments: string[]) => string[]
