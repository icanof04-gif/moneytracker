import { Outlet } from 'react-router-dom'
import useTransactions from '../../hooks/useTransactions.js'
import Navigation from './Navigation.jsx'

function MainLayout() {
  const { isLoading, error } = useTransactions()

  return (
    <div className="min-vh-100">
      <Navigation />
      {isLoading && (
        <div className="container pt-3">
          <p className="alert alert-info mb-0" role="status">
            Conectando con Firebase y cargando movimientos…
          </p>
        </div>
      )}
      {!isLoading && error && (
        <div className="container pt-3">
          <p className="alert alert-warning mb-0" role="alert">
            {error}
          </p>
        </div>
      )}
      <Outlet />
    </div>
  )
}

export default MainLayout
