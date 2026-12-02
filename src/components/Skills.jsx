import SectionTitle from './SectionTitle.jsx'
import skillGroups from '../data/skills.js'
import './Skills.css'

// Skills section: numbered cards on the left and a picture on the right
// that is as tall as the list of cards.
function Skills() {
  return (
    <section className="section-lime skills">
      <div className="container">
        <SectionTitle id="skills" label="Skills" title="Skills and Languages" />

        <div className="skills-layout">
          <ol className="skills-list">
            {skillGroups.map((group, index) => (
              <li key={group.title} className="card skill-card">
                <span className="skill-number">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{group.title}</h3>
                  <p>{group.skills.join(', ')}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="skills-picture">
            <img
              src="/images/skills.jpg"
              alt="Illustration of a woman picking apples from a tree. The apples are labeled with technologies: C# .NET, Java, Spring Boot, SQL, HTML, React, Git, CSS and JavaScript, and the trunk says GitHub Actions"
              className="skills-image"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
