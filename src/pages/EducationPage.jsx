import { useEffect } from 'react'
import education from '../data/education.js'
import './EducationPage.css'

// Page with my education and certificates: one card for every programme.
function EducationPage() {
  // Show the page from the top, not from the place where the user clicked.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <section className="section-lime education-page">
      <div className="container education-cards">
        <div className="card education-header">
          <a href="/#work" className="project-back-link">← Back to my work</a>
          <h1>Education and Certificates</h1>
          <p className="education-intro">
            The programmes I have studied, what I learned there, and my diplomas and certificates.
          </p>
        </div>

        {/* Table of contents: a link to every card on this page.
            It stays under the header while the user scrolls. */}
        <div className="education-toc-bar">
          <nav className="education-toc" aria-label="Contents">
            <h2>Contents</h2>
            <ol>
              {education.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.title}</a>
                </li>
              ))}
              <li>
                <a href="#more-certificates">More certificates</a>
              </li>
            </ol>
          </nav>
        </div>

        {education.map((item) => (
          <article key={item.id} id={item.id} className="card education-card">
            <p className="education-dates">{item.dates}</p>
            <h2>{item.title}</h2>
            <p className="education-school">
              {item.schoolUrl ? (
                <a href={item.schoolUrl} target="_blank" rel="noreferrer">
                  {item.school}
                </a>
              ) : (
                item.school
              )}
            </p>

            {item.summary && <p className="education-summary">{item.summary}</p>}

            {item.modules && (
              <ol className="education-modules">
                {item.modules.map((module, index) => (
                  <li key={module.title} className="education-module">
                    <span className="education-number">{String(index + 1).padStart(2, '0')}</span>
                    <h3>{module.title}</h3>
                    <ul>
                      {module.topics.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            )}

            {item.points && (
              <ul className="education-points">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}

            {item.courses && (
              <div className="education-table-wrapper">
                <table className="education-table">
                  <thead>
                    <tr>
                      <th>Course</th>
                      <th>Credits</th>
                      <th>Grade</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {item.courses.map((course) => (
                      <tr key={course.name}>
                        <td>{course.name}</td>
                        <td>{course.credits}</td>
                        <td>{course.grade}</td>
                        <td>{course.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="education-table-note">
                  Credits are Swedish higher vocational education credits: 5 credits are one week of
                  full-time study.
                </p>
              </div>
            )}

            {item.image && (
              <img
                src={item.image}
                alt={`Certificate: ${item.title}`}
                className="education-certificate"
              />
            )}

            <div className="education-links">
              {item.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-outline"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </article>
        ))}

        <div id="more-certificates" className="card education-more">
          <h2>More certificates</h2>
          <p>All my other certificates from courses are collected in one GitHub repository.</p>
          <a
            href="https://github.com/alakhmakova/Educational_certificates"
            target="_blank"
            rel="noreferrer"
            className="button"
          >
            All certificates on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export default EducationPage
