// ¿Se puede ofrecer «Más precisa» en Audio a texto (W-158)? Whisper small está solo en Cloudflare Pages, que únicamente
// acepta peticiones de docusmart.online; y en la app de iPhone no se ofrece por los límites de memoria (W-149.10).
import { activeModelsOrigin } from '../../../shared/files/modelSource'
import { nativePlatform } from '../../../shared/platform/native/platform'

type Host = Parameters<typeof nativePlatform>[0]

export function preciseAvailable(loc: Pick<Location, 'origin'> | undefined = globalThis.location, host?: Host): boolean {
  return activeModelsOrigin(loc) !== '' && nativePlatform(host) !== 'ios'
}
