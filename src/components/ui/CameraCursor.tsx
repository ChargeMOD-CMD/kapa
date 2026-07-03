import React, { useEffect, useRef, useState } from 'react';

interface CursorState {
  x: number;
  y: number;
  type: 'default' | 'focus' | 'view' | 'play' | 'drag' | 'link' | 'cta';
  label: string;
  visible: boolean;
  pressed: boolean;
}

export const CameraCursor: React.FC = () => {
  const [state, setState] = useState<CursorState>({
    x: 0,
    y: 0,
    type: 'default',
    label: '',
    visible: false,
    pressed: false,
  });
  const rafId = useRef<number>(0);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Check for touch device
    if (window.matchMedia('(hover: none)').matches) return;

    const updatePosition = (x: number, y: number) => {
      target.current = { x, y };
    };

    const animate = () => {
      const ease = 0.12;
      current.current.x += (target.current.x - current.current.x) * ease;
      current.current.y += (target.current.y - current.current.y) * ease;
      setState((prev) => ({
        ...prev,
        x: current.current.x,
        y: current.current.y,
      }));
      rafId.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      updatePosition(e.clientX, e.clientY);
      const target = e.target as HTMLElement;
      const cursorType = target.closest('[data-cursor]')?.getAttribute('data-cursor') as CursorState['type'] | null;
      const cursorLabel = target.closest('[data-cursor-label]')?.getAttribute('data-cursor-label') || '';

      setState((prev) => ({
        ...prev,
        visible: true,
        type: cursorType || 'default',
        label: cursorLabel,
      }));
    };

    const handleMouseLeave = () => setState((prev) => ({ ...prev, visible: false }));
    const handleMouseDown = () => setState((prev) => ({ ...prev, pressed: true }));
    const handleMouseUp = () => setState((prev) => ({ ...prev, pressed: false }));

    rafId.current = requestAnimationFrame(animate);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      cancelAnimationFrame(rafId.current);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  if (!state.visible) return null;

  const { x, y, type, label, pressed } = state;
  const isFocus = type === 'view' || type === 'play' || type === 'focus';
  const isCta = type === 'cta';
  const bracketSize = pressed ? 8 : isFocus ? 12 : 20;
  const scale = pressed ? 0.85 : 1;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        left: x,
        top: y,
        zIndex: 9999,
        pointerEvents: 'none',
        transform: `translate(-50%, -50%) scale(${scale})`,
        transition: 'transform 0.15s ease',
        willChange: 'transform',
      }}
    >
      {/* Center dot */}
      <div
        style={{
          position: 'absolute',
          width: 4,
          height: 4,
          borderRadius: '50%',
          background: 'var(--color-cinema-red)',
          transform: 'translate(-50%, -50%)',
          transition: 'all 0.3s var(--ease-cinema)',
          opacity: isCta ? 0 : 1,
        }}
      />

      {/* CTA circular indicator */}
      {isCta && (
        <div
          style={{
            position: 'absolute',
            width: 60,
            height: 60,
            borderRadius: '50%',
            border: '1px solid var(--color-cinema-white)',
            transform: 'translate(-50%, -50%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s var(--ease-cinema)',
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              border: '1px solid rgba(var(--color-cinema-white-rgb),0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6h8M7 3l3 3-3 3" stroke="white" strokeWidth="1" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      )}

      {/* Focus brackets */}
      {isFocus && (
        <>
          {/* Top-left */}
          <div style={{
            position: 'absolute',
            top: -bracketSize,
            left: -bracketSize,
            width: bracketSize,
            height: bracketSize,
            borderTop: '1.5px solid var(--color-cinema-red)',
            borderLeft: '1.5px solid var(--color-cinema-red)',
            transition: 'all 0.25s var(--ease-cinema)',
          }} />
          {/* Top-right */}
          <div style={{
            position: 'absolute',
            top: -bracketSize,
            right: -bracketSize,
            width: bracketSize,
            height: bracketSize,
            borderTop: '1.5px solid var(--color-cinema-red)',
            borderRight: '1.5px solid var(--color-cinema-red)',
            transition: 'all 0.25s var(--ease-cinema)',
          }} />
          {/* Bottom-left */}
          <div style={{
            position: 'absolute',
            bottom: -bracketSize,
            left: -bracketSize,
            width: bracketSize,
            height: bracketSize,
            borderBottom: '1.5px solid var(--color-cinema-red)',
            borderLeft: '1.5px solid var(--color-cinema-red)',
            transition: 'all 0.25s var(--ease-cinema)',
          }} />
          {/* Bottom-right */}
          <div style={{
            position: 'absolute',
            bottom: -bracketSize,
            right: -bracketSize,
            width: bracketSize,
            height: bracketSize,
            borderBottom: '1.5px solid var(--color-cinema-red)',
            borderRight: '1.5px solid var(--color-cinema-red)',
            transition: 'all 0.25s var(--ease-cinema)',
          }} />
          {/* Label */}
          {label && (
            <div style={{
              position: 'absolute',
              top: bracketSize + 8,
              left: '50%',
              transform: 'translateX(-50%)',
              fontSize: '0.6rem',
              letterSpacing: '0.2em',
              color: 'var(--color-cinema-white)',
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              whiteSpace: 'nowrap',
            }}>
              {label}
            </div>
          )}
        </>
      )}
    </div>
  );
};
