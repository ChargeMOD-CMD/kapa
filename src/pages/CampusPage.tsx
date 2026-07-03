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

const campusImages = [
  { src: galleryItems[26].image.url, alt: 'KAPA Campus — Studio Space' },
  { src: galleryItems[27].image.url, alt: 'KAPA Campus — Learning Area' },
  { src: galleryItems[28].image.url, alt: 'KAPA Campus — Equipment Studio' },
  { src: galleryItems[29].image.url, alt: 'KAPA Campus — Classroom' },
  { src: galleryItems[30].image.url, alt: 'KAPA Campus — Post Production' },
  { src: galleryItems[31].image.url, alt: 'KAPA Campus — Edit Bay' },
];

const CampusPage: React.FC = () => (
  <main style={{ background: 'var(--bg-primary)' }}>
    <Helmet>
      <title>Campus — KAPA | K's Academy of Photographic Arts</title>
      <meta name="description" content="Explore the KAPA campus — a three-storey standalone facility in Indira Nagar, Chennai, built for creative visual education." />
    </Helmet>

    {/* ═══════════════════════════════════════════════════
        SECTION 01: HERO
    ═══════════════════════════════════════════════════ */}
    <section style={{ height: '70svh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse at 70% 30%, rgba(var(--accent-rgb),0.08) 0%, transparent 60%)' }} />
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
            The Campus
          </div>
          
          <h1 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(3.5rem, 10vw, 8rem)', textTransform: 'uppercase', lineHeight: 0.88, letterSpacing: '-0.02em', color: 'var(--text-primary)', margin: 0 }}>
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>INSIDE</motion.div>
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>THE SPACE WHERE</motion.div>
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="text-shimmer" style={{ background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}>IDEAS TAKE FORM.</motion.div>
          </h1>
        </FadeUp>
      </div>
    </section>

    {/* ═══════════════════════════════════════════════════
        SECTION 02: INTRO
    ═══════════════════════════════════════════════════ */}
    <section style={{ padding: 'clamp(5rem, 10vh, 10rem) 0', background: 'var(--bg-secondary)', borderTop: '1px solid rgba(var(--accent-rgb),0.1)' }}>
      <div className="container-cinema">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: 'clamp(4rem, 8vw, 8rem)', alignItems: 'center' }}>
          
          {/* Left: Headline */}
          <FadeUp>
            <div style={{ position: 'relative' }}>
              <SectionLabel>The Infrastructure</SectionLabel>
              <h2 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(3rem, 6vw, 5.5rem)', textTransform: 'uppercase', lineHeight: 0.9, letterSpacing: '-0.01em', color: 'var(--text-primary)' }}>
                THREE STOREYS.<br /><span style={{ color: 'var(--accent)' }}>ONE PURPOSE.</span>
              </h2>
            </div>
          </FadeUp>

          {/* Right: Text */}
          <FadeUp delay={0.15}>
            <div>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.05rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.75, fontWeight: 300 }}>
                The KAPA campus in Indira Nagar, Chennai is a dedicated three-storey facility built specifically for photography and videography education.
              </p>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.75, fontWeight: 300 }}>
                Every space is designed to serve the creative and technical needs of students — from professional studio setups to post-production environments and collaborative areas.
              </p>
            </div>
          </FadeUp>

        </div>
      </div>
    </section>

    {/* ═══════════════════════════════════════════════════
        SECTION 03: 3D GALLERY
    ═══════════════════════════════════════════════════ */}
    <section style={{ padding: 'clamp(5rem, 10vh, 8rem) 0', background: 'var(--bg-primary)' }}>
      <div className="container-cinema">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))', gap: '4px', background: 'rgba(var(--accent-rgb),0.06)', perspective: '1000px' }}>
          {campusImages.map((img, i) => (
            <FadeUp key={i} delay={(i % 3) * 0.1}>
              <motion.div
                whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2, z: 20 }}
                transition={{ duration: 0.4 }}
                style={{ overflow: 'hidden', position: 'relative', background: 'var(--bg-tertiary)', transformStyle: 'preserve-3d', cursor: 'default' }}
              >
                <motion.img
                  src={img.src}
                  alt={img.alt}
                  style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', display: 'block', filter: 'grayscale(0.3) brightness(0.8)', transition: 'filter 0.4s' }}
                  onMouseEnter={e => (e.currentTarget as HTMLImageElement).style.filter = 'grayscale(0) brightness(1)'}
                  onMouseLeave={e => (e.currentTarget as HTMLImageElement).style.filter = 'grayscale(0.3) brightness(0.8)'}
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://kapa.co.in/wp-content/uploads/2025/05/kapa-og-image.jpg'; }}
                  loading="lazy"
                />
                
                {/* HUD Elements */}
                <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', fontFamily: 'Space Mono, monospace', fontSize: '0.55rem', color: 'var(--accent)', letterSpacing: '0.15em', background: 'rgba(var(--text-primary-rgb),0.7)', padding: '0.3rem 0.6rem', textTransform: 'uppercase' }}>
                  Loc: Indira Nagar
                </div>
                <div className="pulse-bracket pulse-bracket--tr" style={{ margin: '1rem', width: '20px', height: '20px' }} />
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  </main>
);

export default CampusPage;
