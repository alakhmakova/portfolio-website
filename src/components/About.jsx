import SectionTitle from './SectionTitle.jsx'
import './About.css'

// About section: three cards with text and a wide picture.
function About() {
  return (
    <section className="section-cream about">
      <div className="container">
        <SectionTitle id="about" label="About Me" title="Why I Want to Work in IT" />

        <div className="about-grid">
          <div className="about-card about-story">
            <h3>What I Bring</h3>
            <p>
              I am driven, curious and passionate about technology, and I love
              learning new things. I have a strong analytical mind and enjoy breaking
              complex problems down and solving them. I communicate clearly and
              constructively, work well in a team and keep a positive, calm attitude,
              even under pressure. I am thorough and structured, I take initiative and
              I want to make a difference. I like to learn from others and to share
              what I know.
            </p>
          </div>

          <div className="about-card about-goal">
            <h3>What IT Means to Me</h3>
            <p>
              Information technology is our future, and I want to help create it, not
              only consume it. In IT I can apply my analytical mind and my love of
              problem solving, and at the same time show my creativity and curiosity
              and share new ideas. IT gives me what matters most to me: the chance to
              keep growing and to set myself challenging but achievable goals. And it
              lets me put the way I work into products of real quality that people
              need.
            </p>
          </div>

          <div className="about-card about-button">
            <a href="#work" className="button">My Projects</a>
          </div>

          <img
            src="/images/about.jpg"
            alt="Illustration of a woman untangling a long, knotted thread"
            className="about-image"
          />
        </div>
      </div>
    </section>
  )
}

export default About
