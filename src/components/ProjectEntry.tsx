import type { Project } from '../content/projects'
import { ui } from '../content/ui'
import { useLanguage } from '../i18n/LanguageProvider'
import ExternalLink from './ExternalLink'
import { useNear } from './useNear'

export default function ProjectEntry({ project: p }: { project: Project }) {
  const { t } = useLanguage()
  const [root, near] = useNear<HTMLElement>()
  const rows = [
    [ui.asks, p.question],
    [ui.context, p.context],
    [ui.method, p.method],
    [ui.mine, p.mine],
  ] as const
  return (
    <article className="project" id={p.id} ref={root}>
      <h3>{p.name}</h3>
      <p className="meta">
        {p.year} · {p.tags.join(', ')}
      </p>
      <div className={p.video ? 'with-video' : undefined}>
        <div>
          <dl className="summary">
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
          <p className="links">
            {p.links.map(l => (
              <ExternalLink key={l.url} href={l.url}>
                {t(l.t)}
              </ExternalLink>
            ))}
          </p>
        </div>
        {p.video && (
          <figure>
            <video
              controls
              muted
              loop
              playsInline
              preload="none"
              poster={near ? `/media/${p.video}.webp` : undefined}
              aria-label={p.name}
            >
              <source src={`/media/${p.video}.mp4`} type="video/mp4" />
            </video>
            {p.note && <figcaption>{t(p.note)}</figcaption>}
          </figure>
        )}
      </div>
    </article>
  )
}
