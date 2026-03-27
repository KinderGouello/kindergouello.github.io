import { animate, stagger, inView } from 'motion';

// Check if user prefers reduced motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Fade in with upward movement
export function fadeInUp(selector: string, options = {}) {
  if (prefersReducedMotion) return;
  
  const elements = document.querySelectorAll(selector);
  if (!elements.length) return;
  
  animate(
    elements,
    { opacity: [0, 1], y: [20, 0] },
    { duration: 0.6, easing: 'ease-out', ...options }
  );
}

// Stagger animation for multiple children
export function staggerChildren(selector: string, childSelector: string, options = {}) {
  if (prefersReducedMotion) return;
  
  const parent = document.querySelector(selector);
  if (!parent) return;
  
  const children = parent.querySelectorAll(childSelector);
  if (!children.length) return;
  
  animate(
    children,
    { opacity: [0, 1], y: [20, 0] },
    { delay: stagger(0.1), duration: 0.5, ...options }
  );
}

// Hero reveal animation
export function heroReveal(selector: string) {
  if (prefersReducedMotion) return;
  
  const element = document.querySelector(selector);
  if (!element) return;
  
  animate(
    element,
    { opacity: [0, 1], y: [30, 0] },
    { duration: 0.8, easing: [0.4, 0, 0.2, 1] }
  );
}

// Setup scroll-triggered animations
export function setupScrollAnimations() {
  if (prefersReducedMotion) return;
  
  // Animate sections on scroll
  inView('.animate-on-scroll', (info) => {
    animate(
      info.target,
      { opacity: [0, 1], y: [20, 0] },
      { duration: 0.6, easing: 'ease-out' }
    );
  });
  
  // Staggered items
  inView('.stagger-parent', (info) => {
    const children = info.target.querySelectorAll('.stagger-item');
    if (children.length) {
      animate(
        children,
        { opacity: [0, 1], y: [20, 0] },
        { delay: stagger(0.1), duration: 0.5 }
      );
    }
  });
}
