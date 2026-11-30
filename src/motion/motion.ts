import { useEffect, type RefObject } from 'react';
import { flushSync } from 'react-dom';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import type { MotionIdentity } from '../content/types';

gsap.registerPlugin(Flip);

export { gsap, Flip };

/**
 * Identidades de movimiento diferenciadas por bloque.
 * Los saltos directos por teclado pasan instant = true (0 ms, regla Emil Design Engineering).
 */
export function useBlockMotion(
  containerRef: RefObject<HTMLElement | null>,
  key: string | number,
  identity: MotionIdentity,
  instant: boolean,
  reduced: boolean,
) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el || reduced || instant) return;

    const ctx = gsap.context(() => {
      const leads = el.querySelectorAll('[data-motion="lead"]');
      const supports = el.querySelectorAll('[data-motion="support"]');
      const visuals = el.querySelectorAll('[data-motion="visual"]');

      if (identity === 'opening-mask' || identity === 'closing-return') {
        if (leads.length) {
          gsap.fromTo(
            leads,
            { opacity: 0, y: 18, clipPath: 'inset(0 0 100% 0)' },
            { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)', duration: 0.52, ease: 'power3.out', clearProps: 'clipPath,transform' },
          );
        }
        if (visuals.length) {
          gsap.fromTo(visuals, { opacity: 0 }, { opacity: 1, duration: 0.65, ease: 'power2.out' });
        }
        return;
      }

      if (identity === 'problem-split' || identity === 'intel-flow') {
        if (leads.length) {
          gsap.fromTo(leads, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.36, ease: 'power3.out', clearProps: 'transform' });
        }
        if (supports.length) {
          gsap.fromTo(
            supports,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.32, delay: 0.05, stagger: 0.04, ease: 'power3.out', clearProps: 'transform' },
          );
        }
        return;
      }

      if (leads.length) {
        gsap.fromTo(leads, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.34, ease: 'power3.out', clearProps: 'transform' });
      }
      if (supports.length) {
        gsap.fromTo(
          supports,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.3, delay: 0.04, stagger: 0.035, ease: 'power3.out', clearProps: 'transform' },
        );
      }
      if (visuals.length) {
        gsap.fromTo(
          visuals,
          { opacity: 0, scale: 0.98 },
          { opacity: 1, scale: 1, duration: 0.42, ease: 'power3.out', clearProps: 'transform' },
        );
      }
    }, el);

    return () => ctx.revert();
  }, [containerRef, key, identity, instant, reduced]);
}

export function runFlipTransition(
  scope: HTMLElement | null,
  selector: string,
  mutate: () => void,
  reduced: boolean,
) {
  if (!scope || reduced) {
    mutate();
    return;
  }
  const targets = scope.querySelectorAll(selector);
  if (!targets.length) {
    mutate();
    return;
  }
  const state = Flip.getState(targets);
  flushSync(() => {
    mutate();
  });
  Flip.from(state, {
    duration: 0.42,
    ease: 'power3.out',
    stagger: 0.025,
    absolute: false,
    simple: true,
  });
}

export function useSvgPathReveal(
  svgRef: RefObject<SVGSVGElement | null>,
  triggerKey: string | number | boolean,
  reduced: boolean,
) {
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const paths = Array.from(svg.querySelectorAll<SVGGeometryElement>('[data-draw-path]'));
    if (!paths.length) return;

    if (reduced) {
      for (const p of paths) {
        p.style.strokeDasharray = '';
        p.style.strokeDashoffset = '';
      }
      return;
    }

    const ctx = gsap.context(() => {
      for (const p of paths) {
        const len = typeof p.getTotalLength === 'function' ? p.getTotalLength() : 200;
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      }
      gsap.to(paths, { strokeDashoffset: 0, duration: 0.55, stagger: 0.07, ease: 'power2.out' });
    }, svg);

    return () => ctx.revert();
  }, [svgRef, triggerKey, reduced]);
}
