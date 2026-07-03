import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Play, ChevronRight } from 'lucide-react';
import { courses } from '@/data/courses';
import { aboutContent } from '@/data/siteContent';
import { galleryItems } from '@/data/gallery';

// ── Video URLs (hosted on Cloudinary CDN) ────────────
// To update: upload your MP4s to https://cloudinary.com (free) and paste the URLs here
const VIDEO_HERO = 'https://res.cloudinary.com/chargemoddcmd/video/upload/v1/kapa/Vaani-final-kapa.mp4';
const VIDEO_SHOWREEL = 'https://res.cloudinary.com/chargemoddcmd/video/upload/v1/kapa/kapa_vid.mp4';

/* ─── Image constants ─────────────────────────────── */
const KAPA_IMG = {
  hero:    'https://kapa.co.in/wp-content/uploads/2024/07/MS005696-scaled.jpg',
  hero2:   'https://kapa.co.in/wp-content/uploads/2024/07/MS003389-scaled.jpg',
  hero3:   'https://kapa.co.in/wp-content/uploads/2023/08/1year6_compressed-1024x683.jpg',
  hero4:   'https://kapa.co.in/wp-content/uploads/2024/07/MS005654-scaled.jpg',
  mentor:  'https://kapa.co.in/wp-content/uploads/2025/05/kapa-og-image.jpg',
  campus1: galleryItems[26].image.url,
  campus2: galleryItems[27].image.url,
  campus3: galleryItems[28].image.url,
  campus4: galleryItems[29].image.url,
};

const FALLBACK = 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1600&auto=format&fit=crop';
const onErr = (e: React.SyntheticEvent<HTMLImageElement>) => { e.currentTarget.src = FALLBACK; };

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

/* ─── Ambient floating dots (CSS-only, no canvas) ── */
const AmbientDots: React.FC = () => (
  <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
    {Array.from({ length: 12 }).map((_, i) => (
      <div
        key={i}
        style={{
          position: 'absolute',
          width: `${2 + (i % 3)}px`,
          height: `${2 + (i % 3)}px`,
          borderRadius: '50%',
          background: `rgba(var(--accent-rgb),${0.15 + (i % 4) * 0.08})`,
          left: `${(i * 8.33 + (i % 3) * 5) % 100}%`,
          bottom: '-10px',
          animation: `float-dot ${8 + i * 1.5}s linear infinite`,
          animationDelay: `${i * 0.8}s`,
        }}
      />
    ))}
  </div>
);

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

