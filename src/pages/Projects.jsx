import { useState } from 'react'
import { flushSync } from 'react-dom'
import { Flow, Onward, Out, PageHead } from '../parts.jsx'
import { projects } from '../data.js'
import { softly } from '../smooth.js'

const filters = ['Everything', ...new Set(projects.flatMap((p) => p.tags))]

export default function Projects() {
  const [tag, setTag] = useState(filters[0])
  const list = projects.filter((p) => tag === filters[0] || p.tags.includes(tag))
  const choose = (f) => softly(() => flushSync(() => setTag(f)), 'filter')
  return (
    <>
      <PageHead title="Things I’ve built">
        Here are five projects I’ve worked on, from databases and scheduling to cloud and AI apps.
      </PageHead>

      <section className="wrap part">
        <div className="pills" role="group" aria-label="Filter projects by technology">
          {filters.map((f) => (
            <button type="button" key={f} aria-pressed={f === tag} onClick={() => choose(f)}>{f}</button>
          ))}
        </div>
        <p className="hidden" aria-live="polite">Showing {list.length} of {projects.length} projects</p>
        <div className="projects">
          {list.map((p) => (
            <article className="project drift" key={p.name} style={{ viewTransitionName: `p-${projects.indexOf(p)}` }}>
              <div>
                <h2>{p.name}</h2>
                <p>{p.text}</p>
                <ul className="points">{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
                <p className="soft">Tools: {p.tools.join(', ')}</p>
                {p.repo && <Out href={p.repo} className="more">View the code on GitHub</Out>}
              </div>
              <Flow steps={p.flow} label={`How the ${p.name.split(':')[0]} works`} />
            </article>
          ))}
        </div>
      </section>

      <Onward title="Where did I learn this?" to="education" link="See my education">
        I have a software engineering degree, and I’ve kept taking courses since I finished it.
      </Onward>
    </>
  )
}
