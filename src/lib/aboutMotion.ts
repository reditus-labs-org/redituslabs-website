import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

/** Smooth Lenis scrolling + GSAP ScrollTrigger typography and image motions for the About Us page. */
export function initAboutMotion(root: HTMLElement): () => void {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const abort = new AbortController();
  const { signal } = abort;
  const media = gsap.matchMedia();
  let lenis: Lenis | undefined;

  document.addEventListener(
    'click',
    (event) => {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor || anchor.getAttribute('href')?.startsWith('#/')) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const id = hash.slice(1);
      const target = document.getElementById(id);
      if (!target || !root.contains(target) || !lenis) return;
      event.preventDefault();
      lenis.scrollTo(target, { duration: 1.05 });
    },
    { signal },
  );

  media.add('(prefers-reduced-motion: no-preference)', () => {
    const smooth = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      syncTouch: false,
    });
    lenis = smooth;
    smooth.on('scroll', ScrollTrigger.update);
    const tick = (seconds: number) => {
      if (!document.hidden) smooth.raf(seconds * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const splits: SplitText[] = [];

    // 1. Fullscreen About Hero image gentle parallax zoom on scroll
    const heroImg = root.querySelector<HTMLElement>('[data-about-hero-img]');
    const heroSection = root.querySelector<HTMLElement>('.about-hero-visual');
    if (heroImg && heroSection) {
      gsap.fromTo(
        heroImg,
        { scale: 1.08, yPercent: 0 },
        {
          scale: 1,
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      );
    }

    // 2. Dark editorial section: stacked ABOUT US monolith, story text & monochrome photo parallax
    const monolithLetters = root.querySelectorAll<HTMLElement>('[data-about-monolith-letter]');
    if (monolithLetters.length) {
      gsap.from(monolithLetters, {
        yPercent: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.about-editorial', start: 'top 82%', once: true },
      });
    }

    root.querySelectorAll<HTMLElement>('[data-about-fade]').forEach((el, index) => {
      gsap.from(el, {
        y: 26,
        opacity: 0,
        duration: 0.78,
        delay: Math.min(index * 0.06, 0.24),
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });

    const storyPhoto = root.querySelector<HTMLElement>('[data-about-story-photo]');
    if (storyPhoto) {
      gsap.fromTo(
        storyPhoto,
        { y: 24, scale: 1.07 },
        {
          y: -18,
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: storyPhoto, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        },
      );
    }

    const manifesto = root.querySelector<HTMLElement>('[data-about-manifesto]');
    if (manifesto) {
      splits.push(
        SplitText.create(manifesto, {
          type: 'words',
          onSplit: (split) =>
            gsap.from(split.words, {
              y: 22,
              opacity: 0,
              stagger: 0.025,
              duration: 0.7,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: { trigger: manifesto, start: 'top 86%', once: true },
            }),
        }),
      );
    }

    const metricCards = root.querySelectorAll<HTMLElement>('[data-about-metric]');
    if (metricCards.length) {
      gsap.from(metricCards, {
        y: 34,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.about-editorial-mosaic', start: 'top 85%', once: true },
      });
    }

    // 3. Purpose / Mission section reveals + eye collage reveal
    root.querySelectorAll<HTMLElement>('#mission .reveal').forEach((element, idx) => {
      gsap.from(element, {
        y: 22,
        opacity: 0,
        duration: 0.7,
        delay: Math.min(idx * 0.06, 0.2),
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: element, start: 'top 90%', once: true },
      });
    });

    root.querySelectorAll<HTMLElement>('.mission-art').forEach((art) => {
      gsap.fromTo(
        art,
        { clipPath: 'inset(0 85% 0 0)', scale: 1.08 },
        {
          clipPath: 'inset(0 0% 0 0)',
          scale: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: art, start: 'top 88%', end: 'center 58%', scrub: 0.7 },
        },
      );
    });

    // 4. Team poster grid letters and member portrait reveals + gentle parallax
    const teamLetters = root.querySelectorAll<HTMLElement>('[data-team-letter]');
    if (teamLetters.length) {
      gsap.from(teamLetters, {
        yPercent: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.about-team-grid', start: 'top 85%', once: true },
      });
    }

    root.querySelectorAll<HTMLElement>('[data-team-portrait]').forEach((img, idx) => {
      gsap.fromTo(
        img,
        { y: idx % 2 === 0 ? 18 : -14, scale: 1.06 },
        {
          y: idx % 2 === 0 ? -14 : 18,
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.about-team-grid', start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        },
      );
    });

    return () => {
      splits.forEach((split) => {
        split.kill();
        split.revert();
      });
      gsap.ticker.remove(tick);
      smooth.destroy();
      lenis = undefined;
    };
  }, root);

  const refresh = () => {
    if (signal.aborted) return;
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  };
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
  document.fonts.ready.then(refresh);
  root.addEventListener('load', refresh, { signal, capture: true });

  return () => {
    abort.abort();
    media.revert();
  };
}
