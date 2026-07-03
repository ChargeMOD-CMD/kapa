import React, { useState, useCallback, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { studentWorks } from '@/data/studentWorks';
import { GalleryLightbox } from '@/components/media/GalleryLightbox';
import { MasonryGallery } from '@/components/ui/MasonryGallery';
import type { GalleryItem } from '@/types';
import { ArrowLeft, ChevronDown } from 'lucide-react';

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

const StudentWorksPage: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'contact'>('grid');

  const galleryItems: GalleryItem[] = studentWorks.map((w) => ({
    id: w.id,
    frameNumber: w.frameNumber,
    image: w.image,
  }));

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + galleryItems.length) % galleryItems.length : null
    );
  }, [galleryItems.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % galleryItems.length : null
    );
  }, [galleryItems.length]);

  return (
    <main style={{ background: 'var(--bg-primary)' }}>
      <Helmet>
        <title>Student Works — KAPA | K's Academy of Photographic Arts</title>
        <meta name="description" content="Photography and video works by KAPA students — shot by the next generation." />
      </Helmet>

      {/* ═══════════════════════════════════════════════════
          SECTION 01: HERO
      ═══════════════════════════════════════════════════ */}
      <section style={{ height: '70svh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse at 70% 30%, rgba(var(--accent-rgb),0.06) 0%, transparent 60%)' }} />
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
              Portfolio
            </div>
            
            <h1 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(3.5rem, 10vw, 8rem)', textTransform: 'uppercase', lineHeight: 0.88, letterSpacing: '-0.02em', color: 'var(--text-primary)', margin: 0 }}>
              <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>SHOT</motion.div>
              <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>BY THE</motion.div>
              <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="text-shimmer" style={{ background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}>NEXT GENERATION.</motion.div>
            </h1>
          </FadeUp>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 02: VIDEO WORK (Reels)
      ═══════════════════════════════════════════════════ */}
      <section style={{ padding: 'clamp(5rem, 10vh, 8rem) 0', background: 'var(--bg-secondary)', borderTop: '1px solid rgba(var(--accent-rgb),0.1)' }}>
        <div className="container-cinema">
          <FadeUp style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 'clamp(3rem, 6vh, 4rem)', flexWrap: 'wrap', gap: '2rem' }}>
            <div>
              <SectionLabel>Video Work</SectionLabel>
              <h2 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.5rem, 5vw, 4rem)', textTransform: 'uppercase', color: 'var(--text-primary)', letterSpacing: '-0.01em', lineHeight: 1 }}>STUDENT <span style={{ color: 'var(--accent)' }}>SHOWREELS.</span></h2>
            </div>
          </FadeUp>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', perspective: '1000px' }}>
            {/* Reel 1 */}
            <FadeUp delay={0.1}>
              <motion.div whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2, z: 10 }} transition={{ duration: 0.4 }} style={{ transformStyle: 'preserve-3d' }}>
                <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', background: 'var(--bg-tertiary)', border: '1px solid rgba(var(--accent-rgb),0.15)', overflow: 'hidden' }}>
                  <div className="pulse-bracket pulse-bracket--tl" style={{ margin: '1rem', width: '20px', height: '20px' }} />
                  <div className="pulse-bracket pulse-bracket--br" style={{ margin: '1rem', width: '20px', height: '20px' }} />
                  <iframe width="100%" height="100%" src="https://www.youtube.com/embed/n4fF4QeI0G4?autoplay=0&controls=1&rel=0&modestbranding=1" title="KAPA Academy Video" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen style={{ position: 'absolute', inset: 0, zIndex: 10 }} />
                </div>
                <div style={{ marginTop: '1.25rem' }}>
                  <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.55rem', color: 'var(--accent)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Fashion Photography Reel</div>
                  <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.02em' }}>Batch of 2024</div>
                </div>
              </motion.div>
            </FadeUp>
            
            {/* Reel 2 */}
            <FadeUp delay={0.2}>
              <motion.div whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2, z: 10 }} transition={{ duration: 0.4 }} style={{ transformStyle: 'preserve-3d' }}>
                <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', background: 'var(--bg-tertiary)', border: '1px solid rgba(var(--accent-rgb),0.15)', overflow: 'hidden' }}>
                  <div className="pulse-bracket pulse-bracket--tl" style={{ margin: '1rem', width: '20px', height: '20px' }} />
                  <div className="pulse-bracket pulse-bracket--br" style={{ margin: '1rem', width: '20px', height: '20px' }} />
                  <iframe width="100%" height="100%" src="https://www.youtube.com/embed/BvIuGk-3bB4?autoplay=0&controls=1&rel=0&modestbranding=1" title="KAPA Academy Video" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen style={{ position: 'absolute', inset: 0, zIndex: 10 }} />
                </div>
                <div style={{ marginTop: '1.25rem' }}>
                  <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.55rem', color: 'var(--accent)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Commercial Ad Shoot</div>
                  <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.02em' }}>Student Project</div>
                </div>
              </motion.div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 03: PHOTOGRAPHY (Grid)
      ═══════════════════════════════════════════════════ */}
      {/* View Toggle */}
      <div style={{ background: 'var(--bg-primary)', padding: '1.5rem 0', borderTop: '1px solid rgba(var(--accent-rgb),0.1)', borderBottom: '1px solid rgba(var(--accent-rgb),0.1)', position: 'sticky', top: '72px', zIndex: 90, backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}>
        <div className="container-cinema" style={{ display: 'flex', gap: '0.75rem' }}>
          {(['grid', 'contact'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              style={{
                background: viewMode === mode ? 'rgba(var(--accent-rgb),0.1)' : 'transparent',
                border: `1px solid ${viewMode === mode ? 'rgba(var(--accent-rgb),0.5)' : 'rgba(var(--text-primary-rgb),0.1)'}`,
                color: viewMode === mode ? 'var(--accent)' : 'rgba(var(--text-primary-rgb),0.6)',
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
                if (viewMode !== mode) {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(var(--accent-rgb),0.3)';
                  (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)';
                }
              }}
              onMouseLeave={e => {
                if (viewMode !== mode) {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(var(--text-primary-rgb),0.1)';
                  (e.currentTarget as HTMLElement).style.color = 'rgba(var(--text-primary-rgb),0.6)';
                }
              }}
            >
              {mode === 'grid' ? 'Masonry Grid' : 'Contact Sheet'}
            </button>
          ))}
        </div>
      </div>

      <section style={{ padding: 'clamp(4rem, 8vh, 8rem) 0 clamp(6rem, 12vh, 12rem)', background: 'var(--bg-primary)' }}>
        <div className="container-cinema">
          {viewMode === 'grid' ? (
            <MasonryGallery 
              items={studentWorks.map(w => ({ id: w.id, url: w.image.url, alt: w.image.alt }))} 
            />
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: '8px',
                perspective: '1000px'
              }}
            >
              {studentWorks.map((work, i) => (
                <FadeUp key={work.id} delay={(i % 8) * 0.05}>
                  <motion.div
                    whileHover={{ scale: 1.03, z: 20 }}
                    onClick={() => setLightboxIndex(i)}
                    style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer', background: 'var(--bg-tertiary)', border: '1px solid rgba(var(--accent-rgb),0.1)', transformStyle: 'preserve-3d' }}
                  >
                    <motion.img
                      src={work.image.url}
                      alt={work.image.alt}
                      style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block', filter: 'grayscale(0.4) brightness(0.8)', transition: 'filter 0.4s' }}
                      onMouseEnter={e => (e.currentTarget as HTMLImageElement).style.filter = 'grayscale(0) brightness(1)'}
                      onMouseLeave={e => (e.currentTarget as HTMLImageElement).style.filter = 'grayscale(0.4) brightness(0.8)'}
                      loading="lazy"
                    />
                    <div style={{ position: 'absolute', top: '0.5rem', left: '0.5rem', fontFamily: 'Space Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.2em', color: 'var(--accent)', background: 'rgba(var(--text-primary-rgb),0.7)', padding: '0.2rem 0.5rem' }}>
                      {work.frameNumber}
                    </div>
                  </motion.div>
                </FadeUp>
              ))}
            </div>
          )}
        </div>
      </section>

      <GalleryLightbox
        items={galleryItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </main>
  );
};

export default StudentWorksPage;
