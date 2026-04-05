import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { Wallet, TrendingUp, TrendingDown, ArrowUpCircle, ArrowDownCircle, Zap } from 'lucide-react';

const WalletSection = () => {
  const { user, transactions } = useAppContext();
  if (!user) return null;

  const totalEarned = transactions.filter(t => t.type === 'earned').reduce((s, t) => s + t.amount, 0);
  const totalSpent = transactions.filter(t => t.type === 'spent').reduce((s, t) => s + t.amount, 0);
  const points = user.points ?? 720;
  const inrValue = Math.floor(points / 100 * 50);

  return (
    <div className="db-section animate-fade-in">
      <h2 className="db-section-title">Energy Wallet</h2>

      {/* Balance Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="glass-card wallet-balance-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
            <div style={{ background: 'rgba(0,210,255,0.15)', padding: '0.6rem', borderRadius: '50%' }}><Wallet size={22} color="var(--primary)" /></div>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.06)', padding: '0.25rem 0.6rem', borderRadius: '2rem' }}>Balance</span>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800 }}>₹{user.balance?.toLocaleString()}</div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: '0.25rem 0 0' }}>Current Balance</p>
        </div>

        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
            <div style={{ background: 'rgba(16,185,129,0.15)', padding: '0.6rem', borderRadius: '50%' }}><TrendingUp size={22} color="var(--success)" /></div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--success)' }}>₹{totalEarned.toLocaleString()}</div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: '0.25rem 0 0' }}>Total Earned</p>
        </div>

        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
            <div style={{ background: 'rgba(239,68,68,0.15)', padding: '0.6rem', borderRadius: '50%' }}><TrendingDown size={22} color="var(--error)" /></div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--error)' }}>₹{totalSpent.toLocaleString()}</div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: '0.25rem 0 0' }}>Total Spent</p>
        </div>

        <div className="glass-card" style={{ border: '1px solid rgba(245,158,11,0.3)', background: 'rgba(245,158,11,0.05)' }}>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
            <Zap size={20} color="var(--warning)" />
            <span style={{ fontWeight: 700, color: 'var(--warning)', fontSize: '1.1rem' }}>{points} pts</span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: 0 }}>Energy Points</p>
          <div style={{ marginTop: '0.75rem', padding: '0.5rem 0.75rem', background: 'rgba(245,158,11,0.1)', borderRadius: 'var(--radius-sm)', fontSize: '0.75rem', color: 'var(--warning)' }}>
            ≈ ₹{inrValue} discount value<br/>
            <span style={{ color: 'var(--text-muted)' }}>100 pts = ₹50 discount</span>
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="glass-card">
        <h4 style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          Transaction History
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 400 }}>({transactions.length} records)</span>
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {transactions.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No transactions yet.</p>}
          {transactions.map(tx => (
            <div key={tx.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ background: tx.type === 'earned' ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)', padding: '0.6rem', borderRadius: '50%', flexShrink: 0 }}>
                {tx.type === 'earned'
                  ? <ArrowDownCircle size={18} color="var(--success)" />
                  : <ArrowUpCircle size={18} color="var(--error)" />
                }
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: 0, fontSize: '0.875rem', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{tx.description}</p>
                <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>{tx.date}</p>
              </div>
              <div style={{ fontWeight: 700, fontSize: '1rem', color: tx.type === 'earned' ? 'var(--success)' : 'var(--error)', flexShrink: 0 }}>
                {tx.type === 'earned' ? '+' : '-'}₹{tx.amount}
              </div>
              <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.6rem', borderRadius: '2rem', background: tx.type === 'earned' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', color: tx.type === 'earned' ? 'var(--success)' : 'var(--error)', flexShrink: 0 }}>
                {tx.type}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WalletSection;
