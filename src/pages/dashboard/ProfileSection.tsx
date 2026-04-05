import React, { useState, useRef } from 'react';
import { useAppContext } from '../../context/AppContext';
import { User, Camera, Edit3, Save, X, Phone, Mail, Tag, ShieldCheck } from 'lucide-react';

const ProfileSection = () => {
  const { user, updateUser, switchRole } = useAppContext();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', mobileNumber: user?.mobileNumber || '' });
  const fileRef = useRef<HTMLInputElement>(null);

  if (!user) return null;

  const handleSave = () => {
    updateUser({ name: form.name, email: form.email, mobileNumber: form.mobileNumber });
    setEditing(false);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => updateUser({ profileImage: ev.target?.result as string });
    reader.readAsDataURL(file);
  };

  const avatarInitial = user.name?.charAt(0)?.toUpperCase() || 'U';

  return (
    <div className="db-section animate-fade-in">
      <h2 className="db-section-title">My Profile</h2>

      <div className="profile-header-card">
        {/* Avatar */}
        <div className="profile-avatar-wrap">
          <div className="profile-avatar">
            {user.profileImage
              ? <img src={user.profileImage} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
              : <span style={{ fontSize: '2.5rem', fontWeight: 700 }}>{avatarInitial}</span>
            }
          </div>
          <button className="avatar-camera-btn" onClick={() => fileRef.current?.click()} title="Change photo">
            <Camera size={16} />
          </button>
          <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImageChange} />
        </div>

        {/* Name + role badges */}
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0 0 0.25rem' }}>{user.name}</h3>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
            <span className={`role-badge ${user.role === 'driver' ? 'role-driver' : 'role-host'}`}>
              <Tag size={12} /> {user.role === 'driver' ? 'Driver' : 'Host'}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}><Mail size={14} />{user.email}</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}><Phone size={14} />{user.mobileNumber || 'Not set'}</span>
          </div>
        </div>

        <button className="btn btn-outline" style={{ alignSelf: 'flex-start', display: 'flex', gap: '0.5rem' }} onClick={() => { setForm({ name: user.name, email: user.email, mobileNumber: user.mobileNumber || '' }); setEditing(!editing); }}>
          {editing ? <><X size={16} /> Cancel</> : <><Edit3 size={16} /> Edit Profile</>}
        </button>
      </div>

      {/* Edit Form */}
      {editing && (
        <div className="glass-card animate-fade-in" style={{ marginTop: '1.5rem', border: '1px solid var(--primary)' }}>
          <h4 style={{ marginBottom: '1.25rem', color: 'var(--primary)' }}>Edit Profile Details</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            <div className="input-group">
              <label>Full Name</label>
              <input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
            </div>
            <div className="input-group">
              <label>Email Address</label>
              <input className="input" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
            </div>
            <div className="input-group">
              <label>Phone / Mobile</label>
              <input className="input" type="tel" value={form.mobileNumber} onChange={e => setForm({ ...form, mobileNumber: e.target.value })} placeholder="+91 98765 43210" />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <button className="btn btn-primary" style={{ display: 'flex', gap: '0.5rem' }} onClick={handleSave}><Save size={16} /> Save Changes</button>
          </div>
        </div>
      )}

      {/* Role Switcher */}
      <div className="glass-card" style={{ marginTop: '1.5rem' }}>
        <h4 style={{ marginBottom: '1rem' }}>Switch Role</h4>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className={`btn ${user.role === 'driver' ? 'btn-primary' : 'btn-outline'}`} style={{ flex: 1 }} onClick={() => switchRole('driver')}>
            🚗 Driver Mode
          </button>
          <button className={`btn ${user.role === 'host' ? 'btn-primary' : 'btn-outline'}`} style={{ flex: 1 }} onClick={() => switchRole('host')}>
            ⚡ Host Mode
          </button>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.75rem' }}>Switch between Driver and Host to access different features.</p>
      </div>

      {/* Verification Info */}
      {user.isVerified && user.licenseNumber && (
        <div className="glass-card" style={{ marginTop: '1.5rem', border: '1px solid var(--success)', background: 'rgba(16,185,129,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)', marginBottom: '0.75rem' }}>
            <ShieldCheck size={20} />
            <h4 style={{ margin: 0 }}>Verification Details</h4>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>License No: <strong style={{ color: 'var(--text)' }}>{user.licenseNumber.substring(0, 4)}****</strong></p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>Status: <strong style={{ color: 'var(--success)' }}>Verified & Active</strong></p>
        </div>
      )}
    </div>
  );
};

export default ProfileSection;
