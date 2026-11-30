import { StrictMode, lazy, Suspense, useEffect } from 'react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion'
import { ArrowUp, BarChart3, BadgeCheck, Braces, Database, Download, FileText, GitBranch, GraduationCap, Table2, UserRound, Code2, ChartLine } from 'lucide-react'
import Navigation from './components/Navigation'
import ProjectGallery from './components/ProjectGallery'
import { PersonalProjectGallery, PersonalProjectPage } from './components/PersonalProjects'
import Contact, { SocialLinks } from './components/Contact'
import { profile, timeline } from './config/profile'
import { skills } from './config/skills'
import { certifications, formatCertificationDate } from './config/certifications'
import { personalProjects } from './config/personal-projects'
import { projects } from './config/projects'
import { downloadResume, resumeSections } from './lib/downloads'
import './style.css'

const CaseStudy = lazy(() => import('./pages/CaseStudy'))
const skillIcons = [Braces, Table2, BarChart3, Database, GitBranch]
const toolIcons: Record<string, typeof Braces> = {
  Python: Code2, SQL: Database, Excel: Table2, Pandas: Table2, NumPy: Braces,
  'Power BI': BarChart3, Tableau: BarChart3, Matplotlib: ChartLine,
  'SQL Server': Database, MySQL: Database, SQLite: Database, Git: GitBranch, GitHub: GitBranch,
}

function Section({id, label, title, children, tinted = false}: {id:string; label:string; title:string; children:ReactNode; tinted?:boolean}) {
  return <section id={id} aria-labelledby={id + '-title'} className={tinted ? 'section tinted' : 'section'}><div className="wrap"><p className="eyebrow">{label}</p><h2 id={id + '-title'} className="section-title">{title}</h2>{children}</div></section>
}

function ResumeButton() {
  return <button className="button secondary" onClick={downloadResume}><Download size={17}/> Download resume</button>
}

function Hero() {
  const reduce = useReducedMotion()
  const series = projects[0].rows
  const total = series.reduce((sum,row) => sum + row.value, 0)
  const maxBar = Math.max(...series.map(row => row.value))
  return <section id="home" className="hero"><div className="wrap hero-grid">
    <LazyMotion features={domAnimation}><m.div initial={reduce ? false : {opacity:0,y:9}} animate={{opacity:1,y:0}} transition={{duration:0.35}}>
      <div className="identity">{profile.photo ? <img src={profile.photo} alt={profile.name} width="44" height="44"/> : <span className="avatar" role="img" aria-label="Profile photo placeholder"><UserRound size={23}/></span>}<span className="eyebrow">Data Analytics Portfolio</span></div>
      <h1>{profile.name}</h1><p className="hero-role">{profile.title}</p>
      <p className="hero-intro">{profile.introduction}</p>
      <div className="actions"><a className="button primary" href="#projects">View projects</a><ResumeButton/></div>
      <SocialLinks/>
    </m.div></LazyMotion>
    <figure className="hero-chart">
      <div className="figure-head"><span><BarChart3 size={19}/> Sales performance</span><span className="demo">Demo data</span></div>
      <div className="figure-metrics"><div><span>Total revenue</span><strong>₱{total}k</strong></div><div><span>Peak month</span><strong>{series.find(row => row.value === maxBar)?.label}</strong></div></div>
      <div className="mini-chart" aria-hidden="true">{series.map(row => <div className="mini-column" key={row.label}><div className="mini-track"><span style={{height: (row.value / maxBar * 100) + '%'}}/></div><small>{row.label}</small></div>)}</div>
      <figcaption><span>Monthly revenue · Jan–Jun</span><a href="/projects/sales-performance">Explore dashboard</a></figcaption>
    </figure>
  </div></section>
}

