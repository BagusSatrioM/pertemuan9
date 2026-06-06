import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) =>
    location.pathname === path ? 'nav-link active' : 'nav-link';

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">🎯</span>
        <span className="brand-text">EventMS</span>
      </div>
      <div className="navbar-menu">
        <Link to="/dashboard" className={isActive('/dashboard')}>Dashboard</Link>
        <Link to="/categories" className={isActive('/categories')}>Kategori</Link>
        <Link to="/pembicara" className={isActive('/pembicara')}>Pembicara</Link>
        <Link to="/events" className={isActive('/events')}>Event</Link>
        <Link to="/users" className={isActive('/users')}>User</Link>
        <Link to="/biodata" className={isActive('/biodata')}>Biodata</Link>
      </div>
      <div className="navbar-user">
        <span className="user-info">👤 {user?.nama} ({user?.nim})</span>
        <button onClick={handleLogout} className="btn-logout">Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
