import { Outlet } from 'react-router-dom'
import Navigation from './Navigation.jsx'

function MainLayout() {
  return (
    <div className="min-vh-100">
      <Navigation />
      <Outlet />
    </div>
  )
}

export default MainLayout
