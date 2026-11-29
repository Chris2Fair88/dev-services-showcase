import { Link } from 'react-router-dom'

const cards = [
  {
    name: 'One-Page Website',
    price: 'from $125',
    desc: 'One focused page that tells customers who you are, what you offer and how to reach you.',
  },
  {
    name: 'Business Website',
    price: 'from $300',
    desc: 'A multi-section website that presents your business, services and contact options, and looks good on phones and computers.',
  },
  {
    name: 'Custom Web App',
    price: 'from $700',
    desc: 'An online tool for storing and managing your business information, built around how your business works.',
  },
  {
    name: 'Website Chatbot',
    price: 'from $65',
    desc: "A chatbot that answers your customers' common questions, any time of day.",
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
              <Link to="/services/" className="service-link">See what's included</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
