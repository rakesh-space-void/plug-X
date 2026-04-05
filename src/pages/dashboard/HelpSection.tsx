import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Send, AlertTriangle } from 'lucide-react';

const faqs = [
  { q: 'How do I book a charger?', a: 'Go to Driver Dashboard, browse available chargers on the map, click "Book Now" on any charger card, select your date and time slot, confirm the booking. You\'ll receive an OTP to start your charging session.' },
  { q: 'What is the Energy Wallet?', a: 'The Energy Wallet holds your PlugX Balance (₹) for bookings, and Energy Points earned by hosting or participating in the network. 100 Points = ₹50 discount on your next booking.' },
  { q: 'How do I become a Host?', a: 'Switch to Host mode from your Profile or the Navbar. Then in the Host Dashboard, click "Add Charger", fill in details, upload images, and publish your listing.' },
  { q: 'What is driver verification?', a: 'To book chargers and start charging sessions, you must verify your identity with a valid Driving License. Go to Profile or click "Verify Identity" in the Driver Dashboard.' },
  { q: 'How is the session OTP used?', a: 'After booking, you receive a 4-digit OTP. Share it with the host at the start of your charging session to confirm your identity and begin charging.' },
  { q: 'Can I cancel a booking?', a: 'Yes. Go to Driver Dashboard → Upcoming Bookings and click "Cancel". Cancellations made in advance may be eligible for a refund to your wallet.' },
  { q: 'How do I report a faulty charger?', a: 'From the Driver Dashboard map view, click the report icon (⚠) on a charger card. After 3 reports, the charger is automatically flagged for review.' },
];

const HelpSection = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [reportForm, setReportForm] = useState({ issue: '', description: '' });
  const [reportSent, setReportSent] = useState(false);
  const [activeTab, setActiveTab] = useState<'faq' | 'contact' | 'report'>('faq');

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  const handleReport = (e: React.FormEvent) => {
    e.preventDefault();
    setReportSent(true);
    setReportForm({ issue: '', description: '' });
    setTimeout(() => setReportSent(false), 4000);
  };

  return (
    <div className="db-section animate-fade-in">
      <h2 className="db-section-title">Help & Support</h2>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {[
          { id: 'faq', label: '❓ FAQs' },
          { id: 'contact', label: '📬 Contact Support' },
          { id: 'report', label: '⚠️ Report Issue' },
        ].map(t => (
          <button key={t.id} className={`btn ${activeTab === t.id ? 'btn-primary' : 'btn-outline'}`}
            style={{ fontSize: '0.875rem', padding: '0.45rem 1rem' }}
            onClick={() => setActiveTab(t.id as any)}>
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'faq' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {faqs.map((faq, i) => (
            <div key={i} className="glass-card" style={{ cursor: 'pointer', border: openFaq === i ? '1px solid rgba(0,210,255,0.3)' : '1px solid rgba(255,255,255,0.05)' }} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <HelpCircle size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: '0.1rem' }} />
                  <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{faq.q}</span>
                </div>
                {openFaq === i ? <ChevronUp size={18} color="var(--primary)" style={{ flexShrink: 0 }} /> : <ChevronDown size={18} color="var(--text-muted)" style={{ flexShrink: 0 }} />}
              </div>
              {openFaq === i && (
                <p style={{ margin: '0.75rem 0 0 2.25rem', fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.7, animationName: 'fadeIn', animationDuration: '0.2s' }}>
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'contact' && (
        <div className="glass-card animate-fade-in" style={{ border: '1px solid rgba(0,210,255,0.2)' }}>
          <h4 style={{ color: 'var(--primary)', marginBottom: '1.25rem' }}>Contact Support Team</h4>
          {submitted && (
            <div style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid var(--success)', borderRadius: 'var(--radius-md)', padding: '0.75rem 1rem', marginBottom: '1rem', color: 'var(--success)' }}>
              ✅ Message sent! We'll respond within 24 hours.
            </div>
          )}
          <form onSubmit={handleContact} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label>Your Name</label>
                <input className="input" required placeholder="John Doe" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label>Email Address</label>
                <input className="input" type="email" required placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
            </div>
            <div className="input-group" style={{ marginBottom: 0 }}>
              <label>Message</label>
              <textarea className="input" rows={4} required style={{ resize: 'vertical' }} placeholder="Describe your issue or question..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ display: 'flex', gap: '0.5rem', alignSelf: 'flex-start', padding: '0.6rem 1.5rem' }}>
              <Send size={16} /> Send Message
            </button>
          </form>
          <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            📧 <strong style={{ color: 'var(--text)' }}>support@plugx.in</strong> · 📞 <strong style={{ color: 'var(--text)' }}>1800-PLUG-EV</strong> · Mon–Sat, 9am–6pm
          </div>
        </div>
      )}

      {activeTab === 'report' && (
        <div className="glass-card animate-fade-in" style={{ border: '1px solid rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.03)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', color: 'var(--error)' }}>
            <AlertTriangle size={20} />
            <h4 style={{ margin: 0 }}>Report an Issue</h4>
          </div>
          {reportSent && (
            <div style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid var(--success)', borderRadius: 'var(--radius-md)', padding: '0.75rem 1rem', marginBottom: '1rem', color: 'var(--success)' }}>
              ✅ Report submitted. Our team will investigate within 48 hours.
            </div>
          )}
          <form onSubmit={handleReport} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="input-group" style={{ marginBottom: 0 }}>
              <label>Issue Type</label>
              <select className="input" required value={reportForm.issue} onChange={e => setReportForm({ ...reportForm, issue: e.target.value })}>
                <option value="">Select an issue type</option>
                <option value="fake_charger">Fake / Incorrect Charger Listing</option>
                <option value="payment">Payment / Billing Problem</option>
                <option value="app_bug">App Bug or Error</option>
                <option value="safety">Safety Concern</option>
                <option value="inappropriate">Inappropriate Behaviour</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="input-group" style={{ marginBottom: 0 }}>
              <label>Description</label>
              <textarea className="input" rows={4} required style={{ resize: 'vertical' }} placeholder="Describe the issue in detail..." value={reportForm.description} onChange={e => setReportForm({ ...reportForm, description: e.target.value })} />
            </div>
            <button type="submit" className="btn" style={{ display: 'flex', gap: '0.5rem', alignSelf: 'flex-start', padding: '0.6rem 1.5rem', background: 'rgba(239,68,68,0.15)', color: 'var(--error)', border: '1px solid var(--error)' }}>
              <AlertTriangle size={16} /> Submit Report
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default HelpSection;
