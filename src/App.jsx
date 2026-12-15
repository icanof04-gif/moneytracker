import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Income from './pages/Income.jsx'
import Dashboard from './pages/Dashboard.jsx'
import PlaceholderPage from './pages/PlaceholderPage.jsx'
import MainLayout from './components/layout/MainLayout.jsx'
import TransactionsProvider from './contexts/TransactionsProvider.jsx'

function App() {
  return (
    <TransactionsProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route element={<Dashboard />} path="/" />
            <Route element={<Income />} path="/income" />
            <Route
              element={
                <PlaceholderPage
                  description="El formulario para registrar gastos se implementará en su issue."
                  title="Gastos"
                />
              }
              path="/expense"
            />
            <Route
              element={
                <PlaceholderPage
                  description="El historial de movimientos se implementará en su issue."
                  title="Movimientos"
                />
              }
              path="/transactions"
            />
            <Route
              element={
                <PlaceholderPage
                  description="Las estadísticas estarán disponibles cuando se implemente su issue."
                  title="Estadísticas"
                />
              }
              path="/statistics"
            />
            <Route
              element={
                <PlaceholderPage
                  description="La consulta de tipos de cambio se implementará en su issue."
                  title="Divisas"
                />
              }
              path="/exchange"
            />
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
