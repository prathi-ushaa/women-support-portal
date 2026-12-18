import { NavLink, Link, useNavigate } from 'react-router-dom';
import { isLoggedIn, logout } from '../api.js';

export default function Navbar() {
  const navigate = useNavigate();
  const loggedIn = isLoggedIn();

  function handleLogout() {
    logout();
    navigate('/admin/login');
  }

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <Link to="/" className="brand">Women Support Portal</Link>
        <nav aria-label="Main">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/resources">Resources</NavLink>
          {loggedIn ? (
            <>
              <NavLink to="/admin/dashboard">Dashboard</NavLink>
              <button className="linklike" onClick={handleLogout}>Log out</button>
            </>
          ) : (
            <NavLink to="/admin/login">Admin login</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
