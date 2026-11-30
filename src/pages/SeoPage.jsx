import { useRouteHead } from '../lib/useRouteHead.js'
import { routes } from '../lib/routeMeta.js'
import { getOffer, foundingLine, FOUNDING_BANNER_TEXT } from '../data/offers'

const steps = [
  { title: 'Audit', desc: 'I review your site and tell you what matters most.' },
  { title: 'Fix', desc: 'I apply the top fixes.' },
  { title: 'Maintain', desc: 'I keep your local presence working month to month.' },
]

const offerIds = ['seo-audit', 'seo-fix-pack', 'local-seo']

const faqs = [
  {
    q: 'How long does SEO take?',
    a: 'Local SEO usually takes about three months or more to show movement, which is why the monthly plan starts with a three-month term.',
  },
  {
    q: 'Do I need an audit first?',
    a: 'Yes. I start with an audit so we fix what matters most first.',
  },
  {
    q: 'How do I get started?',
    a: 'Email me, and we will start with an audit of your site.',
  },
]

export default function SeoPage() {
  useRouteHead(routes.find(r => r.path === 'seo/'))

  return (
    <>
      <section className="recruiters-intro">
        <div className="container">
          <h1 className="section-title">SEO that helps local customers find you</h1>
          <p className="section-sub">
            Audits, fixes and monthly local SEO for small businesses in Jacksonville and beyond.
            Clear deliverables and honest reporting.
          </p>
        </div>
      </section>

      <section className="process">
        <div className="container">
          <div className="process-header">
            <h2 className="section-title">How it works</h2>
          </div>
          <div className="process-grid">
            {steps.map(s => (
              <div key={s.title} className="process-step">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="services">
        <div className="container">
          <div className="services-header">
            <h2 className="section-title">Pricing</h2>
          </div>
          <p className="founding-banner">{FOUNDING_BANNER_TEXT}</p>
          <div className="services-grid">
            {offerIds.map(id => {
              const offer = getOffer(id)
              return (
                <div key={id} className="service-card">
                  <div className="service-price">{offer.listPrice}</div>
                  {foundingLine(offer) && (
                    <div className="founding-rate">{foundingLine(offer)}</div>
                  )}
                  <div className="service-name">{offer.name}</div>
                  <p className="service-desc">{offer.features[0]}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="services-bridge">
        <div className="container">
          <h2 className="section-title">What I promise</h2>
          <p>
            Nobody can honestly guarantee a first-place Google ranking. What I promise is clear
            deliverables and honest monthly reporting.
          </p>
        </div>
      </section>

      <section className="services-faq">
        <div className="container">
          <div className="services-faq-header">
            <h2 className="section-title">Common questions</h2>
          </div>
          <div className="services-faq-list">
            {faqs.map(f => (
              <details key={f.q} className="services-faq-item">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-cta">
        <div className="container">
          <div className="cta-header">
            <h2 className="section-title">Get started</h2>
          </div>
          <div className="cta-paths cta-paths--single">
            <div className="cta-path">
              <a href="mailto:Chris2Fair88@gmail.com" className="cta-btn cta-email">
                Email Me
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
