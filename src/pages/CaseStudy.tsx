import { Download, Github } from 'lucide-react'
import type { Project } from '../config/projects'
import { downloadDataset, downloadReport, findings } from '../lib/downloads'
import Chart from '../components/Chart'

export default function CaseStudy({project}: {project: Project}) {
  const info = [
    ['Business problem',project.problem],['Dataset',project.dataset],
    ['Data cleaning',project.cleaning],['Methodology',project.methodology],
    ['Key findings',findings(project)],['Business recommendations',project.recommendation],
  ]
  return <main id="main-content" tabIndex={-1} className="detail">
    <div className="detail-hero"><div className="wrap">
      <a className="text-link" href="/#projects">All projects</a>
      <p className="eyebrow">{project.category}{project.sample && ' · Sample project · Demonstration data'}</p>
      <h1>{project.title}</h1><p className="hero-intro">{project.overview}</p>
      <ul className="tags" aria-label="Tools and technologies">{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
    </div></div>
    <div className="wrap detail-content">
      <Chart project={project}/>
      <div className="case-grid">{info.map(([title,copy]) => <section className="panel" key={title}><h2>{title}</h2><p>{copy}</p></section>)}</div>
      <div className="actions">
        <button className="button primary" onClick={() => downloadDataset(project)}><Download size={17}/> Dataset (CSV)</button>
        <button className="button secondary" onClick={() => downloadReport(project)}><Download size={17}/> Report (TXT)</button>
        {project.repository ? <a className="button secondary" href={project.repository}><Github size={17}/> GitHub repository</a> : <span className="muted">Repository link pending</span>}
      </div>
    </div>
  </main>
}