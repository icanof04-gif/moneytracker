function SummaryCard({ title, value, description, variant = 'default' }) {
  const valueClassName = {
    default: 'text-body-emphasis',
    income: 'text-success',
    expense: 'text-danger',
  }[variant]

  return (
    <article className="card h-100 border-0 shadow-sm">
      <div className="card-body p-4">
        <h2 className="h6 text-secondary mb-3">{title}</h2>
        <p className={`h3 fw-bold mb-2 ${valueClassName}`}>{value}</p>
        <p className="small text-secondary mb-0">{description}</p>
      </div>
    </article>
  )
}

export default SummaryCard
