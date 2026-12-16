import { useMediaQuery } from 'react-responsive';

export function useReducedMotion() {
  return useMediaQuery({ query: '(prefers-reduced-motion: reduce)' });
}
