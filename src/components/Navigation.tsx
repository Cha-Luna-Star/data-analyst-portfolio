import { useEffect, useState } from 'react'
import { ChartNoAxesColumnIncreasing, Menu, Moon, Sun, X } from 'lucide-react'

const links = ['Home','About','Skills','Projects','Certifications','Resume','Contact']

export default function Navigation({home}: {home: boolean}) {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(home ? 'home' : 'projects')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* Storage may be blocked. */ }
  }, [theme])
  useEffect(() => {
    if (!home) return
    const update = () => {
      const current = [...links].reverse().find(link => (document.getElementById(link.toLowerCase())?.getBoundingClientRect().top ?? Infinity) <= 155)
      setActive((current ?? 'Home').toLowerCase())
    }
    update()
    window.addEventListener('scroll', update, {passive:true})
    window.addEventListener('resize', update)
    return () => {window.removeEventListener('scroll', update); window.removeEventListener('resize', update)}
  }, [home])
  return <header className="header"><div className="wrap nav-inner" onKeyDown={event => {
    if (event.key === 'Escape' && open) { setOpen(false); document.getElementById('menu-toggle')?.focus() }
  }}>
    <a className="brand" href="/#home"><span className="brand-icon"><ChartNoAxesColumnIncreasing size={18}/></span> Data Portfolio</a>
    <nav id="navigation" aria-label="Main navigation" className={open ? 'nav-links open' : 'nav-links'}>{links.map(link => {
      const id = link.toLowerCase()
      return <a key={link} href={(home ? '' : '/') + '#' + id} aria-current={active === id ? 'location' : undefined} onClick={() => {setActive(id);setOpen(false)}}>{link}</a>
    })}</nav>
    <div className="nav-actions"><button className="icon-button" aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button>
    <button id="menu-toggle" className="icon-button menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? <X size={20}/> : <Menu size={20}/>}</button></div>
  </div></header>
}