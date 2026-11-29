import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import AboutSkillsStatus from '../components/AboutSkillsStatus'
import ProjectHistory from '../components/ProjectHistory'
import TempoCard from '../components/TempoCard'
import ServicesBridge from '../components/ServicesBridge'
import HiringCard from '../components/HiringCard'
import { useRouteHead } from '../lib/useRouteHead.js'
import { routes } from '../lib/routeMeta.js'
import { prefersReducedMotion } from '../utils/sectionLink'

export default function RecruitersPage() {
  const location = useLocation()
  useRouteHead(routes[2])

  useEffect(() => {
    const id = location.state?.scrollTo
    if (id) {
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
      })
    }
  }, [location.state])

  return (
    <>
      <section className="recruiters-intro">
        <div className="container">
          <h1 className="section-title">For recruiters</h1>
          <p className="section-sub">
            For recruiters and hiring managers. TripleTen software engineering bootcamp
            graduate (2025), open to full-time roles and contract work.
          </p>
        </div>
      </section>
      <section className="recruiters-about">
        <div className="container">
          <AboutSkillsStatus headingTag="h2" />
        </div>
      </section>
      <ProjectHistory />
      <TempoCard />
      <ServicesBridge />
      <section className="contact-cta" id="contact">
        <div className="container">
          <div className="cta-paths cta-paths--single">
            <HiringCard />
          </div>
        </div>
      </section>
    </>
  )
}
