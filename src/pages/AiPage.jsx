import { useRouteHead } from '../lib/useRouteHead.js'
import { routes } from '../lib/routeMeta.js'
import { getOffer, foundingLine, FOUNDING_BANNER_TEXT } from '../data/offers'

const CHATBOT_DEMO_URL = 'https://chris2fair88.github.io/dev-services-showcase/chatbot-demo.html'
const TEMPO_LOGIN_URL = 'https://chris2fair88.github.io/tempo/#/login'

const chatbotTiers = [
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

const customAiOffer = getOffer('custom-ai-integration')

const faqs = [
  {
    q: 'What can an AI assistant not do?',
    a: 'It answers from the information you give it and hands off to a person when it is not sure. I do not promise it will never be wrong.',
  },
  {
    q: 'Who owns it?',
    a: 'You own your accounts and your content.',
  },
  {
    q: 'How do I get started?',
    a: 'Email me with what you would like it to do.',
  },
]

export default function AiPage() {
  useRouteHead(routes.find(r => r.path === 'ai/'))

  return (
    <>
      <section className="recruiters-intro">
        <div className="container">
          <h1 className="section-title">AI chatbots and integrations for small businesses</h1>
          <p className="section-sub">
            Answer customer questions around the clock and connect AI to the tools and data you already use.
          </p>
        </div>
      </section>

      <section className="ai-services">
        <div className="container">
          <div className="services-header">
            <h2 className="section-title">Chatbots</h2>
          </div>
          <p className="founding-banner">{FOUNDING_BANNER_TEXT}</p>
          <div className="services-grid">
            {chatbotTiers.map(t => (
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
          <p className="section-note ai-fees-note">
            Chatbot platform and AI usage fees are paid by you directly to the provider, so you own the account.
          </p>
          <div className="ai-services-proof-links">
            <a href={CHATBOT_DEMO_URL} target="_blank" rel="noreferrer" className="service-link">
              Try the demo
            </a>
          </div>
        </div>
      </section>

      <section className="services">
        <div className="container">
          <div className="services-header">
            <h2 className="section-title">Custom AI integration</h2>
          </div>
          <div className="services-grid services-grid--single">
            <div className="service-card">
              <div className="service-price">{customAiOffer.listPrice}</div>
              <div className="service-name">{customAiOffer.name}</div>
              <p className="service-desc">{customAiOffer.features[0]}</p>
            </div>
          </div>
          <p className="section-note ai-fees-note">
            Example: Tempo, an assistant that answers questions by calling read-only tools over a sample
            teacher and student roster.{' '}
            <a href={TEMPO_LOGIN_URL} target="_blank" rel="noreferrer" className="service-link">
              See the Tempo demo
            </a>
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
