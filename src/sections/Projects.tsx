import ExternalLink from '../components/ExternalLink'
import ProjectCard from '../components/ProjectCard'
import { others, projects } from '../content/projects'
import { ui } from '../content/ui'
import { useLanguage } from '../i18n/LanguageProvider'

export default function Projects() {
  const { t } = useLanguage()
  return (
    <section id="proj" className="split">
      <h2>{t(ui.projTitle)}</h2>
      <div>
        <h3 className="minor">{t(ui.repos)}</h3>
        <ul className="others">
          {others.map(o => (
            <li key={o.name}>
              <ExternalLink href={o.url}>{o.name}</ExternalLink>
              <span>{t(o.text)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="cards">
        {projects.map(p => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  )
}
