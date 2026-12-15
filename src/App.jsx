function App() {
  return (
    <main className="container min-vh-100 d-flex align-items-center py-5">
      <section className="mx-auto text-center" aria-labelledby="app-title">
        <p className="text-success fw-semibold text-uppercase small mb-2">
          Gestión de finanzas personales
        </p>
        <h1 id="app-title" className="display-5 fw-bold text-body-emphasis">
          MoneyTracker
        </h1>
        <p className="lead text-secondary">
          Tu espacio para organizar ingresos y gastos.
        </p>
        <div className="alert alert-light border mt-4 mb-0" role="status">
          <span className="fw-semibold">Proyecto en preparación.</span>{' '}
          La aplicación se desarrollará paso a paso.
        </div>
      </section>
    </main>
  )
}

export default App
