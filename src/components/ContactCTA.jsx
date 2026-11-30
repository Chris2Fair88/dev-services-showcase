import HiringCard from './HiringCard'

export default function ContactCTA() {
  return (
    <section className="contact-cta" id="contact">
      <div className="container">
        <div className="cta-header">
          <span className="section-label">Get Started</span>
          <h2 className="section-title">Let's build something.</h2>
          <p className="section-sub">
            I respond quickly and keep scope clear from day one.
          </p>
        </div>
        <div className="cta-paths">
          <HiringCard />
          <div className="cta-path">
            <h3>Have a project</h3>
            <p>Freelance work, start with a direct message.</p>
            <div className="cta-buttons">
              <a href="mailto:Chris2Fair88@gmail.com" className="cta-btn cta-email">
                Email Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
