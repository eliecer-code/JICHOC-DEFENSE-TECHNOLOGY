import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import type { MotionIdentity } from '../content/types';

gsap.registerPlugin(Flip);

export { gsap, Flip };

/**
 * 9 identidades de movimiento diferenciadas (una por lámina).
 * Respeta la regla de Emil Kowalski:
 * - Nunca iniciar en scale(0) (mínimo 0.96).
 * - Los saltos directos por teclado usan instant = true (0 ms).
 * - Respeta prefers-reduced-motion: reduce.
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

      switch (identity) {
        case 'hero-reveal': {
          if (leads.length) {
            gsap.fromTo(
              leads,
              { opacity: 0, y: 20, clipPath: 'inset(0 0 100% 0)' },
              { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)', duration: 0.56, ease: 'power3.out', clearProps: 'clipPath,transform' },
            );
          }
          if (supports.length) {
            gsap.fromTo(
              supports,
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.42, delay: 0.14, ease: 'power3.out', clearProps: 'transform' },
            );
          }
          break;
        }

        case 'portfolio-converge': {
          if (leads.length) {
            gsap.fromTo(leads, { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.36, ease: 'power3.out', clearProps: 'transform' });
          }
          if (supports.length) {
            gsap.fromTo(
              supports,
              { opacity: 0, y: 16, scale: 0.97 },
              { opacity: 1, y: 0, scale: 1, duration: 0.42, delay: 0.06, stagger: 0.07, ease: 'power3.out', clearProps: 'transform' },
            );
          }
          break;
        }

        case 'core-radiate': {
          if (leads.length) {
            gsap.fromTo(
              leads,
              { opacity: 0, scale: 0.97, filter: 'blur(4px)' },
              { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.44, ease: 'power3.out', clearProps: 'filter,transform' },
            );
          }
          if (supports.length) {
            gsap.fromTo(
              supports,
              { opacity: 0, y: 12 },
              { opacity: 1, y: 0, duration: 0.34, delay: 0.08, stagger: 0.045, ease: 'power3.out', clearProps: 'transform' },
            );
          }
          break;
        }

        case 'shield-map-sync': {
          if (leads.length) {
            gsap.fromTo(leads, { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.36, ease: 'power3.out', clearProps: 'transform' });
          }
          if (supports.length) {
            gsap.fromTo(
              supports,
              { opacity: 0, x: -10 },
              { opacity: 1, x: 0, duration: 0.38, delay: 0.06, ease: 'power3.out', clearProps: 'transform' },
            );
          }
          if (visuals.length) {
            gsap.fromTo(
              visuals,
              { opacity: 0, scale: 0.97 },
              { opacity: 1, scale: 1, duration: 0.48, delay: 0.04, ease: 'power3.out', clearProps: 'transform' },
            );
          }
          break;
        }

        case 'terrain-ascend': {
          if (leads.length) {
            gsap.fromTo(leads, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.38, ease: 'power3.out', clearProps: 'transform' });
          }
          if (supports.length) {
            gsap.fromTo(
              supports,
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.32, delay: 0.08, stagger: 0.04, ease: 'power3.out', clearProps: 'transform' },
            );
          }
          break;
        }

        case 'stage-morph': {
          if (leads.length) {
            gsap.fromTo(
              leads,
              { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
              { opacity: 1, clipPath: 'inset(0 0% 0 0)', duration: 0.44, ease: 'power3.out', clearProps: 'clipPath' },
            );
          }
          if (supports.length) {
            gsap.fromTo(
              supports,
              { opacity: 0, scale: 0.96 },
              { opacity: 1, scale: 1, duration: 0.34, delay: 0.06, ease: 'power3.out', clearProps: 'transform' },
            );
          }
          break;
        }

        case 'cycle-orchestrate': {
          if (leads.length) {
            gsap.fromTo(leads, { opacity: 0, x: 14 }, { opacity: 1, x: 0, duration: 0.36, ease: 'power3.out', clearProps: 'transform' });
          }
          if (supports.length) {
            gsap.fromTo(
              supports,
              { opacity: 0, y: 12 },
              { opacity: 1, y: 0, duration: 0.36, delay: 0.05, stagger: 0.04, ease: 'power3.out', clearProps: 'transform' },
            );
          }
          if (visuals.length) {
            gsap.fromTo(
              visuals,
              { opacity: 0, scale: 0.97 },
              { opacity: 1, scale: 1, duration: 0.46, ease: 'power3.out', clearProps: 'transform' },
            );
          }
          break;
        }

        case 'spacetime-unfold': {
          if (leads.length) {
            gsap.fromTo(
              leads,
              { opacity: 0, y: -10, letterSpacing: '0.02em' },
              { opacity: 1, y: 0, letterSpacing: '-0.028em', duration: 0.44, ease: 'power3.out', clearProps: 'letterSpacing,transform' },
            );
          }
          if (supports.length) {
            gsap.fromTo(
              supports,
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.34, delay: 0.08, ease: 'power3.out', clearProps: 'transform' },
            );
          }
          break;
        }

        case 'ecosystem-unite':
        case 'bridge-align':
        case 'roadmap-ascend':
        case 'closing-beacon': {
          if (leads.length) {
            gsap.fromTo(leads, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out', clearProps: 'transform' });
          }
          if (supports.length) {
            gsap.fromTo(
              supports,
              { opacity: 0, scale: 0.97 },
              { opacity: 1, scale: 1, duration: 0.42, delay: 0.05, stagger: 0.05, ease: 'power3.out', clearProps: 'transform' },
            );
          }
          if (visuals.length) {
            gsap.fromTo(
              visuals,
              { opacity: 0, scale: 0.96 },
              { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out', clearProps: 'transform' },
            );
          }
          break;
        }
      }
    }, el);

    return () => ctx.revert();
  }, [containerRef, key, identity, instant, reduced]);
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
      gsap.to(paths, { strokeDashoffset: 0, duration: 0.52, stagger: 0.06, ease: 'power2.out' });
    }, svg);

    return () => ctx.revert();
  }, [svgRef, triggerKey, reduced]);
}
