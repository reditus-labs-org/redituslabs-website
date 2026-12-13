import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS } from '../../data/landingData';
import { ArrowIcon } from '../common/ArrowIcon';
import { BrandMark } from '../common/BrandMark';

interface HeaderProps {
  activeRoute?: string;
}

export function Header({ activeRoute }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const handleMediaChange = () => {
      if (desktopQuery.matches) setMenuOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const handlePointerDown = (event: MouseEvent) => {
      if (headerRef.current && event.target instanceof Node && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    desktopQuery.addEventListener('change', handleMediaChange);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handlePointerDown);

    return () => {
      desktopQuery.removeEventListener('change', handleMediaChange);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="site-header">
      <a href="#home" aria-label="Redituslabs home" className="brand" onClick={() => setMenuOpen(false)}>
        <BrandMark />
      </a>
      <button
        ref={toggleRef}
        id="menu-toggle"
        type="button"
        className="menu-toggle"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        aria-controls="main-nav"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        Menu <span aria-hidden="true">{menuOpen ? '×' : '+'}</span>
      </button>
      <nav id="main-nav" aria-label="Main navigation" className={menuOpen ? 'is-open' : undefined}>
        {NAV_ITEMS.map((item) => {
          const isActive = Boolean(activeRoute && item.href === activeRoute);
          return (
            <a
              key={item.href}
              href={item.href}
              data-nav-link=""
              className={isActive ? 'is-active' : undefined}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
      <a className="button header-cta" href="#contact" onClick={() => setMenuOpen(false)}>
        Let’s talk <ArrowIcon />
      </a>
    </header>
  );
}
