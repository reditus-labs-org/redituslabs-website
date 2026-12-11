import { NAV_ITEMS } from '../../data/landingData';
import { ArrowIcon } from '../common/ArrowIcon';
import { BrandMark } from '../common/BrandMark';

export function Header() {
  return (
    <header className="site-header">
      <a href="#home" aria-label="Redituslabs home" className="brand">
        <BrandMark idPrefix="logo" />
      </a>
      <button
        id="menu-toggle"
        className="menu-toggle"
        aria-label="Open navigation"
        aria-expanded="false"
        aria-controls="main-nav"
      >
        Menu <span aria-hidden="true">+</span>
      </button>
      <nav id="main-nav" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => (
          <a key={item.href} href={item.href} data-nav-link="">
            {item.label}
          </a>
        ))}
      </nav>
      <a className="button header-cta" href="#contact">
        Let’s talk <ArrowIcon />
      </a>
    </header>
  );
}
