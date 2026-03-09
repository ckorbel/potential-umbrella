import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

export function Navbar() {
  const location = useLocation()

  return (
    <nav className="navbar">
      <div className="navbar__links">
        <Link
          to="/"
          className={`navbar__link ${location.pathname === '/' ? 'navbar__link--active' : ''}`}
        >
          Home
        </Link>
        <Link
          to="/characters"
          className={`navbar__link ${location.pathname === '/characters' ? 'navbar__link--active' : ''}`}
        >
          Characters
        </Link>
        <Link
          to="/models"
          className={`navbar__link ${location.pathname === '/models' ? 'navbar__link--active' : ''}`}
        >
          Models
        </Link>
      </div>
    </nav>
  )
}
