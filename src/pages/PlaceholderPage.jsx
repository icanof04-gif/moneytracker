import { Link } from 'react-router-dom'

function PlaceholderPage({ title, description }) {
  return (
    <main className="container py-4 py-lg-5">
      <p className="small text-success fw-semibold text-uppercase mb-2">
        MoneyTracker
      </p>
      <h1 className="h2 fw-bold mb-3">{title}</h1>
      <div className="alert alert-light border" role="status">
        <p className="fw-semibold mb-1">Sección en preparación</p>
        <p className="mb-0">{description}</p>
      </div>
      <Link className="btn btn-outline-success" to="/">
        Volver al Dashboard
      </Link>
    </main>
  )
}

export default PlaceholderPage
