import { Link } from 'react-router-dom'
import SectionTitle from './SectionTitle.jsx'
import journey from '../data/journey.js'
import './Journey.css'

// The text shown on the card for every type of step.
const typeLabels = {
  work: 'Work',
  internship: 'Internship',
  education: 'Education',
}

// Education and experience: one card for every step, newest first.
function Journey() {
  return (
    <section className="section-lime journey">
      <div className="container">
        <SectionTitle id="journey" label="Experience" title="Education and Experience" />

        <ol className="journey-list">
          {journey.map((step) => (
            <li key={step.id} className="card journey-card">
              <div className="journey-side">
                <span className={`journey-type journey-type-${step.type}`}>
                  {typeLabels[step.type]}
                </span>
                <p className="journey-dates">{step.dates}</p>
              </div>

              <div>
                <h3>{step.title}</h3>
                {step.place && <p className="journey-place">{step.place}</p>}
                <p className="journey-description">{step.description}</p>
              </div>

              {/* A step that belongs to a project links to the project page. */}
              {step.project && (
                <Link to={`/projects/${step.project}`} className="button journey-link">
                  View project →
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Journey
