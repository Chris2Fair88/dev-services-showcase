import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Services from '../components/Services'
import ServiceExamples from '../components/ServiceExamples'
import AIServices from '../components/AIServices'
import SeoAiStrip from '../components/SeoAiStrip'
import Process from '../components/Process'
import ServicesFaq from '../components/ServicesFaq'
import ServicesCTA from '../components/ServicesCTA'
import { useRouteHead } from '../lib/useRouteHead.js'
import { routes } from '../lib/routeMeta.js'
import { prefersReducedMotion } from '../utils/sectionLink'

export default function ServicesPage() {
  const location = useLocation()
  useRouteHead(routes[1])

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
      <Services />
      <ServiceExamples />
      <AIServices />
      <SeoAiStrip />
      <Process />
      <ServicesFaq />
      <ServicesCTA />
    </>
  )
}
