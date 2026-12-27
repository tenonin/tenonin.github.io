import type { Project } from '../content/projects'
import { ui } from '../content/ui'
import { useLanguage } from '../i18n/LanguageProvider'
import ExternalLink from './ExternalLink'
import { useNear } from './useNear'

export default function ProjectCard({ project: p }: { project: Project }) {
  const { t } = useLanguage()
  const [root, near] = useNear<HTMLElement>()
  const rows = [
    [ui.context, p.context],
    [ui.method, p.method],
    [ui.mine, p.mine],
  ] as const
  const list = (
    <dl>
      {rows.map(
        ([h, text]) =>
          text && (
            <div key={h[0]}>
              <dt>{t(h)}</dt>
              <dd>{t(text)}</dd>
            </div>
          ),
      )}
    </dl>
  )
  return (
    <article className="card" id={p.id} ref={root}>
      {p.video && (
        <video
          controls
          muted
          loop
          playsInline
          preload="none"
          poster={near ? `/media/${p.video}.webp` : undefined}
          aria-label={p.name}
          style={{ aspectRatio: p.shape }}
        >
          <source src={`/media/${p.video}.mp4`} type="video/mp4" />
        </video>
      )}
      <div className="card-body">
        <p className="meta">{p.year}</p>
        <h3>{p.name}</h3>
        <p>{t(p.question)}</p>
        <ul className="tags">
          {p.tags.map(tag => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        {/* Sem vídeo, o cartão tem espaço para mostrar tudo. */}
        {p.video ? (
          <details>
            <summary>{t(ui.details)}</summary>
            {list}
          </details>
        ) : (
          list
        )}
        <p className="links">
          {p.links.map(l => (
            <ExternalLink key={l.url} href={l.url}>
              {t(l.t)}
            </ExternalLink>
          ))}
        </p>
        {p.note && <p className="note">{t(p.note)}</p>}
      </div>
    </article>
  )
}
