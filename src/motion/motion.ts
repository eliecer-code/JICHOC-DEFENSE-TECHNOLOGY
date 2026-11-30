import { useEffect, type RefObject } from 'react';
import { flushSync } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(ScrollTrigger, Flip);

export { gsap, ScrollTrigger, Flip };

/**
 * Coordinates interruptible mask + transform entrance animations for the active scene.
 * Keyboard jumps pass `instant = true` so presenters are never blocked by transitions.
 */
export function useSceneEntrance(
  containerRef: RefObject<HTMLElement | null>,
  key: string | number,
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

      if (leads.length) {
        gsap.fromTo(
          leads,
          { opacity: 0, y: 12, clipPath: 'inset(0 0 18% 0)' },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.44,
            ease: 'power3.out',
            clearProps: 'clipPath,transform',
          },
        );
      }

      if (supports.length) {
        gsap.fromTo(
          supports,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.36,
            delay: 0.06,
            stagger: 0.045,
            ease: 'power3.out',
            clearProps: 'transform',
          },
        );
      }

      if (visuals.length) {
        gsap.fromTo(
          visuals,
          { opacity: 0, scale: 0.97 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.48,
            delay: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
          },
        );
      }
    }, el);

    return () => ctx.revert();
  }, [containerRef, key, instant, reduced]);
}

/**
 * Executes a GSAP Flip layout transition around a synchronous React state change.
 */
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
    duration: 0.46,
    ease: 'power3.out',
    stagger: 0.03,
    absolute: false,
    simple: true,
  });
}

/**
 * Progressive stroke-dashoffset reveal for schematic SVG diagrams.
 */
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
      for (const path of paths) {
        path.style.strokeDasharray = '';
        path.style.strokeDashoffset = '';
      }
      return;
    }

    const ctx = gsap.context(() => {
      for (const path of paths) {
        const len = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 200;
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      }
      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 0.65,
        stagger: 0.075,
        ease: 'power2.out',
      });
    }, svg);

    return () => ctx.revert();
  }, [svgRef, triggerKey, reduced]);
}
