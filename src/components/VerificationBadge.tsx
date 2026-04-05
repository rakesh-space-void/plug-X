import React from 'react';
import { ShieldCheck, Activity, CheckCircle2 } from 'lucide-react';

interface VerificationBadgeProps {
  type: 'driver' | 'charger';
  isVerified: boolean;
  status?: string;
  showText?: boolean;
}

const VerificationBadge: React.FC<VerificationBadgeProps> = ({ type, isVerified, status, showText = true }) => {
  if (status === 'Under Review') {
    return (
      <div className="badge animate-pulse" style={{ 
        display: 'inline-flex', alignItems: 'center', gap: '0.25rem',
        background: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)',
        padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600,
        border: '1px solid var(--error)'
      }}>
        <Activity size={14} />
        {showText && "Under Review"}
      </div>
    );
  }

  if (isVerified) {
    return (
      <div className="badge" style={{ 
        display: 'inline-flex', alignItems: 'center', gap: '0.25rem',
        background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)',
        padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600,
        border: '1px solid var(--success)'
      }}>
        <ShieldCheck size={14} />
        {showText && `Verified ${type === 'driver' ? 'Driver' : 'Charger'}`}
      </div>
    );
  }

  return (
    <div className="badge" style={{ 
      display: 'inline-flex', alignItems: 'center', gap: '0.25rem',
      background: 'rgba(255, 255, 255, 0.05)', color: 'var(--text-muted)',
      padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600,
      border: '1px solid rgba(255, 255, 255, 0.1)'
    }}>
      <Activity size={14} />
      {showText && "Not Verified"}
    </div>
  );
};

export default VerificationBadge;
