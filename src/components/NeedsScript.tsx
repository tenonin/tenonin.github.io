import { ui } from '../content/ui'
import { useLanguage } from '../i18n/LanguageProvider'

/** Aviso no lugar de uma parte interativa quando o JavaScript está desligado. */
export default function NeedsScript() {
  const { t } = useLanguage()
  return (
    <noscript>
      <p className="help">{t(ui.needsScript)}</p>
    </noscript>
  )
}
