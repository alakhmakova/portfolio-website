import './Footer.css'

// The current year for the copyright line.
const year = new Date().getFullYear()

// Site footer: three dark cards with the name, the contacts and the copyright.
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-cards">
        <div className="footer-card">
          <p className="footer-name">A. Lakhmakova</p>
          <div className="footer-links">
            <a href="https://linkedin.com/in/anastasiya-lakhmakova" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://github.com/alakhmakova" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>

        <div className="footer-card">
          <a href="mailto:anastasiya.lakhmakova@gmail.com">anastasiya.lakhmakova@gmail.com</a>
          <p>Malmö, Sweden</p>
        </div>

        <div className="footer-card">
          <p>© {year} Anastasiya Lakhmakova</p>
          <p>Built with React and Vite</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
