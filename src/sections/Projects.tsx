import ExternalLink from '../components/ExternalLink'
import ProjectCard from '../components/ProjectCard'
import { others, projects } from '../content/projects'
import { ui } from '../content/ui'
import { useLanguage } from '../i18n/LanguageProvider'

export default function Projects() {
  const { t } = useLanguage()
  return (
    <section id="proj"><h2>{t(ui.projTitle)}</h2><p className="intro">{t(ui.projIntro)}</p>
      <h3 className="sub">{t(ui.repos)}</h3>
      <ul className="others">{others.map(o => <li key={o.name}><ExternalLink href={o.url}>{o.name}</ExternalLink><span>{t(o.text)}</span></li>)}</ul>
      <div className="projects">{projects.map(p => <ProjectCard key={p.id} project={p} />)}</div>
    </section>
  )
}
