import { useNavigate, useLocation } from 'react-router-dom'
import { scrollOrNavigate } from '../utils/sectionLink'
import ServicesGlossary from './ServicesGlossary'
import { getOffer } from '../data/offers'

const tiers = [
  {
    badge: 'Basic',
    badgeClass: 'badge-basic',
    offer: getOffer('one-page-website'),
    desc: 'A single, focused page that tells customers who you are, what you offer, and how to reach you.',
    stack: 'Built with React.',
    link: 'example-basic',
  },
  {
    badge: 'Standard',
    badgeClass: 'badge-standard',
    offer: getOffer('business-website'),
    desc: 'A multi-section website that presents your business, services, and contact options in a clean, polished design.',
    stack: 'Built with React.',
    featured: true,
    link: 'example-standard',
  },
  {
    badge: 'Premium',
    badgeClass: 'badge-premium',
    offer: getOffer('custom-web-app'),
    desc: 'A web application for storing and managing your business data, with the logic and API integrations your process needs.',
    stack: 'Built with React, Node.js, Express, and MongoDB.',
    scopingNote: 'Starts with a free intro call, then a $150 scoping session, credited to your project if you hire me within 30 days, that ends with a written scope and a fixed quote. If I find the project cannot be done safely or reasonably, I refund the session fee.',
    link: 'example-premium',
  },
]

export default function Services() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services-header">
          <span className="section-label">Services</span>
          <h1 className="section-title">Three tiers. Clear scope. Delivered.</h1>
          <p className="section-sub">
            Simple pricing for websites and web apps. Pick the tier that fits your project and budget.
          </p>
        </div>
        <ServicesGlossary />
        <div className="services-grid">
          {tiers.map(t => (
            <div key={t.badge} className={`service-card${t.featured ? ' featured' : ''}`}>
              <span className={`service-badge ${t.badgeClass}`}>{t.badge}</span>
              <div className="service-price">
                {t.offer.listPrice} <span>/ project</span>
              </div>
              <div className="service-name">{t.offer.name}</div>
              <p className="service-desc">
                {t.desc}
                <span className="service-stack">{t.stack}</span>
              </p>
              {t.scopingNote && (
                <p className="service-scoping-note">{t.scopingNote}</p>
              )}
              {t.offer.priceNote && (
                <p className="service-scoping-note">{t.offer.priceNote}</p>
              )}
              <ul className="service-features">
                {t.offer.features.map(f => <li key={f}>{f}</li>)}
              </ul>
              <a
                href={`#${t.link}`}
                className="service-link"
                onClick={scrollOrNavigate(navigate, location, t.link, '/services/')}
              >
                See live example →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
