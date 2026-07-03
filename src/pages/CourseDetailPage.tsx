import React, { useState, useRef } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ArrowLeft, ChevronDown, CheckCircle2 } from 'lucide-react';
import { courses } from '@/data/courses';
import { Helmet } from 'react-helmet-async';
import type { FAQItem } from '@/types';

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

/* ─── FAQ Accordion ───────────────────────────────── */
const FAQAccordion: React.FC<{ faqs: FAQItem[] }> = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {faqs.map((faq, i) => (
        <div
          key={i}
          style={{ 
            background: openIndex === i ? 'rgba(var(--accent-rgb),0.06)' : 'var(--bg-tertiary)', 
            border: `1px solid ${openIndex === i ? 'rgba(var(--accent-rgb),0.3)' : 'rgba(var(--text-primary-rgb),0.05)'}`,
            overflow: 'hidden',
            transition: 'all 0.3s ease'
          }}
        >
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            style={{
              width: '100%',
              background: 'none', border: 'none',
              padding: '1.25rem 1.5rem',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              gap: '1rem',
              cursor: 'pointer', textAlign: 'left', outline: 'none'
            }}
          >
            <span
              style={{
                fontFamily: 'Inter, sans-serif', fontSize: '0.95rem', fontWeight: 600,
                color: openIndex === i ? 'var(--accent)' : 'var(--text-primary)',
                lineHeight: 1.4, transition: 'color 0.3s'
              }}
            >
              {faq.question}
            </span>
            <motion.div
              animate={{ rotate: openIndex === i ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              style={{ flexShrink: 0, color: openIndex === i ? 'var(--accent)' : 'rgba(var(--text-primary-rgb),0.3)' }}
            >
              <ChevronDown size={18} />
            </motion.div>
          </button>

          <AnimatePresence>
            {openIndex === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                style={{ overflow: 'hidden' }}
              >
                <div
                  style={{
                    padding: '0 1.5rem 1.25rem',
                    color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, fontWeight: 300,
                    fontFamily: 'Inter, sans-serif'
                  }}
                >
                  {faq.answer}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};

/* ─── Section label ───────────────────────────────── */
const SectionLabel: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{
    fontFamily: 'Space Mono, monospace',
    fontSize: '0.62rem', letterSpacing: '0.28em',
    color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1.25rem',
    display: 'flex', alignItems: 'center', gap: '0.75rem',
    ...style
  }}>
    <span style={{ width: '24px', height: '1px', background: 'rgba(var(--accent-rgb),0.5)', display: 'inline-block' }} />
    {children}
  </div>
);


const CourseDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const course = courses.find((c) => c.slug === slug);

  if (!course) return <Navigate to="/courses" replace />;

  return (
    <main style={{ background: 'var(--bg-primary)' }}>
      <Helmet>
        <title>{course.duration} {course.title} — KAPA</title>
        <meta name="description" content={course.description} />
      </Helmet>

      {/* ═══════════════════════════════════════════════════
          SECTION 01: HERO (Image + Parallax)
      ═══════════════════════════════════════════════════ */}
      <section
        style={{
          minHeight: '85svh',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'flex-end',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, perspective: '1000px' }}>
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ width: '100%', height: '100%' }}
          >
            <img
              src={course.image.url}
              alt={course.image.alt}
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.4)' }}
            />
            {/* Viewfinder brackets */}
            <div className="pulse-bracket pulse-bracket--tl" style={{ margin: '2rem', width: '30px', height: '30px', borderColor: 'rgba(var(--accent-rgb),0.5)' }} />
            <div className="pulse-bracket pulse-bracket--tr" style={{ margin: '2rem', width: '30px', height: '30px', borderColor: 'rgba(var(--accent-rgb),0.5)' }} />
            <div className="pulse-bracket pulse-bracket--bl" style={{ margin: '2rem', width: '30px', height: '30px', borderColor: 'rgba(var(--accent-rgb),0.5)' }} />
            <div className="pulse-bracket pulse-bracket--br" style={{ margin: '2rem', width: '30px', height: '30px', borderColor: 'rgba(var(--accent-rgb),0.5)' }} />
          </motion.div>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(var(--bg-primary-rgb),1) 0%, rgba(var(--bg-primary-rgb),0.4) 60%, transparent 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 90%, rgba(var(--accent-rgb),0.15) 0%, transparent 50%)' }} />
        </div>

        <div className="container-cinema" style={{ position: 'relative', zIndex: 2, paddingBottom: 'clamp(4rem, 8vh, 8rem)', paddingTop: '8rem', width: '100%' }}>
          <Link to="/courses" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none', color: 'var(--accent)', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'Space Mono, monospace', marginBottom: '2rem', borderBottom: '1px solid rgba(var(--accent-rgb),0.3)', paddingBottom: '2px', transition: 'all 0.25s' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'; }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(var(--accent-rgb),0.3)'; }}>
            <ArrowLeft size={12} /> BACK TO PROGRAMMES
          </Link>

          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
            <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.65rem', color: 'var(--accent)', letterSpacing: '0.22em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              {course.subtitle}
            </div>
            <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontSize: 'clamp(4rem, 12vw, 10rem)', fontWeight: 900, lineHeight: 0.9, color: 'rgba(var(--text-primary-rgb),0.1)', textTransform: 'uppercase', letterSpacing: '-0.02em', marginBottom: '-1rem' }}>
              {course.duration}
            </div>
            <div className="text-shimmer" style={{ fontFamily: 'Barlow Condensed, sans-serif', fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 800, color: 'var(--text-primary)', textTransform: 'uppercase', marginTop: '0.5rem', marginBottom: '2.5rem', letterSpacing: '-0.01em', lineHeight: 1 }}>
              {course.title}
            </div>

            <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <Link to="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '1.1rem 3rem', background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))', color: 'var(--bg-secondary)', textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.12em', textTransform: 'uppercase', boxShadow: '0 0 45px rgba(var(--accent-rgb),0.3)', transition: 'transform 0.25s, box-shadow 0.25s' }} onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 50px rgba(var(--accent-rgb),0.45)'; }} onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 45px rgba(var(--accent-rgb),0.3)'; }}>
                {course.ctaLabel || 'Apply Now'}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 02: OVERVIEW
      ═══════════════════════════════════════════════════ */}
      <section style={{ padding: 'clamp(5rem, 10vh, 10rem) 0', background: 'var(--bg-secondary)' }}>
        <div className="container-cinema">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: 'clamp(4rem, 8vw, 8rem)', alignItems: 'start' }}>
            <FadeUp>
              <div>
                <SectionLabel>Course Overview</SectionLabel>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.1rem', color: 'var(--text-primary)', lineHeight: 1.8, fontWeight: 300 }}>
                  {course.overview}
                </p>
              </div>
            </FadeUp>

            {course.learningFocus && (
              <FadeUp delay={0.15}>
                <div style={{ background: 'var(--bg-tertiary)', border: '1px solid rgba(var(--accent-rgb),0.15)', padding: '2.5rem', position: 'relative' }}>
                  <div className="pulse-bracket pulse-bracket--tl" style={{ margin: '0.5rem', borderColor: 'rgba(var(--accent-rgb),0.3)', width: '15px', height: '15px' }} />
                  <SectionLabel>Learning Focus</SectionLabel>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
                    {course.learningFocus.map((item, i) => (
                      <li key={i} style={{ display: 'flex', gap: '0.8rem', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, alignItems: 'flex-start' }}>
                        <CheckCircle2 size={16} color="var(--accent)" style={{ marginTop: '0.2rem', flexShrink: 0 }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>
            )}
          </div>

          {/* Additional Info Cards (3D Hover) */}
          {(course.practicalExposure || course.mentorship || course.careerContext) && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2px', background: 'rgba(var(--accent-rgb),0.08)', marginTop: 'clamp(4rem, 8vh, 8rem)', perspective: '1000px' }}>
              {course.practicalExposure && (
                <FadeUp delay={0.1}>
                  <motion.div whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2, z: 20 }} transition={{ duration: 0.3 }} style={{ padding: '2.5rem', background: 'var(--bg-tertiary)', height: '100%', transformStyle: 'preserve-3d' }}>
                    <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.55rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1rem' }}>Practical Exposure</div>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>{course.practicalExposure}</p>
                  </motion.div>
                </FadeUp>
              )}
              {course.mentorship && (
                <FadeUp delay={0.2}>
                  <motion.div whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2, z: 20 }} transition={{ duration: 0.3 }} style={{ padding: '2.5rem', background: 'var(--bg-tertiary)', height: '100%', transformStyle: 'preserve-3d' }}>
                    <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.55rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1rem' }}>Mentorship</div>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>{course.mentorship}</p>
                  </motion.div>
                </FadeUp>
              )}
              {course.careerContext && (
                <FadeUp delay={0.3}>
                  <motion.div whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2, z: 20 }} transition={{ duration: 0.3 }} style={{ padding: '2.5rem', background: 'var(--bg-tertiary)', height: '100%', transformStyle: 'preserve-3d' }}>
                    <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.55rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1rem' }}>Career Context</div>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>{course.careerContext}</p>
                  </motion.div>
                </FadeUp>
              )}
              {course.certificationInfo && (
                <FadeUp delay={0.4}>
                  <motion.div whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2, z: 20 }} transition={{ duration: 0.3 }} style={{ padding: '2.5rem', background: 'var(--bg-tertiary)', height: '100%', transformStyle: 'preserve-3d' }}>
                    <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.55rem', color: 'var(--accent)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1rem' }}>Certification</div>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>{course.certificationInfo}</p>
                  </motion.div>
                </FadeUp>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 03: FAQ
      ═══════════════════════════════════════════════════ */}
      {course.faqs && course.faqs.length > 0 && (
        <section style={{ padding: 'clamp(5rem, 10vh, 10rem) 0', background: 'var(--bg-primary)' }}>
          <div className="container-cinema" style={{ maxWidth: 900 }}>
            <FadeUp style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 6vh, 5rem)' }}>
              <SectionLabel style={{ justifyContent: 'center' }}>FAQ</SectionLabel>
              <h2 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', textTransform: 'uppercase', lineHeight: 0.9, letterSpacing: '-0.01em', color: 'var(--text-primary)' }}>
                FREQUENTLY ASKED<br /><span style={{ color: 'var(--accent)' }}>QUESTIONS.</span>
              </h2>
            </FadeUp>
            <FadeUp delay={0.1}>
              <FAQAccordion faqs={course.faqs} />
            </FadeUp>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════
          SECTION 04: FINAL CTA
      ═══════════════════════════════════════════════════ */}
      <section style={{ padding: 'clamp(5rem, 10vh, 10rem) 0', background: 'var(--bg-secondary)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '800px', height: '800px', background: 'radial-gradient(ellipse, rgba(var(--accent-rgb),0.06) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div className="container-cinema" style={{ position: 'relative', zIndex: 1 }}>
          <FadeUp>
            <h2 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 'clamp(3rem, 8vw, 6rem)', textTransform: 'uppercase', lineHeight: 0.9, letterSpacing: '-0.02em', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
              READY TO <span className="text-shimmer">APPLY?</span>
            </h2>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1rem', color: 'var(--text-tertiary)', marginBottom: '2.5rem', maxWidth: '45ch', margin: '0 auto 2.5rem', fontWeight: 300, lineHeight: 1.8 }}>
              Contact KAPA to enquire about this programme, course dates, and the application process.
            </p>
            <Link 
              to="/contact" 
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '1.1rem 3rem', background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))', color: 'var(--bg-secondary)', textDecoration: 'none', fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.12em', textTransform: 'uppercase', boxShadow: '0 0 45px rgba(var(--accent-rgb),0.3)', transition: 'transform 0.25s, box-shadow 0.25s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 50px rgba(var(--accent-rgb),0.45)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 45px rgba(var(--accent-rgb),0.3)'; }}
            >
              Get In Touch
            </Link>
          </FadeUp>
        </div>
      </section>
    </main>
  );
};

export default CourseDetailPage;
