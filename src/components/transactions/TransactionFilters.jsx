import { TRANSACTION_CATEGORIES } from '../../utils/categories.js'

const allCategories = [...new Set(Object.values(TRANSACTION_CATEGORIES).flat())]

function TransactionFilters({
  search,
  onSearchChange,
  type,
  onTypeChange,
  category,
  onCategoryChange,
}) {
  return (
    <section aria-label="Filtros de movimientos" className="card border-0 shadow-sm mb-4">
      <div className="card-body">
        <div className="row g-3">
          <div className="col-12 col-md-4">
            <label className="form-label fw-semibold" htmlFor="transaction-search">
              Buscar concepto
            </label>
            <input
              className="form-control"
              id="transaction-search"
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Escribe para buscar"
              type="search"
              value={search}
            />
          </div>
          <div className="col-12 col-md-4">
            <label className="form-label fw-semibold" htmlFor="transaction-type">
              Tipo
            </label>
            <select
              className="form-select"
              id="transaction-type"
              onChange={(event) => onTypeChange(event.target.value)}
              value={type}
            >
              <option value="all">Todos</option>
              <option value="income">Ingresos</option>
              <option value="expense">Gastos</option>
            </select>
          </div>
          <div className="col-12 col-md-4">
            <label className="form-label fw-semibold" htmlFor="transaction-category-filter">
              Categoría
            </label>
            <select
              className="form-select"
              id="transaction-category-filter"
              onChange={(event) => onCategoryChange(event.target.value)}
              value={category}
            >
              <option value="all">Todas</option>
              {allCategories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TransactionFilters
