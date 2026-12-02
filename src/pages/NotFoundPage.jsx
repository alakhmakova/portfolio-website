// Page shown when the address does not match any page.
function NotFoundPage() {
  return (
    <section className="section-lime" style={{ padding: '0 0 16px' }}>
      <div className="container">
        <div className="card" style={{ padding: '48px' }}>
          <h1>Page not found</h1>
          <p style={{ margin: '16px 0 32px' }}>This page does not exist.</p>
          <a href="/" className="button">Go to the home page</a>
        </div>
      </div>
    </section>
  )
}

export default NotFoundPage
