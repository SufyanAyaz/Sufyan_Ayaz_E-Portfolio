import { useState } from 'react'
import Stream from '../Stream.jsx'
import { Out, Resume } from '../parts.jsx'
import { me } from '../data.js'

export default function Contact() {
  const [note, setNote] = useState('Copy my email')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(me.email)
      setNote('Copied')
    } catch {
      setNote('Select the address to copy it')
    }
  }
  return (
    <section className="contact">
      <Stream />
      <div className="wrap">
        <h1>Have a role in mind?</h1>
        <p className="intro">Send me the posting and I’ll tell you where I fit and where I’d need to learn. I’m based in Calgary and looking for a junior role as a programmer analyst, software developer, or systems, data or IT analyst.</p>
        <a className="mail" href={`mailto:${me.email}`}>{me.email}</a>
        <div className="actions">
          <button type="button" className="btn" onClick={copy} aria-live="polite">{note}</button>
          <Out className="btn quiet" href={me.linkedin}>LinkedIn</Out>
          <Out className="btn quiet" href={me.github}>GitHub</Out>
          <Resume className="btn quiet" />
        </div>
      </div>
    </section>
  )
}
