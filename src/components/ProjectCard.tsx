import type { Project } from '../content/projects'
import { ui } from '../content/ui'
import { useLanguage } from '../i18n/LanguageProvider'
import ExternalLink from './ExternalLink'

export default function ProjectCard({ project: p }: { project: Project }) {
  const { t } = useLanguage()
  return (
    <article className={'project' + (p.video ? '' : ' text-only')} id={p.id}>
      {p.video && <video controls muted loop playsInline preload="none" poster={`media/${p.video}.jpg`} aria-label={p.name}><source src={`media/${p.video}.mp4`} type="video/mp4" /></video>}
      <div>
        <h3>{p.name}</h3><p className="meta">{p.year} · {p.tags.join(', ')}</p>
        <p>{t(p.text)}</p>
        {p.mine && <p><strong>{t(ui.mine)}:</strong> {t(p.mine)}</p>}
        {p.note && <p className="note">{t(p.note)}</p>}
        <p className="links">{p.links.map(l => <ExternalLink key={l.url} href={l.url}>{t(l.t)}</ExternalLink>)}</p>
      </div>
    </article>
  )
}