/* ═══════════════════════════════════════════════════
   SECTION 01: HERO — 3D Tilt + Parallax + Scan Line
═══════════════════════════════════════════════════ */
const HeroSection: React.FC = () => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const heroRef         = useRef<HTMLDivElement>(null);
  const { scrollY }     = useScroll();
  const parallaxY       = useTransform(scrollY, [0, 800], [0, 180]);

  const handleMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    setTilt({ x: y * -10, y: x * 10 });
  }, []);
  const handleLeave = useCallback(() => setTilt({ x: 0, y: 0 }), []);

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ height: '100svh', position: 'relative', overflow: 'hidden', background: 'var(--bg-primary)', perspective: '1400px' }}
    >
      {/* Parallax + tilt background */}
      <motion.div
        style={{
          position: 'absolute', inset: '-10%',
          y: parallaxY,
          rotateX: tilt.x, rotateY: tilt.y,
          transformStyle: 'preserve-3d',
        }}
        transition={{ type: 'spring', stiffness: 80, damping: 18 }}
      >
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.35) saturate(0.8)',
            transform: 'scale(1.12)',
          }}
        >
          <source src={VIDEO_HERO} type="video/mp4" />
        </video>

        {/* Gradient overlays */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, var(--bg-primary) 0%, rgba(var(--bg-primary-rgb),0.25) 55%, transparent)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 100%, rgba(var(--accent-rgb),0.1) 0%, transparent 65%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(var(--bg-primary-rgb),0.4) 0%, transparent 40%, transparent 60%, rgba(var(--bg-primary-rgb),0.4) 100%)' }} />
      </motion.div>

      {/* Scan line animation */}
      <div className="hero-scan-line" />

      {/* Viewfinder UI */}
      <div style={{ position: 'absolute', inset: 'clamp(1.5rem, 4vw, 3rem)', zIndex: 10, pointerEvents: 'none' }}>
        <div className="pulse-bracket pulse-bracket--tl" />
        <div className="pulse-bracket pulse-bracket--tr" />
        <div className="pulse-bracket pulse-bracket--bl" />
        <div className="pulse-bracket pulse-bracket--br" />

        {/* HUD: REC indicator */}
        <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div className="rec-dot" />
          <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.58rem', color: '#C8102E', letterSpacing: '0.22em' }}>REC</span>
        </div>

        {/* HUD: camera data */}
        <div style={{
          position: 'absolute', bottom: '2.5rem', left: 0, right: 0,
          display: 'flex', justifyContent: 'center', gap: 'clamp(1rem, 3vw, 2.5rem)',
          flexWrap: 'wrap',
        }}>
          {['F/1.4', '50mm', 'ISO 100', '1/500s'].map(v => (
            <span key={v} style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.56rem', color: 'rgba(var(--accent-rgb),0.55)', letterSpacing: '0.15em' }}>{v}</span>
          ))}
        </div>

        {/* HUD: file label */}
        <div style={{ position: 'absolute', top: 0, right: '40%', fontFamily: 'Space Mono, monospace', fontSize: '0.52rem', color: 'rgba(var(--accent-rgb),0.4)', letterSpacing: '0.18em' }}>
          KA0001.MP4
        </div>
      </div>

      {/* ── Main hero content ──────────────────────── */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 20,
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center',
        textAlign: 'center',
        padding: '0 clamp(1.5rem, 5vw, 5rem)',
        paddingTop: '6rem',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1,  y: 0  }}
          transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Sub-label */}
          <div style={{
            fontFamily: 'Space Mono, monospace',
            fontSize: 'clamp(0.55rem, 1vw, 0.68rem)',
            letterSpacing: '0.3em', color: 'var(--accent)',
            textTransform: 'uppercase', marginBottom: '2.5rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem',
          }}>
            <span style={{ width: '32px', height: '1px', background: 'rgba(var(--accent-rgb),0.5)' }} />
            K's Academy of Photographic Arts · Est. 2014 · Chennai
            <span style={{ width: '32px', height: '1px', background: 'rgba(var(--accent-rgb),0.5)' }} />
          </div>

          {/* Giant headline */}
          <h1 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.88, letterSpacing: '-0.02em', margin: 0 }}>
            <div style={{ fontSize: 'clamp(5rem, 17vw, 19rem)', color: 'var(--text-primary)' }}>ENTER</div>
            <div style={{ fontSize: 'clamp(4rem, 14vw, 16rem)', WebkitTextStroke: '2px rgba(var(--accent-rgb),0.5)', color: 'transparent' }}>THE</div>
            <div className="text-shimmer" style={{ fontSize: 'clamp(5rem, 17vw, 19rem)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
              FRAME.
            </div>
          </h1>

          {/* Subtitle */}
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 'clamp(0.95rem, 1.4vw, 1.15rem)',
            color: 'rgba(var(--text-primary-rgb),0.5)',
            fontWeight: 300, maxWidth: '500px',
            margin: '2.5rem auto', lineHeight: 1.75,
          }}>
            Photography · Videography · Content Creation<br />
            Mentored by ace photographer Karthik Srinivasan.
          </p>

          {/* CTA buttons */}
          <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              to="/courses"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                padding: '1rem 2.5rem',
                background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))',
                color: 'var(--bg-secondary)', textDecoration: 'none',
                fontFamily: 'Inter, sans-serif', fontWeight: 700,
                fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase',
                boxShadow: '0 0 45px rgba(var(--accent-rgb),0.3)',
                transition: 'transform 0.25s, box-shadow 0.25s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 50px rgba(var(--accent-rgb),0.5)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 45px rgba(var(--accent-rgb),0.3)'; }}
            >
              Explore Courses <ArrowRight size={16} />
            </Link>
            <Link
              to="/about"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                padding: '1rem 2.5rem',
                background: 'transparent',
                border: '1px solid rgba(var(--text-primary-rgb),0.2)',
                color: 'var(--text-primary)', textDecoration: 'none',
                fontFamily: 'Inter, sans-serif', fontWeight: 500,
                fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase',
                transition: 'border-color 0.25s, color 0.25s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'; (e.currentTarget as HTMLElement).style.color = 'var(--accent)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(var(--text-primary-rgb),0.2)'; (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'; }}
            >
              Our Story
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)', zIndex: 20 }}>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.2 }}>
          <div style={{ width: '1px', height: '55px', background: 'linear-gradient(to bottom, rgba(var(--accent-rgb),0.7), transparent)' }} />
        </motion.div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════
   SECTION: SHOWREEL VIDEO
