import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import ImageUpload from '../components/ImageUpload';
import { ShieldCheck, Zap, CheckCircle2 } from 'lucide-react';

const Verification = () => {
  const { user, updateUserVerification, verifyViaDigilocker } = useAppContext();
  const navigate = useNavigate();
  
  const [verificationMethod, setVerificationMethod] = useState<'manual' | 'digilocker'>('manual');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [licenseImage, setLicenseImage] = useState('');
  const [selfieImage, setSelfieImage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else if (user.isVerified) {
      navigate('/driver');
    }
  }, [user, navigate]);

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!licenseNumber || !licenseImage) {
      alert("Please provide both license number and front-side image.");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      updateUserVerification(licenseNumber, licenseImage, selfieImage);
      setIsSubmitting(false);
      navigate('/driver');
    }, 1500);
  };

  const handleDigilockerConnect = () => {
    // Mock redirect to Digilocker - append fake params for callback
    const fakeLicense = 'DL14C2023001234';
    const fakeDigiId = 'digi_user_' + Math.random().toString(36).substr(2, 8);
    window.location.href = `/digilocker-callback?license=${fakeLicense}&digilockerId=${fakeDigiId}`;
  };

  if (!user) return null;

  return (
    <div className="page-container animate-fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', padding: '2rem' }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: '600px', padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ background: 'rgba(0, 210, 255, 0.1)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
            <ShieldCheck size={32} color="var(--primary)" />
          </div>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Driver Verification</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Complete your profile to start booking chargers across the PlugX network.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
          <label style={{ fontWeight: 600, color: 'var(--text)', marginBottom: 0, flexShrink: 0 }}>Verification Method:</label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              className="btn"
              style={{
                flex: 1,
                background: verificationMethod === 'manual' ? 'rgba(0, 210, 255, 0.2)' : 'transparent',
                border: `2px solid ${verificationMethod === 'manual' ? 'var(--primary)' : 'rgba(255,255,255,0.2)'}`,
                color: 'var(--text)'
              }}
              onClick={() => setVerificationMethod('manual')}
            >
              📄 Manual Upload
            </button>
            <button
              type="button"
              className="btn"
              style={{
                flex: 1,
                background: verificationMethod === 'digilocker' ? 'rgba(16, 185, 129, 0.2)' : 'transparent',
                border: `2px solid ${verificationMethod === 'digilocker' ? 'var(--success)' : 'rgba(255,255,255,0.2)'}`,
                color: 'var(--text)'
              }}
              onClick={() => setVerificationMethod('digilocker')}
            >
              🔐 DigiLocker
            </button>
          </div>
        </div>

        <form onSubmit={handleManualSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ background: 'rgba(0, 210, 255, 0.05)', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid var(--primary)', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
            <Zap size={20} color="var(--primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
            <p style={{ margin: 0, fontSize: '0.875rem', lineHeight: '1.5', color: 'rgba(255,255,255,0.8)' }}>
              Your data is stored securely and only used for identity verification. We do not share your Driving License details publicly.
            </p>
          </div>

          {verificationMethod === 'manual' ? (
            <>
              <div className="input-group">
                <label style={{ fontWeight: 600 }}>Driving License Number</label>
                <input 
                  type="text" 
                  className="input" 
                  placeholder="e.g., DL-1420110012345" 
                  value={licenseNumber}
                  onChange={(e) => setLicenseNumber(e.target.value)}
                  required
                />
              </div>

              <ImageUpload 
                label="Driving License (Front Side Image)" 
                maxImages={1} 
                onImagesChange={(imgs) => setLicenseImage(imgs[0] || '')} 
              />

              <ImageUpload 
                label="Selfie for Identity Matching (Optional)" 
                maxImages={1} 
                onImagesChange={(imgs) => setSelfieImage(imgs[0] || '')} 
              />

              <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
                <button 
                  type="button" 
                  onClick={() => navigate(-1)} 
                  className="btn btn-outline" 
                  style={{ flex: 1 }}
                >
                  Back
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ flex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                  disabled={isSubmitting || !licenseNumber || !licenseImage}
                >
                  {isSubmitting ? (
                    <>Verifying Identity...</>
                  ) : (
                    <>Complete Verification <CheckCircle2 size={18} /></>
                  )}
                </button>
              </div>
            </>
          ) : null}
        </form>
      </div>

      {verificationMethod === 'digilocker' && (
        <div style={{ marginTop: '1.5rem', padding: '1.5rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.3)', textAlign: 'center' }}>
          <button 
            className="btn btn-success" 
            style={{ width: '100%', padding: '1rem 2rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}
            onClick={handleDigilockerConnect}
          >
            🔐 Connect DigiLocker Account
          </button>
          <p style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Official Government of India verification. Secure & instant.
          </p>
        </div>
      )}
    </div>
  );
};

export default Verification;
