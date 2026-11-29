const faqs = [
  {
    q: 'Do you work with businesses outside Jacksonville?',
    a: "Yes. I work with clients remotely, and I'm based in Jacksonville, FL.",
  },
  {
    q: 'Do I own what you build?',
    a: 'Yes. You get the final links, files and repo details, with everything you need to own your project.',
  },
  {
    q: 'What happens after launch?',
    a: 'You get setup and usage notes. I also offer maintenance and improvements if you want them.',
  },
  {
    q: 'How do I get started?',
    a: (
      <>
        <a href="mailto:Chris2Fair88@gmail.com">Email me</a>, or start an order on{' '}
        <a href="https://www.fiverr.com/s/99Vz5qe" target="_blank" rel="noreferrer">Fiverr</a>.
      </>
    ),
  },
]

export default function ServicesFaq() {
  return (
    <section className="services-faq">
      <div className="container">
        <div className="services-faq-header">
          <span className="section-label">FAQ</span>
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
  )
}
