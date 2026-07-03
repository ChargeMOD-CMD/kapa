import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface OpticalLoaderProps {
  onComplete: () => void;
}

const APERTURE_BLADE_COUNT = 8;

export const OpticalLoader: React.FC<OpticalLoaderProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'blades' | 'text' | 'shutter' | 'done'>('blades');
  const timeoutRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('text'), 800);
    const t2 = setTimeout(() => setPhase('shutter'), 2200);
    const t3 = setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 2800);

    timeoutRef.current = [t1, t2, t3];
    return () => timeoutRef.current.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'var(--color-cinema-black)',
            zIndex: 9000,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '3rem',
          }}
        >
          {/* Aperture SVG */}
          <div style={{ position: 'relative', width: 120, height: 120 }}>
            <svg
              width="120"
              height="120"
              viewBox="0 0 120 120"
              style={{ overflow: 'visible' }}
            >
              {/* Outer ring */}
              <circle
                cx="60"
                cy="60"
                r="55"
                fill="none"
                stroke="rgba(var(--color-cinema-white-rgb),0.08)"
                strokeWidth="1"
              />
              {/* Inner ring */}
              <circle
                cx="60"
                cy="60"
                r="38"
                fill="none"
                stroke="rgba(var(--color-cinema-white-rgb),0.05)"
                strokeWidth="1"
              />
              {/* Aperture blades */}
              {Array.from({ length: APERTURE_BLADE_COUNT }, (_, i) => {
                const angle = (i / APERTURE_BLADE_COUNT) * 360;
                const isOpen = phase === 'text' || phase === 'shutter';
                return (
                  <motion.path
                    key={i}
                    d="M 60 60 L 60 10 A 50 50 0 0 1 100 35 Z"
                    fill={
                      i % 2 === 0
                        ? 'rgba(200,16,46,0.8)'
                        : 'rgba(10,10,10,0.95)'
                    }
                    stroke="rgba(var(--color-cinema-white-rgb),0.1)"
                    strokeWidth="0.5"
                    style={{ transformOrigin: '60px 60px' }}
                    initial={{
                      rotate: angle,
                      scale: 1,
                    }}
                    animate={{
                      rotate: angle,
                      scale: isOpen ? (phase === 'shutter' ? 1.5 : 0.4) : 1,
                      opacity: phase === 'shutter' ? 0 : 1,
                    }}
                    transition={{
                      duration: phase === 'shutter' ? 0.3 : 0.6,
                      ease: [0.22, 1, 0.36, 1],
                      delay: isOpen && phase !== 'shutter' ? i * 0.03 : 0,
                    }}
                  />
                );
              })}
              {/* Center lens */}
              <motion.circle
                cx="60"
                cy="60"
                r={phase === 'blades' ? 22 : 6}
                fill="var(--color-cinema-black)"
                stroke="rgba(var(--color-cinema-white-rgb),0.15)"
                strokeWidth="1"
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Lens glass reflection */}
              <motion.circle
                cx="60"
                cy="60"
                r={phase === 'blades' ? 18 : 4}
                fill="none"
                stroke="rgba(100,220,240,0.3)"
                strokeWidth="0.5"
                transition={{ duration: 0.6 }}
              />
            </svg>
          </div>

          {/* Text */}
          <div style={{ textAlign: 'center' }}>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: phase === 'text' || phase === 'shutter' ? 1 : 0, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.5rem, 8vw, 5rem)',
                fontWeight: 900,
                letterSpacing: '0.3em',
                color: 'var(--color-cinema-white)',
                textTransform: 'uppercase',
                lineHeight: 1,
              }}
            >
              KAPA
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'text' ? 1 : 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.65rem',
                letterSpacing: '0.35em',
                color: 'var(--color-cinema-silver)',
                textTransform: 'uppercase',
                marginTop: '0.75rem',
              }}
            >
              FOCUSING THE FRAME
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
