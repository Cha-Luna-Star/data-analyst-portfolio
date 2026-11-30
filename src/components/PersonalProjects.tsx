import { ClipboardList, Coffee, Store } from 'lucide-react'
import { personalProjects } from '../config/personal-projects'
import type { PersonalProject } from '../config/personal-projects'

const icons = [Store, ClipboardList, Coffee]

export function PersonalProjectGallery() {
  return <div className="project-grid">
    {personalProjects.map((project, index) => {
      const Icon = icons[index % icons.length]
      return <article className="panel project-card" key={project.slug}>
        <span className="category-icon"><Icon size={21} aria-hidden="true"/></span>
        <h3>{project.title}</h3>
        {project.kind && <span className="sample">{project.kind}</span>}
        {project.overview && <p>{project.overview}</p>}
        <a className="text-link" href={'/projects/' + project.slug} aria-label={'View project details for ' + project.title}>View project details</a>
      </article>
    })}
  </div>
}

export function PersonalProjectPage({project}: {project: PersonalProject}) {
  return <main id="main-content" tabIndex={-1} className="detail">
    <div className="detail-hero"><div className="wrap">
      <a className="text-link" href="/#projects">All projects</a>
      <p className="eyebrow">{project.kind ?? 'Academic and personal projects'}</p>
      <h1>{project.title}</h1>
    </div></div>
    <div className="wrap detail-content">
      {project.overview && <p className="hero-intro">{project.overview}</p>}
      {project.tools?.length ? <ul className="tags" aria-label="Tools and technologies">{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul> : null}
      {project.repository && <a className="text-link" href={project.repository}>View repository</a>}
      {!project.overview && !project.tools?.length && !project.repository && <p className="muted">Project details are pending.</p>}
    </div>
  </main>
}
