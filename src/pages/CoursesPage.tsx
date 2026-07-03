import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { courses } from '@/data/courses';
import { Helmet } from 'react-helmet-async';

type Filter = 'all' | 'long-term' | 'short-term' | 'weekend';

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

/* ─── Section label ───────────────────────────────── */
const SectionLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{
    fontFamily: 'Space Mono, monospace',
    fontSize: '0.62rem', letterSpacing: '0.28em',
    color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1.25rem',
    display: 'flex', alignItems: 'center', gap: '0.75rem',
  }}>
    <span style={{ width: '24px', height: '1px', background: 'rgba(var(--accent-rgb),0.5)', display: 'inline-block' }} />
    {children}
  </div>
);

const CoursesPage: React.FC = () => {
  const [filter, setFilter] = useState<Filter>('all');
  const filtered = filter === 'all' ? courses : courses.filter((c) => c.category === filter);

  return (
    <main style={{ background: 'var(--bg-primary)' }}>
      <Helmet>
        <title>Programmes — KAPA | K's Academy of Photographic Arts</title>
        <meta
          name="description"
          content="Explore KAPA's photography, videography and content creation programmes — 1 Year, 6 Months, and Weekend AI-powered courses."
        />
      </Helmet>

      {/* ═══════════════════════════════════════════════════
          SECTION 01: HERO
      ═══════════════════════════════════════════════════ */}
      <section style={{ height: '70svh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse at 30% 50%, rgba(var(--accent-rgb),0.08) 0%, transparent 60%)' }} />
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
              Our Programmes
            </div>
            
            <h1 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(3.5rem, 10vw, 8rem)', textTransform: 'uppercase', lineHeight: 0.88, letterSpacing: '-0.02em', color: 'var(--text-primary)', margin: 0 }}>
              <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>FIND</motion.div>
              <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>YOUR</motion.div>
              <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="text-shimmer" style={{ background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}>FOCUS.</motion.div>
            </h1>
          </FadeUp>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          FILTERS
      ═══════════════════════════════════════════════════ */}
      <section style={{ background: 'var(--bg-secondary)', padding: '1.5rem 0', borderBottom: '1px solid rgba(var(--accent-rgb),0.1)', position: 'sticky', top: '72px', zIndex: 90, backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}>
        <div className="container-cinema">
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {(['all', 'long-term', 'short-term', 'weekend'] as Filter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  background: filter === f ? 'rgba(var(--accent-rgb),0.1)' : 'transparent',
                  border: `1px solid ${filter === f ? 'rgba(var(--accent-rgb),0.5)' : 'rgba(var(--text-primary-rgb),0.1)'}`,
                  color: filter === f ? 'var(--accent)' : 'rgba(var(--text-primary-rgb),0.6)',
                  padding: '0.6rem 1.5rem',
                  fontSize: '0.65rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  fontFamily: 'Space Mono, monospace',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  outline: 'none',
                }}
                onMouseEnter={e => {
                  if (filter !== f) {
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(var(--accent-rgb),0.3)';
                    (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)';
                  }
                }}
                onMouseLeave={e => {
                  if (filter !== f) {
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(var(--text-primary-rgb),0.1)';
                    (e.currentTarget as HTMLElement).style.color = 'rgba(var(--text-primary-rgb),0.6)';
                  }
                }}
              >
                {f === 'all' ? 'All Programmes' : f.replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          COURSE GRID - 3D FLIP CARDS
      ═══════════════════════════════════════════════════ */}
      <section style={{ padding: 'clamp(5rem, 10vh, 8rem) 0', background: 'var(--bg-primary)' }}>
        <div className="container-cinema">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))', gap: '3rem' }}>
            {filtered.map((course, i) => (
              <FadeUp key={course.id} delay={i * 0.1}>
                <div className="flip-card" style={{ height: '540px' }}>
                  <div className="flip-card-inner">
                    {/* Front */}
                    <div className="flip-card-front" style={{ height: '540px', position: 'relative' }}>
                      <img src={course.image.url} alt={course.image.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.6)' }} />
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(var(--bg-primary-rgb),0.95) 0%, rgba(var(--bg-primary-rgb),0.2) 60%, transparent)' }} />
                      
                      {/* Duration badge */}
                      <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))', color: 'var(--bg-secondary)', padding: '0.4rem 1rem', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        {course.duration}
                      </div>
                      
                      {/* Flip hint */}
                      <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', fontFamily: 'Space Mono, monospace', fontSize: '0.5rem', color: 'rgba(var(--accent-rgb),0.6)', letterSpacing: '0.15em', textTransform: 'uppercase', border: '1px solid rgba(var(--accent-rgb),0.2)', padding: '0.3rem 0.7rem' }}>
                        Hover →
                      </div>
                      
                      <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', right: '2rem' }}>
                        <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.55rem', color: 'var(--accent)', letterSpacing: '0.22em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>{course.subtitle}</div>
                        <h3 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', textTransform: 'uppercase', color: 'var(--text-primary)', lineHeight: 1 }}>{course.title}</h3>
                      </div>
                      
                      {/* Corner brackets */}
                      <div className="pulse-bracket pulse-bracket--br" style={{ margin: '1.25rem', width: '20px', height: '20px' }} />
                    </div>

                    {/* Back */}
                    <div className="flip-card-back" style={{ height: '540px', padding: '2.5rem 2rem' }}>
                      <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.55rem', color: 'var(--accent)', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
                        {course.duration}
                      </div>
                      
                      <h3 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: '2rem', textTransform: 'uppercase', color: 'var(--text-primary)', lineHeight: 1, marginBottom: '1.5rem' }}>{course.title}</h3>
                      
                      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '2rem', fontWeight: 300 }}>{course.description}</p>
                      
                      {course.learningFocus && (
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2.5rem' }}>
                          {course.learningFocus.slice(0, 4).map(f => (
                            <li key={f} style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.82rem', color: 'var(--text-tertiary)', display: 'flex', gap: '0.6rem' }}>
                              <span style={{ color: 'var(--accent)' }}>—</span> {f}
                            </li>
                          ))}
                        </ul>
                      )}
                      
                      <Link to={`/courses/${course.slug}`} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', padding: '1rem 2rem', background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))', color: 'var(--bg-secondary)', textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: 'auto', width: '100%', boxShadow: '0 8px 30px rgba(var(--accent-rgb),0.2)' }}>
                        View Details <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
      
      {/* ═══════════════════════════════════════════════════
          BOTTOM CTA
      ═══════════════════════════════════════════════════ */}
      <section style={{ padding: 'clamp(5rem, 10vh, 10rem) 0', background: 'var(--bg-secondary)', textAlign: 'center', borderTop: '1px solid rgba(var(--accent-rgb),0.1)' }}>
        <div className="container-cinema">
          <FadeUp>
            <h2 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.5rem, 6vw, 5rem)', textTransform: 'uppercase', lineHeight: 0.9, letterSpacing: '-0.01em', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
              NEED HELP <span style={{ color: 'var(--accent)' }}>CHOOSING?</span>
            </h2>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1rem', color: 'var(--text-tertiary)', fontWeight: 300, maxWidth: '500px', margin: '0 auto 2.5rem' }}>
              Speak with our academic counselors to find the right programme that aligns with your creative goals.
            </p>
            <Link 
              to="/contact" 
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '1.1rem 3rem', border: '1px solid rgba(var(--accent-rgb),0.5)', color: 'var(--accent)', textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '0.85rem', letterSpacing: '0.12em', textTransform: 'uppercase', transition: 'all 0.25s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(var(--accent-rgb),0.08)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >
              Contact Admissions
            </Link>
          </FadeUp>
        </div>
      </section>
    </main>
  );
};

export default CoursesPage;
