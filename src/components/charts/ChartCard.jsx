function ChartCard({ title, dataAvailable, emptyMessage, children }) {
  return (
    <article className="card h-100 border-0 shadow-sm">
      <div className="card-body p-4">
        <h2 className="h5 fw-semibold mb-4">{title}</h2>
        {dataAvailable ? (
          children
        ) : (
          <div className="d-flex align-items-center justify-content-center text-center rounded-3 bg-body-tertiary p-4 h-100">
            <p className="text-secondary mb-0" role="status">
              {emptyMessage}
            </p>
          </div>
        )}
      </div>
    </article>
  )
}

export default ChartCard
