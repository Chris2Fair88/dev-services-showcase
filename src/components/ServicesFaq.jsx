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
        <a href="mailto:Chris2Fair88@gmail.com">Email me</a> to get started.
      </>
    ),
  },
  {
    q: 'Do you charge for a first call?',
    a: 'No. The first call is free. For custom projects (a Custom Web App or a Custom AI Integration), the next step is a $150 scoping session, credited to your project if you hire me within 30 days. It ends with a written scope and a fixed quote that you keep. Packages with a fixed scope and price (websites, chatbots, SEO audits, the SEO Fix Pack and Local SEO) do not need one. If I find the project cannot be done safely or reasonably, I refund the session fee.',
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
