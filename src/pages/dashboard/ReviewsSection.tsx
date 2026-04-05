import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { Star, MessageSquare, Send } from 'lucide-react';

const StarRating = ({ value, onChange, readOnly = false }: { value: number; onChange?: (v: number) => void; readOnly?: boolean }) => {
  const [hovered, setHovered] = useState(0);
  return (
    <div style={{ display: 'flex', gap: '0.25rem' }}>
      {[1,2,3,4,5].map(s => (
        <Star
          key={s}
          size={readOnly ? 16 : 24}
          fill={(hovered || value) >= s ? 'var(--warning)' : 'none'}
          color={(hovered || value) >= s ? 'var(--warning)' : 'var(--text-muted)'}
          style={{ cursor: readOnly ? 'default' : 'pointer', transition: 'transform 0.1s' }}
          onMouseEnter={() => !readOnly && setHovered(s)}
          onMouseLeave={() => !readOnly && setHovered(0)}
          onClick={() => !readOnly && onChange?.(s)}
        />
      ))}
    </div>
  );
};

const ReviewsSection = () => {
  const { user, reviews, addReview } = useAppContext();
  const [tab, setTab] = useState<'received' | 'submit'>('received');
  const [form, setForm] = useState({ rating: 0, comment: '', type: 'charger' as 'charger' | 'driver', target: '' });
  const [submitted, setSubmitted] = useState(false);

  const myReviews = reviews.filter(r => r.chargerId || r.toUserId);
  const avgRating = myReviews.length > 0 ? (myReviews.reduce((s, r) => s + r.rating, 0) / myReviews.length).toFixed(1) : '—';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.rating || !form.comment.trim() || !user) return;
    addReview({
      fromUserId: user.id,
      fromUserName: user.name,
      rating: form.rating,
      comment: form.comment,
      type: form.type,
      ...(form.type === 'charger' ? { chargerId: form.target || 'c1', chargerName: form.target || 'Charger' } : { toUserId: form.target }),
    });
    setSubmitted(true);
    setForm({ rating: 0, comment: '', type: 'charger', target: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="db-section animate-fade-in">
      <h2 className="db-section-title">Reviews & Ratings</h2>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="glass-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--warning)' }}>{avgRating}</div>
          <StarRating value={parseFloat(avgRating as string) || 0} readOnly />
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.5rem' }}>Average Rating</p>
        </div>
        <div className="glass-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)' }}>{myReviews.length}</div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.5rem' }}>Total Reviews</p>
        </div>
        <div className="glass-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--success)' }}>
            {myReviews.filter(r => r.rating >= 4).length}
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.5rem' }}>Positive Reviews</p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {(['received', 'submit'] as const).map(t => (
          <button key={t} className={`btn ${tab === t ? 'btn-primary' : 'btn-outline'}`} style={{ fontSize: '0.875rem', padding: '0.5rem 1.25rem' }} onClick={() => setTab(t)}>
            {t === 'received' ? <><MessageSquare size={14} style={{ marginRight: '0.35rem' }} />All Reviews</> : <><Star size={14} style={{ marginRight: '0.35rem' }} />Submit Review</>}
          </button>
        ))}
      </div>

      {tab === 'received' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {myReviews.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No reviews yet.</p>}
          {myReviews.map(r => (
            <div key={r.id} className="glass-card" style={{ display: 'flex', gap: '1rem' }}>
              <div className="review-avatar">{r.fromUserName.charAt(0)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.35rem' }}>
                  <div>
                    <strong style={{ fontSize: '0.95rem' }}>{r.fromUserName}</strong>
                    {r.chargerName && <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginLeft: '0.5rem' }}>· {r.chargerName}</span>}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <StarRating value={r.rating} readOnly />
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{r.date}</span>
                  </div>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', margin: 0 }}>{r.comment}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'submit' && (
        <div className="glass-card animate-fade-in" style={{ border: '1px solid rgba(0,210,255,0.2)' }}>
          <h4 style={{ marginBottom: '1.25rem', color: 'var(--primary)' }}>Submit a Review</h4>
          {submitted && (
            <div style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid var(--success)', borderRadius: 'var(--radius-md)', padding: '0.75rem 1rem', marginBottom: '1rem', color: 'var(--success)', fontSize: '0.9rem' }}>
              ✅ Review submitted successfully! Thank you.
            </div>
          )}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {(['charger', 'driver'] as const).map(t => (
                <button key={t} type="button" className={`btn ${form.type === t ? 'btn-primary' : 'btn-outline'}`} style={{ flex: 1, fontSize: '0.875rem' }} onClick={() => setForm({ ...form, type: t })}>
                  {t === 'charger' ? '⚡ Rate Charger' : '🚗 Rate Driver'}
                </button>
              ))}
            </div>
            <div className="input-group" style={{ marginBottom: 0 }}>
              <label>{form.type === 'charger' ? 'Charger Name' : 'Driver Name'}</label>
              <input className="input" placeholder={form.type === 'charger' ? 'e.g. Ludhiana Charger' : "Driver's name"} value={form.target} onChange={e => setForm({ ...form, target: e.target.value })} required />
            </div>
            <div>
              <label style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500, display: 'block', marginBottom: '0.5rem' }}>Your Rating</label>
              <StarRating value={form.rating} onChange={v => setForm({ ...form, rating: v })} />
            </div>
            <div className="input-group" style={{ marginBottom: 0 }}>
              <label>Your Review</label>
              <textarea className="input" rows={3} style={{ resize: 'vertical' }} placeholder="Share your experience..." value={form.comment} onChange={e => setForm({ ...form, comment: e.target.value })} required />
            </div>
            <button type="submit" className="btn btn-primary" style={{ display: 'flex', gap: '0.5rem', alignSelf: 'flex-start', padding: '0.6rem 1.5rem' }}>
              <Send size={16} /> Submit Review
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ReviewsSection;
