import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Charger } from '../types';
import { Calendar, Clock, CreditCard, Lock, CheckCircle2, Activity } from 'lucide-react';
import ImageGallery from '../components/ImageGallery';
import { QRCodeSVG } from 'qrcode.react';

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { chargers, addBooking, user } = useAppContext() as any;
  const [charger, setCharger] = useState<Charger | null>(null);
  
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [duration, setDuration] = useState(1);
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Details, 2: Payment, 3: Success/Unlock
  const [otp, setOtp] = useState<string>('');
  const [qrCode, setQrCode] = useState<string>('');

  useEffect(() => {
    const found = chargers.find((c: Charger) => c.id === id);
    if (found) setCharger(found);
  }, [id, chargers]);

  if (!user) {
    return <div className="page-container">Please login to book a charger.</div>;
  }

  if (!charger) {
    return <div className="page-container">Charger not found.</div>;
  }

  const totalPrice = charger.pricePerHour * duration;

  const handleBooking = () => {
    const booking = addBooking({
      chargerId: charger.id,
      date,
      timeSlot,
      durationHours: duration,
      totalPrice,
    });
    setOtp(booking.otp);
    setQrCode(booking.qrCode || '');
    setStep(3);
  };

  return (
    <div className="page-container animate-fade-in" style={{ display: 'flex', justifyContent: 'center' }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Step Indicator */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '2px', background: 'rgba(255,255,255,0.1)', zIndex: 0 }} />
          {[1, 2, 3].map((s: number) => (
            <div key={s} style={{ 
              width: '30px', height: '30px', borderRadius: '50%', 
              background: step >= s ? 'var(--primary)' : 'var(--surface-hover)', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', 
              fontWeight: 'bold', zIndex: 1 
            }}>
              {s}
            </div>
          ))}
        </div>

        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0 }}>
          {step === 1 ? 'Book Charger' : step === 2 ? 'Payment' : 'Access Charger'}
        </h2>

        {step === 1 && (
          <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '1.5rem', background: 'var(--surface)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
              <ImageGallery 
                images={charger.images || []} 
                mainImage={charger.image} 
                name={charger.name} 
                style={{ width: '100px', height: '100px', borderRadius: 'var(--radius-sm)' }} 
              />
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0' }}>{charger.name}</h3>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.875rem' }}>{charger.location}</p>
                {charger.description && (
                  <div style={{ marginTop: '0.75rem', padding: '0.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '4px', borderLeft: '2px solid var(--primary)' }}>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>Host Instructions</p>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>{charger.description}</p>
                  </div>
                )}
                <p style={{ margin: '0.5rem 0 0 0', fontWeight: 'bold', color: 'var(--primary)' }}>₹{charger.pricePerHour}/hr</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(200px, 1fr) minmax(200px, 1fr)', gap: '1rem' }}>
              <div className="input-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Calendar size={16}/> Date</label>
                <input type="date" className="input" value={date} onChange={(e: any) => setDate(e.target.value)} />
              </div>
              
              <div className="input-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={16}/> Start Time</label>
                <input type="time" className="input" value={timeSlot} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTimeSlot(e.target.value)} />
              </div>
            </div>

            <div className="input-group">
              <label>Duration: {duration} Hours</label>
              <input type="range" min="1" max="12" value={duration} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDuration(Number(e.target.value))} style={{ cursor: 'pointer' }} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem', marginTop: '0.5rem' }}>
              <div style={{ fontSize: '1.25rem' }}>Total: <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>₹{totalPrice}</span></div>
              <button 
                className="btn btn-primary" 
                disabled={!date || !timeSlot} 
                onClick={() => setStep(2)}
              >
                Proceed to Pay
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ background: 'var(--surface)', padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span className="text-muted">Wallet Balance</span>
                <span style={{ fontWeight: 'bold' }}>₹{user.balance}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
                <span>Booking Amount</span>
                <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>₹{totalPrice}</span>
              </div>
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Select a simulated payment method:</p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {['UPI', 'Card', 'Wallet'].map((method: string) => (
                <button key={method} className="btn" style={{ flex: 1, border: '1px solid var(--primary)', background: method === 'Wallet' ? 'var(--primary)' : 'transparent' }}>
                  {method === 'Card' ? <CreditCard size={18} style={{marginRight:'0.5rem'}}/> : null}
                  {method}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
              <button className="btn btn-outline" onClick={() => setStep(1)}>Back</button>
              <button className="btn btn-success" onClick={handleBooking}>Pay & Confirm</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1.5rem' }}>
            <CheckCircle2 size={64} className="text-gradient" color="var(--primary)" />
            <div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Booking Confirmed!</h3>
              <p style={{ color: 'var(--text-muted)' }}>Payment successful. Arrive at the location and use one of the methods below to unlock the charger.</p>
            </div>

            <div style={{ 
              background: 'rgba(0, 210, 255, 0.1)', border: '1px dashed var(--primary)', 
              padding: '2rem', borderRadius: 'var(--radius-lg)', width: '100%' 
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {/* OTP Section */}
                <div>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem' }}>Secure Unlock OTP</p>
                  <div style={{ fontSize: '3rem', fontWeight: '800', letterSpacing: '8px', color: 'var(--text)' }}>
                    {otp}
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.5rem' }}>
                    Enter this 4-digit code on the charger's keypad
                  </p>
                </div>

                {/* QR Code Section */}
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                    <p style={{ color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem', margin: 0 }}>QR Code Verification</p>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                    <QRCodeSVG 
                      value={qrCode} 
                      size={150} 
                      bgColor="rgba(255,255,255,0.05)" 
                      fgColor="var(--text)"
                      level="M"
                    />
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    Scan this QR code with the charger's camera for instant access
                  </p>
                </div>
              </div>
            </div>

            <button className="btn btn-primary" style={{ width: '100%', padding: '1rem', display: 'flex', gap: '0.5rem' }}>
              <Lock size={20} />
              Simulate Unlock Charger
            </button>
            
            <button className="btn btn-outline" onClick={() => navigate('/driver')} style={{ width: '100%' }}>
              Return to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Booking;
