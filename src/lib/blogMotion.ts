import gsap from 'gsap';
import Lenis from 'lenis';

export interface BlogMotionHandles {
  lenis: Lenis | null;
  destroy: () => void;
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Initializes smooth Lenis scrolling for the blog archive page and plays
 * a crisp entrance sequence on the filing cabinet stack.
 */
export function initBlogCabinetMotion(
  stageEl: HTMLElement | null,
): BlogMotionHandles {
  const reduced = prefersReducedMotion();

  let lenis: Lenis | null = null;
  let rafId = 0;

  if (!reduced && typeof window !== 'undefined') {
    lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    const tick = (time: number) => {
      lenis?.raf(time);
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
  }

  const ctx = gsap.context(() => {
    if (!stageEl || reduced) return;

    const rows = stageEl.querySelectorAll('.cabinet-row');
    const tray = stageEl.querySelector('.cabinet-tray');

    gsap.fromTo(
      rows,
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.38,
        stagger: { amount: 0.2, from: 'end' },
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      },
    );

    if (tray) {
      gsap.fromTo(
        tray,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          delay: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      );
    }
  }, stageEl ?? undefined);

  return {
    lenis,
    destroy: () => {
      ctx.revert();
      if (rafId) window.cancelAnimationFrame(rafId);
      lenis?.destroy();
    },
  };
}

/**
 * Fans out or settles the folder rows when the filing cabinet opens/closes.
 */
export function animateDrawerState(
  stackEl: HTMLElement | null,
  trayEl: HTMLElement | null,
  isOpen: boolean,
): void {
  if (!stackEl) return;
  const reduced = prefersReducedMotion();
  const rows = Array.from(stackEl.querySelectorAll<HTMLElement>('.cabinet-row'));

  gsap.killTweensOf(rows);
  if (trayEl) gsap.killTweensOf(trayEl);

  if (reduced) {
    gsap.set(rows, { y: 0 });
    if (trayEl) gsap.set(trayEl, { y: 0 });
    return;
  }

  if (isOpen) {
    // Cascade fan-out upward so later (front) folders ease forward toward the user
    const total = rows.length;
    rows.forEach((row, idx) => {
      const distanceFromFront = total - 1 - idx;
      gsap.fromTo(
        row,
        { y: distanceFromFront * 8 },
        {
          y: 0,
          duration: 0.58,
          delay: distanceFromFront * 0.015,
          ease: 'power3.out',
          clearProps: 'transform',
        },
      );
    });
    if (trayEl) {
      gsap.fromTo(
        trayEl,
        { y: -8 },
        { y: 0, duration: 0.48, ease: 'power3.out', clearProps: 'transform' },
      );
    }
  } else {
    gsap.fromTo(
      rows,
      { y: -8 },
      {
        y: 0,
        duration: 0.42,
        stagger: 0.012,
        ease: 'power2.inOut',
        clearProps: 'transform',
      },
    );
  }
}

/**
 * Pulls a blog file up out of its folder slot and presents the full article sheet.
 */
export function animateFilePullOut(
  activeTabEl: HTMLElement | null,
  readerEl: HTMLElement | null,
  cabinetFrameEl: HTMLElement | null,
  onDone?: () => void,
): void {
  const reduced = prefersReducedMotion();
  if (reduced) {
    if (readerEl) gsap.set(readerEl, { opacity: 1, y: 0, scale: 1 });
    onDone?.();
    return;
  }

  const tl = gsap.timeline({ onComplete: onDone });

  if (activeTabEl) {
    tl.to(
      activeTabEl,
      {
        y: -76,
        duration: 0.3,
        ease: 'power3.out',
      },
      0,
    );
  }

  if (cabinetFrameEl) {
    tl.to(
      cabinetFrameEl,
      {
        scale: 0.96,
        opacity: 0.28,
        duration: 0.42,
        ease: 'power3.inOut',
      },
      0.06,
    );
  }

  if (readerEl) {
    tl.fromTo(
      readerEl,
      {
        y: 120,
        scale: 0.92,
        opacity: 0,
      },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.52,
        ease: 'power3.out',
        clearProps: 'transform',
      },
      0.14,
    );
  }
}

/**
 * Smoothly slides the extracted article sheet back down into its folder slot.
 */
export function animateFilePutBack(
  activeTabEl: HTMLElement | null,
  readerEl: HTMLElement | null,
  cabinetFrameEl: HTMLElement | null,
  onDone: () => void,
): void {
  const reduced = prefersReducedMotion();
  if (reduced) {
    onDone();
    return;
  }

  const tl = gsap.timeline({
    onComplete: () => {
      if (activeTabEl) gsap.set(activeTabEl, { clearProps: 'transform' });
      if (cabinetFrameEl) gsap.set(cabinetFrameEl, { clearProps: 'transform,opacity' });
      onDone();
    },
  });

  if (readerEl) {
    tl.to(
      readerEl,
      {
        y: 110,
        scale: 0.93,
        opacity: 0,
        duration: 0.36,
        ease: 'power3.in',
      },
      0,
    );
  }

  if (cabinetFrameEl) {
    tl.to(
      cabinetFrameEl,
      {
        scale: 1,
        opacity: 1,
        duration: 0.44,
        ease: 'power3.out',
      },
      0.12,
    );
  }

  if (activeTabEl) {
    tl.to(
      activeTabEl,
      {
        y: 0,
        duration: 0.38,
        ease: 'power2.out',
      },
      0.18,
    );
  }
}
