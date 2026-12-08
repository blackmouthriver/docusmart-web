// Canal de la vuelta de OAuth (W-171): un nombre por intento, con el `state` aleatorio, igual en los dos lados.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { oauthChannelName } from '../../../../src/shared/cloud/cloudPopup'

describe('canal de OAuth (W-171)', () => {
  it('lleva el state del intento en el nombre', () => {
    expect(oauthChannelName('abc_DEF-123')).toBe('docusmart-oauth-abc_DEF-123')
  })
  it('/oauth arma el mismo nombre y ya no usa un canal fijo', () => {
    const js = readFileSync(resolve(__dirname, '../../../../public/oauth.js'), 'utf8')
    expect(js).toContain("new BroadcastChannel('docusmart-oauth-' + state)")
    expect(js).not.toContain("new BroadcastChannel('docusmart-oauth')")
  })
})
