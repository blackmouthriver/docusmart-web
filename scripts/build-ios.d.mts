// Tipos de scripts/build-ios.mjs para las pruebas (W-149.5).
export function shipsInApp(rel: string): boolean
export function buildIos(root: string): string
export function appCsp(webCsp: string): string
export function webCspFrom(firebaseJson: unknown): string
export function appIndexHtml(html: string, csp: string): string
