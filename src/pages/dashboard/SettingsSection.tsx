import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Lock, Mail, Phone, Bell, Eye, EyeOff, Save, Moon, Sun, Check } from 'lucide-react';

const SettingsSection = () => {
  const { user, updateUser, darkMode, toggleDarkMode, notifications, setNotifications } = useAppContext();
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' });
  const [contactForm, setContactForm] = useState({ email: user?.email || '', phone: user?.mobileNumber || '' });
  const [pwSaved, setPwSaved] = useState(false);
  const [contactSaved, setContactSaved] = useState(false);
  const [showPw, setShowPw] = useState(false);

  if (!user) return null;

  const handlePwSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (pwForm.next !== pwForm.confirm) { alert('Passwords do not match!'); return; }
    if (pwForm.next.length < 6) { alert('Password must be at least 6 characters.'); return; }
    setPwSaved(true);
    setPwForm({ current: '', next: '', confirm: '' });
    setTimeout(() => setPwSaved(false), 3000);
  };

  const handleContactSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ email: contactForm.email, mobileNumber: contactForm.phone });
    setContactSaved(true);
    setTimeout(() => setContactSaved(false), 3000);
  };

  const Toggle = ({ value, onChange, label, description }: { value: boolean; onChange: (v: boolean) => void; label: string; description?: string }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.875rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div>
        <p style={{ margin: 0, fontWeight: 500 }}>{label}</p>
        {description && <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{description}</p>}
      </div>
      <button onClick={() => onChange(!value)} style={{ width: 48, height: 26, borderRadius: 13, background: value ? 'var(--primary)' : 'rgba(255,255,255,0.15)', border: 'none', cursor: 'pointer', position: 'relative', transition: 'background 0.2s', flexShrink: 0 }}>
        <span style={{ position: 'absolute', top: 3, left: value ? 25 : 3, width: 20, height: 20, borderRadius: '50%', background: 'white', transition: 'left 0.2s', display: 'block' }} />
      </button>
    </div>
  );

  const SaveAlert = ({ show }: { show: boolean }) => show ? (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(16,185,129,0.1)', border: '1px solid var(--success)', borderRadius: 'var(--radius-md)', padding: '0.6rem 1rem', marginBottom: '1rem', color: 'var(--success)', fontSize: '0.875rem' }}>
      <Check size={16} /> Saved successfully!
    </div>
  ) : null;

  return (
    <div className="db-section animate-fade-in">
      <h2 className="db-section-title">Settings</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

        {/* Account Security */}
        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', color: 'var(--primary)' }}>
            <Lock size={18} /><h4 style={{ margin: 0 }}>Account Security</h4>
          </div>
          <SaveAlert show={pwSaved} />
          <form onSubmit={handlePwSave} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="input-group" style={{ marginBottom: 0 }}>
              <label>Current Password</label>
              <div style={{ position: 'relative' }}>
                <input className="input" type={showPw ? 'text' : 'password'} required placeholder="••••••••" value={pwForm.current} onChange={e => setPwForm({ ...pwForm, current: e.target.value })} style={{ paddingRight: '2.5rem' }} />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' }}>
              <div className="input-group" style={{ marginBottom: 0 }}><label>New Password</label><input className="input" type="password" required placeholder="Min. 6 characters" value={pwForm.next} onChange={e => setPwForm({ ...pwForm, next: e.target.value })} /></div>
              <div className="input-group" style={{ marginBottom: 0 }}><label>Confirm New Password</label><input className="input" type="password" required placeholder="Repeat password" value={pwForm.confirm} onChange={e => setPwForm({ ...pwForm, confirm: e.target.value })} /></div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ display: 'flex', gap: '0.5rem', alignSelf: 'flex-start', padding: '0.6rem 1.5rem', marginTop: '0.25rem' }}>
              <Save size={15} /> Update Password
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', color: 'var(--primary)' }}>
            <Mail size={18} /><h4 style={{ margin: 0 }}>Contact Information</h4>
          </div>
          <SaveAlert show={contactSaved} />
          <form onSubmit={handleContactSave} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' }}>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><Mail size={13} /> Email Address</label>
                <input className="input" type="email" required value={contactForm.email} onChange={e => setContactForm({ ...contactForm, email: e.target.value })} />
              </div>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><Phone size={13} /> Mobile Number</label>
                <input className="input" type="tel" value={contactForm.phone} onChange={e => setContactForm({ ...contactForm, phone: e.target.value })} placeholder="+91 98765 43210" />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ display: 'flex', gap: '0.5rem', alignSelf: 'flex-start', padding: '0.6rem 1.5rem', marginTop: '0.25rem' }}>
              <Save size={15} /> Save Contact Info
            </button>
          </form>
        </div>

        {/* Notifications & Privacy */}
        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: 'var(--primary)' }}>
            <Bell size={18} /><h4 style={{ margin: 0 }}>Notifications & Privacy</h4>
          </div>
          <Toggle value={notifications} onChange={setNotifications} label="Push Notifications" description="Receive alerts for bookings, earnings and updates" />
          <Toggle value={user.notificationsEnabled ?? true} onChange={v => updateUser({ notificationsEnabled: v })} label="Email Notifications" description="Get updates and receipts via email" />
          <Toggle value={user.profilePublic ?? true} onChange={v => updateUser({ profilePublic: v })} label="Public Profile" description="Allow other users to see your profile details" />
          <Toggle value={darkMode} onChange={toggleDarkMode} label={darkMode ? '🌙 Dark Mode' : '☀️ Light Mode'} description="Switch between dark and light theme" />
        </div>

        {/* Danger Zone */}
        <div className="glass-card" style={{ border: '1px solid rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.03)' }}>
          <h4 style={{ color: 'var(--error)', marginBottom: '0.75rem' }}>⚠️ Danger Zone</h4>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>These actions are permanent and cannot be undone.</p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button className="btn" style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--error)', border: '1px solid var(--error)', fontSize: '0.875rem' }} onClick={() => alert('Account deletion requested. Our team will process this within 7 days.')}>
              Delete My Account
            </button>
            <button className="btn btn-outline" style={{ fontSize: '0.875rem' }} onClick={() => alert('Your data export has been requested. You will receive it via email within 48 hours.')}>
              Export My Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsSection;
