import { useEffect, useState } from 'react'
import { Link, Router, useRoute } from './router.jsx'
import { Out, Resume } from './parts.jsx'
import { useReveal, useSmoothScroll } from './smooth.js'
import { me } from './data.js'
import Home from './pages/Home.jsx'
import Experience from './pages/Experience.jsx'
import Projects from './pages/Projects.jsx'
import Education from './pages/Education.jsx'
import Contact from './pages/Contact.jsx'

const pages = {
  home: [Home, 'Sufyan Ayaz portfolio'],
  experience: [Experience, 'Experience'],
  projects: [Projects, 'Projects'],
  education: [Education, 'Education'],
  contact: [Contact, 'Contact'],
}
const nav = [
  ['home', 'Home'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['education', 'Education'],
  ['contact', 'Contact'],
]

function Header() {
  const { route } = useRoute()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [route])
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [])
  return (
    <header className="top">
      <a className="skip" href="#content" onClick={(e) => { e.preventDefault(); document.querySelector('main').focus() }}>Skip to content</a>
      <div className="top-in">
        <Link to="home" className="logo" aria-label="Sufyan Ayaz, home">Sufyan Ayaz</Link>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'open' : ''} aria-label="Main">
          {nav.map(([to, text]) => <Link key={to} to={to} onClickCapture={() => setOpen(false)}>{route === to && <i className="here" />}<span>{text}</span></Link>)}
          <Resume className="btn small" />
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <span className="logo">Sufyan Ayaz</span>
        <div className="foot-links">
          <a href={`mailto:${me.email}`}>Email</a>
          <Out href={me.linkedin}>LinkedIn</Out>
          <Out href={me.github}>GitHub</Out>
          <Resume className="linkish" />
        </div>
      </div>
    </footer>
  )
}

function Shell() {
  const { route } = useRoute()
  const [Page, title] = pages[route]
  useSmoothScroll()
  useReveal(route)
  useEffect(() => {
    document.title = route === 'home' ? title : `${title} | Sufyan Ayaz`
  }, [route, title])
  return (
    <>
      <Header />
      <main tabIndex={-1}><Page /></main>
      <Footer />
    </>
  )
}

export default function App() {
  return <Router><Shell /></Router>
}
