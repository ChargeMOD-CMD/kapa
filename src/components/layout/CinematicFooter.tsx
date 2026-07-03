import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowUp, MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import { navigationItems } from '@/data/navigation';
import { siteContent } from '@/data/siteContent';

/* ── Social icons (SVG inline) ─────────────────────── */
const SocialIcons: Record<string, React.FC<{ size?: number }>> = {
  Facebook: ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  ),
  Twitter: ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
    </svg>
  ),
  Instagram: ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  ),
  YouTube: ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="var(--bg-secondary)"/>
    </svg>
  ),
};

/* ── Animated Column ────────────────────────────────── */
const FooterCol: React.FC<{
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ children, delay = 0, style }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, rotateX: 8 }}
      animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformStyle: 'preserve-3d', ...style }}
    >
      {children}
    </motion.div>
  );
};

/* ── Main Footer ────────────────────────────────────── */
export const CinematicFooter: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="kapa-footer" style={{
      background: '#040309',
      position: 'relative',
      overflow: 'hidden',
      borderTop: '1px solid rgba(var(--accent-rgb),0.1)',
    }}>
      {/* ── Ambient Background ─────────────────────── */}
      {/* Radial glow behind logo area */}
      <div style={{
        position: 'absolute', top: 0, left: '-5%',
        width: '55%', height: '70%',
        background: 'radial-gradient(ellipse at 20% 30%, rgba(var(--accent-rgb),0.05) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />
      {/* Right glow */}
      <div style={{
        position: 'absolute', bottom: 0, right: '-5%',
        width: '45%', height: '50%',
        background: 'radial-gradient(ellipse at 80% 80%, rgba(200,16,46,0.03) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} />

      {/* Faint grid */}
      <div className="tech-grid-bg" style={{ opacity: 0.5 }} />

      {/* ─────────────────────────────────────────────
          Watermark KAPA text
      ───────────────────────────────────────────── */}
      <div style={{
        position: 'absolute',
        bottom: '-2rem', right: '-1rem',
        fontFamily: 'Barlow Condensed, sans-serif',
        fontWeight: 900,
        fontSize: 'clamp(8rem, 20vw, 20rem)',
        lineHeight: 0.8,
        color: 'rgba(var(--accent-rgb),0.025)',
        letterSpacing: '-0.04em',
        textTransform: 'uppercase',
        userSelect: 'none',
        pointerEvents: 'none',
        zIndex: 0,
      }}>
        KAPA
      </div>

      {/* ─────────────────────────────────────────────
          CTA BANNER
      ───────────────────────────────────────────── */}
      <div style={{
        borderBottom: '1px solid rgba(var(--accent-rgb),0.08)',
        padding: 'clamp(4rem, 9vh, 7rem) 0',
        position: 'relative', zIndex: 1,
      }}>
        {/* Shimmer top border */}
        <div className="shimmer-border" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />

        <div className="container-cinema" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '2.5rem',
        }}>
          <div>
            <div className="text-label" style={{ marginBottom: '1.25rem' }}>
              — Begin Your Visual Journey
            </div>
            <h2 style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(2.8rem, 7vw, 7rem)',
              lineHeight: 0.88,
              textTransform: 'uppercase',
              letterSpacing: '-0.01em',
              color: 'var(--text-primary)',
            }}>
              Take{' '}
              <span className="text-shimmer">
                The Shot.
              </span>
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
            <Link
              to="/contact"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
                padding: '1.1rem 2.75rem',
                background: 'linear-gradient(135deg, var(--accent-bright), var(--accent))',
                color: 'var(--bg-secondary)', textDecoration: 'none',
                fontFamily: 'Inter, sans-serif', fontWeight: 700,
                fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                boxShadow: '0 0 40px rgba(var(--accent-rgb),0.25)',
                transition: 'transform 0.25s, box-shadow 0.25s',
                position: 'relative', overflow: 'hidden',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 50px rgba(var(--accent-rgb),0.45)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 0 40px rgba(var(--accent-rgb),0.25)';
              }}
            >
              Enroll Now <ExternalLink size={16} />
            </Link>
            <span style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: '0.58rem', color: 'rgba(var(--text-primary-rgb),0.25)',
              letterSpacing: '0.18em', textTransform: 'uppercase',
            }}>
              Admissions open for 2026 intake
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────
          MAIN GRID — 4 columns
      ───────────────────────────────────────────── */}
      <div className="container-cinema" style={{
        padding: 'clamp(3.5rem, 7vh, 6rem) clamp(1.25rem, 5vw, 5rem)',
        position: 'relative', zIndex: 1,
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 'clamp(3rem, 6vw, 5rem)',
          marginBottom: '4rem',
        }}>

          {/* Column 1: Brand */}
          <FooterCol delay={0} style={{ gridColumn: 'span 1' }}>
            <Link to="/" style={{ textDecoration: 'none', display: 'inline-flex', flexDirection: 'column', gap: '4px', marginBottom: '1.75rem' }}>
              <span style={{
                fontFamily: 'Barlow Condensed, sans-serif',
                fontWeight: 900, fontSize: '3rem', lineHeight: 0.85,
                letterSpacing: '0.06em',
                background: 'linear-gradient(135deg, var(--accent-bright), var(--accent), #b8892a)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>KAPA</span>
              <span style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: '0.42rem', letterSpacing: '0.22em',
                color: 'rgba(var(--accent-rgb),0.45)',
                textTransform: 'uppercase',
              }}>K's Academy of Photographic Arts</span>
            </Link>

            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.85rem', lineHeight: 1.8,
              color: 'var(--text-tertiary)',
              maxWidth: '26ch', marginBottom: '2rem',
              fontWeight: 300,
            }}>
              Premier photography &amp; videography academy in Chennai. Turning passion into profession since 2014.
            </p>

            {/* Established badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
              border: '1px solid rgba(var(--accent-rgb),0.15)',
              padding: '0.5rem 1rem',
              marginBottom: '1.75rem',
            }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)', animation: 'blink-dot 2s ease infinite' }} />
              <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.55rem', letterSpacing: '0.2em', color: 'rgba(var(--accent-rgb),0.6)', textTransform: 'uppercase' }}>
                Est. 2014 · Chennai
              </span>
            </div>

            {/* Social icons */}
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              {siteContent.contact.social.map((s) => {
                const Icon = SocialIcons[s.platform] || SocialIcons.Twitter;
                return (
                  <a
                    key={s.platform}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon-btn"
                    title={s.platform}
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
              {/* YouTube not in social array — add manually */}
              <a
                href="https://www.youtube.com/@kapaacademy"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                title="YouTube"
              >
                <SocialIcons.YouTube size={16} />
              </a>
            </div>
          </FooterCol>

          {/* Column 2: Navigate */}
          <FooterCol delay={0.1}>
            <div className="text-label" style={{ marginBottom: '2rem' }}>Navigate</div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.1rem' }}>
              {navigationItems.map((item, i) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: '0.75rem',
                      textDecoration: 'none',
                      padding: '0.55rem 0',
                      borderBottom: '1px solid rgba(var(--text-primary-rgb),0.03)',
                      transition: 'all 0.22s ease',
                      color: 'var(--text-tertiary)',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
                      (e.currentTarget as HTMLElement).style.paddingLeft = '0.5rem';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.color = 'var(--text-tertiary)';
                      (e.currentTarget as HTMLElement).style.paddingLeft = '0';
                    }}
                  >
                    <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.5rem', color: 'rgba(var(--accent-rgb),0.3)', minWidth: '20px' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span style={{
                      fontFamily: 'Barlow Condensed, sans-serif',
                      fontWeight: 600, fontSize: '1.25rem',
                      textTransform: 'uppercase', letterSpacing: '0.04em',
                      transition: 'color 0.22s',
                    }}>
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </FooterCol>

          {/* Column 3: Contact */}
          <FooterCol delay={0.2}>
            <div className="text-label" style={{ marginBottom: '2rem' }}>Contact</div>
            <address style={{ fontStyle: 'normal', display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>

              {/* Address */}
              <div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', marginBottom: '0.6rem' }}>
                  <MapPin size={13} style={{ color: 'var(--accent)', marginTop: '2px', flexShrink: 0 }} />
                  <div style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: '0.52rem', color: 'rgba(var(--accent-rgb),0.55)',
                    letterSpacing: '0.18em', textTransform: 'uppercase',
                  }}>Location</div>
                </div>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.83rem', color: 'var(--text-secondary)',
                  lineHeight: 1.7, fontWeight: 300, paddingLeft: '1.35rem',
                }}>
                  {siteContent.contact.address?.line1}<br />
                  {siteContent.contact.address?.line2}
                </p>
              </div>

              {/* Phone */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
                  <Phone size={13} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                  <div style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: '0.52rem', color: 'rgba(var(--accent-rgb),0.55)',
                    letterSpacing: '0.18em', textTransform: 'uppercase',
                  }}>Phone</div>
                </div>
                <div style={{ paddingLeft: '1.35rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                  {siteContent.contact.phone?.map(p => (
                    <a
                      key={p}
                      href={`tel:${p.replace(/\s/g, '')}`}
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.85rem', color: 'var(--text-secondary)',
                        textDecoration: 'none', transition: 'color 0.2s',
                        letterSpacing: '0.02em',
                      }}
                      onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--accent)'}
                      onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)'}
                    >
                      {p}
                    </a>
                  ))}
                </div>
              </div>

              {/* Email */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
                  <Mail size={13} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                  <div style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: '0.52rem', color: 'rgba(var(--accent-rgb),0.55)',
                    letterSpacing: '0.18em', textTransform: 'uppercase',
                  }}>Email</div>
                </div>
                <a
                  href={`mailto:${siteContent.contact.email}`}
                  style={{
                    display: 'block',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.85rem', color: 'var(--accent)',
                    textDecoration: 'none', marginLeft: '1.35rem',
                    transition: 'opacity 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = '0.7'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = '1'}
                >
                  {siteContent.contact.email}
                </a>
              </div>
            </address>
          </FooterCol>

          {/* Column 4: Hours & Quick info */}
          <FooterCol delay={0.3}>
            <div className="text-label" style={{ marginBottom: '2rem' }}>Studio Hours</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2.5rem' }}>
              {[
                ['Mon – Sat', '09:00 – 18:00'],
                ['Sunday', '10:00 – 15:00'],
                ['Public Holidays', 'Closed'],
              ].map(([day, time]) => (
                <div key={day} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '0.6rem 0',
                  borderBottom: '1px solid rgba(var(--text-primary-rgb),0.04)',
                  gap: '1rem',
                }}>
                  <span style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.82rem', color: 'var(--text-tertiary)',
                    fontWeight: 300,
                  }}>{day}</span>
                  <span style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: '0.62rem', color: 'var(--accent)',
                    letterSpacing: '0.06em', whiteSpace: 'nowrap',
                  }}>{time}</span>
                </div>
              ))}
            </div>

            {/* Map link */}
            <a
              href="https://maps.app.goo.gl/kapa"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                fontFamily: 'Space Mono, monospace', fontSize: '0.6rem',
                color: 'rgba(var(--accent-rgb),0.55)', textDecoration: 'none',
                letterSpacing: '0.15em', textTransform: 'uppercase',
                borderBottom: '1px solid rgba(var(--accent-rgb),0.2)',
                paddingBottom: '2px',
                transition: 'color 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(var(--accent-rgb),0.5)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.color = 'rgba(var(--accent-rgb),0.55)';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(var(--accent-rgb),0.2)';
              }}
            >
              <MapPin size={11} /> View on Map
            </a>
          </FooterCol>
        </div>

        {/* ── Bottom bar ──────────────────────────── */}
        <div style={{
          position: 'relative',
          paddingTop: '2.5rem',
          borderTop: '1px solid rgba(var(--accent-rgb),0.07)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
        }}>
          {/* Left: copyright */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            <span style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: '0.6rem', color: 'rgba(var(--text-primary-rgb),0.12)',
              letterSpacing: '0.12em', textTransform: 'uppercase',
            }}>
              © {new Date().getFullYear()} KAPA — K's Academy of Photographic Arts
            </span>
            <span style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.72rem', color: 'rgba(var(--text-primary-rgb),0.1)',
            }}>
              All rights reserved · Chennai, India
            </span>
          </div>

          {/* Right: 36/36 + scroll-to-top */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <span style={{
              fontFamily: 'Barlow Condensed, sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(3rem, 7vw, 7rem)',
              lineHeight: 0.8,
              color: 'rgba(var(--accent-rgb),0.06)',
              letterSpacing: '-0.02em',
              userSelect: 'none',
              animation: 'counter-glow 4s ease-in-out infinite',
            }}>
              36/36
            </span>

            <button
              onClick={scrollToTop}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                background: 'none',
                border: '1px solid rgba(var(--accent-rgb),0.2)',
                padding: '0.7rem 1.25rem',
                fontFamily: 'Space Mono, monospace',
                fontSize: '0.6rem', letterSpacing: '0.16em',
                color: 'var(--accent)', cursor: 'pointer',
                textTransform: 'uppercase',
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(var(--accent-rgb),0.08)';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(var(--accent-rgb),0.45)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'none';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(var(--accent-rgb),0.2)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              }}
            >
              Back to Top <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
