import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

const BLADE_COUNT = 8;

export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

// Aperture overlay for transitions
export const ApertureOverlay: React.FC<{ isOpen: boolean }> = ({ isOpen }) => {
  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="aperture-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 8000,
            background: 'var(--color-cinema-black)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="200" height="200" viewBox="0 0 200 200">
            {Array.from({ length: BLADE_COUNT }, (_, i) => {
              const angle = (i / BLADE_COUNT) * 360;
              return (
                <motion.path
                  key={i}
                  d="M 100 100 L 100 10 A 90 90 0 0 1 172 55 Z"
                  fill={i % 2 === 0 ? '#0d0d0d' : '#080808'}
                  stroke="rgba(200,16,46,0.2)"
                  strokeWidth="0.5"
                  style={{ transformOrigin: '100px 100px' }}
                  initial={{ rotate: angle, scale: 0 }}
                  animate={{ rotate: angle, scale: 1.5 }}
                  transition={{ duration: 0.4, delay: i * 0.03, ease: [0.22, 1, 0.36, 1] }}
                />
              );
            })}
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
