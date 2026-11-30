import { useState } from 'react'
import type { FormEvent } from 'react'
import { Mail, Github, Linkedin } from 'lucide-react'
import { profile } from '../config/profile'

export function SocialLinks({email = false}: {email?: boolean}) {
  const links = [
    ...(email ? [{label:'Email', href:profile.email && 'mailto:' + profile.email, Icon:Mail}] : []),
    {label:'GitHub',href:profile.github,Icon:Github},
    {label:'LinkedIn',href:profile.linkedin,Icon:Linkedin},
  ]
  return <div className="socials">{links.map(({label,href,Icon}) => href
    ? <a key={label} href={href}><Icon size={17} aria-hidden="true"/>{label === 'Email' ? profile.email : label}</a>
    : <span key={label} title={label + ' address pending'}><Icon size={17} aria-hidden="true"/>{label}<small>Pending</small></span>)}</div>
}

export default function Contact() {
  const [status, setStatus] = useState('')
  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const name = String(fields.get('name') ?? '').trim()
    const message = String(fields.get('message') ?? '').trim()
    if (!name || !message) {setStatus('Enter your name and a message.');return}
    if (!profile.email) {setStatus('A contact address hasn’t been configured yet.');return}
    const body = [name, fields.get('email'), '', message].join('\n')
    window.location.href = 'mailto:' + profile.email + '?subject=' + encodeURIComponent('Portfolio inquiry') + '&body=' + encodeURIComponent(body)
    setStatus('Review and send the draft in your email app.')
  }
  return <div className="contact-grid">
    <div><SocialLinks email/><p className="muted">The form prepares a draft in your email app.</p></div>
    <form className="panel contact-form" onSubmit={compose}>
      <label>Name<input name="name" autoComplete="name" required maxLength={100}/></label>
      <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
      <label className="full">Message<textarea name="message" rows={4} required maxLength={1500}/></label>
      <div className="full"><button className="button primary" type="submit"><Mail size={17}/> Compose email</button><p role="status" className="form-status">{status}</p></div>
    </form>
  </div>
}