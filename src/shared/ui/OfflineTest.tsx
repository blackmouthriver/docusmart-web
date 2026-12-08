// «Probar sin conexión» (W-175), en el recuadro «Tus archivos no salen de tu equipo» de cada herramienta.
import { useEffect, useState } from 'react'
import { useT } from '../i18n/I18n'
import type { MessageKey } from '../i18n/messages/es'
import { track } from '../platform/analytics'
import { prepareOffline, stepForConnection, stepForResult, type OfflineStep } from '../platform/offlineTest'
import { infoHref } from '../platform/privacyPath'
import { Notice } from './ui'

const NOTICE: Partial<Record<OfflineStep, { key: MessageKey; kind: 'info' | 'success' | 'error' }>> = {
  preparing: { key: 'offline.preparing', kind: 'info' },
  ready: { key: 'offline.ready', kind: 'info' },
  offline: { key: 'offline.now', kind: 'info' },
  done: { key: 'offline.done', kind: 'success' },
  failed: { key: 'offline.failed', kind: 'error' },
  unsupported: { key: 'offline.unsupported', kind: 'info' },
}

export function OfflineTest() {
  const { t, lang } = useT()
  const [step, setStep] = useState<OfflineStep>('idle')

  useEffect(() => {
    const onNet = () => setStep((s) => stepForConnection(s, navigator.onLine))
    const onResult = () => setStep((s) => stepForResult(s, navigator.onLine))
    addEventListener('online', onNet)
    addEventListener('offline', onNet)
    addEventListener('docusmart:result', onResult)
    return () => {
      removeEventListener('online', onNet)
      removeEventListener('offline', onNet)
      removeEventListener('docusmart:result', onResult)
    }
  }, [])

  useEffect(() => {
    if (step === 'done') track('offline_test', { result: 'done' })
  }, [step])

  const start = async () => {
    setStep('preparing')
    track('offline_test', { result: 'start' })
    const result = await prepareOffline()
    setStep(result === 'ready' ? stepForConnection('ready', navigator.onLine) : result)
  }

  const notice = NOTICE[step]
  return (
    <div className="stack offline-test" style={{ gap: 12, marginTop: 16 }} data-testid="offline-test">
      <div className="row" style={{ gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        {(step === 'idle' || step === 'failed') && (
          <button type="button" className="btn btn-ghost" onClick={() => void start()}>
            {t('offline.test')}
          </button>
        )}
        <a href={infoHref('verify', lang)}>{t('offline.how')}</a>
      </div>
      {notice && (
        <div aria-busy={step === 'preparing'}>
          <Notice kind={notice.kind}>{t(notice.key)}</Notice>
        </div>
      )}
    </div>
  )
}
