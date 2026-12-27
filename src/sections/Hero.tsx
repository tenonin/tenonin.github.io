import ExternalLink from '../components/ExternalLink'
import { contact } from '../content/profile'
import { ui } from '../content/ui'
import { useLanguage } from '../i18n/LanguageProvider'

/** O mesmo quadro em quatro resoluções, da mais grossa ao original. O CSS mostra uma faixa de cada. */
const strips = ['skyrim-32', 'skyrim-16', 'skyrim-8', 'skyrim']

export default function Hero() {
  const { t } = useLanguage()
  return (
    <section className="hero">
      <div className="strips" aria-hidden="true">
        {strips.map(name => (
          <img key={name} src={`/figures/${name}.webp`} alt="" width={1360} height={765} fetchPriority="high" />
        ))}
      </div>
      <div className="hero-text">
        <h1>
          <span>Lucas Andrade</span> <span>Tenório</span>
        </h1>
        <p className="role">{t(ui.role)}</p>
        <p className="cta">
          {contact.links.map((l, i) => (
            <ExternalLink key={l.url} href={l.url} className={i ? 'btn ghost' : 'btn'}>
              {l.label}
            </ExternalLink>
          ))}
          <a className="btn ghost" href={'mailto:' + contact.email}>
            E-mail
          </a>
        </p>
      </div>
      <p className="hero-caption">{t(ui.heroCaption)}</p>
    </section>
  )
}
