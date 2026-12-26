import { useState } from 'react'
import { research as r } from '../content/research'
import { useLanguage } from '../i18n/LanguageProvider'

export default function Citation({ bibtex }: { bibtex: string }) {
  const { t } = useLanguage()
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const copy = () =>
    navigator.clipboard
      .writeText(bibtex)
      .then(() => setState('copied'))
      .catch(() => setState('failed'))
  return (
    <details className="cite">
      <summary>{t(r.cite)}</summary>
      <pre tabIndex={0}>{bibtex}</pre>
      <button className="btn ghost" onClick={copy}>
        {t(r.copy)}
      </button>
      <span role="status">{state === 'copied' ? t(r.copied) : state === 'failed' ? t(r.copyFailed) : ''}</span>
    </details>
  )
}
