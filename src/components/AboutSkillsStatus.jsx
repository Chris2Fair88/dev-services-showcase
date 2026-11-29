const skills = ['JavaScript', 'React', 'Node.js', 'Express', 'MongoDB', 'HTML', 'CSS', 'Git']

export default function AboutSkillsStatus({ headingTag = 'h3' }) {
  const Heading = headingTag
  return (
    <div className="about-details">
      <div className="about-skills">
        <Heading>Skills</Heading>
        <div className="about-skills-list">
          {skills.map(s => (
            <span key={s} className="about-skill-item">{s}</span>
          ))}
        </div>
      </div>
      <div className="about-status">
        <Heading>Status</Heading>
        <p>TripleTen bootcamp graduate, 2025. Open to full-time roles and freelance work.</p>
      </div>
    </div>
  )
}
