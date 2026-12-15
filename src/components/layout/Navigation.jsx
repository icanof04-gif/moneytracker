import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const navigationItems = [
  { label: 'Dashboard', to: '/' },
  { label: 'Ingresos', to: '/income' },
  { label: 'Gastos', to: '/expense' },
  { label: 'Movimientos', to: '/transactions' },
  { label: 'Estadísticas', to: '/statistics' },
  { label: 'Divisas', to: '/exchange' },
  { label: 'Presupuestos', to: '/budgets' },
]

function Navigation() {
  const [isExpanded, setIsExpanded] = useState(false)

  function closeMenu() {
    setIsExpanded(false)
  }

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom">
      <div className="container">
        <NavLink
          className="navbar-brand fw-bold text-success"
          to="/"
          onClick={closeMenu}
        >
          MoneyTracker
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="primary-navigation"
          aria-expanded={isExpanded}
          aria-label={isExpanded ? 'Cerrar navegación' : 'Abrir navegación'}
          onClick={() => setIsExpanded((expanded) => !expanded)}
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div
          className={`collapse navbar-collapse${isExpanded ? ' show' : ''}`}
          id="primary-navigation"
        >
          <div className="navbar-nav ms-auto">
            {navigationItems.map((item) => (
              <NavLink
                className={({ isActive }) =>
                  `nav-link${isActive ? ' active fw-semibold' : ''}`
                }
                end={item.to === '/'}
                key={item.to}
                to={item.to}
                onClick={closeMenu}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
