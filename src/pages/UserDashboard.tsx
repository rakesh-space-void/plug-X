import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import ProfileSection from './dashboard/ProfileSection';
import ReviewsSection from './dashboard/ReviewsSection';
import WalletSection from './dashboard/WalletSection';
import DriverSection from './dashboard/DriverSection';
import HostSection from './dashboard/HostSection';
import HelpSection from './dashboard/HelpSection';
import SettingsSection from './dashboard/SettingsSection';
import MapSection from './dashboard/MapSection';
import {
  User, Star, Wallet, Car, Zap, HelpCircle, Settings,
  LogOut, Bell, Moon, Sun, Menu, X, ChevronRight, MapPin
} from 'lucide-react';
import '../styles/dashboard.css';

type Section = 'profile' | 'map' | 'reviews' | 'wallet' | 'driver' | 'host' | 'help' | 'settings';

const navItems: { id: Section; label: string; icon: React.ReactNode; description: string }[] = [
  { id: 'profile',  label: 'Profile',           icon: <User size={20} />,        description: 'Manage your details' },
  { id: 'map',      label: 'Find Chargers',     icon: <MapPin size={20} />,      description: 'Search map & booking' },
  { id: 'reviews',  label: 'Reviews & Ratings', icon: <Star size={20} />,        description: 'Your feedback history' },
  { id: 'wallet',   label: 'Energy Wallet',      icon: <Wallet size={20} />,      description: 'Balance & transactions' },
  { id: 'driver',   label: 'Driver Dashboard',   icon: <Car size={20} />,         description: 'Bookings & favourites' },
  { id: 'host',     label: 'Host Dashboard',     icon: <Zap size={20} />,         description: 'Chargers & earnings' },
  { id: 'help',     label: 'Help & Support',     icon: <HelpCircle size={20} />,  description: 'FAQs & contact' },
  { id: 'settings', label: 'Settings',           icon: <Settings size={20} />,    description: 'Account preferences' },
];

const UserDashboard = () => {
  const { user, logout, darkMode, toggleDarkMode, notifications } = useAppContext();
  const navigate = useNavigate();
  const [active, setActive] = useState<Section>(user?.role === 'driver' ? 'map' : 'profile');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!user) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
        <Zap size={48} color="var(--primary)" />
        <h2 style={{ margin: 0 }}>Please log in to access your dashboard</h2>
        <button className="btn btn-primary" onClick={() => navigate('/login')}>Go to Login</button>
      </div>
    );
  }

  const avatarInitial = user.name?.charAt(0)?.toUpperCase() || 'U';

  const renderSection = () => {
    switch (active) {
      case 'profile':  return <ProfileSection />;
      case 'map':      return <MapSection />;
      case 'reviews':  return <ReviewsSection />;
      case 'wallet':   return <WalletSection />;
      case 'driver':   return <DriverSection />;
      case 'host':     return <HostSection />;
      case 'help':     return <HelpSection />;
      case 'settings': return <SettingsSection />;
      default:         return <ProfileSection />;
    }
  };

  const handleNav = (id: Section) => {
    setActive(id);
    setSidebarOpen(false);
  };

  const Sidebar = () => (
    <aside className={`db-sidebar ${sidebarOpen ? 'db-sidebar-open' : ''}`}>
      {/* User info at top */}
      <div className="db-sidebar-user">
        <div className="db-sidebar-avatar">
          {user.profileImage
            ? <img src={user.profileImage} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
            : <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>{avatarInitial}</span>
          }
          {notifications && <span className="db-notif-dot" />}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: '0.95rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name}</p>
          <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {user.role === 'driver' ? '🚗 Driver' : '⚡ Host'} · {user.isVerified ? '✅ Verified' : '❌ Unverified'}
          </p>
        </div>
      </div>

      {/* Nav Items */}
      <nav className="db-nav">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`db-nav-item ${active === item.id ? 'db-nav-item-active' : ''}`}
            onClick={() => handleNav(item.id)}
          >
            <span className="db-nav-icon">{item.icon}</span>
            <span style={{ flex: 1, textAlign: 'left' }}>
              <span style={{ display: 'block', fontSize: '0.9rem', fontWeight: active === item.id ? 600 : 400 }}>{item.label}</span>
              <span style={{ display: 'block', fontSize: '0.72rem', color: active === item.id ? 'rgba(255,255,255,0.7)' : 'var(--text-muted)' }}>{item.description}</span>
            </span>
            {active === item.id && <ChevronRight size={16} style={{ flexShrink: 0 }} />}
          </button>
        ))}
      </nav>

      {/* Bottom actions */}
      <div className="db-sidebar-footer">
        <button className="db-footer-btn" onClick={toggleDarkMode} title="Toggle dark mode">
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
        <button className="db-footer-btn db-footer-logout" onClick={() => { logout(); navigate('/'); }} title="Logout">
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );

  return (
    <div className="db-layout">
      {/* Mobile overlay */}
      {sidebarOpen && <div className="db-overlay" onClick={() => setSidebarOpen(false)} />}

      <Sidebar />

      {/* Main content */}
      <div className="db-main">
        {/* Mobile top bar */}
        <div className="db-topbar">
          <button className="db-menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Zap size={20} color="var(--primary)" />
            <span className="text-gradient" style={{ fontWeight: 700, fontSize: '1.1rem' }}>PlugX</span>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <button onClick={toggleDarkMode} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '0.25rem' }}>
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div style={{ position: 'relative' }}>
              <Bell size={20} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
              {notifications && <span style={{ position: 'absolute', top: -3, right: -3, width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)' }} />}
            </div>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="db-breadcrumb">
          <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Dashboard</span>
          <ChevronRight size={14} color="var(--text-muted)" />
          <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 500 }}>
            {navItems.find(n => n.id === active)?.label}
          </span>
        </div>

        {/* Section content */}
        <div className="db-content">
          {renderSection()}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