═══════════════════════════════════════════════════ */
const ShowreelSection: React.FC = () => {
  return (
    <section style={{ padding: 'clamp(3rem, 6vh, 6rem) 0', background: 'var(--bg-primary)' }}>
      <div className="container-cinema">
        <FadeUp>
          <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', overflow: 'hidden', border: '1px solid rgba(var(--accent-rgb),0.15)', background: 'var(--bg-tertiary)' }}>
            {/* Corner brackets */}
            <div className="pulse-bracket pulse-bracket--tl" style={{ margin: '1.5rem', width: '30px', height: '30px' }} />
            <div className="pulse-bracket pulse-bracket--br" style={{ margin: '1.5rem', width: '30px', height: '30px' }} />
            
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              controls
              style={{
                position: 'absolute', inset: 0,
                width: '100%', height: '100%',
                objectFit: 'cover',
                zIndex: 10,
              }}
            >
              <source src={VIDEO_SHOWREEL} type="video/mp4" />
            </video>
          </div>
          <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.6rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Official Showreel</div>
              <h2 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.02em', margin: 0 }}>THE KAPA EXPERIENCE</h2>
            </div>
            <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.55rem', color: 'var(--text-tertiary)', letterSpacing: '0.15em' }}>KA_REEL_01.MP4</div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
};


/* ═══════════════════════════════════════════════════
   SECTION 02: KAPA STORY — Split Screen + Parallax
═══════════════════════════════════════════════════ */
const KapaStory: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section ref={ref} style={{ padding: 'clamp(5rem, 12vh, 12rem) 0', background: 'var(--bg-secondary)', overflow: 'hidden', position: 'relative' }}>
      {/* Grid bg */}
      <div className="tech-grid-bg" />
      {/* Ambient dots */}
      <AmbientDots />

      <div className="container-cinema" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'clamp(3rem, 6vw, 6rem)', alignItems: 'center' }}>

          {/* Left: Text */}
          <FadeUp>
            <SectionLabel>01 / The Academy</SectionLabel>

            {/* Giant year stamp */}
            <div style={{
              fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900,
              fontSize: 'clamp(5rem, 12vw, 13rem)',
              color: 'rgba(var(--accent-rgb),0.07)', lineHeight: 0.8,
              marginBottom: '-1rem', userSelect: 'none',
              animation: 'counter-glow 5s ease-in-out infinite',
            }}>
              2014
            </div>

            <h2 style={{
              fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900,
              fontSize: 'clamp(2.2rem, 5vw, 5.5rem)',
              textTransform: 'uppercase', lineHeight: 0.9,
              letterSpacing: '-0.01em', color: 'var(--text-primary)',
              marginBottom: '2.5rem', position: 'relative', zIndex: 1,
            }}>
              PASSION INTO<br />
              <span style={{ background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                PROFESSION.
              </span>
            </h2>

            {aboutContent.storyParagraphs.map((p, i) => (
              <p key={i} style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(0.9rem, 1.1vw, 1.05rem)', lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: '1.25rem', fontWeight: 300 }}>{p}</p>
            ))}

            {/* Stats */}
            <div style={{ marginTop: '2.5rem', display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
              {[['10+', 'Years'], ['500+', 'Alumni'], ['4', 'Programmes']].map(([num, label]) => (
                <div key={label} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'var(--accent)', lineHeight: 0.9 }}>{num}</div>
                  <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.55rem', color: 'var(--text-tertiary)', letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: '0.4rem' }}>{label}</div>
                </div>
              ))}
            </div>
          </FadeUp>

          {/* Right: Image with 3D depth frame */}
          <FadeUp delay={0.18}>
            <div style={{ position: 'relative', perspective: '900px' }}>
              {/* Outer frame */}
              <div style={{ position: 'absolute', inset: '-1.75rem', border: '1px solid rgba(var(--accent-rgb),0.1)', zIndex: 0 }} />
              {/* Secondary frame */}
              <div style={{ position: 'absolute', inset: '-3.5rem', border: '1px solid rgba(var(--accent-rgb),0.04)', zIndex: 0 }} />

              {/* Main image */}
              <div
                className="card-3d"
                style={{ aspectRatio: '4/5', overflow: 'hidden', background: '#111018', border: '1px solid rgba(var(--accent-rgb),0.15)', position: 'relative' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = 'rotateY(-4deg) rotateX(3deg) scale(1.01)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = 'rotateY(0) rotateX(0) scale(1)'}
              >
                <motion.img
                  src={KAPA_IMG.mentor}
                  alt="KAPA Photography Academy"
                  onError={onErr}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.82)', y: imgY } as any}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(var(--text-primary-rgb),0.75), transparent)' }} />
                {/* Scanline */}
                <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.05) 3px, rgba(0,0,0,0.05) 4px)', pointerEvents: 'none' }} />
                {/* Focus brackets */}
                <div className="pulse-bracket pulse-bracket--tl" style={{ margin: '1rem', width: '20px', height: '20px' }} />
                <div className="pulse-bracket pulse-bracket--br" style={{ margin: '1rem', width: '20px', height: '20px' }} />
              </div>

              {/* Caption badge */}
              <div style={{
                position: 'absolute', bottom: '-1.5rem', left: '50%', transform: 'translateX(-50%)',
                background: 'var(--bg-secondary)', border: '1px solid rgba(var(--accent-rgb),0.25)',
                padding: '0.6rem 1.75rem', whiteSpace: 'nowrap', textAlign: 'center',
                boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
              }}>
                <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.58rem', color: 'var(--accent)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Karthik Srinivasan</div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.72rem', color: 'var(--text-tertiary)', marginTop: '2px' }}>Ace Photographer & Founder</div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════
   SECTION 03: WHY KAPA — 3D Depth Hover Cards
