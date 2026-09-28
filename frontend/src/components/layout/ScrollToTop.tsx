import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Sin UI: al cambiar de ruta deja la página en el header.
// (Las SPA no recargan el documento, así que sin esto se conserva el scroll.)
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])

  return null
}
