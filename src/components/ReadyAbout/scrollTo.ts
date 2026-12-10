/**
 * Quick eased scroll to an element (Ready About, Ben 2026-12-07): about 0.7 s,
 * ease-in-out cubic, landing below the 72 px nav. Reduced motion jumps
 * straight there. Focus moves to the target afterwards for keyboard users.
 */
const NAV = 72;
const DURATION = 700;

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const start = window.scrollY;
  const end = Math.max(0, el.getBoundingClientRect().top + start - NAV);
  const done = () => {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  };
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, end);
    done();
    return;
  }
  const t0 = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / DURATION);
    window.scrollTo(0, start + (end - start) * ease(t));
    if (t < 1) requestAnimationFrame(step);
    else done();
  };
  requestAnimationFrame(step);
}
