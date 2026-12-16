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
    const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]');
    if (!anchor || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const rawHref = anchor.getAttribute('href');
    if (!rawHref) return;
    if (rawHref.startsWith('/#') && window.location.pathname !== '/') return;
    const hash = rawHref.startsWith('/#') ? rawHref.slice(1) : rawHref;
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

    let servicesSt: ScrollTrigger | undefined;
    const services = root.querySelector<HTMLElement>('#services');
    const servicesStage = services?.querySelector<HTMLElement>('[data-services-stage]');
    const servicesViewport = services?.querySelector<HTMLElement>('[data-services-viewport]');
    const servicesTrack = services?.querySelector<HTMLElement>('[data-services-track]');
    const serviceCards = servicesTrack
      ? [...servicesTrack.querySelectorAll<HTMLElement>('[data-service-card]')]
      : [];
    const servicesHeadline = services?.querySelector<HTMLElement>('[data-services-headline]');
    const servicesDisplayLines = servicesHeadline
      ? [...servicesHeadline.querySelectorAll<HTMLElement>('.services-display-line')]
      : [];
    const servicesLocal = new AbortController();

    if (services && servicesStage && servicesViewport && servicesTrack && serviceCards.length > 0) {
      // 1. Floating artwork preview: cursor-tracking on desktop hover + tap/active reveal on touch/mobile
      serviceCards.forEach((card) => {
        const preview = card.querySelector<HTMLElement>('.service-hover-preview');
        if (!preview) return;
        const quickX = gsap.quickTo(preview, 'x', { duration: 0.34, ease: 'power3.out' });
        const quickY = gsap.quickTo(preview, 'y', { duration: 0.34, ease: 'power3.out' });

        card.addEventListener(
          'pointerenter',
          (ev: PointerEvent) => {
            if (ev.pointerType === 'touch' || !window.matchMedia('(min-width: 1024px)').matches) return;
            gsap.to(preview, {
              autoAlpha: 1,
              scale: 1,
              rotate: -3,
              duration: 0.28,
              ease: 'back.out(1.7)',
              overwrite: 'auto',
            });
          },
          { signal: servicesLocal.signal },
        );

        card.addEventListener(
          'pointermove',
          (ev: PointerEvent) => {
            if (ev.pointerType === 'touch' || !window.matchMedia('(min-width: 1024px)').matches) return;
            const rect = card.getBoundingClientRect();
            const dx = (ev.clientX - rect.left - rect.width * 0.5) * 0.36;
            const dy = (ev.clientY - rect.top - rect.height * 0.42) * 0.22;
            quickX(gsap.utils.clamp(-72, 72, dx));
            quickY(gsap.utils.clamp(-24, 24, dy));
          },
          { signal: servicesLocal.signal },
        );

        card.addEventListener(
          'pointerleave',
          (ev: PointerEvent) => {
            if (ev.pointerType === 'touch' || !window.matchMedia('(min-width: 1024px)').matches) return;
            gsap.to(preview, {
              autoAlpha: 0,
              scale: 0.72,
              rotate: 0,
              x: 0,
              y: 0,
              duration: 0.22,
              ease: 'power2.in',
              overwrite: 'auto',
            });
          },
          { signal: servicesLocal.signal },
        );

        // Allow mobile/touch users to tap cards to expand/toggle preview
        card.addEventListener(
          'click',
          () => {
            if (window.matchMedia('(min-width: 1024px)').matches) return;
            const isOpen = card.classList.toggle('is-preview-open');
            serviceCards.forEach((other) => {
              if (other !== card) other.classList.remove('is-preview-open');
            });
            gsap.to(preview, {
              autoAlpha: isOpen ? 1 : 0,
              scale: isOpen ? 1 : 0.85,
              rotate: isOpen ? -2 : 0,
              x: 0,
              y: 0,
              duration: 0.26,
              ease: 'back.out(1.5)',
              overwrite: 'auto',
            });
          },
          { signal: servicesLocal.signal },
        );
      });

      // 2. Monumental word entrance (00:00 -> 00:01) + Full 7-Card Stack Choreography (Desktop + Mobile)
      if (servicesDisplayLines.length > 0) {
        gsap.fromTo(
          servicesDisplayLines,
          { yPercent: 108 },
          {
            yPercent: 0,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: servicesStage,
              start: 'top 85%',
              end: 'top 8%',
              scrub: 0.5,
            },
          },
        );
      }

      if (window.matchMedia('(min-width: 1024px)').matches) {
        const totalCards = serviceCards.length;
        const getGridLayout = () => {
          const vw = servicesViewport.clientWidth;
          const vh = Math.max(460, servicesViewport.clientHeight - 26);
          const halfH = vh / 2;
          const stackW = Math.min(vw * 0.335, 470);
          const stackH = Math.min(vh * 0.88, 540);
          const stackX = (vw - stackW) / 2;
          const stackY = Math.max(8, (vh - stackH) * 0.45);
          return { vw, vh, halfH, stackW, stackH, stackX, stackY };
        };

        const getNaturalSlot = (idx: number) => {
          const { vw, halfH } = getGridLayout();
          if (idx < 4) {
            const w = vw / 4;
            return { x: idx * w, y: 0, w, h: halfH };
          }
          const w = vw / 3;
          return { x: (idx - 4) * w, y: halfH, w, h: halfH };
        };

        const getStackDelta = (idx: number, extraY = 0) => {
          const { stackW, stackH, stackX, stackY } = getGridLayout();
          const slot = getNaturalSlot(idx);
          return {
            x: stackX - slot.x,
            y: stackY - slot.y + extraY,
            width: stackW,
            height: stackH,
          };
        };

        // Start all 7 cards queued below viewport cleanly aligned to the center stack slot
        serviceCards.forEach((card, idx) => {
          const d = getStackDelta(idx);
          gsap.set(card, {
            x: d.x,
            y: () => d.y + getGridLayout().vh + 160,
            width: d.width,
            height: d.height,
            borderLeft: '1px solid rgba(0, 52, 61, 0.16)',
            zIndex: idx + 1,
          });
        });

        const getPinDistance = () => Math.max(2600, Math.round(window.innerHeight * 3.8));

        const master = gsap.timeline({
          scrollTrigger: {
            trigger: servicesStage,
            start: 'top top',
            end: () => `+=${getPinDistance()}`,
            pin: servicesStage,
            pinSpacing: true,
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 2,
            onUpdate: (self) => {
              const p = self.progress;
              if (p < 0.6) {
                const deckIdx = Math.min(totalCards - 1, Math.floor((p / 0.6) * totalCards));
                serviceCards.forEach((c, i) => c.classList.toggle('is-active', i === deckIdx));
              } else {
                serviceCards.forEach((c) => c.classList.remove('is-active'));
              }
            },
          },
        });

        servicesSt = master.scrollTrigger;

        // Phase A (0.00 -> 0.56): All 7 cards rise one-by-one into center deck while prior cards tuck subtly above
        const stackWindowEnd = 0.56;
        const stepDur = stackWindowEnd / totalCards;

        serviceCards.forEach((card, idx) => {
          const startAt = idx * stepDur;
          master.to(
            card,
            {
              x: () => getStackDelta(idx, 0).x,
              y: () => getStackDelta(idx, 0).y,
              width: () => getStackDelta(idx).width,
              height: () => getStackDelta(idx).height,
              duration: stepDur * 0.92,
              ease: 'power2.out',
            },
            startAt,
          );

          // Gently tuck already-landed cards slightly higher so their index strips peek like cards in the video
          for (let prev = Math.max(0, idx - 2); prev < idx; prev++) {
            const depthBehind = idx - prev;
            master.to(
              serviceCards[prev],
              {
                y: () => getStackDelta(prev, -depthBehind * 16).y,
                backgroundColor: depthBehind === 1 ? '#f0ebdc' : '#ece6d5',
                duration: stepDur * 0.8,
                ease: 'power2.out',
              },
              startAt + stepDur * 0.15,
            );
          }
        });

        // Phase B (0.58 -> 0.80): All 7 cards simultaneously unfold from center deck into 2-row 7-card architectural grid
        serviceCards.forEach((card, idx) => {
          master.to(
            card,
            {
              x: 0,
              y: 0,
              width: () => getNaturalSlot(idx).w,
              height: () => getNaturalSlot(idx).h,
              backgroundColor: '#f5f1e5',
              duration: 0.22,
              ease: 'power3.inOut',
            },
            0.58,
          );
        });

        if (servicesHeadline) {
          master.to(
            servicesHeadline,
            { yPercent: -78, duration: 0.2, ease: 'power3.inOut' },
            0.56,
          );
        }

        // Phase C (0.80 -> 1.00): Clean pause with all 7 spread capabilities visible before unpinning to Process
        master.to({}, { duration: 0.2 }, 0.8);
      } else {
        // Mobile & Tablet (< 1024px): Pin stage & run identical stacked card rising deck (1..7) over headline
        const totalCards = serviceCards.length;
        serviceCards.forEach((card, idx) => {
          gsap.set(card, {
            xPercent: -50,
            yPercent: 128,
            zIndex: idx + 1,
          });
        });

        const getMobilePinDistance = () => Math.max(1900, Math.round(window.innerHeight * 2.6));
        const mobileMaster = gsap.timeline({
          scrollTrigger: {
            trigger: servicesStage,
            start: 'top top',
            end: () => `+=${getMobilePinDistance()}`,
            pin: servicesStage,
            pinSpacing: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 2,
            onUpdate: (self) => {
              const p = self.progress;
              const activeIdx = Math.min(totalCards - 1, Math.floor(Math.min(0.999, p / 0.86) * totalCards));
              serviceCards.forEach((c, i) => c.classList.toggle('is-active', i === activeIdx));
            },
          },
        });

        servicesSt = mobileMaster.scrollTrigger;
        const mobileStepDur = 0.84 / totalCards;
        serviceCards.forEach((card, idx) => {
          const startAt = idx * mobileStepDur;
          mobileMaster.to(
            card,
            {
              yPercent: 0,
              duration: mobileStepDur * 0.9,
              ease: 'power2.out',
            },
            startAt,
          );
          for (let prev = Math.max(0, idx - 2); prev < idx; prev++) {
            const depthBehind = idx - prev;
            mobileMaster.to(
              serviceCards[prev],
              {
                yPercent: -depthBehind * 4,
                backgroundColor: depthBehind === 1 ? '#f0ebdc' : '#ece6d5',
                duration: mobileStepDur * 0.78,
                ease: 'power2.out',
              },
              startAt + mobileStepDur * 0.15,
            );
          }
        });

        mobileMaster.to({}, { duration: 0.16 }, 0.84);
      }

      const handleFocusCard = (event: FocusEvent) => {
        const card = (event.target as Element | null)?.closest<HTMLElement>('[data-service-card]');
        if (!card || !servicesSt || !lenis) return;
        const targetScroll = servicesSt.start + (servicesSt.end - servicesSt.start) * 0.86;
        lenis.scrollTo(targetScroll, { duration: 0.65 });
      };
      servicesTrack.addEventListener('focusin', handleFocusCard, {
        signal: servicesLocal.signal,
      });
    }

    return () => {
      servicesLocal.abort();
      textSplits.forEach((split) => {
        split.kill();
        split.revert();
      });
      gsap.ticker.remove(tick);
      smooth.destroy();
      lenis = undefined;
    };
  }, root);

  media.add('(prefers-reduced-motion: no-preference)', () => {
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
