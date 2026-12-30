import { me } from './data.js'
import { Link } from './router.jsx'
import Stream from './Stream.jsx'

export function Resume({ className = 'btn', children = 'Resume' }) {
  return <a className={className} href={me.resume} target="_blank" rel="noopener">{children}</a>
}

export function Out({ href, children, className }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

export function PageHead({ title, children }) {
  return (
    <section className="head">
      <Stream />
      <div className="wrap">
        <h1>{title}</h1>
        <p className="intro">{children}</p>
      </div>
    </section>
  )
}

// How the pieces of a system connect, in order. `across` lays it out left to right.
export function Flow({ steps, across, label }) {
  return (
    <ol className={across ? 'flow across' : 'flow'} aria-label={label}>
      {steps.map(([name, does]) => <li key={name}><strong>{name}</strong><span>{does}</span></li>)}
    </ol>
  )
}

// Every page eases back into the deep tone and points to the next one.
export function Onward({ title, children, to, link }) {
  return (
    <section className="onward">
      <Stream flip />
      <div className="wrap drift">
        <h2>{title}</h2>
        <p>{children}</p>
        <Link to={to} className="btn">{link}</Link>
      </div>
    </section>
  )
}
