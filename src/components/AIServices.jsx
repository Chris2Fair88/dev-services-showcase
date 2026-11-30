import { getOffer, foundingLine, FOUNDING_BANNER_TEXT, AI_FEES_NOTE } from '../data/offers'

const CHATBOT_DEMO_URL = 'https://chris2fair88.github.io/dev-services-showcase/chatbot-demo.html'
const TEMPO_URL = 'https://chris2fair88.github.io/tempo/'

const tiers = [
  {
    badge: 'Basic',
    badgeClass: 'badge-basic',
    offer: getOffer('simple-faq-bot'),
    desc: 'A focused FAQ bot for a single platform, with a basic greeting and fallback response.',
  },
  {
    badge: 'Standard',
    badgeClass: 'badge-standard',
    offer: getOffer('faq-bot-leads'),
    desc: 'A branded bot that answers FAQs and captures leads with a basic conversation flow.',
    featured: true,
  },
  {
    badge: 'Premium',
    badgeClass: 'badge-premium',
    offer: getOffer('ai-smart-chatbot'),
    desc: 'AI-generated responses drawn from an unlimited FAQ knowledge base, with lead capture routed straight into your CRM.',
  },
]

export default function AIServices() {
  return (
    <section className="ai-services" id="ai-services">
      <div className="container">
        <div className="services-header">
          <span className="section-label">AI Services</span>
          <h2 className="section-title">AI chatbots and FAQ bots</h2>
          <p className="section-sub">
            A separate offering from the React tiers above, built for businesses that
            want an always-on first line of response.
          </p>
        </div>
        <p className="founding-banner">{FOUNDING_BANNER_TEXT}</p>
        <div className="services-grid">
          {tiers.map(t => (
            <div key={t.badge} className={`service-card${t.featured ? ' featured' : ''}`}>
              <span className={`service-badge ${t.badgeClass}`}>{t.badge}</span>
              <div className="service-price">
                {t.offer.listPrice} <span>/ project</span>
              </div>
              {foundingLine(t.offer) && (
                <div className="founding-rate">{foundingLine(t.offer)}</div>
              )}
              <div className="service-name">{t.offer.name}</div>
              <p className="service-desc">{t.desc}</p>
              {t.offer.priceNote && (
                <p className="service-scoping-note">{t.offer.priceNote}</p>
              )}
              <ul className="service-features">
                {t.offer.features.map(f => <li key={f}>{f}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="section-note ai-fees-note">{AI_FEES_NOTE}</p>
        <div className="ai-services-proof">
          <p className="section-note">
            See it live: a working chatbot demo and a real MCP integration example.
          </p>
          <div className="ai-services-proof-links">
            <a href={CHATBOT_DEMO_URL} target="_blank" rel="noreferrer" className="service-link">
              Try the chatbot demo →
            </a>
            <a href={TEMPO_URL} target="_blank" rel="noreferrer" className="service-link">
              See Tempo (MCP integration) →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
