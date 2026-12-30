import { Flow, Onward, PageHead } from '../parts.jsx'
import { jobs } from '../data.js'

export default function Experience() {
  return (
    <>
      <PageHead title="Where I’ve worked">
        I spent over a year in corporate IT at the airport, then led a team that built a full system for a client in the UAE.
      </PageHead>

      {jobs.map((job) => (
        <article className="wrap part job drift" key={job.name}>
          <header>
            <h2>{job.name}</h2>
            <p>{job.title}</p>
            <p className="soft">{job.when}</p>
          </header>
          <div>
            <p className="lede">{job.lead}</p>
            {job.flow && <Flow steps={job.flow} across label="How a claim moves through the app" />}
            <ul className="points">{job.points.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </article>
      ))}

      <Onward title="Want to see more of my work?" to="projects" link="See my projects">
        I’ve also built five smaller projects, from an airline reservation system to an AI writing app.
      </Onward>
    </>
  )
}
