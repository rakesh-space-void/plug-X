import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Zap, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout, switchRole, darkMode, toggleDarkMode, notifications } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => { logout(); navigate('/'); };

  const isOnDashboard = location.pathname.startsWith('/dashboard');

  return (
    <nav style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '1rem 2rem', backgroundColor: 'var(--surface)',
      borderBottom: '1px solid rgba(255,255,255,0.05)', position: 'sticky', top: 0, zIndex: 100
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
        <Zap color="var(--primary)" size={28} />
        <span className="text-gradient">PlugX</span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        {user ? (
          <>
            {/* Role switcher */}
            <div style={{ display: 'flex', gap: '0.25rem', background: 'rgba(0,0,0,0.2)', padding: '0.2rem', borderRadius: '2rem' }}>
              <button onClick={() => { switchRole('driver'); navigate('/driver'); }} style={{ padding: '0.35rem 0.9rem', borderRadius: '2rem', background: user.role === 'driver' ? 'var(--primary)' : 'transparent', color: 'white', fontWeight: user.role === 'driver' ? 600 : 400, fontSize: '0.875rem' }}>Driver</button>
              <button onClick={() => { switchRole('host'); navigate('/host'); }} style={{ padding: '0.35rem 0.9rem', borderRadius: '2rem', background: user.role === 'host' ? 'var(--secondary)' : 'transparent', color: 'white', fontWeight: user.role === 'host' ? 600 : 400, fontSize: '0.875rem' }}>Host</button>
              <button onClick={() => { switchRole('admin'); navigate('/admin'); }} style={{ padding: '0.35rem 0.9rem', borderRadius: '2rem', background: user.role === 'admin' ? 'var(--warning)' : 'transparent', color: 'white', fontWeight: user.role === 'admin' ? 600 : 400, fontSize: '0.875rem' }}>Admin</button>
            </div>

            <button onClick={toggleDarkMode} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '0.25rem', display: 'flex', alignItems: 'center', fontSize: '1.2rem' }} title="Toggle theme">
              {darkMode ? '☀️' : '🌙'}
            </button>

            {/* Notification bell */}
            <div style={{ position: 'relative', cursor: 'pointer', fontSize: '1.2rem', color: 'var(--text-muted)' }} onClick={() => navigate('/dashboard')}>
              🔔
              {notifications && <span style={{ position: 'absolute', top: 0, right: 0, width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)' }} />}
            </div>

            {/* Dashboard link */}
            <button
              onClick={() => navigate('/dashboard')}
              className="btn"
              style={{
                display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.4rem 0.9rem', fontSize: '0.875rem',
                background: isOnDashboard ? 'rgba(0,210,255,0.15)' : 'rgba(255,255,255,0.05)',
                border: `1px solid ${isOnDashboard ? 'var(--primary)' : 'rgba(255,255,255,0.1)'}`,
                color: isOnDashboard ? 'var(--primary)' : 'var(--text)'
              }}
            >
              <span style={{fontSize: '1rem'}}>☰</span> Dashboard
            </button>

            <button onClick={handleLogout} className="btn btn-outline" style={{ display: 'flex', gap: '0.4rem', padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
              <LogOut size={16} /> Logout
            </button>
          </>
        ) : (
          <>
            <button onClick={toggleDarkMode} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', fontSize: '1.2rem' }}>
              {darkMode ? '☀️' : '🌙'}
            </button>
            <Link to="/login" className="btn btn-outline">Login</Link>
            <Link to="/login" className="btn btn-primary">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
