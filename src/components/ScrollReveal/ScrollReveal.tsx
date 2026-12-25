'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';

// Mounts the scroll-reveal observer so the page itself can stay a server component.
const ScrollReveal = () => {
  useScrollReveal();
  return null;
};

export default ScrollReveal;
