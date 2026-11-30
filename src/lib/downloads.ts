import { profile, timeline } from '../config/profile'
import { skills } from '../config/skills'
import { certifications, formatCertificationDate } from '../config/certifications'
import { personalProjects } from '../config/personal-projects'
import type { Project } from '../config/projects'

function download(filename: string, contents: BlobPart, mime: string) {
  const url = URL.createObjectURL(new Blob([contents], {type:mime}))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export const resumeSections = [
  {title:'Profile', lines:[profile.introduction, profile.objective]},
  {title:'Skills', lines:skills.map(group => group.name + ': ' + group.items.join(', '))},
  {title:'Education', lines:timeline.map(item => [item.title,item.organization,item.period,item.description].filter(Boolean).join(' | '))},
  {title:'Academic and personal projects', lines:personalProjects.map(project => project.title)},
  {title:'Certifications', lines:certifications.map(item => [item.name,item.issuer,formatCertificationDate(item.date)].filter(Boolean).join(' | '))},
].filter(section => section.lines.length)

export function downloadResume() {
  const lines = [profile.name, profile.title, profile.email, profile.github, profile.linkedin, ...resumeSections.flatMap(section => ['',section.title,...section.lines])].filter((line,index) => line || index > 4)
  const ascii = (line: string) => line.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[‘’]/g,"'").replace(/[–—]/g,'-').replace(/[^\x20-\x7e]/g,'?')
  const wrap = (line: string) => ascii(line).match(/.{1,84}(?:\s|$)|.{1,84}/g) ?? ['']
  const body = lines.flatMap(wrap)
  const objects = ['<< /Type /Catalog /Pages 2 0 R >>', '', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>']
  const pages = []
  for (let start = 0; start < body.length; start += 44) {
    const id = objects.length + 1
    pages.push(id + ' 0 R')
    const stream = 'BT /F1 11 Tf 15 TL 55 760 Td\n' + body.slice(start,start + 44).map(line => '(' + line.replace(/[\\()]/g,'\\$&') + ') Tj T*').join('\n') + '\nET'
    objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R >> >> /Contents ' + (id + 1) + ' 0 R >>', '<< /Length ' + stream.length + ' >>\nstream\n' + stream + '\nendstream')
  }
  objects[1] = '<< /Type /Pages /Count ' + pages.length + ' /Kids [' + pages.join(' ') + '] >>'
  let pdf = '%PDF-1.4\n'
  const offsets = objects.map((object,index) => {
    const offset = pdf.length
    pdf += (index + 1) + ' 0 obj\n' + object + '\nendobj\n'
    return String(offset).padStart(10,'0') + ' 00000 n '
  })
  const xref = pdf.length
  pdf += 'xref\n0 ' + (offsets.length + 1) + '\n0000000000 65535 f \n' + offsets.join('\n') + '\ntrailer\n<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n'
  download('resume.pdf', pdf, 'application/pdf')
}

export function findings(project: Project) {
  if (project.rows.length === 0) return 'No observations are available.'
  const ordered = [...project.rows].sort((a,b) => b.value - a.value)
  const high = ordered[0]
  const low = ordered[ordered.length - 1]
  return 'Highest observed value: ' + high.label + ' (' + high.value + ' ' + project.unit + '). Lowest observed value: ' + low.label + ' (' + low.value + ' ' + project.unit + ').'
}

export function downloadDataset(project: Project) {
  const escape = (value: string) => '"' + value.replace(/"/g,'""') + '"'
  const csv = ['label,value,unit,data_type', ...project.rows.map(row => [escape(row.label),row.value,escape(project.unit),project.sample ? 'synthetic' : 'project'].join(','))].join('\r\n')
  download(project.slug + '.csv', csv, 'text/csv;charset=utf-8')
}

export function downloadReport(project: Project) {
  const content = [project.title, project.sample ? 'Sample project • demonstration data' : '', project.overview, project.problem, project.dataset, 'Tools: ' + project.tools.join(', '), project.cleaning, project.methodology, findings(project), project.recommendation].filter(Boolean)
  download(project.slug + '-report.txt', content.join('\n\n'), 'text/plain;charset=utf-8')
}