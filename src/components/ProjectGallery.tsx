import { useState } from 'react'
import { BarChart3, ChartLine, Database, Layers3, SlidersHorizontal, Table2, UsersRound, ChevronDown } from 'lucide-react'
import { projects } from '../config/projects'

const icons = [BarChart3, UsersRound, ChartLine, Layers3, Database, Table2]
const categories = ['All categories', ...new Set(projects.map(project => project.category))]
const technologies = ['All technologies', ...new Set(projects.flatMap(project => project.tools))].sort()

export default function ProjectGallery() {
  const [category, setCategory] = useState('All categories')
  const [technology, setTechnology] = useState('All technologies')
  const shown = projects.filter(project => (category === 'All categories' || category === project.category) && (technology === 'All technologies' || project.tools.includes(technology)))
  return <>
    <div className="filter-bar">
      <div className="filters"><SlidersHorizontal size={17} aria-hidden="true"/>
      <label><span className="sr-only">Project category</span><select value={category} onChange={event => setCategory(event.target.value)}>{categories.map(item => <option key={item}>{item}</option>)}</select><ChevronDown size={16}/></label>
      <label><span className="sr-only">Project technology</span><select value={technology} onChange={event => setTechnology(event.target.value)}>{technologies.map(item => <option key={item}>{item}</option>)}</select><ChevronDown size={16}/></label>
      </div><span role="status">{shown.length} {shown.length === 1 ? 'project' : 'projects'}</span>
    </div>
    <div className="project-grid">{shown.map(project => {
      const Icon = icons[projects.indexOf(project) % icons.length]
      return <article className="panel project-card" key={project.slug}><div className="project-top"><span className="category-icon"><Icon size={21}/></span>{project.sample && <span className="sample">Sample project</span>}</div>
        <div className="eyebrow">{project.category}</div><h3>{project.title}</h3><p>{project.overview}</p>
        <ul className="tags">{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
        <a className="text-link" aria-label={'View case study for ' + project.title} href={'/projects/' + project.slug}>View case study</a>
      </article>
    })}</div>
    {!shown.length && <div className="panel empty"><p>No projects match these filters.</p><button className="button secondary" onClick={() => {setCategory('All categories');setTechnology('All technologies')}}>Clear filters</button></div>}
  </>
}