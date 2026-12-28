import { useState } from 'react'
import BalanceTrendChart from '../components/charts/BalanceTrendChart.jsx'
import ExpenseCategoryChart from '../components/charts/ExpenseCategoryChart.jsx'
import IncomeExpenseChart from '../components/charts/IncomeExpenseChart.jsx'
import SummaryCard from '../components/dashboard/SummaryCard.jsx'
import useTransactions from '../hooks/useTransactions.js'
import { formatCurrency } from '../utils/currency.js'
import { calculateFinancialSummary } from '../utils/financialCalculations.js'
import {
  calculateExpenseCategoryBreakdown,
  calculateMonthlyBreakdown,
  filterTransactionsByMonths,
  getLastMonths,
} from '../utils/statistics.js'

function Statistics() {
  const { transactions } = useTransactions()
  const [period, setPeriod] = useState(6)
  const months = getLastMonths(period)
  const periodTransactions = filterTransactionsByMonths(transactions, months)
  const summary = calculateFinancialSummary(periodTransactions)
  const monthlyData = calculateMonthlyBreakdown(periodTransactions, months)
  const categoryData = calculateExpenseCategoryBreakdown(periodTransactions)

  return (
    <main className="container py-4 py-lg-5">
      <header className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
        <div>
          <p className="small text-success fw-semibold text-uppercase mb-2">
            MoneyTracker
          </p>
          <h1 className="h2 fw-bold mb-2">Estadísticas</h1>
          <p className="text-secondary mb-0">
            Analiza tus movimientos reales por periodo.
          </p>
        </div>
        <div>
          <label className="form-label fw-semibold" htmlFor="statistics-period">
            Periodo
          </label>
          <select
            className="form-select"
            id="statistics-period"
            onChange={(event) => setPeriod(Number(event.target.value))}
            value={period}
          >
            <option value={3}>Últimos 3 meses</option>
            <option value={6}>Últimos 6 meses</option>
            <option value={12}>Últimos 12 meses</option>
          </select>
        </div>
      </header>

      <section
        aria-label="Totales del periodo"
        className="row g-3 g-lg-4 mb-4"
      >
        <div className="col-12 col-md-4">
          <SummaryCard
            description="Ingresos registrados en el periodo"
            title="Ingresos"
            value={formatCurrency(summary.income)}
            variant="income"
          />
        </div>
        <div className="col-12 col-md-4">
          <SummaryCard
            description="Gastos registrados en el periodo"
            title="Gastos"
            value={formatCurrency(summary.expenses)}
            variant="expense"
          />
        </div>
        <div className="col-12 col-md-4">
          <SummaryCard
            description="Ingresos menos gastos"
            title="Balance"
            value={formatCurrency(summary.balance)}
          />
        </div>
      </section>

      <section aria-label="Gráficos financieros" className="row g-4">
        <div className="col-12">
          <IncomeExpenseChart data={monthlyData} />
        </div>
        <div className="col-12 col-xl-6">
          <ExpenseCategoryChart data={categoryData} />
        </div>
        <div className="col-12 col-xl-6">
          <BalanceTrendChart
            data={monthlyData}
            hasTransactions={periodTransactions.length > 0}
          />
        </div>
      </section>
    </main>
  )
}

export default Statistics
