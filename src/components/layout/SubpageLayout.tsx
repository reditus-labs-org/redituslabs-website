import type { ReactNode } from 'react';
import { Footer } from './Footer';
import { Header } from './Header';

interface SubpageLayoutProps {
  activeRoute?: string;
  backHref: string;
  backLabel: string;
  children: ReactNode;
}

export function SubpageLayout({ activeRoute, backHref, backLabel, children }: SubpageLayoutProps) {
  return (
    <div>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <main id="main">
        <div className="paper subpage-shell">
          <Header activeRoute={activeRoute} />
          <div className="subpage-topbar">
            <a href={backHref} className="text-link subpage-back">
              <span aria-hidden="true">←</span> {backLabel}
            </a>
          </div>
          {children}
          <Footer />
        </div>
      </main>
    </div>
  );
}
