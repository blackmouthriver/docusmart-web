type Fetch = typeof fetch
export function accessToken(key: { client_email: string; private_key: string; token_uri?: string }, fetchImpl?: Fetch): Promise<string>
export function fetchUses(propertyId: string, token: string, fetchImpl?: Fetch): Promise<Array<{ tool: string; uses: number }>>
export function rankIds(rows: ReadonlyArray<{ tool: string; uses: number }>): string[]
