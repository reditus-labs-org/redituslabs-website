import { NAV_ITEMS } from '../../data/landingData';
import { BrandMark } from '../common/BrandMark';

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <a href="#home" className="brand" aria-label="Redituslabs home">
          <BrandMark idPrefix="footer-logo" />
        </a>
        <p>Creative engineering. Real impact.</p>
      </div>
      <div className="footer-links">
        <nav aria-label="Footer navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div>
          <p>© {new Date().getFullYear()} Redituslabs</p>
          <a href="#home">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
