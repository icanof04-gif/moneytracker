import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Income from './pages/Income.jsx'
import Expense from './pages/Expense.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ExchangeRates from './pages/ExchangeRates.jsx'
import Transactions from './pages/Transactions.jsx'
import PlaceholderPage from './pages/PlaceholderPage.jsx'
import MainLayout from './components/layout/MainLayout.jsx'
import TransactionsProvider from './contexts/TransactionsProvider.jsx'

const Statistics = lazy(() => import('./pages/Statistics.jsx'))

function App() {
  return (
    <TransactionsProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route element={<Dashboard />} path="/" />
            <Route element={<Income />} path="/income" />
            <Route element={<Expense />} path="/expense" />
            <Route element={<Transactions />} path="/transactions" />
            <Route
              element={
                <Suspense
                  fallback={
                    <main className="container py-5">
                      <p role="status">Cargando estadísticas…</p>
                    </main>
                  }
                >
                  <Statistics />
                </Suspense>
              }
              path="/statistics"
            />
            <Route element={<ExchangeRates />} path="/exchange" />
            <Route
              element={
                <PlaceholderPage
                  description="La planificación de presupuestos no forma parte de los issues actuales."
                  title="Presupuestos"
                />
              }
              path="/budgets"
            />
            <Route
              element={
                <PlaceholderPage
                  description="La dirección solicitada no existe."
                  title="Página no encontrada"
                />
              }
              path="*"
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </TransactionsProvider>
  )
}

export default App
