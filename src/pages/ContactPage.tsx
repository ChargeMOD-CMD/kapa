import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, CheckCircle, AlertCircle, MapPin, Phone, Mail } from 'lucide-react';
import { courses } from '@/data/courses';
import { submitContactForm, type ContactFormData } from '@/services/contactService';
import { siteContent } from '@/data/siteContent';

/* ─── FadeUp wrapper ──────────────────────────────── */
const FadeUp: React.FC<{ children: React.ReactNode; delay?: number; style?: React.CSSProperties }> = ({ children, delay = 0, style }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 45 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      style={style}
    >
      {children}
    </motion.div>
  );
};

/* ─── Input Field ─────────────────────────────────── */
const InputField: React.FC<{
  label: string;
  id: string;
  type?: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}> = ({ label, id, type = 'text', required, value, onChange, placeholder }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
    <label
      htmlFor={id}
      style={{
        fontSize: '0.65rem',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: 'rgba(var(--accent-rgb),0.7)',
        fontFamily: 'Space Mono, monospace',
      }}
    >
      {label} {required && <span style={{ color: 'var(--accent)' }}>*</span>}
    </label>
    <input
      id={id}
      name={id}
      type={type}
      required={required}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        background: 'var(--bg-tertiary)',
        border: '1px solid rgba(var(--accent-rgb),0.15)',
        color: 'var(--text-primary)',
        padding: '1rem 1.25rem',
        fontSize: '0.9rem',
        fontFamily: 'Inter, sans-serif',
        outline: 'none',
        transition: 'all 0.3s ease',
        width: '100%',
      }}
      onFocus={(e) => { 
        e.target.style.borderColor = 'var(--accent)'; 
        e.target.style.boxShadow = '0 0 15px rgba(var(--accent-rgb),0.1)';
      }}
      onBlur={(e) => { 
        e.target.style.borderColor = 'rgba(var(--accent-rgb),0.15)'; 
        e.target.style.boxShadow = 'none';
      }}
    />
  </div>
);

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData & { _honey: string }>({
    firstName: '', lastName: '', telephone: '', email: '', city: '', website: '', courseInterest: '', message: '', _honey: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData._honey) return; // Honeypot

    setStatus('loading');
    try {
      const result = await submitContactForm(formData);
      if (result.success) {
        setStatus('success');
        setStatusMessage(result.message);
        setFormData({ firstName: '', lastName: '', telephone: '', email: '', city: '', website: '', courseInterest: '', message: '', _honey: '' });
      } else {
        setStatus('error');
        setStatusMessage('Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setStatusMessage('Something went wrong. Please try again.');
    }
  };

  const update = (field: keyof typeof formData) => (v: string) =>
    setFormData((prev) => ({ ...prev, [field]: v }));

  return (
    <main style={{ background: 'var(--bg-primary)' }}>
      <Helmet>
        <title>Contact — KAPA | K's Academy of Photographic Arts</title>
        <meta name="description" content="Get in touch with KAPA — enquire about courses, campus visits, and your journey into photography and videography." />
      </Helmet>

      {/* ═══════════════════════════════════════════════════
          SECTION 01: HERO
      ═══════════════════════════════════════════════════ */}
      <section style={{ height: '70svh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse at 80% 30%, rgba(var(--accent-rgb),0.06) 0%, transparent 60%)' }} />
        <div className="hero-scan-line" />
        
        <div className="container-cinema" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
          <FadeUp>
            <div style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: '0.62rem', letterSpacing: '0.28em',
              color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1.25rem',
              display: 'flex', alignItems: 'center', gap: '1rem',
            }}>
              <span style={{ width: '32px', height: '1px', background: 'rgba(var(--accent-rgb),0.5)' }} />
              Admissions Open
            </div>
            
            <h1 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(3.5rem, 10vw, 8rem)', textTransform: 'uppercase', lineHeight: 0.88, letterSpacing: '-0.02em', color: 'var(--text-primary)', margin: 0 }}>
              <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>LET'S</motion.div>
              <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>TALK ABOUT</motion.div>
              <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="text-shimmer" style={{ background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}>YOUR NEXT FRAME.</motion.div>
            </h1>
          </FadeUp>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 02: FORM & CONTACT INFO
      ═══════════════════════════════════════════════════ */}
      <section style={{ padding: 'clamp(5rem, 10vh, 10rem) 0', background: 'var(--bg-secondary)', borderTop: '1px solid rgba(var(--accent-rgb),0.1)' }}>
        <div className="container-cinema">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: 'clamp(4rem, 8vw, 8rem)' }}>
            
            {/* Left: Contact Info */}
            <FadeUp>
              <div style={{ position: 'sticky', top: '120px' }}>
                <h2 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3rem)', textTransform: 'uppercase', lineHeight: 1, letterSpacing: '-0.01em', color: 'var(--text-primary)', marginBottom: '2.5rem' }}>
                  CONNECT WITH <span style={{ color: 'var(--accent)' }}>KAPA.</span>
                </h2>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                  {/* Location */}
                  <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(var(--accent-rgb),0.08)', border: '1px solid rgba(var(--accent-rgb),0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <MapPin size={18} color="var(--accent)" />
                    </div>
                    <div>
                      <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.65rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Location</div>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, fontWeight: 300, marginBottom: '1rem' }}>
                        {siteContent.contact.address?.line1}<br />
                        {siteContent.contact.address?.line2}
                      </p>
                      <a href="https://maps.app.goo.gl/kapa" target="_blank" rel="noopener noreferrer" style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.65rem', color: 'rgba(var(--text-primary-rgb),0.5)', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.1em', borderBottom: '1px solid rgba(var(--text-primary-rgb),0.2)', paddingBottom: '2px', transition: 'all 0.25s' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--accent)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(var(--accent-rgb),0.5)'; }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(var(--text-primary-rgb),0.5)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(var(--text-primary-rgb),0.2)'; }}>Get Directions</a>
                    </div>
                  </div>
                  
                  {/* Phone */}
                  <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(var(--accent-rgb),0.08)', border: '1px solid rgba(var(--accent-rgb),0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Phone size={18} color="var(--accent)" />
                    </div>
                    <div>
                      <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.65rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Phone</div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                        {siteContent.contact.phone?.map((p, i) => (
                          <a key={i} href={`tel:${p.replace(/\s/g, '')}`} style={{ fontFamily: 'Inter, sans-serif', fontSize: '1rem', color: 'var(--text-primary)', textDecoration: 'none', transition: 'color 0.25s' }} onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--accent)'} onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'}>{p}</a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(var(--accent-rgb),0.08)', border: '1px solid rgba(var(--accent-rgb),0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Mail size={18} color="var(--accent)" />
                    </div>
                    <div>
                      <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.65rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Email</div>
                      <a href={`mailto:${siteContent.contact.email}`} style={{ fontFamily: 'Inter, sans-serif', fontSize: '1rem', color: 'var(--text-primary)', textDecoration: 'none', transition: 'color 0.25s' }} onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--accent)'} onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'}>{siteContent.contact.email}</a>
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>

            {/* Right: Form */}
            <FadeUp delay={0.15}>
              <div style={{ background: 'rgba(var(--accent-rgb),0.03)', border: '1px solid rgba(var(--accent-rgb),0.1)', padding: 'clamp(2rem, 5vw, 4rem)', position: 'relative' }}>
                <div className="pulse-bracket pulse-bracket--tl" style={{ margin: '0.5rem', borderColor: 'rgba(var(--accent-rgb),0.3)', width: '15px', height: '15px' }} />
                <div className="pulse-bracket pulse-bracket--br" style={{ margin: '0.5rem', borderColor: 'rgba(var(--accent-rgb),0.3)', width: '15px', height: '15px' }} />
                
                <h3 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '2rem', textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: '2rem', letterSpacing: '0.02em' }}>Send an Enquiry</h3>
                
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {/* Honeypot */}
                  <input type="text" name="_honey" value={formData._honey} onChange={(e) => update('_honey')(e.target.value)} style={{ display: 'none' }} tabIndex={-1} aria-hidden="true" />

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1.5rem' }}>
                    <InputField label="First Name" id="firstName" required value={formData.firstName} onChange={update('firstName')} placeholder="John" />
                    <InputField label="Last Name" id="lastName" required value={formData.lastName} onChange={update('lastName')} placeholder="Doe" />
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1.5rem' }}>
                    <InputField label="Telephone" id="telephone" type="tel" required value={formData.telephone} onChange={update('telephone')} placeholder="+91" />
                    <InputField label="Email" id="email" type="email" required value={formData.email} onChange={update('email')} placeholder="john@example.com" />
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1.5rem' }}>
                    <InputField label="City" id="city" value={formData.city} onChange={update('city')} placeholder="Chennai" />
                    <InputField label="Website (Optional)" id="website" type="url" value={formData.website ?? ''} onChange={update('website')} placeholder="https://" />
                  </div>

                  {/* Course Interest */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    <label htmlFor="courseInterest" style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.7)', fontFamily: 'Space Mono, monospace' }}>
                      Programme of Interest
                    </label>
                    <div style={{ position: 'relative' }}>
                      <select
                        id="courseInterest"
                        value={formData.courseInterest}
                        onChange={(e) => update('courseInterest')(e.target.value)}
                        style={{
                          background: 'var(--bg-tertiary)',
                          border: '1px solid rgba(var(--accent-rgb),0.15)',
                          color: formData.courseInterest ? 'var(--text-primary)' : 'var(--text-tertiary)',
                          padding: '1rem 1.25rem',
                          fontSize: '0.9rem',
                          fontFamily: 'Inter, sans-serif',
                          outline: 'none',
                          width: '100%',
                          appearance: 'none',
                          transition: 'all 0.3s ease',
                        }}
                        onFocus={(e) => { e.target.style.borderColor = 'var(--accent)'; }}
                        onBlur={(e) => { e.target.style.borderColor = 'rgba(var(--accent-rgb),0.15)'; }}
                      >
                        <option value="">Select a programme...</option>
                        {courses.map((c) => (
                          <option key={c.id} value={c.id}>{c.duration} — {c.title}</option>
                        ))}
                        <option value="general">General Enquiry</option>
                      </select>
                      <div style={{ position: 'absolute', right: '1.25rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(var(--accent-rgb),0.7)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    <label htmlFor="message" style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.7)', fontFamily: 'Space Mono, monospace' }}>
                      Message <span style={{ color: 'var(--accent)' }}>*</span>
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => update('message')(e.target.value)}
                      placeholder="Tell us about yourself and what you'd like to learn..."
                      style={{
                        background: 'var(--bg-tertiary)',
                        border: '1px solid rgba(var(--accent-rgb),0.15)',
                        color: 'var(--text-primary)',
                        padding: '1rem 1.25rem',
                        fontSize: '0.9rem',
                        fontFamily: 'Inter, sans-serif',
                        outline: 'none',
                        resize: 'vertical',
                        transition: 'all 0.3s ease',
                      }}
                      onFocus={(e) => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 15px rgba(var(--accent-rgb),0.1)'; }}
                      onBlur={(e) => { e.target.style.borderColor = 'rgba(var(--accent-rgb),0.15)'; e.target.style.boxShadow = 'none'; }}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    style={{
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem',
                      padding: '1.2rem',
                      background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))',
                      color: 'var(--bg-secondary)',
                      border: 'none', cursor: 'pointer',
                      fontFamily: 'Inter, sans-serif', fontWeight: 700,
                      fontSize: '0.85rem', letterSpacing: '0.12em', textTransform: 'uppercase',
                      opacity: status === 'loading' ? 0.7 : 1,
                      transition: 'all 0.3s ease',
                      marginTop: '1rem',
                      boxShadow: '0 8px 30px rgba(var(--accent-rgb),0.25)',
                    }}
                    onMouseEnter={e => { if(status !== 'loading') { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(var(--accent-rgb),0.4)'; } }}
                    onMouseLeave={e => { if(status !== 'loading') { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 30px rgba(var(--accent-rgb),0.25)'; } }}
                  >
                    <span>{status === 'loading' ? 'Sending...' : 'Send Enquiry'}</span>
                    {status !== 'loading' && <ArrowRight size={16} />}
                  </button>

                  {/* Status Message */}
                  <AnimatePresence>
                    {(status === 'success' || status === 'error') && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        style={{
                          display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 1.25rem',
                          background: status === 'success' ? 'rgba(34,197,94,0.08)' : 'rgba(220,38,38,0.08)',
                          border: `1px solid ${status === 'success' ? 'rgba(34,197,94,0.2)' : 'rgba(220,38,38,0.2)'}`,
                          color: status === 'success' ? '#4ade80' : '#f87171',
                          fontSize: '0.85rem', fontFamily: 'Inter, sans-serif',
                          marginTop: '0.5rem'
                        }}
                      >
                        {status === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                        {statusMessage}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
