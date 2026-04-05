import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { UserRole } from '../types';
import ImageUpload from '../components/ImageUpload';
import { QRCodeSVG } from 'qrcode.react';
import { ShieldCheck } from 'lucide-react';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [step, setStep] = useState<'details' | 'otp'>('details');
  const [verificationMethod, setVerificationMethod] = useState<'manual' | 'digilocker'>('manual');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [role, setRole] = useState<UserRole>('driver');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [licenseImage, setLicenseImage] = useState('');
  const [selfieImage, setSelfieImage] = useState('');
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  
  const { user, requestSignupOtp, verifySignupOtp, login } = useAppContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.awaitingSignupOtp) {
      setStep('otp');
    }
  }, [user]);

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name || !mobileNumber) {
      alert('Please fill all basic details.');
      return;
    }
    if (role === 'driver' && (!licenseNumber || !licenseImage)) {
      alert("Please provide both license number and front-side image for driver verification.");
      return;
    }
    requestSignupOtp({ email, mobileNumber, role, name, licenseNumber, licenseImage, selfieImage });
    setStep('otp');
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifySignupOtp(otp)) {
      // OTP verified, redirect based on role
      if (role === 'admin' || user?.role === 'admin') {
        navigate('/admin');
      } else if (role === 'driver') {
        if (user?.isVerified) {
          navigate('/driver');
        } else {
          navigate('/verification');
        }
      } else {
        navigate('/host');
      }
    } else {
      setOtpError('Invalid OTP. Please try again.');
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple login simulation - magic admin string
    const finalRole = email.toLowerCase() === 'admin@plugx.com' ? 'admin' : (role || 'driver');
    login(email, finalRole);
    
    if (finalRole === 'admin') {
      navigate('/admin');
    } else {
      navigate(finalRole === 'driver' ? '/driver' : '/host');
    }
  };

  const currentForm = step === 'otp' ? handleOtpSubmit : (isLogin ? handleLoginSubmit : handleDetailsSubmit);

  return (
    <div className="page-container animate-fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: '500px', padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            {step === 'otp' ? 'Verify OTP' : isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>
            {step === 'otp' ? 'One last step to verify your identity' : isLogin ? 'Log in to continue to PlugX' : 'Join the PlugX peer-to-peer network'}
          </p>
        </div>

        <form onSubmit={currentForm}>
          {step === 'details' && !isLogin && (
            <div className="animate-fade-in" style={{ marginBottom: '1.5rem' }}>
              <div className="input-group">
                <label>Full Name *</label>
                <input 
                  type="text" 
                  className="input" 
                  placeholder="John Doe" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              
              <div className="input-group">
                <label>Mobile Number *</label>
                <input 
                  type="tel" 
                  className="input" 
                  placeholder="+91 98765 43210" 
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  required
                />
              </div>

              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>I want to use PlugX as a:</label>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button 
                  type="button"
                  onClick={() => setRole('driver')}
                  className="btn"
                  style={{ 
                    flex: 1, 
                    border: `2px solid ${role === 'driver' ? 'var(--primary)' : 'rgba(255,255,255,0.1)'}`,
                    background: role === 'driver' ? 'rgba(0, 210, 255, 0.1)' : 'transparent',
                    color: 'var(--text)'
                  }}
                >
                  Driver
                </button>
                <button 
                  type="button"
                  onClick={() => setRole('host')}
                  className="btn"
                  style={{ 
                    flex: 1, 
                    border: `2px solid ${role === 'host' ? 'var(--secondary)' : 'rgba(255,255,255,0.1)'}`,
                    background: role === 'host' ? 'rgba(58, 123, 213, 0.1)' : 'transparent',
                    color: 'var(--text)'
                  }}
                >
                  Host
                </button>
              </div>

              {role === 'driver' && (
                <div className="animate-fade-in" style={{ marginTop: '1.5rem', padding: '1.25rem', background: 'rgba(0, 210, 255, 0.05)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0, 210, 255, 0.2)' }}>
                  <h4 style={{ marginBottom: '1rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem' }}>
                    <ShieldCheck size={18} /> Driver Verification
                  </h4>
                  
                  <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <label style={{ fontWeight: 600, color: 'var(--text)', marginBottom: 0, flexShrink: 0, whiteSpace: 'nowrap' }}>Method:</label>
                    <div style={{ display: 'flex', gap: '0.5rem', flex: 1 }}>
                      <button
                        type="button"
                        className="btn"
                        style={{
                          flex: 1,
                          background: verificationMethod === 'manual' ? 'rgba(0, 210, 255, 0.2)' : 'transparent',
                          border: `2px solid ${verificationMethod === 'manual' ? 'var(--primary)' : 'rgba(255,255,255,0.2)'}`,
                          color: 'var(--text)',
                          fontSize: '0.85rem',
                          padding: '0.5rem'
                        }}
                        onClick={() => setVerificationMethod('manual')}
                      >
                        📄 Manual
                      </button>
                      <button
                        type="button"
                        className="btn"
                        style={{
                          flex: 1,
                          background: verificationMethod === 'digilocker' ? 'rgba(16, 185, 129, 0.2)' : 'transparent',
                          border: `2px solid ${verificationMethod === 'digilocker' ? 'var(--success)' : 'rgba(255,255,255,0.2)'}`,
                          color: 'var(--text)',
                          fontSize: '0.85rem',
                          padding: '0.5rem'
                        }}
                        onClick={() => setVerificationMethod('digilocker')}
                      >
                        🔐 DigiLocker
                      </button>
                    </div>
                  </div>

                  {verificationMethod === 'manual' ? (
                    <>
                      <div className="input-group">
                        <label>Driving License Number *</label>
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
                        label="Driving License (Front Side Image) *" 
                        maxImages={1} 
                        onImagesChange={(imgs) => setLicenseImage(imgs[0] || '')} 
                      />
                      <ImageUpload 
                        label="Selfie for Identity Matching (Optional)" 
                        maxImages={1} 
                        onImagesChange={(imgs) => setSelfieImage(imgs[0] || '')} 
                      />
                    </>
                  ) : (
                    <div style={{ padding: '1.5rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.3)', textAlign: 'center' }}>
                      <button 
                        className="btn btn-success" 
                        style={{ width: '100%', padding: '1rem', fontSize: '1rem' }}
                        type="button"
                        onClick={() => {
                          const fakeLicense = 'DL14C2023001234';
                          const fakeDigiId = 'digi_user_' + Math.random().toString(36).substr(2, 8);
                          const signupDetails = { email, mobileNumber, role: 'driver' as const, name, licenseNumber: fakeLicense };
                          requestSignupOtp(signupDetails);
                          setTimeout(() => {
                            window.location.href = `/digilocker-callback?license=${fakeLicense}&digilockerId=${fakeDigiId}`;
                          }, 500);
                        }}
                      >
                        🔐 Connect DigiLocker (Auto Signup)
                      </button>
                      <p style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Secure govt verification during signup
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {step === 'otp' && (
            <div style={{ background: 'rgba(0, 210, 255, 0.05)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0, 210, 255, 0.2)', marginBottom: '1rem' }}>
              <h4 style={{ marginBottom: '1rem', color: 'var(--primary)', fontSize: '1rem' }}>
                Verify with OTP or QR
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', letterSpacing: '4px', color: 'var(--text)' }}>
                  *** (Check console for real OTP)
                </div>
                {user?.signupQrData && (
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <QRCodeSVG 
                      value={user.signupQrData} 
                      size={120} 
                      bgColor="rgba(255,255,255,0.05)" 
                      fgColor="var(--text)"
                      level="M"
                    />
                  </div>
                )}
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textAlign: 'center' }}>
                  Enter OTP sent to {user?.mobileNumber || user?.email} or scan QR code
                </p>
              </div>
              {otpError && (
                <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '0.5rem', textAlign: 'center' }}>
                  {otpError}
                </p>
              )}
              <div className="input-group">
                <label>Enter OTP</label>
                <input 
                  type="text" 
                  className="input" 
                  placeholder="1234" 
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={4}
                  style={{ textAlign: 'center', fontSize: '1.2rem', letterSpacing: '4px' }}
                />
              </div>
            </div>
          )}

          {(step === 'details' || step === 'otp') && (
            <>
              <div className="input-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  className="input" 
                  placeholder="you@example.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              
              <div className="input-group" style={{ marginBottom: '2rem' }}>
                <label>Password</label>
                <input 
                  type="password" 
                  className="input" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginBottom: '1rem', padding: '0.875rem' }}>
            {step === 'otp' ? 'Verify OTP & Continue' : isLogin ? 'Sign In' : 'Send OTP'}
          </button>
          
          {/* Simulated Google Sign In */}
          <button type="button" className="btn btn-outline" style={{ width: '100%', padding: '0.875rem', display: 'flex', gap: '0.5rem' }}>
            <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          {step === 'otp' && (
            <button 
              type="button" 
              className="btn btn-outline" 
              onClick={() => {
                setStep('details');
                setOtp('');
                setOtpError('');
              }}
              style={{ width: '100%', marginTop: '1rem' }}
            >
              Edit Details
            </button>
          )}
        </form>

        {step === 'details' && (
          <div style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-muted)' }}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              style={{ color: 'var(--primary)', fontWeight: 600, background: 'transparent' }}
            >
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
