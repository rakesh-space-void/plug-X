import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Zap, BatteryCharging, Coins, Activity, ShieldCheck } from 'lucide-react';
import { Charger, Booking } from '../types';
import VerificationBadge from '../components/VerificationBadge';

const AdminDashboard = () => {
  const { user, chargers, bookings, transactions, toggleChargerStatus } = useAppContext() as any;

  if (!user || user.role !== 'admin') return <div className="page-container">Access Denied.</div>;

  const totalChargers = chargers.length;
  const activeChargers = chargers.filter((c: Charger) => c.status === 'Available').length;
  const totalBookings = bookings.length;
  const platformRevenue = bookings.reduce((sum: number, b: Booking) => sum + (b.totalPrice * 0.1), 0); // Mock 10% fee
  
  // Recent 5 chargers
  const recentChargers = [...chargers].reverse().slice(0, 5);

  return (
    <div className="page-container animate-fade-in" style={{ maxWidth: '1000px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: '0 0 0.5rem 0' }}>Admin Dashboard</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage platform operations and analytics.</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)', background: 'rgba(16, 185, 129, 0.1)', padding: '0.5rem 1rem', borderRadius: '2rem' }}>
          <ShieldCheck size={18} />
          <span style={{ fontWeight: 600 }}>System Live</span>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(0, 210, 255, 0.1)', padding: '1rem', borderRadius: '50%' }}>
             <BatteryCharging size={24} color="var(--primary)" />
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Total Chargers</p>
            <h3 style={{ fontSize: '1.5rem', margin: 0 }}>{totalChargers}</h3>
          </div>
        </div>
        
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '1rem', borderRadius: '50%' }}>
             <Activity size={24} color="var(--success)" />
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Active Listings</p>
            <h3 style={{ fontSize: '1.5rem', margin: 0 }}>{activeChargers}</h3>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '1rem', borderRadius: '50%' }}>
             <Zap size={24} color="var(--warning)" />
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Global Bookings</p>
            <h3 style={{ fontSize: '1.5rem', margin: 0 }}>{totalBookings}</h3>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(167, 139, 250, 0.1)', padding: '1rem', borderRadius: '50%' }}>
             <Coins size={24} color="#a78bfa" />
          </div>
          <div>
             <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Platform Revenue</p>
             <h3 style={{ fontSize: '1.5rem', margin: 0 }}>₹{platformRevenue.toFixed(2)}</h3>
          </div>
        </div>
      </div>

      <h3 style={{ marginBottom: '1rem' }}>Recent Charger Listings</h3>
      <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ background: 'rgba(255,255,255,0.05)' }}>
            <tr>
              <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Charger Name</th>
              <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Location</th>
              <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Status</th>
              <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: 500 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {recentChargers.map((c: Charger) => (
              <tr key={c.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {c.name}
                    <VerificationBadge type="charger" isVerified={c.isVerified} showText={false} />
                  </div>
                </td>
                <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{c.location}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ 
                    display: 'inline-flex', padding: '0.2rem 0.5rem', borderRadius: '1rem', fontSize: '0.75rem',
                    background: c.status === 'Available' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                    color: c.status === 'Available' ? 'var(--success)' : 'var(--error)'
                  }}>
                    {c.status}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>
                  <button 
                    onClick={() => toggleChargerStatus(c.id)}
                    className="btn btn-outline" 
                    style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}
                  >
                    Toggle Status
                  </button>
                </td>
              </tr>
            ))}
            {recentChargers.length === 0 && (
              <tr>
                <td colSpan={4} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No chargers listed yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
