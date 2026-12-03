import { useState } from 'react'
import { sendContactMessage } from '../contactApi'
import './Contact.css'

// Contact section: a heading on the left and a form on the right.
// The form sends the message to Formspree, which e-mails it to me.
function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [isSent, setIsSent] = useState(false)

  async function handleSubmit(event) {
    // Stop the browser from reloading the page.
    event.preventDefault()

    if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
      setError('Please fill in all fields.')
      return
    }

    if (!email.includes('@')) {
      setError('Please write a correct e-mail address.')
      return
    }

    setError('')
    setIsSending(true)

    try {
      await sendContactMessage(name.trim(), email.trim(), message.trim())
      // Clear the form and show the thank-you text.
      setName('')
      setEmail('')
      setMessage('')
      setIsSent(true)
    } catch {
      setError('Sorry, the message could not be sent. Please try again later or write to anastasiya.lakhmakova@gmail.com.')
    } finally {
      setIsSending(false)
    }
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

          {isSent ? (
            <div className="contact-success" role="status">
              <p>Thank you for your message! I will answer you as soon as I can.</p>
              <button type="button" className="button button-outline" onClick={() => setIsSent(false)}>
                Write another message
              </button>
            </div>
          ) : (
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

              {error && <p className="contact-error" role="alert">{error}</p>}

              <button type="submit" className="button" disabled={isSending}>
                {isSending ? 'Sending...' : 'Submit'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact
