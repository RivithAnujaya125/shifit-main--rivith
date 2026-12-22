/**
 * SHIFIT LABS — Centralized GSAP Configuration
 * 
 * Provides reduced-motion accessibility guards,
 * custom easing presets, and helper factories for cinematic animations.
 */
import { gsap } from 'gsap';

// Safe browser-environment global defaults
if (typeof window !== 'undefined') {
  // High-performance GSAP global defaults
  gsap.config({
    autoSleep: 60,
    nullTargetWarn: false,
  });
}

/**
 * Accessibility check: Respect user's OS-level motion preference
 */
export const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Premium agency easing presets
 */
export const CINEMATIC_EASE = {
  smooth: 'power3.out',
  cinematic: 'power4.out',
  expo: 'expo.out',
  subtle: 'power2.out',
  dramatic: 'power4.inOut',
  bounceSubtle: 'back.out(1.4)',
};

/**
 * Standard durations (in seconds)
 */
export const DURATION = {
  instant: 0.2,
  quick: 0.45,
  standard: 0.8,
  cinematic: 1.2,
  slow: 1.8,
};

/**
 * Common animation preset: Cinematic Stagger Fade-Up
 */
export const cinematicFadeUp = (elements, customVars = {}) => {
  if (!elements || prefersReducedMotion()) {
    return gsap.set(elements, { opacity: 1, y: 0 });
  }

  return gsap.fromTo(
    elements,
    {
      opacity: 0,
      y: customVars.y ?? 40,
      filter: 'blur(6px)',
    },
    {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: customVars.duration ?? DURATION.standard,
      ease: customVars.ease ?? CINEMATIC_EASE.cinematic,
      stagger: customVars.stagger ?? 0.12,
      ...customVars,
    }
  );
};

export { gsap };
export default gsap;
