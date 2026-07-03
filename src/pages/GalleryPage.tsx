import React, { useState, useCallback, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { galleryItems } from '@/data/gallery';
import { GalleryLightbox } from '@/components/media/GalleryLightbox';
import { MasonryGallery } from '@/components/ui/MasonryGallery';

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

const GalleryPage: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + galleryItems.length) % galleryItems.length : null
    );
  }, []);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % galleryItems.length : null
    );
  }, []);

  return (
    <main style={{ background: 'var(--bg-primary)' }}>
      <Helmet>
        <title>Gallery — KAPA | K's Academy of Photographic Arts</title>
        <meta name="description" content="The KAPA gallery archive — visual works from K's Academy of Photographic Arts." />
      </Helmet>

      {/* ═══════════════════════════════════════════════════
          SECTION 01: HERO
      ═══════════════════════════════════════════════════ */}
      <section style={{ height: '65svh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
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
              Visual Archive
            </div>
            
            <h1 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(3.5rem, 10vw, 8rem)', textTransform: 'uppercase', lineHeight: 0.88, letterSpacing: '-0.02em', color: 'var(--text-primary)', margin: 0 }}>
              <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>THE KAPA</motion.div>
              <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="text-shimmer" style={{ background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}>ARCHIVE.</motion.div>
            </h1>
          </FadeUp>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 02: GALLERY GRID
      ═══════════════════════════════════════════════════ */}
      <section style={{ padding: 'clamp(3rem, 6vh, 6rem) 0 clamp(6rem, 10vh, 10rem)', background: 'var(--bg-primary)' }}>
        <div className="container-cinema">
          <MasonryGallery 
            items={galleryItems.map(w => ({ id: w.id, url: w.image.url, alt: w.image.alt }))} 
          />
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

export default GalleryPage;
