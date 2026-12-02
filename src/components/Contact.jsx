import { useState } from 'react'
import './Contact.css'

// Contact section: a heading on the left and a form on the right.
// The form does not need a server: when it is sent, it opens the
// visitor's e-mail program with a new letter to me.
function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    // Stop the browser from reloading the page.
    event.preventDefault()

    if (name === '' || email === '' || message === '') {
      setError('Please fill in all fields.')
      return
    }

    if (!email.includes('@')) {
      setError('Please write a correct e-mail address.')
      return
    }

    setError('')
    const subject = `Message from ${name}`
    const body = `${message}\n\n${name}, ${email}`
    window.location.href =
      `mailto:anastasiya.lakhmakova@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section id="contact" className="section-lime contact">
      <div className="container">
        <div className="card contact-card">
          <div>
            <h2>Get in Touch with Me</h2>
            <p className="contact-text">
              I am looking for my first job as a developer. Write to me, I will be
              happy to talk.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <label>
              Name *
              <input type="text" value={name} onChange={(event) => setName(event.target.value)} />
            </label>

            <label>
              E-mail *
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
            </label>

            <label>
              Write a message *
              <textarea rows="4" value={message} onChange={(event) => setMessage(event.target.value)} />
            </label>

            {error && <p className="contact-error">{error}</p>}

            <button type="submit" className="button">Submit</button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
