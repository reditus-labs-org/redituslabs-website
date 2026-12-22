"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Home } from "lucide-react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { MenuToggleIcon } from "@/components/ui/menu-toggle-icon";
import { useFocusTrap } from "@/lib/useFocusTrap";

if (typeof window !== "undefined") {
  gsap.registerPlugin(CustomEase);
}

export interface KineticNavItem {
  href: string;
  label: string;
}

export interface SterlingGateKineticNavigationProps {
  items?: KineticNavItem[];
  activeRoute?: string;
  brandSlot?: React.ReactNode;
  brandHref?: string;
  brandLabel?: string;
  ctaHref?: string;
  ctaLabel?: string;
  ctaIcon?: React.ReactNode;
  subtitle?: string;
  email?: string;
  hideOnScroll?: boolean;
}

const DEFAULT_ITEMS: KineticNavItem[] = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About us" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#/case-studies", label: "Case Studies" },
  { href: "#/blog", label: "Blog" },
  { href: "#contact", label: "Contact us" },
];

const HERO_SCROLL_HIDE_THRESHOLD_PX = 8;

/**
 * Reditus-themed GSAP kinetic navigation header with 3-stage dark-teal/orange overlay panels
 * and cursor-activated vector shapes.
 */
export function Component({
  items = DEFAULT_ITEMS,
  activeRoute,
  brandSlot,
  brandHref = "#home",
  brandLabel = "Redituslabs home",
  ctaHref,
  ctaLabel,
  ctaIcon,
  subtitle = "Creative engineering. Real impact.",
  email,
  hideOnScroll = false,
}: SterlingGateKineticNavigationProps) {
  const menuRootRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const hasMountedRef = useRef(false);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasScrolledHero, setHasScrolledHero] = useState(false);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);

  const scrollHidden = hideOnScroll && hasScrolledHero;
  const showMenuToggle = !hideOnScroll || hasScrolledHero;

  useEffect(() => {
    setPortalTarget(document.body);
  }, []);

  useEffect(() => {
    if (!hideOnScroll) {
      setHasScrolledHero(false);
      return;
    }

    const syncVisibility = () => {
      const scrolled = window.scrollY > HERO_SCROLL_HIDE_THRESHOLD_PX;
      setHasScrolledHero(scrolled);
      if (!scrolled) setIsMenuOpen(false);
    };

    syncVisibility();
    window.addEventListener("scroll", syncVisibility, { passive: true });
    return () => window.removeEventListener("scroll", syncVisibility);
  }, [hideOnScroll]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", isMenuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [isMenuOpen]);

  // Initial GSAP setup and per-link ambient vector shape hover interactions.
  useEffect(() => {
    const menuRoot = menuRootRef.current;
    if (!menuRoot) return;

    try {
      if (!gsap.parseEase("main")) {
        CustomEase.create("main", "0.65, 0.01, 0.05, 0.99");
      }
    } catch {
      // Fallback to standard ease if CustomEase fails.
    }

    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      const shapesContainer = menuRoot.querySelector(".ambient-background-shapes");
      const menuItems = menuRoot.querySelectorAll<HTMLElement>(".menu-list-item[data-shape]");

      menuItems.forEach((item) => {
        const shapeIndex = item.getAttribute("data-shape");
        const shape = shapesContainer?.querySelector<SVGElement>(`.bg-shape-${shapeIndex}`) ?? null;
        if (!shape) return;
        const shapeEls = shape.querySelectorAll<SVGElement>(".shape-element");

        const onEnter = () => {
          shapesContainer?.querySelectorAll(".bg-shape").forEach((s) => s.classList.remove("active"));
          shape.classList.add("active");
          gsap.fromTo(
            shapeEls,
            { scale: 0.6, opacity: 0, rotation: -8 },
            {
              scale: 1,
              opacity: 1,
              rotation: 0,
              duration: 0.55,
              stagger: 0.07,
              ease: "back.out(1.7)",
              overwrite: "auto",
            },
          );
        };

        const onLeave = () => {
          gsap.to(shapeEls, {
            scale: 0.85,
            opacity: 0,
            duration: 0.28,
            ease: "power2.in",
            onComplete: () => shape.classList.remove("active"),
            overwrite: "auto",
          });
        };

        item.addEventListener("mouseenter", onEnter);
        item.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          item.removeEventListener("mouseenter", onEnter);
          item.removeEventListener("mouseleave", onLeave);
        });
      });
    }, menuRoot);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [portalTarget, items.length]);

  // Menu open/close staggered timeline on portal drawer overlay.
  useEffect(() => {
    const menuRoot = menuRootRef.current;
    if (!menuRoot) return;

    const navWrap = menuRoot.querySelector<HTMLElement>(".nav-overlay-wrapper");
    const menu = menuRoot.querySelector<HTMLElement>(".menu-content");
    const overlay = menuRoot.querySelector<HTMLElement>(".overlay");
    const bgPanels = menuRoot.querySelectorAll<HTMLElement>(".backdrop-layer");
    const menuLinks = menuRoot.querySelectorAll<HTMLElement>(".nav-link");
    const fadeTargets = menuRoot.querySelectorAll<HTMLElement>("[data-menu-fade]");

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease = gsap.parseEase("main") ? "main" : "power3.out";

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      if (!isMenuOpen) {
        if (navWrap) {
          navWrap.setAttribute("data-nav", "closed");
          navWrap.style.display = "none";
        }
        return;
      }
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease, duration: reducedMotion ? 0.01 : 0.48 } });

      if (isMenuOpen) {
        navWrap?.setAttribute("data-nav", "open");
        if (navWrap) tl.set(navWrap, { display: "block" });
        if (menu) tl.set(menu, { xPercent: 0 }, "<");
        if (overlay) {
          tl.fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1, duration: reducedMotion ? 0.01 : 0.32 }, "<");
        }
        if (bgPanels.length) {
          tl.fromTo(
            bgPanels,
            { xPercent: 101 },
            { xPercent: 0, stagger: reducedMotion ? 0 : 0.075, duration: reducedMotion ? 0.01 : 0.42 },
            "<",
          );
        }
        if (menuLinks.length) {
          tl.fromTo(
            menuLinks,
            { yPercent: reducedMotion ? 0 : 90, rotate: reducedMotion ? 0 : 4, autoAlpha: 0 },
            {
              yPercent: 0,
              rotate: 0,
              autoAlpha: 1,
              stagger: reducedMotion ? 0 : 0.04,
              duration: reducedMotion ? 0.01 : 0.42,
              clearProps: "transform,opacity,visibility",
            },
            reducedMotion ? "<" : "<+=0.14",
          );
        }
        if (fadeTargets.length) {
          tl.fromTo(
            fadeTargets,
            { autoAlpha: 0, yPercent: reducedMotion ? 0 : 30 },
            { autoAlpha: 1, yPercent: 0, stagger: 0.04, duration: reducedMotion ? 0.01 : 0.35, clearProps: "all" },
            reducedMotion ? "<" : "<+=0.1",
          );
        }
      } else {
        navWrap?.setAttribute("data-nav", "closed");
        if (overlay) tl.to(overlay, { autoAlpha: 0, duration: reducedMotion ? 0.01 : 0.35 });
        if (menu) tl.to(menu, { xPercent: 112, duration: reducedMotion ? 0.01 : 0.45 }, "<");
        if (navWrap) tl.set(navWrap, { display: "none" });
      }
    });

    return () => ctx.revert();
  }, [isMenuOpen, portalTarget]);

  useFocusTrap(isMenuOpen, drawerRef, drawerCloseRef, toggleButtonRef);

  // Escape key closes drawer and restores focus cleanly to the header Menu button.
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  const menuToggleIcon = (
    <MenuToggleIcon open={isMenuOpen} className="menu-button-icon" duration={450} aria-hidden="true" />
  );

  const overlayContent = (
    <div ref={menuRootRef} className="fullscreen-menu-container">
      <button
        ref={toggleButtonRef}
        id="menu-toggle"
        type="button"
        className={showMenuToggle ? "floating-menu-btn is-visible" : "floating-menu-btn is-hidden"}
        aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isMenuOpen}
        aria-controls="main-nav"
        aria-hidden={!showMenuToggle || isMenuOpen || undefined}
        inert={!showMenuToggle || isMenuOpen ? true : undefined}
        onClick={toggleMenu}
      >
        <div className="icon-wrap">{menuToggleIcon}</div>
      </button>

      <div data-nav={isMenuOpen ? "open" : "closed"} className="nav-overlay-wrapper">
        <button type="button" className="overlay" onClick={closeMenu} />
        <div ref={drawerRef} className="menu-content">
          <div className="menu-bg" aria-hidden="true">
            <div className="backdrop-layer first" />
            <div className="backdrop-layer second" />
            <div className="backdrop-layer" />
            <div className="ambient-background-shapes">
              {/* Shape 1: Reditus orb rings */}
              <svg className="bg-shape bg-shape-1" viewBox="0 0 400 400" fill="none">
                <circle className="shape-element" cx="95" cy="120" r="44" fill="rgba(255, 88, 27, 0.22)" />
                <circle className="shape-element" cx="290" cy="95" r="68" fill="rgba(0, 84, 102, 0.36)" />
                <circle className="shape-element" cx="215" cy="285" r="88" stroke="rgba(245, 241, 229, 0.14)" strokeWidth="2" />
                <circle className="shape-element" cx="330" cy="275" r="26" fill="rgba(255, 88, 27, 0.18)" />
              </svg>
              {/* Shape 2: Mountain ridge wave arcs */}
              <svg className="bg-shape bg-shape-2" viewBox="0 0 400 400" fill="none">
                <path
                  className="shape-element"
                  d="M0 210 Q100 100, 200 205 T 400 200"
                  stroke="rgba(255, 88, 27, 0.2)"
                  strokeWidth="52"
                />
                <path
                  className="shape-element"
                  d="M0 285 Q110 185, 220 285 T 400 280"
                  stroke="rgba(162, 187, 196, 0.18)"
                  strokeWidth="36"
                />
              </svg>
              {/* Shape 3: Precision grid dots */}
              <svg className="bg-shape bg-shape-3" viewBox="0 0 400 400" fill="none">
                <circle className="shape-element" cx="60" cy="60" r="7" fill="rgba(245, 241, 229, 0.22)" />
                <circle className="shape-element" cx="160" cy="60" r="7" fill="rgba(162, 187, 196, 0.28)" />
                <circle className="shape-element" cx="260" cy="60" r="7" fill="rgba(255, 88, 27, 0.35)" />
                <circle className="shape-element" cx="350" cy="60" r="7" fill="rgba(245, 241, 229, 0.22)" />
                <circle className="shape-element" cx="110" cy="160" r="11" fill="rgba(0, 84, 102, 0.5)" />
                <circle className="shape-element" cx="210" cy="160" r="11" fill="rgba(255, 88, 27, 0.3)" />
                <circle className="shape-element" cx="310" cy="160" r="11" fill="rgba(162, 187, 196, 0.28)" />
                <circle className="shape-element" cx="60" cy="260" r="9" fill="rgba(255, 88, 27, 0.28)" />
                <circle className="shape-element" cx="160" cy="260" r="9" fill="rgba(245, 241, 229, 0.2)" />
                <circle className="shape-element" cx="260" cy="260" r="9" fill="rgba(0, 84, 102, 0.5)" />
                <circle className="shape-element" cx="350" cy="260" r="9" fill="rgba(162, 187, 196, 0.25)" />
              </svg>
              {/* Shape 4: Organic editorial contours */}
              <svg className="bg-shape bg-shape-4" viewBox="0 0 400 400" fill="none">
                <path
                  className="shape-element"
                  d="M95 110 Q155 55, 210 110 Q260 165, 205 215 Q150 265, 95 210 Q45 160, 95 110"
                  fill="rgba(0, 84, 102, 0.32)"
                />
                <path
                  className="shape-element"
                  d="M235 205 Q295 155, 345 205 Q395 255, 345 305 Q295 355, 240 305 Q190 255, 235 205"
                  fill="rgba(255, 88, 27, 0.16)"
                />
              </svg>
              {/* Shape 5: Directional vectors */}
              <svg className="bg-shape bg-shape-5" viewBox="0 0 400 400" fill="none">
                <line className="shape-element" x1="0" y1="110" x2="290" y2="400" stroke="rgba(255, 88, 27, 0.2)" strokeWidth="28" />
                <line className="shape-element" x1="110" y1="0" x2="400" y2="290" stroke="rgba(162, 187, 196, 0.18)" strokeWidth="22" />
                <line className="shape-element" x1="210" y1="0" x2="400" y2="190" stroke="rgba(245, 241, 229, 0.14)" strokeWidth="16" />
              </svg>
            </div>
          </div>

          <div className="menu-content-wrapper">
            <div className="menu-drawer-topbar">
              <span className="menu-drawer-kicker mono">Navigation</span>
              <button
                ref={drawerCloseRef}
                type="button"
                className="floating-menu-btn floating-menu-btn--drawer is-visible"
                onClick={closeMenu}
                aria-label="Close navigation"
              >
                <div className="icon-wrap">{menuToggleIcon}</div>
              </button>
            </div>

            <nav id="main-nav" aria-label="Main navigation" className={isMenuOpen ? "is-open" : undefined}>
              <ul className="menu-list">
                {items.map((item, idx) => {
                  const isActive = Boolean(activeRoute && item.href === activeRoute);
                  const shapeIdx = (idx % 5) + 1;
                  return (
                    <li key={item.href} className="menu-list-item" data-shape={String(shapeIdx)}>
                      <a
                        href={item.href}
                        data-nav-link=""
                        className={isActive ? "nav-link is-active" : "nav-link"}
                        aria-current={isActive ? "page" : undefined}
                        onClick={closeMenu}
                      >
                        <span className="nav-link-index mono">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="nav-link-text">
                          {(item.href === "/" || item.href === "#home") && (
                            <Home className="nav-link-home-icon" strokeWidth={1.75} aria-hidden="true" />
                          )}
                          {item.label}
                        </span>
                        <span className="nav-link-hover-bg" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="menu-drawer-footer" data-menu-fade>
              <p className="menu-drawer-tagline">{subtitle}</p>
              {email && (
                <a href={`mailto:${email}`} className="menu-drawer-email" onClick={closeMenu}>
                  {email}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="kinetic-nav-root">
      <header
        className={scrollHidden ? "site-header kinetic-header is-scroll-hidden" : "site-header kinetic-header"}
        aria-hidden={scrollHidden || undefined}
        inert={scrollHidden ? true : undefined}
      >
        <a href={brandHref} aria-label={brandLabel} className="brand nav-logo-row" onClick={closeMenu}>
          {brandSlot ?? <span className="brand-word">Reditus<span>labs</span></span>}
        </a>

        {ctaHref && ctaLabel && (
          <div className="nav-row__right">
            <a className="button header-cta" href={ctaHref} onClick={closeMenu}>
              {ctaLabel} {ctaIcon}
            </a>
          </div>
        )}
      </header>

      {portalTarget ? createPortal(overlayContent, portalTarget) : overlayContent}
    </div>
  );
}

export { Component as SterlingGateKineticNavigation };
export default Component;