═══════════════════════════════════════════════════ */
const WhyKapa: React.FC = () => {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section style={{ padding: 'clamp(5rem, 12vh, 12rem) 0', background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
      {/* Central glow */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '900px', height: '900px', background: 'radial-gradient(circle, rgba(var(--accent-rgb),0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div className="container-cinema">
        <FadeUp style={{ marginBottom: 'clamp(3rem, 6vh, 5rem)', textAlign: 'center' }}>
          <SectionLabel>02 / The KAPA Advantage</SectionLabel>
          <h2 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.5rem, 6vw, 6.5rem)', textTransform: 'uppercase', letterSpacing: '-0.01em', lineHeight: 0.9, color: 'var(--text-primary)' }}>
            WHY CHOOSE{' '}
            <span style={{ WebkitTextStroke: '2px rgba(var(--accent-rgb),0.5)', color: 'transparent' }}>US.</span>
          </h2>
        </FadeUp>

        {/* 3D Depth Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2px',
          background: 'rgba(var(--accent-rgb),0.06)',
          perspective: '1200px',
        }}>
          {aboutContent.whyKapa.map((item, i) => (
            <FadeUp key={item.frame} delay={i * 0.06}>
              <motion.div
                onHoverStart={() => setHovered(item.frame)}
                onHoverEnd={() => setHovered(null)}
                animate={hovered === item.frame
                  ? { scale: 1.02, rotateX: -3, rotateY: 2, z: 30 }
                  : { scale: 1,    rotateX: 0,  rotateY: 0, z: 0  }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  background: hovered === item.frame ? '#1a1825' : 'var(--bg-tertiary)',
                  padding: 'clamp(2rem, 4vw, 3rem)',
                  position: 'relative',
                  transformStyle: 'preserve-3d',
                  cursor: 'default',
                  transition: 'background 0.3s ease',
                  minHeight: '220px',
                  display: 'flex', flexDirection: 'column',
                }}
              >
                {/* Animated top border sweep on hover */}
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
                  background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
                  opacity: hovered === item.frame ? 1 : 0,
                  transition: 'opacity 0.35s ease',
                }} />

                {/* Oversized frame number */}
                <div style={{
                  fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900,
                  fontSize: '5.5rem', lineHeight: 0.8,
                  color: hovered === item.frame ? 'rgba(var(--accent-rgb),0.14)' : 'rgba(var(--text-primary-rgb),0.03)',
                  position: 'absolute', top: '1rem', right: '1.5rem',
                  transition: 'color 0.3s ease',
                  userSelect: 'none', letterSpacing: '-0.04em',
                }}>
                  {item.frame}
                </div>

                {/* Left amber border */}
                <div style={{
                  position: 'absolute', left: 0, top: '20%', bottom: '20%',
                  width: '2px',
                  background: 'linear-gradient(to bottom, transparent, var(--accent), transparent)',
                  opacity: hovered === item.frame ? 1 : 0,
                  transition: 'opacity 0.3s ease',
                }} />

                <h3 style={{
                  fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700,
                  fontSize: 'clamp(1.2rem, 2.5vw, 1.85rem)',
                  textTransform: 'uppercase', letterSpacing: '0.02em',
                  color: hovered === item.frame ? 'var(--accent)' : 'var(--text-primary)',
                  marginBottom: '1rem',
                  position: 'relative', zIndex: 1,
                  transition: 'color 0.3s ease',
                }}>
                  {item.title}
                </h3>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.88rem', lineHeight: 1.75, color: 'var(--text-tertiary)', position: 'relative', zIndex: 1, fontWeight: 300 }}>
                  {item.body}
                </p>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════
   SECTION 04: COURSES — 3D Flip Cards
═══════════════════════════════════════════════════ */
const CoursesSection: React.FC = () => (
  <section style={{ padding: 'clamp(5rem, 12vh, 12rem) 0', background: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}>
    <div className="container-cinema" style={{ position: 'relative', zIndex: 1 }}>
      <FadeUp style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem', marginBottom: 'clamp(3rem, 6vh, 5rem)' }}>
        <div>
          <SectionLabel>03 / Programmes</SectionLabel>
          <h2 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.5rem, 6vw, 6.5rem)', textTransform: 'uppercase', letterSpacing: '-0.01em', lineHeight: 0.9, color: 'var(--text-primary)' }}>
            CHOOSE YOUR<br />
            <span className="text-shimmer" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900 }}>FOCAL LENGTH.</span>
          </h2>
        </div>
        <Link to="/courses"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '0.875rem 2rem', border: '1px solid rgba(var(--accent-rgb),0.3)', color: 'var(--accent)', textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', transition: 'all 0.25s' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(var(--accent-rgb),0.08)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(var(--accent-rgb),0.3)'; }}
        >
          All Programmes <ArrowRight size={15} />
        </Link>
      </FadeUp>

      {/* 3D Flip Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        {courses.map((course, i) => (
          <FadeUp key={course.id} delay={i * 0.08}>
            <div className="flip-card" style={{ height: '520px' }}>
              <div className="flip-card-inner">
                {/* Front */}
                <div className="flip-card-front" style={{ height: '520px', position: 'relative' }}>
                  <img src={course.image.url} alt={course.image.alt} onError={onErr} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.6)' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(var(--bg-primary-rgb),0.95) 0%, rgba(var(--bg-primary-rgb),0.2) 60%, transparent)' }} />
                  {/* Duration badge */}
                  <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))', color: 'var(--bg-secondary)', padding: '0.35rem 0.9rem', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    {course.duration}
                  </div>
                  {/* Flip hint */}
                  <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', fontFamily: 'Space Mono, monospace', fontSize: '0.5rem', color: 'rgba(var(--accent-rgb),0.6)', letterSpacing: '0.15em', textTransform: 'uppercase', border: '1px solid rgba(var(--accent-rgb),0.2)', padding: '0.25rem 0.6rem' }}>
                    Hover →
                  </div>
                  <div style={{ position: 'absolute', bottom: '2rem', left: '1.75rem', right: '1.75rem' }}>
                    <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.52rem', color: 'var(--accent)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{course.subtitle}</div>
                    <h3 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)', textTransform: 'uppercase', color: 'var(--text-primary)', lineHeight: 1 }}>{course.title}</h3>
                  </div>
                  {/* Corner brackets */}
                  <div className="pulse-bracket pulse-bracket--br" style={{ margin: '1rem', width: '18px', height: '18px' }} />
                </div>

                {/* Back */}
                <div className="flip-card-back" style={{ height: '520px' }}>
                  <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.52rem', color: 'var(--accent)', letterSpacing: '0.22em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
                    {course.duration} · {course.subtitle}
                  </div>
                  <h3 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: '1.8rem', textTransform: 'uppercase', color: 'var(--text-primary)', lineHeight: 1, marginBottom: '1.25rem' }}>{course.title}</h3>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '2rem', fontWeight: 300 }}>{course.description}</p>
                  {course.learningFocus && (
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '2rem' }}>
                      {course.learningFocus.slice(0, 4).map(f => (
                        <li key={f} style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.78rem', color: 'var(--text-tertiary)', display: 'flex', gap: '0.5rem' }}>
                          <span style={{ color: 'var(--accent)' }}>—</span> {f}
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link to={`/courses/${course.slug}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.75rem', background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))', color: 'var(--bg-secondary)', textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 'auto' }}>
                    View Programme <ExternalLink size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════════════
   SECTION 05: FEATURED REEL — pulsing amber frame
═══════════════════════════════════════════════════ */
const FeaturedReels: React.FC = () => (
  <section style={{ padding: 'clamp(5rem, 12vh, 12rem) 0', background: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', top: '30%', left: 0, width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(200,16,46,0.04) 0%, transparent 60%)', pointerEvents: 'none' }} />

    <div className="container-cinema" style={{ position: 'relative', zIndex: 1 }}>
      <FadeUp style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem', marginBottom: 'clamp(3rem, 6vh, 5rem)' }}>
        <div>
          <SectionLabel>04 / The Reels</SectionLabel>
          <h2 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.5rem, 6vw, 6.5rem)', textTransform: 'uppercase', letterSpacing: '-0.01em', lineHeight: 0.9, color: 'var(--text-primary)' }}>
            BEHIND THE{' '}
            <span style={{ background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>SCENES.</span>
          </h2>
        </div>
        <Link to="/student-works"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '0.875rem 2rem', border: '1px solid rgba(var(--accent-rgb),0.3)', color: 'var(--accent)', textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', transition: 'all 0.25s' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(var(--accent-rgb),0.08)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
        >
          All Videos <ArrowRight size={15} />
        </Link>
      </FadeUp>

      <FadeUp delay={0.2}>
        {/* Video frame with pulsing amber brackets */}
        <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', background: 'var(--bg-secondary)', border: '1px solid rgba(var(--accent-rgb),0.15)', overflow: 'hidden' }}>
          <div className="pulse-bracket pulse-bracket--tl" style={{ margin: '1.5rem', borderColor: 'rgba(var(--accent-rgb),0.5)' }} />
          <div className="pulse-bracket pulse-bracket--tr" style={{ margin: '1.5rem', borderColor: 'rgba(var(--accent-rgb),0.5)', animationDelay: '0.6s' }} />
          <div className="pulse-bracket pulse-bracket--bl" style={{ margin: '1.5rem', borderColor: 'rgba(var(--accent-rgb),0.5)', animationDelay: '1.2s' }} />
          <div className="pulse-bracket pulse-bracket--br" style={{ margin: '1.5rem', borderColor: 'rgba(var(--accent-rgb),0.5)', animationDelay: '1.8s' }} />

          <iframe
            width="100%" height="100%"
            src="https://www.youtube.com/embed/n4fF4QeI0G4?autoplay=0&controls=1&rel=0&modestbranding=1"
            title="KAPA Academy — Behind The Scenes"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ position: 'absolute', inset: 0, zIndex: 10 }}
          />
        </div>

        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.58rem', color: 'var(--accent)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>STUDENT WORKS</div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 300 }}>Fashion Photography — Behind The Scenes</div>
          </div>
          <a href="https://www.youtube.com/@kapaacademy" target="_blank" rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#C8102E', textDecoration: 'none', fontFamily: 'Space Mono, monospace', fontSize: '0.58rem', letterSpacing: '0.15em', textTransform: 'uppercase', transition: 'opacity 0.2s' }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = '0.7'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = '1'}
          >
            <Play size={14} fill="currentColor" /> Subscribe on YouTube
          </a>
        </div>
      </FadeUp>
    </div>
  </section>
);

/* ═══════════════════════════════════════════════════
   SECTION 06: INDUSTRY EXPOSURE — Border sweep cards
═══════════════════════════════════════════════════ */
const IndustryExposure: React.FC = () => {
  const { hungryTiger, moonstruck } = aboutContent.industryExposure;
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section style={{ padding: 'clamp(5rem, 12vh, 12rem) 0', background: 'var(--bg-secondary)', overflow: 'hidden', position: 'relative' }}>
      <div className="container-cinema">
        <FadeUp style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 6vh, 5rem)' }}>
          <SectionLabel>05 / Industry Exposure</SectionLabel>
          <h2 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.5rem, 6vw, 6.5rem)', textTransform: 'uppercase', lineHeight: 0.9, color: 'var(--text-primary)' }}>
            REAL-WORLD{' '}
            <span style={{ WebkitTextStroke: '2px rgba(var(--accent-rgb),0.5)', color: 'transparent' }}>STUDIOS.</span>
          </h2>
        </FadeUp>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2px', background: 'rgba(var(--accent-rgb),0.06)', perspective: '1000px' }}>
          {[hungryTiger, moonstruck].map((studio, i) => (
            <FadeUp key={studio.name} delay={i * 0.15}>
              <motion.div
                onHoverStart={() => setHovered(i)}
                onHoverEnd={() => setHovered(null)}
                animate={hovered === i ? { rotateX: -3, y: -6, scale: 1.02 } : { rotateX: 0, y: 0, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  background: hovered === i ? '#0f0e18' : '#0a090f',
                  padding: 'clamp(2.5rem, 5vw, 4rem)',
                  position: 'relative', overflow: 'hidden',
                  minHeight: '340px',
                  display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                  cursor: 'default',
                  transformStyle: 'preserve-3d',
                  transition: 'background 0.3s ease',
                  border: '1px solid transparent',
                }}
              >
                {/* Sweeping amber border on hover */}
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
                  background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
                  opacity: hovered === i ? 1 : 0,
                  transition: 'opacity 0.35s ease',
                }} />
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0, height: '2px',
                  background: 'linear-gradient(90deg, transparent, rgba(var(--accent-rgb),0.3), transparent)',
                  opacity: hovered === i ? 1 : 0,
                  transition: 'opacity 0.4s ease 0.1s',
                }} />

                {/* Giant number */}
                <div style={{
                  fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900,
                  fontSize: 'clamp(6rem, 12vw, 9rem)',
                  color: hovered === i ? 'rgba(var(--accent-rgb),0.08)' : 'rgba(var(--accent-rgb),0.03)',
                  lineHeight: 0.8, position: 'absolute', top: '0.5rem', right: '1rem',
                  userSelect: 'none', letterSpacing: '-0.03em',
                  transition: 'color 0.3s ease',
                }}>
                  0{i + 1}
                </div>

                <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.55rem', color: 'var(--accent)', letterSpacing: '0.22em', textTransform: 'uppercase', marginBottom: '1rem' }}>
                  Industry Partner
                </div>
                <h3 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', textTransform: 'uppercase', color: 'var(--text-primary)', lineHeight: 1, marginBottom: '1.25rem', transition: 'color 0.3s' }}>
                  {studio.name}
                </h3>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.88rem', color: 'var(--text-tertiary)', lineHeight: 1.75, fontWeight: 300, maxWidth: '38ch' }}>
                  {studio.description}
                </p>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════
   SECTION 07: CAMPUS GALLERY — Row 3D tilt
═══════════════════════════════════════════════════ */
const CampusGallery: React.FC = () => {
  const campusImages = [
    { url: KAPA_IMG.campus1, alt: 'KAPA Campus' },
    { url: KAPA_IMG.campus2, alt: 'KAPA Studio' },
    { url: KAPA_IMG.campus3, alt: 'KAPA Equipment' },
    { url: KAPA_IMG.campus4, alt: 'KAPA Training' },
    { url: galleryItems[30].image.url, alt: 'KAPA Workshop' },
    { url: galleryItems[31].image.url, alt: 'KAPA Shooting' },
  ];

  return (
    <section style={{ padding: 'clamp(5rem, 12vh, 12rem) 0', background: 'var(--bg-primary)', overflow: 'hidden', position: 'relative' }}>
      <div className="container-cinema">
        <FadeUp style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem', marginBottom: 'clamp(3rem, 5vh, 4rem)' }}>
          <div>
            <SectionLabel>06 / The Space</SectionLabel>
            <h2 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.5rem, 6vw, 6.5rem)', textTransform: 'uppercase', lineHeight: 0.9, color: 'var(--text-primary)' }}>
              INSIDE THE{' '}
              <span style={{ background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>CAMPUS.</span>
            </h2>
          </div>
          <Link to="/campus"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '0.875rem 2rem', border: '1px solid rgba(var(--accent-rgb),0.3)', color: 'var(--accent)', textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', transition: 'all 0.25s' }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'rgba(var(--accent-rgb),0.08)'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
          >
            See Campus <ArrowRight size={15} />
          </Link>
        </FadeUp>

        {/* Gallery with 3D row effect */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3px', background: 'rgba(var(--accent-rgb),0.05)', perspective: '1000px' }}>
          {campusImages.map((img, i) => (
            <FadeUp key={i} delay={i * 0.06}>
              <motion.div
                whileHover={{ rotateX: -4, scale: 1.02, y: -6 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  aspectRatio: i % 3 === 1 ? '3/4' : '4/3',
                  overflow: 'hidden', position: 'relative',
                  background: '#111', transformStyle: 'preserve-3d',
                  cursor: 'pointer',
                }}
              >
                <img
                  src={img.url} alt={img.alt}
                  onError={onErr} loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.25) brightness(0.8)', transition: 'transform 0.7s cubic-bezier(0.22,1,0.36,1), filter 0.5s ease' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.08)'; (e.currentTarget as HTMLImageElement).style.filter = 'grayscale(0) brightness(1)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'; (e.currentTarget as HTMLImageElement).style.filter = 'grayscale(0.25) brightness(0.8)'; }}
                />
                {/* Overlay on hover */}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(var(--bg-primary-rgb),0.7), transparent)', opacity: 0, transition: 'opacity 0.4s' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = '1'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = '0'}
                />
                <div style={{ position: 'absolute', bottom: '0.75rem', left: '0.75rem', fontFamily: 'Space Mono, monospace', fontSize: '0.48rem', color: 'rgba(var(--accent-rgb),0.45)', letterSpacing: '0.15em', pointerEvents: 'none' }}>
                  KA{String(i + 1).padStart(4, '0')}
                </div>
              </motion.div>
            </FadeUp>
          ))}
        </div>

        {/* Address strip */}
        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '2.5rem', flexWrap: 'wrap', paddingTop: '1.5rem', borderTop: '1px solid rgba(var(--accent-rgb),0.06)' }}>
          <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.58rem', color: 'var(--text-tertiary)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>KAPA · 3rd Floor, No 20, 1st Main Road</span>
          <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.58rem', color: 'var(--text-tertiary)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Indira Nagar, Adyar, Chennai – 600020</span>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════
   SECTION 08: FINAL CTA — Shimmer + radial pulse
═══════════════════════════════════════════════════ */
const FinalCTA: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      style={{ padding: 'clamp(6rem, 14vh, 14rem) 0', background: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}
    >
      {/* Animated amber radial — pulses on scroll-enter */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          width: '1100px', height: '700px',
          background: 'radial-gradient(ellipse, rgba(var(--accent-rgb),0.07) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />

      {/* Diagonal decoration */}
      <div style={{ position: 'absolute', top: 0, left: '-10%', right: '-10%', height: '2px', background: 'linear-gradient(to right, transparent, rgba(var(--accent-rgb),0.2), transparent)', transform: 'rotate(-1.5deg)' }} />

      <div className="container-cinema" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <FadeUp>
          <SectionLabel>07 / Your Next Frame</SectionLabel>
          <h2 style={{
            fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900,
            fontSize: 'clamp(4rem, 14vw, 16rem)',
            textTransform: 'uppercase', lineHeight: 0.88,
            letterSpacing: '-0.02em', color: 'var(--text-primary)',
            margin: '0 0 1.5rem 0',
          }}>
            TAKE THE{' '}
            <span className="text-shimmer" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'inherit' }}>SHOT.</span>
          </h2>

          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(1rem, 1.4vw, 1.15rem)', color: 'var(--text-tertiary)', fontWeight: 300, maxWidth: '480px', margin: '0 auto 3.5rem', lineHeight: 1.8 }}>
            Your journey in visual storytelling begins at KAPA. Enroll now for the 2026 intake.
          </p>

          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              to="/contact"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                padding: '1.1rem 3rem',
                background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))',
                color: 'var(--bg-secondary)', textDecoration: 'none',
                fontFamily: 'Inter, sans-serif', fontWeight: 700,
                fontSize: '0.85rem', letterSpacing: '0.12em', textTransform: 'uppercase',
                boxShadow: '0 0 55px rgba(var(--accent-rgb),0.28)',
                transition: 'transform 0.25s, box-shadow 0.25s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 16px 55px rgba(var(--accent-rgb),0.45)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 55px rgba(var(--accent-rgb),0.28)'; }}
            >
              Enroll for 2026 <ArrowRight size={17} />
            </Link>
            <Link
              to="/courses"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                padding: '1.1rem 2.5rem',
                border: '1px solid rgba(var(--text-primary-rgb),0.2)',
                color: 'var(--text-primary)', textDecoration: 'none',
                fontFamily: 'Inter, sans-serif', fontWeight: 500,
                fontSize: '0.85rem', letterSpacing: '0.12em', textTransform: 'uppercase',
                transition: 'border-color 0.25s, color 0.25s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'; (e.currentTarget as HTMLElement).style.color = 'var(--accent)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(var(--text-primary-rgb),0.2)'; (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'; }}
            >
              Explore Courses <ChevronRight size={16} />
            </Link>
          </div>
        </FadeUp>
      </div>

      {/* Bottom metadata strip */}
      <div style={{ position: 'absolute', bottom: '2rem', left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap' }}>
        {['Photography · Videography · Content Creation', 'Indira Nagar, Chennai', 'Est. 2014'].map(t => (
          <span key={t} style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.52rem', color: 'rgba(var(--text-primary-rgb),0.12)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>{t}</span>
        ))}
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════
   PAGE ASSEMBLY
═══════════════════════════════════════════════════ */
const HomePage: React.FC = () => (
  <main style={{ background: 'var(--bg-primary)' }}>
    <HeroSection />
    <ShowreelSection />
    <KapaStory />
    <WhyKapa />
    <CoursesSection />
    <FeaturedReels />
    <IndustryExposure />
    <CampusGallery />
    <FinalCTA />
  </main>
);

export default HomePage;