function Home() {
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (!target) return
    const frame = requestAnimationFrame(() => target.scrollIntoView({behavior: 'instant'}))
    return () => cancelAnimationFrame(frame)
  }, [])
  return <main id="main-content" tabIndex={-1}>
    <Hero/>
    <Section id="about" label="About me" title="Analytics with a business focus">
      <div className="about-grid"><div className="body-copy"><p>{profile.background}</p><p>{profile.objective}</p></div>
      <div className="panel interests"><h3>Areas of interest</h3><ul>{profile.interests.map((interest,i) => {const Icon = [ChartLine, BarChart3, Table2][i % 3];return <li key={interest}><Icon size={17}/>{interest}</li>})}</ul></div></div>
    </Section>
    <Section id="skills" label="Skills" title="Technical toolkit" tinted>
      <div className="skill-grid">{skills.map((group,index) => {const Icon = skillIcons[index % skillIcons.length];return <article className="panel skill-card" key={group.name}><span className="category-icon"><Icon size={20}/></span><h3>{group.name}</h3><ul>{group.items.map(item => {const Tool = toolIcons[item] ?? Code2;return <li key={item}><Tool size={15}/>{item}</li>})}</ul></article>})}</div>
    </Section>
    <Section id="projects" label="Projects" title="Projects">
      <h3 className="project-group-title">Academic and personal projects</h3>
      <PersonalProjectGallery/>
      <h3 className="project-group-title sample-group-title">Sample analytics case studies</h3>
      <p className="project-group-intro">Explore sample projects that illustrate how data can inform business decisions.</p>
      <ProjectGallery/>
    </Section>
    <Section id="certifications" label="Certifications" title="Certifications" tinted>
      {certifications.length ? <div className="project-grid">{certifications.map(certificate => <article className="panel certificate" key={certificate.name}>
        {certificate.previewUrl ? <img src={certificate.previewUrl} alt={'Certificate preview for ' + certificate.name} loading="lazy"/> : <span className="category-icon"><BadgeCheck size={22}/></span>}
        <h3>{certificate.name}</h3><p>{certificate.issuer && <>{certificate.issuer} · </>}<time dateTime={certificate.date}>{formatCertificationDate(certificate.date)}</time></p>
        {certificate.credentialUrl ? <a className="text-link" href={certificate.credentialUrl}>View certificate</a> : <p className="credential-status">Certificate link pending</p>}
      </article>)}</div> : <div className="panel empty-state"><span className="category-icon"><BadgeCheck size={22}/></span><div><h3>Verified credentials</h3><p>Certification details are pending.</p></div></div>}
    </Section>
    <Section id="experience" label="Background" title="Education and experience">
      <ol className="timeline">{timeline.map(item => <li key={item.title + item.organization}><span className="category-icon"><GraduationCap size={19}/></span><div><h3>{item.title}</h3><p>{item.organization}{item.period && ' · ' + item.period}</p>{item.description && <p>{item.description}</p>}</div></li>)}</ol>
    </Section>
    <Section id="resume" label="Resume" title="Online resume" tinted>
      <div className="panel resume-card"><div className="section-line"><div className="resume-profile"><span className="category-icon"><FileText size={22}/></span><div><h3>{profile.name}</h3><p>{profile.title}</p></div></div><ResumeButton/></div>
      {resumeSections.map(section => <div className="resume-section" key={section.title}><h4>{section.title}</h4><ul>{section.lines.map((line,index) => <li key={index}>{line}</li>)}</ul></div>)}</div>
    </Section>
    <Section id="contact" label="Contact" title="Get in touch"><Contact/></Section>
  </main>
}

const path = window.location.pathname.replace(/\/+$/, '')
const project = projects.find(item => path === '/projects/' + item.slug)
const personalProject = personalProjects.find(item => path === '/projects/' + item.slug)
const home = path === ''
if (project || personalProject) document.title = (project ?? personalProject)?.title + ' | Data Analyst Portfolio'
if (home) document.title = profile.name + ' | ' + profile.title

createRoot(document.getElementById('root')!).render(<StrictMode>
  <a className="skip-link" href="#main-content">Skip to content</a>
  <Navigation home={home}/>
  {home ? <Home/> : personalProject ? <PersonalProjectPage project={personalProject}/> : project ? <Suspense fallback={<main id="main-content" className="wrap section" role="status">Loading case study…</main>}><CaseStudy project={project}/></Suspense> : <main id="main-content" tabIndex={-1} className="wrap section"><h1>Page not found</h1><a className="text-link" href="/#projects">Browse projects</a></main>}
  <footer><div className="wrap footer-inner"><span>© {new Date().getFullYear()} {profile.name}</span><SocialLinks/><a className="back-top" href={home ? '#home' : '#main-content'}><ArrowUp size={17}/> Back to top</a></div></footer>
</StrictMode>)