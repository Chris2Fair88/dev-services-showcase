import { Link } from 'react-router-dom'
import { lowestListPriceNumber } from '../data/offers'

export default function ServicesBridge() {
  const lowest = lowestListPriceNumber(['web', 'chatbot'])
  return (
    <section className="services-bridge">
      <div className="container">
        <p>
          I also build websites and AI chatbots for small businesses. Fixed packages from ${lowest}.{' '}
          <Link to="/services/" className="service-link">See services →</Link>
        </p>
      </div>
    </section>
  )
}
