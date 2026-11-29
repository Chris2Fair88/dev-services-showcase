import { Link, useNavigate, useLocation } from 'react-router-dom'
import { scrollOrNavigate } from '../utils/sectionLink'

export default function Hero() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-badge">Web developer in Jacksonville, FL. Working with clients remotely too.</div>
        <h1>
          I Build Websites {'& '}
          <span>Web Apps That Work.</span>
        </h1>
        <p className="hero-sub">
          React frontends, modern business websites, and full stack applications,
          built clean, fast, and on time. Hiring for a role or have a project in mind?
          Either way, let's talk.
        </p>
        <div className="hero-buttons">
          <a href="#work" className="btn btn-primary" onClick={scrollOrNavigate(navigate, location, 'work')}>
            See My Work
          </a>
          <Link to="/services/" className="btn btn-outline">
            Hire Me for a Project
          </Link>
          <a
            href="https://www.linkedin.com/in/chris-fairbanks-20a103345"
            target="_blank"
            rel="noreferrer"
            className="hero-text-link"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
