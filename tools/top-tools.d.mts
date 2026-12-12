import type { pages } from './pages.mjs'
type Page = (typeof pages)[number]
export const TOP_SIZE: number
export const TOP_MIN_USES: number
export const TOP_FILE: string
export function pageToolKey(page: { tool?: { kind?: string; id?: string } }): string | null
export function readTop(root?: string): { updated: string | null; ids: string[] }
export function topPages(ids: readonly string[], all?: readonly Page[]): Page[]
