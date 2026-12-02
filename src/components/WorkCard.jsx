import { Link } from 'react-router-dom'
import './WorkCard.css'

// One card in the Work grid. Shows a project or the certificates card.
// work – one object from src/data/works.js
function WorkCard({ work }) {
  // The size and the color of the card come from the data.
  // Cards with a screenshot get one more class, card-image.
  let className = `work-card card-${work.size} card-${work.color}`
  if (work.image) {
    className += ' card-image'
  }
  // Some cards show the text at the top and the screenshot under it.
  if (work.textPosition === 'top') {
    className += ' card-text-top'
  }

  return (
    <article className={className}>
      {work.image && (
        <img src={work.image} alt={`Screenshot of ${work.title}`} className="work-image" />
      )}

      <div className="work-body">
        <p className="work-meta">
          {work.type === 'project' ? 'Project' : 'Certificates'}
          {work.year && ` · ${work.year}`}
        </p>
        <h3>{work.title}</h3>
        <p className="work-description">{work.description}</p>

        <ul className="work-tags">
          {work.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        {work.type === 'project' && (
          <Link to={`/projects/${work.id}`} className="work-link">
            Read more →
          </Link>
        )}

        {work.type === 'certificates' && (
          <Link to="/education" className="work-link">
            Read more →
          </Link>
        )}
      </div>
    </article>
  )
}

export default WorkCard
