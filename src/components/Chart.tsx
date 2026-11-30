import { useState } from 'react'
import { BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import type { Project } from '../config/projects'

export default function Chart({project}: {project: Project}) {
  const [line, setLine] = useState(false)
  const axes = <><CartesianGrid vertical={false} stroke="var(--border)" /><XAxis dataKey="label" hide /><YAxis tick={{fill:'var(--muted)',fontSize:12}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{background:'var(--surface)',border:'1px solid var(--border)',color:'var(--ink)'}} formatter={value => [String(value) + ' ' + project.unit, project.metric]}/></>
  return <div className="panel chart-detail">
    <div className="section-line"><h2>{project.metric} ({project.unit})</h2><button className="button secondary" aria-pressed={line} onClick={() => setLine(!line)}>Line view</button></div>
    <div className="chart-area"><ResponsiveContainer width="100%" height="100%">
      {line ? <LineChart data={project.rows}>{axes}<Line type="linear" dataKey="value" stroke="var(--accent)" strokeWidth={3} /></LineChart> : <BarChart data={project.rows}>{axes}<Bar dataKey="value" fill="var(--accent)" radius={[4,4,0,0]} maxBarSize={68} /></BarChart>}
    </ResponsiveContainer></div>
    <ul className="chart-labels" aria-hidden="true">{project.rows.map(row => <li key={row.label}>{row.label}</li>)}</ul>
    <details><summary>View data table</summary><table><caption>{project.metric} ({project.unit})</caption><thead><tr><th scope="col">Group</th><th scope="col">Value</th></tr></thead><tbody>{project.rows.map(row => <tr key={row.label}><th scope="row">{row.label}</th><td>{row.value}</td></tr>)}</tbody></table></details>
  </div>
}