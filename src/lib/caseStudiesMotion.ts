import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function initCaseStudiesMotion(root: HTMLElement): () => void {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const media = gsap.matchMedia();
  let lenis: Lenis | undefined;
  let rafTick: ((time: number) => void) | undefined;

  if (!reducedMotion && typeof window !== 'undefined') {
    lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.on('scroll', ScrollTrigger.update);
    rafTick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);
  }

  const ctx = gsap.context(() => {
    const titleEl = root.querySelector<HTMLElement>('.cs-headline');
    const cols = root.querySelectorAll<HTMLElement>('.cs-col');

    if (!reducedMotion && titleEl) {
      gsap.fromTo(
        titleEl,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', clearProps: 'transform,opacity' },
      );
    }

    if (!reducedMotion && cols.length) {
      gsap.fromTo(
        cols,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      );
    }
  }, root);

  media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    const stage = root.querySelector<HTMLElement>('#case-studies-stage');
    const viewport = root.querySelector<HTMLElement>('.cs-viewport');
    const track = root.querySelector<HTMLElement>('.cs-columns-track');
    const mountainBack = root.querySelector<HTMLElement>('.cs-mountains-back');
    const mountainFront = root.querySelector<HTMLElement>('.cs-mountains-front');
    const progressFill = root.querySelector<HTMLElement>('.cs-progress-fill');
    const rangeEl = root.querySelector<HTMLElement>('[data-cs-active-index]');
    const colEls = Array.from(root.querySelectorAll<HTMLElement>('.cs-col'));

    if (!stage || !viewport || !track) return undefined;

    const getTravelDistance = () =>
      Math.max(0, track.scrollWidth - viewport.clientWidth);

    const getPinDistance = () =>
      Math.max(900, getTravelDistance() + window.innerHeight * 0.25);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: stage,
        start: 'top top',
        end: () => `+=${getPinDistance()}`,
        pin: stage,
        pinSpacing: true,
        scrub: 0.65,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (progressFill) {
            progressFill.style.transform = `scaleX(${Math.max(0.08, p).toFixed(4)})`;
          }
          if (rangeEl && colEls.length > 0) {
            const idx = Math.min(colEls.length, Math.max(1, Math.round(1 + p * (colEls.length - 1))));
            rangeEl.textContent = String(idx).padStart(2, '0');
          }
        },
      },
    });

    tl.to(
      track,
      {
        x: () => -getTravelDistance(),
        ease: 'none',
        duration: 1,
      },
      0,
    );

    if (mountainBack) {
      tl.to(
        mountainBack,
        {
          x: () => -Math.round(getTravelDistance() * 0.72),
          ease: 'none',
          duration: 1,
        },
        0,
      );
    }

    if (mountainFront) {
      tl.to(
        mountainFront,
        {
          x: () => -Math.round(getTravelDistance() * 0.94),
          ease: 'none',
          duration: 1,
        },
        0,
      );
    }

    const onFocusIn = (event: FocusEvent) => {
      const col = (event.target as Element | null)?.closest<HTMLElement>('.cs-col');
      if (!col || !tl.scrollTrigger || !lenis || colEls.length <= 1) return;
      const idx = colEls.indexOf(col);
      if (idx < 0) return;
      const st = tl.scrollTrigger;
      const ratio = idx / (colEls.length - 1);
      lenis.scrollTo(st.start + (st.end - st.start) * ratio, { duration: 0.65 });
    };
    track.addEventListener('focusin', onFocusIn);

    return () => {
      track.removeEventListener('focusin', onFocusIn);
      tl.kill();
    };
  });

  ScrollTrigger.refresh();

  return () => {
    media.revert();
    ctx.revert();
    if (rafTick) gsap.ticker.remove(rafTick);
    lenis?.destroy();
  };
}
