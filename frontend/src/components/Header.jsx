
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Header() {

  const navigate = useNavigate();

  const { isAuthenticated, token, logout } = useAuth();

  // Get dashboard path according to logged-in user's role
  const getDashboardPath = () => {

    if (!isAuthenticated || !token) {
      return '/';
    }

    try {

      const payload = JSON.parse(atob(token.split('.')[1]));

      if (payload.role === 'ADMIN') {
        return '/admin-dashboard';
      }

      if (payload.role === 'USER') {
        return '/user-dashboard';
      }

      return '/';

    } catch (error) {

      console.error('Unable to identify user role:', error);

      return '/';
    }
  };

  const dashboardPath = getDashboardPath();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getNavClass = ({ isActive }) =>
    isActive ? 'nav-link active' : 'nav-link';

  return (
    <header className="main-header">

      <Link to={dashboardPath} className="brand-logo">
        <span className="brand-icon">E</span>
        <span>Event<span className="brand-highlight">Ease</span></span>
      </Link>

      <nav className="main-nav">

        <NavLink to={dashboardPath} className={getNavClass} end>
          Home
        </NavLink>

        <NavLink to="/events" className={getNavClass}>
          Events
        </NavLink>

        <NavLink to="/about" className={getNavClass}>
          About
        </NavLink>

        <NavLink to="/contact" className={getNavClass}>
          Contact
        </NavLink>

      </nav>

      <div className="header-actions">

        {!isAuthenticated ? (
          <>
            <Link to="/login" className="login-btn">
              Login
            </Link>

            <Link to="/register" className="register-btn">
              Get Started
            </Link>
          </>
        ) : (
          <button
            type="button"
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout <span>→</span>
          </button>
        )}

      </div>

    </header>
  );
}

export default Header;
