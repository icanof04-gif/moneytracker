import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import App from './App.jsx'

const fallbackRoute = new URLSearchParams(window.location.search)
if (fallbackRoute.has('p')) {
  const route = fallbackRoute.get('p') ?? ''
  const query = fallbackRoute.get('q')
  const hash = fallbackRoute.get('h')
  const restoredUrl = `${import.meta.env.BASE_URL}${route.replace(/^\/+/, '')}${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`
  window.history.replaceState(null, '', restoredUrl)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
