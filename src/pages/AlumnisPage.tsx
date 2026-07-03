import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { galleryItems } from '@/data/gallery';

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

const AlumnisPage: React.FC = () => (
  <main style={{ background: 'var(--bg-primary)' }}>
    <Helmet>
      <title>Alumni — KAPA | K's Academy of Photographic Arts</title>
      <meta name="description" content="KAPA alumni — photographers and visual creators who found their frame." />
    </Helmet>

    {/* ═══════════════════════════════════════════════════
        SECTION 01: HERO
    ═══════════════════════════════════════════════════ */}
    <section style={{ height: '70svh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '10%', right: '10%', width: '800px', height: '800px', background: 'radial-gradient(circle, rgba(var(--accent-rgb),0.06) 0%, transparent 60%)', pointerEvents: 'none' }} />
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
            Our Graduates
          </div>
          
          <h1 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(3.5rem, 10vw, 8rem)', textTransform: 'uppercase', lineHeight: 0.88, letterSpacing: '-0.02em', color: 'var(--text-primary)', margin: 0 }}>
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>THEY</motion.div>
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>FOUND</motion.div>
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="text-shimmer" style={{ background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}>THEIR FRAME.</motion.div>
          </h1>
        </FadeUp>
      </div>
    </section>

    {/* ═══════════════════════════════════════════════════
        SECTION 02: VIDEO
    ═══════════════════════════════════════════════════ */}
    <section style={{ padding: 'clamp(5rem, 10vh, 8rem) 0', background: 'var(--bg-secondary)', borderTop: '1px solid rgba(var(--accent-rgb),0.1)' }}>
      <div className="container-cinema">
        <FadeUp style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 'clamp(3rem, 6vh, 4rem)', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <SectionLabel>Interviews</SectionLabel>
            <h2 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.5rem, 5vw, 4rem)', textTransform: 'uppercase', color: 'var(--text-primary)', letterSpacing: '-0.01em', lineHeight: 1 }}>ALUMNI <span style={{ color: 'var(--accent)' }}>STORIES.</span></h2>
          </div>
        </FadeUp>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', perspective: '1000px' }}>
          <FadeUp delay={0.1}>
            <motion.div whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2, z: 10 }} transition={{ duration: 0.4 }} style={{ transformStyle: 'preserve-3d' }}>
              <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', background: 'var(--bg-tertiary)', border: '1px solid rgba(var(--accent-rgb),0.15)', overflow: 'hidden' }}>
                <div className="pulse-bracket pulse-bracket--tl" style={{ margin: '1rem', width: '20px', height: '20px' }} />
                <div className="pulse-bracket pulse-bracket--br" style={{ margin: '1rem', width: '20px', height: '20px' }} />
                <iframe width="100%" height="100%" src="https://www.youtube.com/embed/n4fF4QeI0G4?autoplay=0&controls=1&rel=0&modestbranding=1" title="KAPA Alumni Story" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen style={{ position: 'absolute', inset: 0, zIndex: 10 }} />
              </div>
              <div style={{ marginTop: '1.25rem' }}>
                <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.55rem', color: 'var(--accent)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Life after KAPA</div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 300, lineHeight: 1.6 }}>Hear from our successful graduates working in the industry.</div>
              </div>
            </motion.div>
          </FadeUp>
        </div>
      </div>
    </section>

    {/* ═══════════════════════════════════════════════════
        SECTION 03: ALUMNI GRID
    ═══════════════════════════════════════════════════ */}
    <section style={{ padding: 'clamp(5rem, 10vh, 10rem) 0', background: 'var(--bg-primary)' }}>
      <div className="container-cinema">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))', gap: '4px', background: 'rgba(var(--accent-rgb),0.06)', perspective: '1000px' }}>
          {Array.from({ length: 8 }, (_, i) => (
            <FadeUp key={i} delay={(i % 4) * 0.1}>
              <motion.div
                whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2, z: 20 }}
                transition={{ duration: 0.4 }}
                style={{
                  background: 'var(--bg-tertiary)',
                  height: 340,
                  display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                  position: 'relative', overflow: 'hidden',
                  transformStyle: 'preserve-3d', cursor: 'default'
                }}
              >
                <motion.img
                  src={galleryItems[i + 15]?.image.url || `https://assets.kapa.co.in/wp-custom/img/alumnis/img${i + 1}.jpg`}
                  alt={`KAPA Alumni — Frame ${String(i + 1).padStart(2, '0')}`}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.4) brightness(0.8)', transition: 'filter 0.4s' }}
                  onMouseEnter={e => (e.currentTarget as HTMLImageElement).style.filter = 'grayscale(0) brightness(1)'}
                  onMouseLeave={e => (e.currentTarget as HTMLImageElement).style.filter = 'grayscale(0.4) brightness(0.8)'}
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://kapa.co.in/wp-content/uploads/2025/05/kapa-og-image.jpg'; }}
                  loading="lazy"
                />
                
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(var(--bg-primary-rgb),0.95) 0%, transparent 60%)', pointerEvents: 'none' }} />
                
                <div style={{ position: 'relative', zIndex: 1, padding: '2rem' }}>
                  <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.2em', color: 'var(--accent)' }}>
                    {String(i + 1).padStart(2, '0')} / KAPA
                  </div>
                  <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontSize: '1.8rem', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.02em', marginTop: '0.5rem' }}>
                    Alumnus {String(i + 1).padStart(2, '0')}
                  </div>
                </div>

                <div className="pulse-bracket pulse-bracket--tl" style={{ margin: '1.25rem', width: '15px', height: '15px' }} />
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  </main>
);

export default AlumnisPage;
