import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

export function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { isAuthenticated, user, logout } = useAuth()

  function handleLogout() {
    logout()
    navigate('/login')
  }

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

      <div className="navbar__auth">
        {isAuthenticated ? (
          <>
            <span className="navbar__user">{user?.name}</span>
            <button className="navbar__logout" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className={`navbar__link ${location.pathname === '/login' ? 'navbar__link--active' : ''}`}
            >
              Log in
            </Link>
            <Link to="/signup" className="navbar__signup">
              Sign up
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}
