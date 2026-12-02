import { useState } from 'react'
import SectionTitle from './SectionTitle.jsx'
import WorkCard from './WorkCard.jsx'
import works from '../data/works.js'
import './Work.css'

// Buttons for filtering the cards.
const filters = [
  { value: 'all', label: 'All' },
  { value: 'project', label: 'Projects' },
  { value: 'certificates', label: 'Certificates' },
]

// Work section: a grid of project and certificate cards with a filter.
function Work() {
  const [activeFilter, setActiveFilter] = useState('all')

  // Keep only the cards that match the chosen filter.
  const visibleWorks =
    activeFilter === 'all' ? works : works.filter((work) => work.type === activeFilter)

  return (
    <section className="section-cream work">
      <div className="container">
        <SectionTitle id="work" label="Portfolio" title="Projects and Certificates" />

        <div className="filters">
          {filters.map((filter) => (
            <button
              key={filter.value}
              className={activeFilter === filter.value ? 'button' : 'button button-outline'}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="work-grid">
          {visibleWorks.map((work) => (
            <WorkCard key={work.id} work={work} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Work
