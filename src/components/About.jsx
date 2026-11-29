import chrisPhoto from '../assets/chris-fairbanks.jpg'
import AboutSkillsStatus from './AboutSkillsStatus'

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-header">
            <img
              src={chrisPhoto}
              alt="Chris Fairbanks, full stack developer"
              className="about-photo"
              width="180"
              height="180"
            />
            <span className="section-label">About</span>
            <h2 className="section-title">The person behind the code</h2>
            <p className="section-sub">
              I'm Chris Fairbanks, a full stack developer who graduated from TripleTen's
              software engineering bootcamp in 2025. I like projects with a clear goal,
              clean scope, and a real deadline, whether that's a new role or a new client.
            </p>
          </div>
          <AboutSkillsStatus />
        </div>
      </div>
    </section>
  )
}
