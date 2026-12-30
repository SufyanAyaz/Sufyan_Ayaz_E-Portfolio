import { Onward, PageHead } from '../parts.jsx'
import { courses } from '../data.js'

export default function Education() {
  return (
    <>
      <PageHead title="BSc in Software Engineering, with Distinction">
        University of Calgary, Schulich School of Engineering. I graduated in June 2026.
      </PageHead>

      <section className="wrap part pair drift">
        <div className="prose">
          <h2>Jason Lang Scholarship</h2>
          <p>I received this scholarship for academic achievement three years in a row: 2022, 2023 and 2024.</p>
        </div>
        <div className="prose">
          <h2>Relevant coursework</h2>
          <p>My courses included databases, software architecture, software testing, software project management and machine learning.</p>
        </div>
      </section>

      <section className="wrap part drift">
        <div className="prose">
          <h2>Certificates and courses</h2>
          <p>Since graduating, I’ve focused on data and business tools.</p>
        </div>
        <ul className="courses">
          {courses.map(([name, by, when]) => (
            <li key={name}><span>{name}</span><span className="soft">{by}, {when}</span></li>
          ))}
        </ul>
      </section>

      <Onward title="Hiring for a role like this?" to="contact" link="Get in touch">
        Send me the posting. I’d like to hear about it.
      </Onward>
    </>
  )
}
