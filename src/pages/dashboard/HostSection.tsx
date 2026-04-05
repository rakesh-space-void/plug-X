import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Charger, Booking } from '../../types';
import { Plus, Edit3, Trash2, Power, MapPin, BatteryCharging, TrendingUp, ListOrdered, X, Save } from 'lucide-react';
import ImageUpload from '../../components/ImageUpload';

const HostSection = () => {
  const { user, chargers, bookings, addCharger, editCharger, deleteCharger, toggleChargerStatus } = useAppContext();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', location: '', description: '', pricePerHour: 100, vehicleType: 'Car' as any, images: [] as string[], status: 'Available' as any });

  if (!user) return null;

  const myChargers = chargers.filter((c: Charger) => c.hostId === user.id);
  const myChargerIds = myChargers.map((c: Charger) => c.id);
  const myBookings = bookings.filter((b: Booking) => myChargerIds.includes(b.chargerId));
  const activeChargers = myChargers.filter(c => c.status === 'Available').length;
  const totalEarnings = myBookings.reduce((s: number, b: Booking) => s + b.totalPrice, 0);
  const pendingRequests = myBookings.filter(b => b.status === 'Confirmed').length;

  const resetForm = () => { setForm({ name: '', location: '', description: '', pricePerHour: 100, vehicleType: 'Car', images: [], status: 'Available' }); setShowForm(false); setEditingId(null); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      editCharger(editingId, { name: form.name, location: form.location, description: form.description, pricePerHour: form.pricePerHour, vehicleTypes: [form.vehicleType], images: form.images, image: form.images[0] || '' });
    } else {
      addCharger({ name: form.name, location: form.location, description: form.description, lat: 30.9 + Math.random() * 0.5, lng: 75.8 + Math.random() * 0.5, pricePerHour: form.pricePerHour, status: 'Available', rating: 5.0, image: form.images[0] || '/images/charger_1.png', images: form.images, vehicleTypes: [form.vehicleType] });
    }
    resetForm();
  };

  const startEdit = (c: Charger) => {
    setEditingId(c.id);
    setForm({ name: c.name, location: c.location, description: c.description || '', pricePerHour: c.pricePerHour, vehicleType: c.vehicleTypes[0] || 'Car', images: c.images || [], status: c.status });
    setShowForm(true);
  };

  return (
    <div className="db-section animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 className="db-section-title" style={{ margin: 0 }}>Host Dashboard</h2>
        <button className="btn btn-primary" style={{ display: 'flex', gap: '0.5rem' }} onClick={() => { setEditingId(null); setShowForm(!showForm); }}>
          {showForm ? <><X size={16} /> Cancel</> : <><Plus size={16} /> Add Charger</>}
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { icon: <TrendingUp size={22} color="var(--primary)" />, bg: 'rgba(0,210,255,0.12)', label: 'Total Earnings', value: `₹${totalEarnings.toLocaleString()}` },
          { icon: <BatteryCharging size={22} color="var(--success)" />, bg: 'rgba(16,185,129,0.12)', label: 'Active Chargers', value: activeChargers },
          { icon: <ListOrdered size={22} color="var(--warning)" />, bg: 'rgba(245,158,11,0.12)', label: 'Total Bookings', value: myBookings.length },
          { icon: <BatteryCharging size={22} color="var(--error)" />, bg: 'rgba(239,68,68,0.12)', label: 'Pending Requests', value: pendingRequests },
        ].map((s, i) => (
          <div key={i} className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ background: s.bg, padding: '0.6rem', borderRadius: '50%', flexShrink: 0 }}>{s.icon}</div>
            <div><p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.75rem' }}>{s.label}</p><h4 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700 }}>{s.value}</h4></div>
          </div>
        ))}
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="glass-card animate-fade-in" style={{ marginBottom: '1.5rem', border: '1px solid var(--primary)' }}>
          <h4 style={{ color: 'var(--primary)', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {editingId ? <><Edit3 size={16} /> Edit Charger</> : <><Plus size={16} /> List New Charger</>}
          </h4>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div className="input-group"><label>Charger Name</label><input required className="input" placeholder="e.g. Home EV Port" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
            <div className="input-group"><label>Location</label><input required className="input" placeholder="Area, City" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} /></div>
            <div className="input-group"><label>Price Per Hour (₹)</label><input required type="number" min="50" className="input" value={form.pricePerHour} onChange={e => setForm({ ...form, pricePerHour: Number(e.target.value) })} /></div>
            <div className="input-group">
              <label>Vehicle Type</label>
              <select className="input" value={form.vehicleType} onChange={e => setForm({ ...form, vehicleType: e.target.value as any })}>
                <option value="Car">Car</option><option value="Scooter">Scooter</option><option value="Bike">Bike</option>
              </select>
            </div>
            <div className="input-group" style={{ gridColumn: '1/-1' }}><label>Description</label><textarea className="input" rows={2} style={{ resize: 'vertical' }} placeholder="Charger details, access instructions..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></div>
            <div style={{ gridColumn: '1/-1' }}>
              <ImageUpload label="Charger Images (max 3)" maxImages={3} onImagesChange={imgs => setForm({ ...form, images: imgs })} />
            </div>
            <div style={{ gridColumn: '1/-1', display: 'flex', gap: '0.75rem' }}>
              <button type="submit" className="btn btn-primary" style={{ display: 'flex', gap: '0.5rem' }}><Save size={16} /> {editingId ? 'Save Changes' : 'Publish Listing'}</button>
              <button type="button" className="btn btn-outline" onClick={resetForm}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Booking Requests */}
      {myBookings.filter(b => b.status === 'Confirmed').length > 0 && (
        <div className="glass-card" style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ marginBottom: '1rem' }}>📋 Pending Booking Requests</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {myBookings.filter(b => b.status === 'Confirmed').map(b => (
              <div key={b.id} style={{ padding: '0.75rem 1rem', background: 'rgba(0,210,255,0.05)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,210,255,0.15)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <p style={{ margin: '0 0 0.25rem', fontWeight: 600 }}>{b.chargerName || 'Booking'}</p>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>📅 {b.date} · ⏰ {b.timeSlot} · {b.durationHours}h · <strong style={{ color: 'var(--primary)' }}>₹{b.totalPrice}</strong></p>
                </div>
                <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.75rem', borderRadius: '2rem', background: 'rgba(0,210,255,0.12)', color: 'var(--primary)', alignSelf: 'center' }}>Confirmed</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* My Chargers */}
      <h4 style={{ marginBottom: '1rem' }}>My Chargers ({myChargers.length})</h4>
      {myChargers.length === 0
        ? <div className="glass-card" style={{ textAlign: 'center', padding: '2.5rem' }}>
            <BatteryCharging size={40} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>No chargers listed yet.</p>
            <button className="btn btn-primary" onClick={() => setShowForm(true)}>Add Your First Charger</button>
          </div>
        : <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
            {myChargers.map((c: Charger) => (
              <div key={c.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <h4 style={{ margin: '0 0 0.25rem', fontSize: '0.95rem' }}>{c.name}</h4>
                    <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><MapPin size={12} />{c.location}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '0.9rem' }}>₹{c.pricePerHour}/hr</div>
                    <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem', borderRadius: '2rem', background: c.isVerified ? 'rgba(16,185,129,0.12)' : 'rgba(245,158,11,0.12)', color: c.isVerified ? 'var(--success)' : 'var(--warning)' }}>
                      {c.isVerified ? '✓ Verified' : 'Pending'}
                    </span>
                  </div>
                </div>
                {c.description && <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{c.description}</p>}
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', color: c.status === 'Available' ? 'var(--success)' : 'var(--warning)' }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'currentColor', display: 'inline-block' }} />{c.status}
                  </span>
                  <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.4rem' }}>
                    <button className="btn" style={{ padding: '0.35rem 0.7rem', fontSize: '0.75rem', border: '1px solid rgba(255,255,255,0.1)' }} onClick={() => startEdit(c)} title="Edit"><Edit3 size={13} /></button>
                    <button className="btn" style={{ padding: '0.35rem 0.7rem', fontSize: '0.75rem', background: c.status === 'Available' ? 'rgba(239,68,68,0.1)' : 'rgba(16,185,129,0.1)', color: c.status === 'Available' ? 'var(--error)' : 'var(--success)', border: `1px solid ${c.status === 'Available' ? 'var(--error)' : 'var(--success)'}` }} onClick={() => toggleChargerStatus(c.id)} title="Toggle"><Power size={13} /></button>
                    <button className="btn" style={{ padding: '0.35rem 0.7rem', fontSize: '0.75rem', background: 'rgba(239,68,68,0.08)', color: 'var(--error)', border: '1px solid var(--error)' }} onClick={() => { if (window.confirm('Delete this charger?')) deleteCharger(c.id); }} title="Delete"><Trash2 size={13} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
      }
    </div>
  );
};

export default HostSection;
