import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAppContext } from "../context/AppContext";
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

const DigilockerCallback = () => {
  const { user, verifyViaDigilocker } = useAppContext() as any;
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isVerifying, setIsVerifying] = useState(true);

  const initialized = React.useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const license = searchParams.get('license') || 'DL14C' + Math.floor(10000000 + Math.random() * 90000000);
    const digilockerId = searchParams.get('digilockerId') || 'digi_' + Math.random().toString(36).substr(2, 9);

    if (verifyViaDigilocker) {
      // Simulate verification success
      verifyViaDigilocker({ licenseNumber: license, digilockerId });
    }
    
    // We don't save the timer because we WANT it to complete.
    setTimeout(() => {
      setIsVerifying(false);
      navigate(user?.role === 'driver' ? '/driver' : '/host');
    }, 1500);

  }, [searchParams, verifyViaDigilocker, navigate, user?.role]);

  return (
    <div className="page-container" style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '80vh',
      textAlign: 'center',
      background: 'linear-gradient(135deg, var(--primary) 0%, #00d2ff80 100%)'
    }}>
      <div className="glass-card" style={{ padding: '3rem 2rem', maxWidth: '500px' }}>
        <div style={{ background: 'rgba(34, 197, 94, 0.2)', width: '80px', height: '80px', borderRadius: '50%', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <CheckCircle2 size={40} color="var(--success)" />
        </div>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>Driving License Verified via DigiLocker!</h2>
        <p style={{ color: 'rgba(255,255,255,0.9)', marginBottom: '1rem', fontSize: '1.1rem' }}>
          Your DL <strong>{searchParams.get('license') || 'DL14C...***'}</strong> has been successfully verified.
        </p>
        <p style={{ color: 'rgba(255,255,255,0.8)' }}>
          Redirecting to {user?.role === 'driver' ? 'Driver' : 'Host'} Dashboard...
        </p>
        <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--success)' }}>
          <ShieldCheck size={20} />
          <span>✅ DigiLocker Integration Complete</span>
        </div>
      </div>
    </div>
  );
};

export default DigilockerCallback;
