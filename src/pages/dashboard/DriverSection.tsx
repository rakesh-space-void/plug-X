import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { Charger, Booking } from '../../types';
import { MapPin, Star, Zap, CheckCircle2, ShieldCheck } from 'lucide-react';

const DriverSection = () => {
  const { user, chargers, bookings, cancelBooking, toggleFavorite, updateBookingStatus } = useAppContext();
  const navigate = useNavigate();
  const [tab, setTab] = useState<'upcoming' | 'past' | 'favorites'>('upcoming');
  const [unlockBooking, setUnlockBooking] = useState<Booking | null>(null);
  const [otpInput, setOtpInput] = useState('');
  const [verifyStatus, setVerifyStatus] = useState<'idle' | 'success' | 'error'>('idle');

  if (!user) return null;

  const myBookings = bookings.filter((b: Booking) => b.driverId === user.id);
  const upcoming = myBookings.filter(b => b.status === 'Confirmed');
  const past = myBookings.filter(b => b.status !== 'Confirmed');
  const favorites = chargers.filter((c: Charger) => c.isFavorite);

  const tabs = [
    { id: 'upcoming', label: 'Upcoming', count: upcoming.length, icon: <CheckCircle2 size={15} /> },
    { id: 'past', label: 'Past Bookings', count: past.length, icon: <span style={{ fontSize: '1rem', fontWeight: 'bold' }}>✕</span> },
    { id: 'favorites', label: 'Favourites', count: favorites.length, icon: <Star size={15} /> },
  ] as const;

  const BookingCard = ({ booking }: { booking: Booking }) => {
    const charger = chargers.find(c => c.id === booking.chargerId);
    return (
      <div className="glass-card" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div>
              <h4 style={{ margin: '0 0 0.25rem', fontSize: '1rem' }}>{booking.chargerName || charger?.name || 'Charger'}</h4>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <MapPin size={12} /> {booking.chargerLocation || charger?.location || '—'}
              </p>
            </div>
            <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.75rem', borderRadius: '2rem', fontWeight: 600,
              background: booking.status === 'Confirmed' ? 'rgba(0,210,255,0.12)' : booking.status === 'Completed' ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)',
              color: booking.status === 'Confirmed' ? 'var(--primary)' : booking.status === 'Completed' ? 'var(--success)' : 'var(--error)' }}>
              {booking.status}
            </span>
          </div>
          <div style={{ marginTop: '0.75rem', display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <span>📅 {booking.date}</span>
            <span>⏰ {booking.timeSlot}</span>
            <span>⏱ {booking.durationHours}h</span>
            <span style={{ fontWeight: 700, color: 'var(--primary)' }}>₹{booking.totalPrice}</span>
          </div>
          {booking.status === 'Confirmed' && (
            <div style={{ marginTop: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(0,210,255,0.08)', border: '1px solid rgba(0,210,255,0.2)', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem' }}>
              <ShieldCheck size={14} color="var(--primary)" /> OTP: <strong style={{ color: 'var(--primary)', letterSpacing: '0.1em' }}>{booking.otp}</strong>
            </div>
          )}
        </div>
        {booking.status === 'Confirmed' && (
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', flexShrink: 0 }}>
            <button className="btn btn-primary" style={{ fontSize: '0.8rem', padding: '0.45rem 0.9rem', display: 'flex', gap: '0.4rem' }}
              onClick={() => { setUnlockBooking(booking); setOtpInput(''); setVerifyStatus('idle'); }}>
              <Zap size={15} /> Start
            </button>
            <button className="btn" style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--error)', border: '1px solid var(--error)', fontSize: '0.8rem', padding: '0.45rem 0.9rem', display: 'flex', gap: '0.4rem' }}
              onClick={() => { if (window.confirm('Cancel this booking?')) cancelBooking(booking.id); }}>
              <span style={{ fontSize: '1rem', fontWeight: 'bold' }}>✕</span> Cancel
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="db-section animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 className="db-section-title" style={{ margin: 0 }}>Driver Dashboard</h2>
        {user.isVerified
          ? <button className="btn btn-primary" style={{ display: 'flex', gap: '0.5rem' }} onClick={() => navigate('/driver')}><Zap size={16} /> Find & Book Charger</button>
          : <button className="btn btn-outline" style={{ display: 'flex', gap: '0.5rem', borderColor: 'var(--warning)', color: 'var(--warning)' }} onClick={() => navigate('/verification')}><ShieldCheck size={16} /> Verify to Book</button>
        }
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {tabs.map(t => (
          <button key={t.id} className={`btn ${tab === t.id ? 'btn-primary' : 'btn-outline'}`}
            style={{ fontSize: '0.875rem', padding: '0.45rem 1rem', display: 'flex', gap: '0.4rem', alignItems: 'center' }}
            onClick={() => setTab(t.id)}>
            {t.icon} {t.label}
            <span style={{ background: 'rgba(255,255,255,0.15)', borderRadius: '2rem', padding: '0.1rem 0.5rem', fontSize: '0.75rem' }}>{t.count}</span>
          </button>
        ))}
      </div>

      {/* Upcoming */}
      {tab === 'upcoming' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {upcoming.length === 0
            ? <div className="glass-card" style={{ textAlign: 'center', padding: '2.5rem' }}>
                <Zap size={40} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
                <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>No upcoming bookings.</p>
                <button className="btn btn-primary" onClick={() => navigate('/driver')}>Browse Chargers</button>
              </div>
            : upcoming.map(b => <BookingCard key={b.id} booking={b} />)
          }
        </div>
      )}

      {/* Past */}
      {tab === 'past' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {past.length === 0
            ? <p style={{ color: 'var(--text-muted)' }}>No past bookings yet.</p>
            : past.map(b => <BookingCard key={b.id} booking={b} />)
          }
        </div>
      )}

      {/* Favorites */}
      {tab === 'favorites' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
          {favorites.length === 0
            ? <div style={{ gridColumn: '1/-1' }}>
                <div className="glass-card" style={{ textAlign: 'center', padding: '2.5rem' }}>
                  <Star size={40} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
                  <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>No favourite chargers yet.</p>
                  <button className="btn btn-primary" onClick={() => navigate('/driver')}>Explore Chargers</button>
                </div>
              </div>
            : favorites.map(c => (
                <div key={c.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                      <h4 style={{ margin: '0 0 0.25rem', fontSize: '0.95rem' }}>{c.name}</h4>
                      <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><MapPin size={12} />{c.location}</p>
                    </div>
                    <button onClick={() => toggleFavorite(c.id)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                      <Star size={20} fill="var(--warning)" color="var(--warning)" />
                    </button>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--warning)', fontSize: '0.85rem' }}>
                      <Star size={14} fill="var(--warning)" /> {c.rating}
                    </div>
                    <span style={{ fontWeight: 700, color: 'var(--primary)' }}>₹{c.pricePerHour}/hr</span>
                  </div>
                  <button className="btn btn-primary" style={{ fontSize: '0.8rem', padding: '0.45rem' }} onClick={() => navigate(`/book/${c.id}`)}>Book Now</button>
                </div>
              ))
          }
        </div>
      )}

      {/* Unlock Modal */}
      {unlockBooking && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.85)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', backdropFilter: 'blur(4px)' }} onClick={() => { setUnlockBooking(null); setOtpInput(''); setVerifyStatus('idle'); }}>
          <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '400px', border: `1px solid ${verifyStatus === 'success' ? 'var(--success)' : verifyStatus === 'error' ? 'var(--error)' : 'var(--primary)'}` }} onClick={e => e.stopPropagation()}>
            {verifyStatus === 'success' ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                <CheckCircle2 size={48} color="var(--success)" style={{ marginBottom: '1rem' }} />
                <h3 style={{ color: 'var(--success)', marginBottom: '0.5rem' }}>Charger Unlocked!</h3>
                <p style={{ color: 'var(--text-muted)' }}>You can now plug in your EV and start charging.</p>
                <button className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem' }} onClick={() => { updateBookingStatus(unlockBooking.id, 'Completed'); setUnlockBooking(null); setVerifyStatus('idle'); }}>Finish Unlock</button>
              </div>
            ) : (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <ShieldCheck size={20} color="var(--primary)" /> Unlock Charger
                  </h3>
                  <button onClick={() => setUnlockBooking(null)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1.2rem', fontWeight: 'bold', padding: 0 }}>✕</button>
                </div>
                
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Enter 4-Digit OTP displayed on the charger</label>
                  <input type="text" className="input" placeholder="e.g., 1234" maxLength={4} style={{ fontSize: '1.5rem', letterSpacing: '0.5rem', textAlign: 'center', fontWeight: 'bold' }} value={otpInput} onChange={(e) => { setOtpInput(e.target.value.replace(/\D/g, '')); setVerifyStatus('idle'); }} />
                  {verifyStatus === 'error' && <p style={{ color: 'var(--error)', fontSize: '0.75rem', marginTop: '0.5rem' }}>Incorrect OTP. Please try again.</p>}
                  <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '0.75rem' }} disabled={otpInput.length !== 4} onClick={() => { if (otpInput === unlockBooking.otp) setVerifyStatus('success'); else setVerifyStatus('error'); }}>Unlock with OTP</button>
                </div>
                
                <div style={{ textAlign: 'center', margin: '1.5rem 0', position: 'relative' }}>
                  <span style={{ background: 'var(--bg)', padding: '0 0.5rem', position: 'relative', zIndex: 1, fontSize: '0.8rem', color: 'var(--text-muted)' }}>OR</span>
                  <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                </div>
                
                <button className="btn btn-outline" style={{ width: '100%', padding: '0.75rem' }} onClick={() => { setVerifyStatus('success'); }}>
                   Simulate QR Scan
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DriverSection;
