import RecentTransactions from '../components/dashboard/RecentTransactions.jsx'
import SummaryCard from '../components/dashboard/SummaryCard.jsx'
import { formatCurrency } from '../utils/currency.js'
import { calculateFinancialSummary } from '../utils/financialCalculations.js'
import useTransactions from '../hooks/useTransactions.js'

function Dashboard() {
  const { transactions } = useTransactions()
  const summary = calculateFinancialSummary(transactions)
  const recentTransactions = [...transactions]
    .sort((first, second) => second.date.localeCompare(first.date))
    .slice(0, 5)

  return (
    <main className="container py-4 py-lg-5">
      <header className="mb-4 mb-lg-5">
        <p className="small text-success fw-semibold text-uppercase mb-2">
          MoneyTracker
        </p>
        <h1 className="h2 fw-bold mb-2">Resumen financiero</h1>
        <p className="text-secondary mb-0">
          Consulta el estado general de tus ingresos y gastos.
        </p>
      </header>

      <section
        aria-label="Resumen de finanzas"
        className="row g-3 g-lg-4 mb-4 mb-lg-5"
      >
        <div className="col-12 col-md-6 col-xl-3">
          <SummaryCard
            title="Balance"
            value={formatCurrency(summary.balance)}
            description="Ingresos menos gastos"
          />
        </div>
        <div className="col-12 col-md-6 col-xl-3">
          <SummaryCard
            title="Ingresos"
            value={formatCurrency(summary.income)}
            description="Total registrado"
            variant="income"
          />
        </div>
        <div className="col-12 col-md-6 col-xl-3">
          <SummaryCard
            title="Gastos"
            value={formatCurrency(summary.expenses)}
            description="Total registrado"
            variant="expense"
          />
        </div>
        <div className="col-12 col-md-6 col-xl-3">
          <SummaryCard
            title="Movimientos"
            value={summary.transactionCount}
            description="Ingresos y gastos registrados"
          />
        </div>
      </section>

      <section className="row g-4">
        <div className="col-12 col-lg-7">
          <article className="card h-100 border-0 shadow-sm">
            <div className="card-body p-4">
              <h2 className="h5 fw-semibold mb-4">Ingresos y gastos</h2>
              <div
                className="text-center rounded-3 bg-body-tertiary px-3 py-5"
                role="status"
              >
                <p className="text-secondary mb-0">
                  El resumen visual estará disponible cuando haya movimientos
                  registrados.
                </p>
              </div>
            </div>
          </article>
        </div>
        <div className="col-12 col-lg-5">
          <article className="card h-100 border-0 shadow-sm">
            <div className="card-body p-4">
              <h2 className="h5 fw-semibold mb-4">Movimientos recientes</h2>
              <RecentTransactions transactions={recentTransactions} />
            </div>
          </article>
        </div>
      </section>
    </main>
  )
}

export default Dashboard
