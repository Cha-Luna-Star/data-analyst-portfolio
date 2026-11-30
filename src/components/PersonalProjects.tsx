import { ClipboardList, Coffee, Download, Store, Table2 } from 'lucide-react'
import { personalProjects } from '../config/personal-projects'
import type { PersonalProject } from '../config/personal-projects'

const icons = [Table2, Store, ClipboardList, Coffee]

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
      {project.overview && <p className="hero-intro">{project.overview}</p>}
      {project.tools?.length ? <ul className="tags" aria-label="Tools and technologies">{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul> : null}
    </div></div>
    <div className="wrap detail-content">
      {project.dataLabel && <p className="eyebrow">{project.dataLabel}</p>}
      {project.metrics?.length ? <dl className="project-grid project-metrics">{project.metrics.map(metric => <div className="panel" key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl> : null}
      {project.sections?.length ? <div className="case-grid">{project.sections.map(section => <section className="panel" key={section.title}><h2>{section.title}</h2><p>{section.description}</p></section>)}</div> : null}
      {(project.downloads?.length || project.repository) ? <div className="actions">
        {project.downloads?.map(file => <a className="button secondary" href={file.href} download key={file.href}><Download size={17} aria-hidden="true"/>{file.label}</a>)}
        {project.repository && <a className="button secondary" href={project.repository}>{project.repositoryLabel ?? 'View repository'}</a>}
      </div> : null}
      {!project.overview && !project.tools?.length && !project.repository && !project.sections?.length && !project.downloads?.length && <p className="muted">Project details are pending.</p>}
    </div>
  </main>
}
