import { Link } from 'react-router-dom'

export default function SeoAiStrip() {
  return (
    <section className="services-bridge">
      <div className="container">
        <p>
          Looking for SEO or AI help? See <Link to="/seo/" className="service-link">SEO services</Link>{' '}
          or <Link to="/ai/" className="service-link">AI services</Link>.
        </p>
      </div>
    </section>
  )
}
