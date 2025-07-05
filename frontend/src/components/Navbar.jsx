import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navStyle = {
    background: 'linear-gradient(90deg, #1f1f1f, #343434)',
    borderBottom: '3px solid #ffc107',
  };

  const brandStyle = {
    color: 'white',
    fontWeight: 'bold',
    fontSize: '1.5rem',
    textDecoration: 'none',
  };

  const linkStyle = {
    color: 'white',
    fontWeight: '500',
    textDecoration: 'none',
  };

  const linkHoverStyle = {
    color: '#ffc107',
  };

  const logoutBtnStyle = {
    backgroundColor: '#ffc107',
    border: 'none',
    fontWeight: '600',
    padding: '0.25rem 0.75rem',
  };

  return (
    <nav className="navbar navbar-expand-lg shadow-sm px-4" style={navStyle}>
      <Link className="navbar-brand" to="/" style={brandStyle}>
        🎬 Movie<span style={{ color: '#ffc107' }}>Booking</span>
      </Link>

      <button
        className="navbar-toggler bg-light"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
        <ul className="navbar-nav gap-2 align-items-center">
          <li className="nav-item">
            <Link
              className="nav-link"
              to="/"
              style={linkStyle}
              onMouseOver={e => e.currentTarget.style.color = linkHoverStyle.color}
              onMouseOut={e => e.currentTarget.style.color = linkStyle.color}
            >
              Home
            </Link>
          </li>

          {!user && (
            <>
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/login"
                  style={linkStyle}
                  onMouseOver={e => e.currentTarget.style.color = linkHoverStyle.color}
                  onMouseOut={e => e.currentTarget.style.color = linkStyle.color}
                >
                  Login
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/register"
                  style={linkStyle}
                  onMouseOver={e => e.currentTarget.style.color = linkHoverStyle.color}
                  onMouseOut={e => e.currentTarget.style.color = linkStyle.color}
                >
                  Register
                </Link>
              </li>
            </>
          )}

          {user && (
            <li className="nav-item">
              <button
                onClick={handleLogout}
                className="btn btn-sm"
                style={logoutBtnStyle}
              >
                Logout
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}
