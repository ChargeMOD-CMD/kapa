import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, ChevronDown, Phone, ArrowRight, Sun, Moon } from 'lucide-react';
import { navigationItems } from '@/data/navigation';
import { courses } from '@/data/courses';
import { useTheme } from '@/context/ThemeContext';

/* ── Types ─────────────────────────────────────────── */
interface NavLinkProps {
  to: string;
  children: React.ReactNode;
  active: boolean;
  onClick?: () => void;
}

/* ── Desktop Nav Link with animated underline ─────── */
const DesktopNavLink: React.FC<NavLinkProps> = ({ to, children, active, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    style={{
      position: 'relative',
      fontFamily: 'Inter, sans-serif',
      fontSize: '0.78rem',
      fontWeight: 500,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      textDecoration: 'none',
      color: active ? 'var(--accent)' : 'var(--text-secondary)',
      padding: '0.5rem 0',
      display: 'inline-block',
      transition: 'color 0.25s ease',
    }}
    onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'; }}
    onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'; }}
  >
    {children}
    {/* Underline */}
    <span
      style={{
        position: 'absolute',
        bottom: 0, left: 0,
        width: active ? '100%' : '0%',
        height: '1.5px',
        background: 'linear-gradient(90deg, var(--accent-bright), var(--accent))',
        transition: 'width 0.35s cubic-bezier(0.22,1,0.36,1)',
        display: 'block',
      }}
      className="nav-underline"
    />
    <style>{`
      a:hover > .nav-underline { width: 100% !important; }
    `}</style>
  </Link>
);

/* ── Main Header ──────────────────────────────────── */
export const CinematicHeader: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden]     = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredCourse, setHoveredCourse] = useState(courses[0]);
  const megaTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { scrollY } = useScroll();
  const location   = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => { setMegaOpen(false); setMobileOpen(false); }, [location.pathname]);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(latest > prev && latest > 200);
    setScrolled(latest > 60);
  });

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const openMega  = () => { if (megaTimer.current) clearTimeout(megaTimer.current); setMegaOpen(true); };
  const closeMega = () => { megaTimer.current = setTimeout(() => setMegaOpen(false), 140); };

  return (
    <>
      {/* ═══════════════════════════════════════════
          TOP ACCENT BAR (amber shimmer line)
      ═══════════════════════════════════════════ */}
      <motion.div
        variants={{ visible: { y: 0 }, hidden: { y: '-200%' } }}
        initial="visible"
        animate={hidden ? 'hidden' : 'visible'}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          height: '2px',
          zIndex: 101,
          background: 'linear-gradient(90deg, transparent 0%, var(--accent-bright) 30%, var(--accent-bright) 50%, var(--accent) 70%, transparent 100%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer-text 4s linear infinite',
        }}
      />

      {/* ═══════════════════════════════════════════
          MAIN HEADER BAR
      ═══════════════════════════════════════════ */}
      <motion.header
        variants={{ visible: { y: 0, opacity: 1 }, hidden: { y: '-110%', opacity: 0 } }}
        initial="visible"
        animate={hidden ? 'hidden' : 'visible'}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed',
          top: '2px',
          left: 0, right: 0,
          zIndex: 100,
          background: scrolled
            ? 'rgba(var(--bg-primary-rgb), 0.96)'
            : 'rgba(var(--bg-primary-rgb), 0.88)',
          backdropFilter: 'blur(32px)',
          WebkitBackdropFilter: 'blur(32px)',
          borderBottom: scrolled
            ? '1px solid var(--border-secondary)'
            : '1px solid var(--border-primary)',
          boxShadow: scrolled
            ? '0 4px 40px rgba(0,0,0,0.6), 0 1px 0 rgba(var(--accent-rgb),0.06) inset'
            : '0 2px 20px rgba(0,0,0,0.3)',
          transition: 'background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease',
        }}
      >
        <div style={{
          maxWidth: '1500px',
          margin: '0 auto',
          padding: '0 clamp(1.25rem, 4vw, 3.5rem)',
          height: '70px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
        }}>

          {/* ── LOGO ─────────────────────────────── */}
          <Link
            to="/"
            style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}
          >
            {/* Aperture icon */}
            <motion.div
              whileHover={{ rotateY: 180, scale: 1.05 }}
              transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }}
              style={{
                width: '38px', height: '38px',
                borderRadius: '50%',
                border: '2px solid rgba(var(--accent-rgb),0.5)',
                background: 'radial-gradient(circle at 35% 35%, rgba(var(--accent-rgb),0.15), transparent)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="3" fill="var(--accent)"/>
                <path d="M12 2L14 8H10L12 2Z" fill="rgba(var(--accent-rgb),0.7)"/>
                <path d="M12 22L10 16H14L12 22Z" fill="rgba(var(--accent-rgb),0.7)"/>
                <path d="M2 12L8 10V14L2 12Z" fill="rgba(var(--accent-rgb),0.7)"/>
                <path d="M22 12L16 14V10L22 12Z" fill="rgba(var(--accent-rgb),0.7)"/>
                <path d="M4.93 4.93L9.17 7.76L6.34 11L4.93 4.93Z" fill="rgba(var(--accent-rgb),0.45)"/>
                <path d="M19.07 19.07L14.83 16.24L17.66 13L19.07 19.07Z" fill="rgba(var(--accent-rgb),0.45)"/>
                <path d="M4.93 19.07L7.76 14.83L11 17.66L4.93 19.07Z" fill="rgba(var(--accent-rgb),0.45)"/>
                <path d="M19.07 4.93L16.24 9.17L13 6.34L19.07 4.93Z" fill="rgba(var(--accent-rgb),0.45)"/>
              </svg>
            </motion.div>

            {/* Text logo */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
              <span style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 900,
                fontSize: '1.9rem',
                lineHeight: 0.9,
                letterSpacing: '0.06em',
                background: 'linear-gradient(135deg, var(--accent-bright) 0%, var(--accent) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                KAPA
              </span>
              <span style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: '0.38rem',
                letterSpacing: '0.24em',
                color: 'rgba(var(--accent-rgb), 0.5)',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}>
                K's Academy · Chennai
              </span>
            </div>
          </Link>

          {/* ── DESKTOP NAV ──────────────────────── */}
          <nav
            className="kapa-desktop-nav"
            style={{ display: 'flex', alignItems: 'center', gap: 'clamp(0.5rem, 2vw, 1.5rem)', flex: 1, justifyContent: 'center' }}
          >
            <style>{`
              @media (max-width: 900px) { .kapa-desktop-nav { display: none !important; } .kapa-mobile-btn { display: flex !important; } }
              @media (min-width: 901px) { .kapa-mobile-btn { display: none !important; } .kapa-desktop-nav { display: flex !important; } }
            `}</style>

            {navigationItems.map((item) =>
              item.megaMenu ? (
                <div
                  key={item.path}
                  onMouseEnter={openMega}
                  onMouseLeave={closeMega}
                  style={{ position: 'relative', display: 'flex', alignItems: 'center' }}
                >
                  <button
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: '0.25rem',
                      fontFamily: 'Inter, sans-serif', fontSize: '0.78rem',
                      fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase',
                      color: isActive(item.path) ? 'var(--accent)' : 'var(--text-secondary)',
                      padding: '0.5rem 0',
                      position: 'relative',
                      transition: 'color 0.25s',
                    }}
                    onMouseEnter={e => { if (!isActive(item.path)) (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'; }}
                    onMouseLeave={e => { if (!isActive(item.path)) (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'; }}
                  >
                    {item.label}
                    <motion.span animate={{ rotate: megaOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
                      <ChevronDown size={11} />
                    </motion.span>
                    {/* Underline */}
                    <span style={{
                      position: 'absolute', bottom: 0, left: 0,
                      width: isActive(item.path) ? '100%' : '0',
                      height: '1.5px',
                      background: 'linear-gradient(90deg, var(--accent-bright), var(--accent))',
                      transition: 'width 0.35s cubic-bezier(0.22,1,0.36,1)',
                      display: 'block',
                    }} />
                  </button>
                </div>
              ) : (
                <DesktopNavLink key={item.path} to={item.path} active={isActive(item.path)}>
                  {item.label}
                </DesktopNavLink>
              )
            )}
          </nav>

          {/* ── RIGHT SIDE ───────────────────────── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexShrink: 0 }}>
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="kapa-desktop-nav"
              style={{
                background: 'rgba(var(--text-primary-rgb), 0.05)',
                border: '1px solid var(--border-primary)',
                borderRadius: '50%',
                width: '32px', height: '32px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: 'var(--text-primary)',
                transition: 'all 0.3s ease'
              }}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            {/* Phone (desktop only) */}
            <a
              href="tel:+919840012345"
              className="kapa-desktop-nav"
              style={{
                display: 'flex', alignItems: 'center', gap: '0.4rem',
                fontFamily: 'Space Mono, monospace', fontSize: '0.62rem',
                color: 'var(--text-secondary)', textDecoration: 'none',
                letterSpacing: '0.08em',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--accent)'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'}
            >
              <Phone size={12} />
              +91 98400 12345
            </a>

            {/* Enroll CTA */}
            <Link
              to="/contact"
              className="kapa-desktop-nav"
              style={{
                display: 'flex', alignItems: 'center', gap: '0.4rem',
                padding: '0.55rem 1.4rem',
                background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))',
                color: '#fff',
                textDecoration: 'none',
                fontFamily: 'Inter, sans-serif', fontWeight: 700,
                fontSize: '0.73rem', letterSpacing: '0.1em',
                textTransform: 'uppercase',
                transition: 'transform 0.2s, box-shadow 0.2s, opacity 0.2s',
                boxShadow: '0 4px 20px rgba(var(--accent-rgb),0.3)',
                position: 'relative', overflow: 'hidden',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 30px rgba(var(--accent-rgb),0.45)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(var(--accent-rgb),0.3)';
              }}
            >
              <span>Enroll Now</span>
              <ArrowRight size={13} />
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="kapa-mobile-btn"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                background: 'rgba(var(--text-primary-rgb),0.05)',
                border: '1px solid var(--border-primary)',
                width: '40px', height: '40px',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-primary)', cursor: 'pointer',
              }}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* ═══════════════════════════════════════════
          MEGA MENU (Desktop)
      ═══════════════════════════════════════════ */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, rotateX: -5 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -5, transition: { duration: 0.15 } }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={openMega}
            onMouseLeave={closeMega}
            className="kapa-desktop-nav"
            style={{
              position: 'fixed',
              top: '72px', left: 0, right: 0,
              background: 'var(--bg-secondary)',
              borderBottom: '1px solid var(--border-primary)',
              zIndex: 99,
              perspective: '1000px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
            }}
          >
            <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '3rem', display: 'grid', gridTemplateColumns: '300px 1fr', gap: '4rem' }}>
              
              {/* Mega Menu Info */}
              <div>
                <div style={{
                  fontFamily: 'Space Mono, monospace', fontSize: '0.62rem',
                  letterSpacing: '0.2em', textTransform: 'uppercase',
                  color: 'var(--accent)', marginBottom: '1.5rem',
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                }}>
                  <span style={{ width: '20px', height: '1px', background: 'rgba(var(--accent-rgb),0.5)' }} />
                  Programmes
                </div>
                <h3 style={{
                  fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800,
                  fontSize: '2.5rem', color: 'var(--text-primary)', textTransform: 'uppercase',
                  lineHeight: 1, letterSpacing: '0.01em', marginBottom: '1rem',
                }}>
                  FIND YOUR<br />FOCUS.
                </h3>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, fontWeight: 300, marginBottom: '2rem' }}>
                  Explore our range of comprehensive photography and videography programmes mentored by industry professionals.
                </p>
                <Link
                  to="/courses"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                    fontFamily: 'Space Mono, monospace', fontSize: '0.65rem',
                    color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.15em',
                    textDecoration: 'none', borderBottom: '1px solid var(--accent)', paddingBottom: '2px',
                    transition: 'all 0.25s',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--accent)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'; }}
                  onClick={closeMega}
                >
                  View All Programmes <ArrowRight size={12} />
                </Link>
              </div>

              {/* Mega Menu Courses Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
                {courses.map((course) => (
                  <Link
                    key={course.id}
                    to={`/courses/${course.slug}`}
                    onClick={closeMega}
                    onMouseEnter={() => setHoveredCourse(course)}
                    style={{
                      display: 'flex', alignItems: 'flex-start', gap: '1.25rem',
                      textDecoration: 'none', padding: '1.25rem',
                      background: hoveredCourse.id === course.id ? 'var(--bg-tertiary)' : 'transparent',
                      border: `1px solid ${hoveredCourse.id === course.id ? 'var(--border-secondary)' : 'var(--border-primary)'}`,
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <div style={{ width: '80px', height: '80px', flexShrink: 0, overflow: 'hidden' }}>
                      <img
                        src={course.image.url}
                        alt={course.image.alt}
                        style={{
                          width: '100%', height: '100%', objectFit: 'cover',
                          filter: hoveredCourse.id === course.id ? 'grayscale(0) brightness(1)' : 'grayscale(0.6) brightness(0.6)',
                          transition: 'filter 0.4s ease',
                          transform: hoveredCourse.id === course.id ? 'scale(1.05)' : 'scale(1)',
                        }}
                      />
                    </div>
                    <div>
                      <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.55rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.4rem' }}>
                        {course.duration}
                      </div>
                      <h4 style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, fontSize: '1.25rem', color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.02em', margin: '0 0 0.5rem 0', lineHeight: 1.1 }}>
                        {course.title}
                      </h4>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0, fontWeight: 300, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {course.subtitle}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════════════════════════════════════════
          MOBILE MENU
      ═══════════════════════════════════════════ */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed', inset: 0, zIndex: 98,
              background: 'var(--bg-primary)',
              padding: '6rem 2rem 2rem',
              display: 'flex', flexDirection: 'column',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', flex: 1, overflowY: 'auto' }}>
              {navigationItems.map((item, i) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                >
                  <Link
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      fontFamily: 'Barlow Condensed, sans-serif',
                      fontSize: '3rem', fontWeight: 800,
                      textTransform: 'uppercase', textDecoration: 'none',
                      color: isActive(item.path) ? 'var(--accent)' : 'var(--text-primary)',
                      lineHeight: 1, letterSpacing: '0.02em',
                      display: 'block',
                    }}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              style={{ marginTop: 'auto', paddingTop: '2rem', borderTop: '1px solid var(--border-primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <button onClick={toggleTheme} style={{ background: 'none', border: 'none', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Space Mono', fontSize: '0.7rem', textTransform: 'uppercase' }}>
                {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />} {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              </button>
              <a
                href="tel:+919840012345"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  fontFamily: 'Space Mono, monospace', fontSize: '0.8rem',
                  color: 'var(--accent)', textDecoration: 'none',
                }}
              >
                <Phone size={14} /> CALL US
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
