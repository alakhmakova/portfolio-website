// Sends a message from the contact form to Formspree (formspree.io).
// Formspree saves the message and sends it to my e-mail.
// The form id comes from .env.local (locally) or from the Vercel settings.
const formId = import.meta.env.VITE_FORMSPREE_FORM_ID

export async function sendContactMessage(name, email, message) {
  const response = await fetch(`https://formspree.io/f/${formId}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // Ask Formspree for a JSON answer instead of its own thank-you page.
      Accept: 'application/json',
    },
    body: JSON.stringify({ name, email, message }),
  })

  if (!response.ok) {
    throw new Error(`The message could not be sent (status ${response.status}).`)
  }
}
