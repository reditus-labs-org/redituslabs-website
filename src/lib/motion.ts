import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import Lenis from 'lenis';

/** Editorial motion: preserve the composition, lead the eye, then get out of the way. */
export function initMotion(root: HTMLElement = document.body): () => void {
  gsap.registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin);
  const abort = new AbortController();
  const { signal } = abort;
  const media = gsap.matchMedia();
  const ownedTabIndexes = new Set<HTMLElement>();
  let lenis: Lenis | undefined;

  // Listen on document so portal-rendered navigation menus still drive pin-aware Lenis scrolling.
  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!anchor || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const hash = anchor.getAttribute('href');
    if (!hash || hash === '#' || hash.startsWith('#/')) return;
    let id: string;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }
    const target = document.getElementById(id);
    if (!target || !root.contains(target)) return;
    if (!target.hasAttribute('tabindex')) {
      target.setAttribute('tabindex', '-1');
      ownedTabIndexes.add(target);
    }
    if (!lenis) return;
    event.preventDefault();
    if (window.location.hash !== hash) history.pushState(null, '', hash);
    // A pinned element's live rectangle no longer identifies its document start.
    const pin = ScrollTrigger.getAll().find(
      (trigger) =>
        trigger.pin === target ||
        (trigger.pin instanceof Node && target.contains(trigger.pin)),
    );
    lenis.scrollTo(pin ? Math.max(0, pin.start) : target, {
      offset: pin ? 0 : -12,
      duration: 1.15,
      onComplete: () => {
        if (!signal.aborted) target.focus({ preventScroll: true });
      },
    });
  }, { signal });

  media.add('(prefers-reduced-motion: no-preference)', () => {
    const smooth = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      syncTouch: false,
      prevent: (node) => Boolean(node.closest('dialog, [data-native-scroll]')),
    });
    lenis = smooth;
    smooth.on('scroll', ScrollTrigger.update);
    const tick = (seconds: number) => {
      if (!document.hidden) smooth.raf(seconds * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const textSplits: SplitText[] = [];
    {
      const heroHeading = root.querySelector<HTMLElement>('#hero-heading');
      if (heroHeading) {
        textSplits.push(
          SplitText.create(heroHeading, {
            type: 'lines',
            mask: 'lines',
            autoSplit: true,
            aria: 'auto',
            onSplit: (split) => {
              gsap.set(split.masks, { paddingBottom: '0.12em', marginBottom: '-0.12em' });
              return gsap.from(split.lines, {
                yPercent: 112,
                rotation: 1.5,
                transformOrigin: 'left bottom',
                duration: 1.15,
                stagger: 0.12,
                ease: 'power4.out',
                clearProps: 'transform',
              });
            },
          }),
        );
        gsap.from(root.querySelectorAll('.hero-copy > p, .hero-copy > .text-link'), {
          y: 22,
          opacity: 0,
          duration: 0.85,
          delay: 0.35,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }
      root.querySelectorAll<HTMLElement>('[data-reveal], .reveal').forEach((element, index) => {
        if (element.classList.contains('hero-copy')) return;
        const initial = element.closest('#home') !== null;
        gsap.from(element, {
          y: initial ? 24 : 20,
          opacity: 0,
          duration: initial ? 0.9 : 0.7,
          delay: initial ? Math.min(index * 0.07, 0.28) : 0,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          ...(initial ? {} : { scrollTrigger: { trigger: element, start: 'top 94%', once: true } }),
        });
      });
    }

    let clearServicesSkew: (() => void) | undefined;
    const services = root.querySelector<HTMLElement>('#services');
    const servicesStage = services?.querySelector<HTMLElement>('[data-services-stage]');
    const servicesViewport = services?.querySelector<HTMLElement>('[data-services-viewport]');
    const servicesTrack = services?.querySelector<HTMLElement>('[data-services-track]');
    const serviceCards = servicesTrack
      ? [...servicesTrack.querySelectorAll<HTMLElement>('[data-service-card]')]
      : [];
    const servicesCounter = services?.querySelector<HTMLElement>('[data-services-counter]');
    const servicesStatus = services?.querySelector<HTMLElement>('[data-services-status]');
    const servicesProgressBar = services?.querySelector<HTMLElement>('[data-services-progress]');
    const servicesLocal = new AbortController();

    if (services && servicesStage && servicesViewport && servicesTrack && serviceCards.length > 0) {
      const cardShells = [...servicesTrack.querySelectorAll<HTMLElement>('.service-card-shell')];
      const getHorizontalDistance = () =>
        Math.max(0, servicesTrack.scrollWidth - servicesViewport.clientWidth);
      const getPinDistance = () =>
        Math.max(Math.round(window.innerHeight * 1.15), Math.round(getHorizontalDistance() * 1.15));

      let activeCardIndex = -1;
      const totalCardsLabel = String(serviceCards.length).padStart(2, '0');
      const setSkew = cardShells.map((shell) =>
        gsap.quickTo(shell, 'skewX', { duration: 0.45, ease: 'power3.out' }),
      );
      let skewResetCall: gsap.core.Tween | undefined;
      let skewActive = false;

      clearServicesSkew = () => {
        skewResetCall?.kill();
        setSkew.forEach((fn) => fn(0));
        skewActive = false;
      };

      const horizontalTween = gsap.to(servicesTrack, {
        x: () => -getHorizontalDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: servicesStage,
          start: 'top top',
          end: () => `+=${getPinDistance()}`,
          pin: servicesStage,
          pinSpacing: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 2,
          onUpdate: (self) => {
            const progress = self.progress;
            if (servicesProgressBar) {
              servicesProgressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
            }
            const nextIndex = Math.min(
              serviceCards.length - 1,
              Math.floor(progress * (serviceCards.length - 0.001)),
            );
            if (nextIndex !== activeCardIndex) {
              activeCardIndex = nextIndex;
              serviceCards.forEach((card, idx) => {
                card.classList.toggle('is-active', idx === nextIndex);
              });
              if (servicesCounter) {
                servicesCounter.textContent = `${String(nextIndex + 1).padStart(2, '0')} / ${totalCardsLabel}`;
              }
            }
            if (servicesStatus) {
              servicesStatus.textContent =
                progress > 0.94 ? 'Releasing to Process ↓' : 'Scroll horizontally →';
            }

            const skew = gsap.utils.clamp(-1.35, 1.35, self.getVelocity() / 1200);
            if (Math.abs(skew) > 0.03) {
              skewActive = true;
              setSkew.forEach((fn) => fn(skew));
              skewResetCall?.kill();
              skewResetCall = gsap.delayedCall(0.14, () => {
                skewActive = false;
                setSkew.forEach((fn) => fn(0));
              });
            } else if (skewActive) {
              skewActive = false;
              setSkew.forEach((fn) => fn(0));
            }
          },
          onLeave: clearServicesSkew,
          onLeaveBack: clearServicesSkew,
        },
      });

      serviceCards.forEach((card, index) => {
        const art = card.querySelector<HTMLElement>('.service-art, .research-art');
        if (art) {
          gsap.fromTo(
            art,
            { xPercent: -7, scale: 1.06 },
            {
              xPercent: 7,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                containerAnimation: horizontalTween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            },
          );
        }
        if (index >= 2) {
          const shell = card.querySelector<HTMLElement>('.service-card-shell');
          if (shell) {
            gsap.fromTo(
              shell,
              { scale: 0.96, opacity: 0.72 },
              {
                scale: 1,
                opacity: 1,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: card,
                  containerAnimation: horizontalTween,
                  start: 'left 96%',
                  end: 'left 68%',
                  scrub: true,
                },
              },
            );
          }
        }
      });

      const handleFocusCard = (event: FocusEvent) => {
        const card = (event.target as Element | null)?.closest<HTMLElement>('[data-service-card]');
        if (!card || !horizontalTween.scrollTrigger || !lenis) return;
        const idx = serviceCards.indexOf(card);
        if (idx < 0 || serviceCards.length <= 1) return;
        const st = horizontalTween.scrollTrigger;
        const ratio = idx / (serviceCards.length - 1);
        const targetScroll = st.start + (st.end - st.start) * ratio;
        lenis.scrollTo(targetScroll, { duration: 0.65 });
      };
      servicesTrack.addEventListener('focusin', handleFocusCard, {
        signal: servicesLocal.signal,
      });
    }

    return () => {
      servicesLocal.abort();
      clearServicesSkew?.();
      textSplits.forEach((split) => {
        split.kill();
        split.revert();
      });
      gsap.ticker.remove(tick);
      smooth.destroy();
      lenis = undefined;
    };
  }, root);

  media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    const addedProgress: HTMLElement[] = [];
    let heroProgress = 0;
    const hero = root.querySelector<HTMLElement>('#home');
    const heroStage = root.querySelector<HTMLElement>('.hero-stage') ?? hero;
    if (hero && heroStage) {
      const canPin = heroStage.offsetHeight <= window.innerHeight + 2;
      const camera = gsap.timeline({
        scrollTrigger: {
          trigger: heroStage,
          start: 'top top',
          end: canPin ? () => `+=${Math.round(window.innerHeight * 0.65)}` : 'bottom top',
          pin: canPin,
          pinSpacing: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 3,
        },
      });
      const layers: Array<[string, number, number]> = [
        ['.hero-sun', -15, 1.015],
        ['.mountain-back', -25, 1.025],
        ['.mountain-summit', -60, 1.04],
        ['.mountain-front', -120, 1.065],
      ];
      camera.eventCallback('onUpdate', () => {
        heroProgress = camera.progress();
      });
      layers.forEach(([selector, y, scale]) => {
        const layer = hero.querySelector(selector);
        if (layer) camera.to(layer, { y, scale, transformOrigin: '55% 65%', duration: 1, ease: 'none' }, 0);
      });
    }

    const aboutArt = root.querySelector<HTMLElement>('.about-art');
    if (aboutArt) {
      const pieces = aboutArt.querySelectorAll<HTMLElement>('[class*="collage-piece"]');
      const assembly = gsap.timeline({
        scrollTrigger: {
          trigger: aboutArt,
          start: 'top 88%',
          end: 'center 57%',
          scrub: 0.65,
        },
      });
      pieces.forEach((piece, index) => {
        assembly.from(
          piece,
          {
            x: index % 2 === 0 ? -24 : 26,
            y: index % 3 === 0 ? 26 : -18,
            rotation: index % 2 === 0 ? -3 : 2.5,
            scale: 0.98,
            transformOrigin: 'center center',
            duration: 1,
            ease: 'power2.out',
          },
          index * 0.1,
        );
      });
    }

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

    const process = root.querySelector<HTMLElement>('#process');
    const processStage = root.querySelector<HTMLElement>('.process-stage') ?? process;
    const steps = process ? [...process.querySelectorAll<HTMLElement>('.process-step')] : [];
    if (process && processStage) {
      const canPin = processStage.offsetHeight <= window.innerHeight + 2;
      let currentStep = -1;
      const journey = gsap.timeline({
        scrollTrigger: {
          trigger: processStage,
          start: canPin ? 'top top' : 'top 48%',
          end: canPin ? () => `+=${Math.round(window.innerHeight * 1.15)}` : 'bottom 58%',
          pin: canPin,
          pinSpacing: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          onUpdate: (self) => {
            const next = Math.min(steps.length - 1, Math.floor(self.progress * steps.length));
            if (next === currentStep) return;
            currentStep = next;
            steps.forEach((step, index) => {
              step.classList.toggle('is-current', index === next);
              if (index === next) step.setAttribute('aria-current', 'step');
              else step.removeAttribute('aria-current');
            });
            processStage.dataset.activeStage = String(next + 1);
          },
        },
      });
      const path = process.querySelector<SVGPathElement>('#journey-path');
      const marker = process.querySelector<SVGElement>('.journey-marker');
      if (path && marker) {
        const length = path.getTotalLength();
        if (length > 0) {
          journey.fromTo(
            path,
            { strokeDasharray: length, strokeDashoffset: length },
            {
              strokeDashoffset: 0,
              duration: 4,
              ease: 'none',
            },
            0,
          );
          journey.to(
            marker,
            {
              motionPath: { path, align: path, alignOrigin: [0.5, 0.5], autoRotate: false, start: 0, end: 1 },
              duration: 4,
              ease: 'none',
            },
            0,
          );
        }
      }
      const road = process.querySelector<HTMLElement>('.road-scene');
      if (road)
        journey.fromTo(
          road,
          { scale: 1.025, y: 18 },
          {
            scale: 1,
            y: -12,
            duration: 4,
            transformOrigin: 'center center',
            ease: 'none',
          },
          0,
        );
      steps.forEach((step, index) => {
        const track = step.querySelector<HTMLElement>('.step-track i');
        if (track) {
          const progress = document.createElement('span');
          progress.setAttribute('aria-hidden', 'true');
          progress.style.cssText =
            'position:absolute;inset:-1px 0;height:2px;background:#ff581b;transform:scaleX(0);transform-origin:left center;pointer-events:none';
          track.append(progress);
          addedProgress.push(progress);
          journey.to(progress, { scaleX: 1, duration: 1, ease: 'none' }, index);
        }
        journey.to(
          step.querySelectorAll('h3, .step-track .mono'),
          {
            color: '#d44b1c',
            duration: 0.3,
          },
          index + 0.3,
        );
      });
    }

    root.querySelectorAll<HTMLElement>('.contact-mountain').forEach((mountain, index) => {
      gsap.from(mountain, {
        y: 26 + index * 18,
        scale: 1.03,
        transformOrigin: 'center bottom',
        ease: 'power2.out',
        scrollTrigger: { trigger: '#contact', start: 'top 90%', end: 'center 55%', scrub: 0.65 },
      });
    });

    const local = new AbortController();
    const canvas = root.querySelector<HTMLCanvasElement>('#hero-webgl');
    let disposeScene: (() => void) | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        void import('./heroWebgl')
          .then(async ({ initHeroWebGL }) => {
            if (local.signal.aborted || !canvas) return;
            const dispose = await initHeroWebGL(canvas, local.signal, () => heroProgress);
            if (local.signal.aborted) dispose();
            else disposeScene = dispose;
          })
          .catch(() => {
            if (canvas) canvas.hidden = true;
          });
      },
      { rootMargin: '120px' },
    );
    if (canvas) observer.observe(canvas);
    return () => {
      local.abort();
      observer.disconnect();
      disposeScene?.();
      addedProgress.forEach((element) => element.remove());
      steps.forEach((step) => {
        step.classList.remove('is-current');
        step.removeAttribute('aria-current');
      });
      if (processStage) delete processStage.dataset.activeStage;
    };
  }, root);

  const links = [...root.querySelectorAll<HTMLAnchorElement>('nav a[href^="#"]')];
  const currentSections = new Map<string, number>();
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => currentSections.set(entry.target.id, entry.intersectionRatio));
      const activeId = [...currentSections].sort((a, b) => b[1] - a[1])[0]?.[0];
      links.forEach((link) => {
        const active = link.getAttribute('href') === `#${activeId}`;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    },
    { rootMargin: '-10% 0px -40% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
  );
  root.querySelectorAll('section[id]').forEach((section) => sectionObserver.observe(section));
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
    sectionObserver.disconnect();
    ownedTabIndexes.forEach((element) => element.removeAttribute('tabindex'));
    links.forEach((link) => {
      link.classList.remove('is-active');
      link.removeAttribute('aria-current');
    });
  };
}
