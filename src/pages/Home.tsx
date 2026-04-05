import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, MapPin, ShieldCheck, Coins } from 'lucide-react';

const Home = () => {
  return (
    <div className="page-container animate-fade-in" style={{ padding: 0, maxWidth: '100%' }}>
      {/* Hero Section */}
      <section style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '6rem 2rem',
        background: 'radial-gradient(circle at center, rgba(0, 210, 255, 0.15) 0%, var(--background) 70%)',
        minHeight: '80vh'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', background: 'rgba(58, 123, 213, 0.2)', padding: '0.5rem 1rem', borderRadius: '2rem' }}>
          <Zap size={20} color="var(--primary)" />
          <span style={{ color: 'var(--primary)', fontWeight: 600, letterSpacing: '1px' }}>THE AIRBNB FOR EV CHARGERS</span>
        </div>
        
        <h1 style={{ fontSize: '4.5rem', fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.1, maxWidth: '800px' }}>
          Find, Book, and Charge <span className="text-gradient">Anywhere</span>.
        </h1>
        
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '600px' }}>
          Connect with private EV charger owners around you. Charge your vehicle securely, or earn money by listing your unused charger.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/login" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
            Find a Charger Near Me
          </Link>
          <Link to="/login" className="btn btn-outline" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
            List My Charger
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '6rem 2rem', background: 'var(--surface)', maxWidth: '1280px', margin: '0 auto', borderRadius: 'var(--radius-xl)' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>How it Works</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Seamless experience for both Drivers and Hosts.</p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ background: 'rgba(0, 210, 255, 0.1)', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem' }}>
              <MapPin size={32} color="var(--primary)" />
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Locate Nearby</h3>
            <p style={{ color: 'var(--text-muted)' }}>Use our interactive map to find host chargers exactly where you need them.</p>
          </div>
          
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem' }}>
              <ShieldCheck size={32} color="var(--success)" />
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Secure Booking</h3>
            <p style={{ color: 'var(--text-muted)' }}>Prepay and generate a unique OTP to access and unlock the host's charger securely.</p>
          </div>
          
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem' }}>
              <Coins size={32} color="var(--warning)" />
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Earn Income</h3>
            <p style={{ color: 'var(--text-muted)' }}>Got an idle charger? Share it with the community and start earning passive income.</p>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer style={{ padding: '3rem 2rem', textAlign: 'center', color: 'var(--text-muted)', borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: '4rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
           <Zap color="var(--primary)" size={20} />
           <span style={{ fontWeight: 600, color: 'var(--text)' }}>PlugX Platform</span>
        </div>
        <p>© 2026 PlugX. All rights reserved. Demo Version.</p>
      </footer>
    </div>
  );
};

export default Home;
