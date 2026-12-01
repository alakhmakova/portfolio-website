import './Hero.css'

// First section of the home page: a picture on the left and a card
// with my name, title and a short introduction on the right.
function Hero() {
  return (
    <section className="hero section-lime">
      <div className="container hero-cards">
        <img
          src="/images/hero.jpg"
          alt="Illustration of a woman holding up a laptop with a check mark"
          className="hero-image"
        />

        <div className="card hero-text">
          <p className="hero-role">Backend Developer · Malmö</p>
          <h1>Anastasiya Lakhmakova</h1>
          <p className="hero-intro">
            In May 2026 I graduated from JENSEN Education, a higher vocational
            school, as a System Developer with Test Focus, and now I am looking
            for my first job as a backend developer. I build backend applications
            with C#/.NET, Java and Spring Boot, and I work with databases from
            start to finish: I design the database and connect it to the
            application with Hibernate or Entity Framework. I also build frontends
            with React, JavaScript, HTML and CSS, and I have deployed applications
            to GitHub Pages, Vercel and Google Cloud.
          </p>
          <div className="hero-buttons">
            <a href="#work" className="button">See My Work</a>
            <a href="#contact" className="button button-outline">Get In Touch</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
