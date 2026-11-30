import { Link } from 'react-router-dom'
import { getOffer } from '../data/offers'

const cards = [
  {
    name: 'One-Page Website',
    price: '$350',
    desc: 'One focused page that tells customers who you are, what you offer and how to reach you.',
    linkText: "See what's included",
    linkTo: '/services/',
  },
  {
    name: 'Business Website',
    price: 'from $750',
    desc: 'A multi-section website that presents your business, services and contact options, and looks good on phones and computers.',
    linkText: "See what's included",
    linkTo: '/services/',
  },
  {
    name: 'Custom Web App',
    price: 'from $2,000',
    desc: 'An online tool for storing and managing your business information, built around how your business works.',
    linkText: "See what's included",
    linkTo: '/services/',
  },
  {
    name: 'Website Chatbot',
    price: 'from $250',
    desc: "A chatbot that answers your customers' common questions, any time of day.",
    linkText: "See what's included",
    linkTo: '/services/',
  },
  {
    name: 'SEO Audit',
    price: '$349',
    desc: 'Find out what is holding your site back in search, with a written, prioritized fix list.',
    linkText: 'See SEO services',
    linkTo: '/seo/',
  },
  {
    name: 'Custom AI Integration',
    price: getOffer('custom-ai-integration').listPrice,
    desc: 'An AI assistant connected to your own data or tools, scoped in a short scoping session.',
    linkText: 'See AI services',
    linkTo: '/ai/',
  },
]

export default function BuildForYou() {
  return (
    <section className="build-for-you">
      <div className="container">
        <div className="build-header">
          <h2 className="section-title">What I can build for you</h2>
        </div>
        <div className="build-grid">
          {cards.map(c => (
            <div key={c.name} className="build-card">
              <div className="build-card-name">{c.name}</div>
              <div className="build-card-price">{c.price}</div>
              <p className="build-card-desc">{c.desc}</p>
              <Link to={c.linkTo} className="service-link">{c.linkText}</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
