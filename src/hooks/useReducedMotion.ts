import { useRef } from 'react';

export function useReducedMotion(): boolean {
  const prefersReduced = useRef(
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  return prefersReduced.current;
}
