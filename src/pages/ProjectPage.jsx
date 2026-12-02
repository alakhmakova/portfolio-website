import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import works from '../data/works.js'
import './ProjectPage.css'

// Page with more information about one project.
// The id of the project comes from the address, for example /projects/spira.
function ProjectPage() {
  const { id } = useParams()
  const project = works.find((work) => work.id === id && work.type === 'project')

  // Show the page from the top, not from the place where the user clicked.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  if (!project) {
    return (
      <section className="section-lime project-page">
        <div className="container">
          <div className="card project-info">
            <h1>Project not found</h1>
            <a href="/#work" className="button project-back">Back to my work</a>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-lime project-page">
      <div className="container project-cards">
        <div className="card project-info">
          <a href="/#work" className="project-back-link">← Back to my work</a>

          <p className="project-meta">Project · {project.year}</p>
          <h1>{project.title}</h1>
          <p className="project-intro">{project.description}</p>

          <ul className="project-tags">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <div className="project-links">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="button">
                Code on GitHub
              </a>
            )}
            {project.repos &&
              project.repos.map((repo) => (
                <a key={repo.url} href={repo.url} target="_blank" rel="noreferrer" className="button">
                  {repo.name} on GitHub
                </a>
              ))}
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" className="button button-outline">
                Live demo
              </a>
            )}
            {!project.github && !project.repos && !project.live && (
              <p className="project-no-links">The code of this project is not public.</p>
            )}
          </div>

          {project.liveNote && <p className="project-live-note">{project.liveNote}</p>}
        </div>

        {project.image && (
          <img src={project.image} alt={`Screenshot of ${project.title}`} className="project-image" />
        )}

        {/* A long description is split into two columns with titles,
            a short one is just paragraphs. */}
        {project.sections ? (
          <div className="card project-sections">
            {project.sections.map((section) => (
              <div key={section.title}>
                <h2>{section.title}</h2>
                {section.text.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <div className="card project-details">
            {project.details.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default ProjectPage
