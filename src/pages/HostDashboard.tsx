import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Plus, BatteryCharging, MapPin, Power, Activity } from 'lucide-react';
import { Charger, Booking } from '../types';
import ImageUpload from '../components/ImageUpload';
import VerificationBadge from '../components/VerificationBadge';

const HostDashboard = () => {
  const { user, chargers, addCharger, toggleChargerStatus, bookings } = useAppContext() as any;
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCharger, setNewCharger] = useState({
    name: '',
    location: '',
    description: '',
    pricePerHour: 100,
    vehicleType: 'Car' as any,
    images: [] as string[],
    lat: 30.9000 + (Math.random() * 0.1), // Mock variance
    lng: 75.8500 + (Math.random() * 0.1)
  });

  if (!user) return <div className="page-container">Please login.</div>;

  const myChargers = chargers.filter((c: Charger) => c.hostId === user.id);
  const myChargerIds = myChargers.map((c: Charger) => c.id);
  const myBookings = bookings.filter((b: Booking) => myChargerIds.includes(b.chargerId));
  
  const totalEarnings = myBookings.reduce((sum: number, b: Booking) => sum + b.totalPrice, 0);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCharger({
      name: newCharger.name,
      location: newCharger.location,
      description: newCharger.description,
      lat: newCharger.lat,
      lng: newCharger.lng,
      pricePerHour: newCharger.pricePerHour,
      status: 'Available',
      rating: 5.0,
      image: newCharger.images[0] || 'https://images.unsplash.com/photo-1593941707882-a5bba14938cb?auto=format&fit=crop&q=80&w=800',
      images: newCharger.images,
      vehicleTypes: [newCharger.vehicleType]
    });
    setShowAddForm(false);
  };

  return (
    <div className="page-container animate-fade-in" style={{ maxWidth: '1000px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, margin: '0 0 0.5rem 0' }}>Host Dashboard</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage your chargers and view earnings.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)} style={{ display: 'flex', gap: '0.5rem' }}>
          {showAddForm ? 'Cancel' : <><Plus size={18} /> Add Charger</>}
        </button>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(0, 210, 255, 0.1)', padding: '1rem', borderRadius: '50%' }}>
             <Activity size={24} color="var(--primary)" />
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Total Earnings</p>
            <h3 style={{ fontSize: '1.5rem', margin: 0 }}>₹{totalEarnings}</h3>
          </div>
        </div>
        
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '1rem', borderRadius: '50%' }}>
             <BatteryCharging size={24} color="var(--success)" />
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Active Chargers</p>
            <h3 style={{ fontSize: '1.5rem', margin: 0 }}>{myChargers.length}</h3>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '1rem', borderRadius: '50%' }}>
             <Activity size={24} color="var(--warning)" />
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Total Bookings</p>
            <h3 style={{ fontSize: '1.5rem', margin: 0 }}>{myBookings.length}</h3>
          </div>
        </div>
      </div>

      {/* Add form */}
      {showAddForm && (
        <div className="glass-card animate-fade-in" style={{ marginBottom: '2rem', border: '1px solid var(--primary)' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>List a New Charger</h3>
          <form onSubmit={handleAddSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div className="input-group">
              <label>Charger Name (e.g. Home Port)</label>
              <input required className="input" value={newCharger.name} onChange={e => setNewCharger({...newCharger, name: e.target.value})} />
            </div>
            <div className="input-group">
              <label>Location Area</label>
              <input required className="input" value={newCharger.location} onChange={e => setNewCharger({...newCharger, location: e.target.value})} />
            </div>
            <div className="input-group">
              <label>Price Per Hour (₹)</label>
              <input required type="number" min="50" className="input" value={newCharger.pricePerHour} onChange={e => setNewCharger({...newCharger, pricePerHour: Number(e.target.value)})} />
            </div>
            <div className="input-group" style={{ gridColumn: '1 / -1' }}>
              <label>Description</label>
              <textarea 
                className="input" 
                style={{ minHeight: '80px', resize: 'vertical' }}
                placeholder="Tell guests about your charger (access instructions, connector details, etc.)"
                value={newCharger.description} 
                onChange={e => setNewCharger({...newCharger, description: e.target.value})} 
              />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <ImageUpload 
                label="Charger Images (At least 1 required for verification)" 
                maxImages={3} 
                onImagesChange={(imgs) => setNewCharger({...newCharger, images: imgs})} 
              />
            </div>
            <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
              <button type="submit" className="btn btn-primary px-6">Publish Listing</button>
            </div>
          </form>
        </div>
      )}

      {/* My Chargers List */}
      <h3 style={{ marginBottom: '1rem' }}>My Chargers</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {myChargers.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>You haven't listed any chargers yet.</p>
        ) : (
          myChargers.map((charger: Charger) => (
            <div key={charger.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                  <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '1.1rem' }}>{charger.name}</h4>
                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <MapPin size={14} /> {charger.location}
                  </p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem' }}>
                  <div style={{ fontWeight: 'bold', color: 'var(--primary)' }}>₹{charger.pricePerHour}/hr</div>
                  <VerificationBadge type="charger" isVerified={charger.isVerified} showText={false} />
                </div>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem' }}>
                <span style={{ 
                  display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem',
                  color: charger.status === 'Available' ? 'var(--success)' : 'var(--warning)'
                }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'currentColor' }} />
                  {charger.status}
                </span>
                
                <button 
                  onClick={() => toggleChargerStatus(charger.id)}
                  className="btn" 
                  style={{ 
                    padding: '0.4rem 0.8rem', fontSize: '0.875rem', 
                    background: charger.status === 'Available' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                    color: charger.status === 'Available' ? 'var(--error)' : 'var(--success)',
                    border: `1px solid ${charger.status === 'Available' ? 'var(--error)' : 'var(--success)'}`
                  }}
                >
                  <Power size={14} style={{ marginRight: '0.25rem' }} />
                  {charger.status === 'Available' ? 'Take Offline' : 'Bring Online'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HostDashboard;
