import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { aboutContent } from '@/data/siteContent';
import { mediaInventory } from '@/data/mediaInventory';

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

const AboutPage: React.FC = () => {
  const [hoveredFaculty, setHoveredFaculty] = useState<number | null>(null);
  const [hoveredWhy, setHoveredWhy] = useState<string | null>(null);

  return (
    <main style={{ background: 'var(--bg-primary)' }}>
      <Helmet>
        <title>About KAPA — K's Academy of Photographic Arts</title>
        <meta name="description" content="Learn about KAPA, the premier photography and videography academy in Chennai, mentored by ace photographer Karthik Srinivasan." />
      </Helmet>

      {/* ═══════════════════════════════════════════════════
          SECTION 01: HERO
      ═══════════════════════════════════════════════════ */}
      <section style={{ height: '70svh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse at 70% 40%, rgba(var(--accent-rgb),0.08) 0%, transparent 60%)' }} />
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
              Our Story
            </div>
            
            <h1 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(3.5rem, 10vw, 8rem)', textTransform: 'uppercase', lineHeight: 0.88, letterSpacing: '-0.02em', color: 'var(--text-primary)', margin: 0 }}>
              <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>PASSION</motion.div>
              <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>INTO</motion.div>
              <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="text-shimmer" style={{ background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}>PROFESSION.</motion.div>
            </h1>
          </FadeUp>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 02: STORY & FOUNDER
      ═══════════════════════════════════════════════════ */}
      <section style={{ padding: 'clamp(5rem, 10vh, 10rem) 0', background: 'var(--bg-secondary)', position: 'relative' }}>
        <div className="tech-grid-bg" />
        <div className="container-cinema" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: 'clamp(4rem, 8vw, 8rem)', alignItems: 'center' }}>
            
            {/* Left: Founder Image with 3D effect */}
            <FadeUp>
              <div style={{ position: 'relative', perspective: '1000px' }}>
                <div style={{ position: 'absolute', inset: '-1.5rem', border: '1px solid rgba(var(--accent-rgb),0.1)' }} />
                
                <div 
                  className="card-3d" 
                  style={{ position: 'relative', overflow: 'hidden', background: 'var(--bg-primary)', border: '1px solid rgba(var(--accent-rgb),0.2)' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = 'rotateY(4deg) rotateX(-2deg) scale(1.02)'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = 'rotateY(0) rotateX(0) scale(1)'}
                >
                  <div className="pulse-bracket pulse-bracket--tl" style={{ margin: '1rem', width: '20px', height: '20px' }} />
                  <div className="pulse-bracket pulse-bracket--tr" style={{ margin: '1rem', width: '20px', height: '20px' }} />
                  <div className="pulse-bracket pulse-bracket--bl" style={{ margin: '1rem', width: '20px', height: '20px' }} />
                  <div className="pulse-bracket pulse-bracket--br" style={{ margin: '1rem', width: '20px', height: '20px' }} />
                  
                  <img
                    src="https://kapa.co.in/wp-content/uploads/2025/05/kapa-og-image.jpg"
                    alt="Karthik Srinivasan — Founder, KAPA"
                    style={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover', filter: 'brightness(0.85) grayscale(0.2)' }}
                  />
                  <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.05) 3px, rgba(0,0,0,0.05) 4px)' }} />
                </div>
              </div>
            </FadeUp>

            {/* Right: Text */}
            <div>
              <FadeUp delay={0.1}>
                <SectionLabel>Mentored By</SectionLabel>
                <h2 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', textTransform: 'uppercase', lineHeight: 0.9, letterSpacing: '-0.01em', color: 'var(--text-primary)', marginBottom: '2rem' }}>
                  KARTHIK<br /><span style={{ color: 'var(--accent)' }}>SRINIVASAN</span>
                </h2>
              </FadeUp>
              
              {aboutContent.storyParagraphs.map((p, i) => (
                <FadeUp key={i} delay={0.15 + (i * 0.1)}>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.05rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.75, fontWeight: 300 }}>{p}</p>
                </FadeUp>
              ))}
              
              <FadeUp delay={0.4}>
                <a 
                  href="https://www.instagram.com/karthiksrinivasan007/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', marginTop: '1rem', padding: '0.8rem 2rem', border: '1px solid rgba(var(--accent-rgb),0.3)', color: 'var(--accent)', textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', transition: 'all 0.25s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(var(--accent-rgb),0.08)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                >
                  Follow Karthik <ExternalLink size={15} />
                </a>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 03: FACULTY
      ═══════════════════════════════════════════════════ */}
      <section style={{ padding: 'clamp(5rem, 10vh, 10rem) 0', background: 'var(--bg-primary)' }}>
        <div className="container-cinema">
          <FadeUp style={{ marginBottom: 'clamp(3rem, 6vh, 5rem)' }}>
            <SectionLabel>Faculty & Mentors</SectionLabel>
            <h2 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.5rem, 6vw, 5rem)', textTransform: 'uppercase', lineHeight: 0.9, letterSpacing: '-0.01em', color: 'var(--text-primary)' }}>
              LEARN FROM<br /><span style={{ background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>THE BEST.</span>
            </h2>
          </FadeUp>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2px', background: 'rgba(var(--accent-rgb),0.08)', perspective: '1200px' }}>
            {mediaInventory.team.map((img, i) => (
              <motion.div 
                key={i}
                onHoverStart={() => setHoveredFaculty(i)}
                onHoverEnd={() => setHoveredFaculty(null)}
                style={{
                  position: 'relative',
                  background: '#0a090f',
                  aspectRatio: '3/4',
                  overflow: 'hidden',
                  cursor: 'default',
                  transformStyle: 'preserve-3d',
                }}
                animate={{
                  translateZ: hoveredFaculty === i ? 25 : 0,
                  rotateX: hoveredFaculty === i ? 4 : 0,
                  rotateY: hoveredFaculty === i ? -4 : 0,
                  scale: hoveredFaculty === i ? 1.03 : 1,
                  zIndex: hoveredFaculty === i ? 10 : 1
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              >
                <img 
                  src={img} 
                  alt={`Faculty Member ${i+1}`} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', filter: hoveredFaculty === i ? 'brightness(1)' : 'brightness(0.6) grayscale(0.5)', transition: 'filter 0.5s ease' }} 
                />
                
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(var(--text-primary-rgb),0.95) 0%, transparent 60%)' }} />
                
                {/* HUD Elements */}
                <div style={{ position: 'absolute', top: '1rem', right: '1rem', fontFamily: 'Space Mono, monospace', fontSize: '0.55rem', color: hoveredFaculty === i ? 'var(--accent)' : 'rgba(var(--accent-rgb),0.3)', letterSpacing: '0.15em' }}>M-0{i+1}</div>
                <div className="pulse-bracket pulse-bracket--bl" style={{ margin: '1.25rem', width: '16px', height: '16px', opacity: hoveredFaculty === i ? 1 : 0.2, transition: 'opacity 0.3s' }} />
                
                {/* Info */}
                <div style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', right: '1.5rem' }}>
                  <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.55rem', color: 'var(--accent)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Professional Mentor</div>
                  <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: '1.6rem', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.02em', lineHeight: 1 }}>KAPA Faculty</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 04: WHY KAPA
      ═══════════════════════════════════════════════════ */}
      <section style={{ padding: 'clamp(5rem, 10vh, 10rem) 0', background: 'var(--bg-secondary)' }}>
        <div className="container-cinema">
          <FadeUp style={{ marginBottom: 'clamp(3rem, 6vh, 5rem)', textAlign: 'center' }}>
            <SectionLabel>Why KAPA</SectionLabel>
            <h2 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.5rem, 6vw, 5rem)', textTransform: 'uppercase', lineHeight: 0.9, letterSpacing: '-0.01em', color: 'var(--text-primary)' }}>
              THE KAPA<br /><span style={{ WebkitTextStroke: '2px rgba(var(--accent-rgb),0.5)', color: 'transparent' }}>DIFFERENCE.</span>
            </h2>
          </FadeUp>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '2px', background: 'rgba(var(--accent-rgb),0.06)', perspective: '1000px' }}>
            {aboutContent.whyKapa.map((item, i) => (
              <FadeUp key={item.frame} delay={i * 0.08}>
                <motion.div
                  onHoverStart={() => setHoveredWhy(item.frame)}
                  onHoverEnd={() => setHoveredWhy(null)}
                  animate={hoveredWhy === item.frame ? { scale: 1.02, rotateX: 2, rotateY: -2, z: 20 } : { scale: 1, rotateX: 0, rotateY: 0, z: 0 }}
                  transition={{ duration: 0.4 }}
                  style={{ 
                    padding: 'clamp(2rem, 4vw, 3rem)', background: hoveredWhy === item.frame ? '#1a1825' : 'var(--bg-tertiary)', 
                    height: '100%', position: 'relative', display: 'flex', flexDirection: 'column',
                    transformStyle: 'preserve-3d', transition: 'background 0.3s'
                  }}
                >
                  {/* Top amber border sweep */}
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent, var(--accent), transparent)', opacity: hoveredWhy === item.frame ? 1 : 0, transition: 'opacity 0.3s' }} />
                  
                  <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.58rem', color: 'var(--accent)', letterSpacing: '0.22em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>FRAME {item.frame}</div>
                  <h3 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontSize: 'clamp(1.4rem, 2vw, 1.8rem)', fontWeight: 800, color: hoveredWhy === item.frame ? 'var(--accent)' : 'var(--text-primary)', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '0.02em', transition: 'color 0.3s' }}>{item.title}</h3>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: 'var(--text-tertiary)', lineHeight: 1.7, fontWeight: 300 }}>{item.body}</p>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 05: FINAL CTA
      ═══════════════════════════════════════════════════ */}
      <section style={{ padding: 'clamp(6rem, 12vh, 12rem) 0', background: 'var(--bg-primary)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '800px', height: '800px', background: 'radial-gradient(ellipse, rgba(var(--accent-rgb),0.06) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div className="container-cinema" style={{ position: 'relative', zIndex: 1 }}>
          <FadeUp>
            <SectionLabel>Join The Academy</SectionLabel>
            <h2 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(3rem, 8vw, 7rem)', textTransform: 'uppercase', lineHeight: 0.9, letterSpacing: '-0.02em', color: 'var(--text-primary)', marginBottom: '3rem' }}>
              YOUR JOURNEY<br /><span className="text-shimmer" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900 }}>BEGINS HERE.</span>
            </h2>
            
            <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link 
                to="/courses" 
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '1.1rem 3rem', background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))', color: 'var(--bg-secondary)', textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.12em', textTransform: 'uppercase', boxShadow: '0 0 45px rgba(var(--accent-rgb),0.3)', transition: 'transform 0.25s, box-shadow 0.25s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 50px rgba(var(--accent-rgb),0.45)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 45px rgba(var(--accent-rgb),0.3)'; }}
              >
                Explore Courses <ArrowRight size={16} />
              </Link>
              <Link 
                to="/contact" 
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '1.1rem 2.5rem', border: '1px solid rgba(var(--text-primary-rgb),0.2)', color: 'var(--text-primary)', textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '0.85rem', letterSpacing: '0.12em', textTransform: 'uppercase', transition: 'border-color 0.25s, color 0.25s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'; (e.currentTarget as HTMLElement).style.color = 'var(--accent)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(var(--text-primary-rgb),0.2)'; (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'; }}
              >
                Get In Touch
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
