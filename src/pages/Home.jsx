import { useState } from 'react'
import photo from '../assets/sufyan-ayaz.jpg'
import Stream from '../Stream.jsx'
import { Link } from '../router.jsx'
import { Onward, Resume } from '../parts.jsx'
import { also, roles, skills } from '../data.js'

// All options share one spot and fade between each other, so nothing jumps.
function Hiring() {
  const [pick, setPick] = useState(0)
  return (
    <section className="wrap part drift">
      <h2>Who are you looking for?</h2>
      <div className="pills" role="group" aria-label="Choose a role">
        {roles.map(([name], i) => (
          <button type="button" key={name} aria-pressed={i === pick} onClick={() => setPick(i)}>{name}</button>
        ))}
      </div>
      <div className="stack" aria-live="polite">
        {roles.map(([name, text], i) => (
          <p key={name} className={i === pick ? 'say on' : 'say'} aria-hidden={i !== pick}>{text}</p>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  const [pick, setPick] = useState(0)
  return (
    <section className="wrap part skills drift">
      <div>
        <h2>What I work with</h2>
        <p className="soft">Pick a skill to see where I’ve used it.</p>
        <div className="pills cloud" role="group" aria-label="Skills">
          {skills.map(([name], i) => (
            <button type="button" key={name} aria-pressed={i === pick} onClick={() => setPick(i)}>{name}</button>
          ))}
        </div>
        <p className="soft">I’ve also worked with {also}.</p>
      </div>
      <div className="stack answer" aria-live="polite">
        {skills.map(([name, text, [to, link]], i) => (
          <div key={name} className={i === pick ? 'say on' : 'say'} aria-hidden={i !== pick}>
            <h3>{name}</h3>
            <p>{text}</p>
            <Link to={to} className="more" tabIndex={i === pick ? 0 : -1}>{link}</Link>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <section className="head hero">
        <Stream />
        <div className="wrap hero-in">
          <div>
            <h1>I work out what the business needs, then build it.</h1>
            <p className="intro">
              I’m Sufyan Ayaz, a programmer analyst and software developer in Calgary. For my university capstone, I led a
              team that replaced a company’s outdated system from 2005. I built the whole backend, and the company uses it today.
            </p>
            <div className="actions">
              <Link to="experience" className="btn">See my experience</Link>
              <Resume className="btn quiet">See my resume</Resume>
            </div>
          </div>
          <img className="portrait" src={photo} width="720" height="751" alt="Sufyan Ayaz" />
        </div>
      </section>

      <Hiring />

      <section className="wrap part story drift">
        <h2>What changed for Al&nbsp;Nasera Electronics</h2>
        <div>
          <p>
            Al Nasera is a repair company in the UAE. Its old system was slow, and its Microsoft Access records overlapped,
            so one change could touch several tables.
          </p>
          <p>
            My team replaced it with a web app and a normalized MySQL database. Updates that used to drag now happen
            almost instantly, each change has one clear place, and staff see only the work for their role.
          </p>
          <Link to="experience" className="more">See what I did on the project</Link>
        </div>
      </section>

      <Skills />

      <Onward title="Want the full picture?" to="experience" link="See where I’ve worked">
        Here’s what I did at Al Nasera and at The Calgary Airport Authority.
      </Onward>
    </>
  )
}
