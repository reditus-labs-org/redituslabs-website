import { AlpineCloudDivider } from '../common/AlpineCloudDivider';
import { Folio } from '../common/Folio';
import { Header } from '../layout/Header';

export function HeroSection() {
  return (
    <section id="home" className="paper hero" aria-labelledby="hero-heading">
      <Header hideOnScroll />
      <div className="hero-art" data-hero-art="" aria-hidden="true">
        <div className="hero-sun" />
        <img
          src="/assets/shared/mountain-back.webp"
          alt=""
          width={1448}
          height={1448}
          decoding="async"
          className="mountain-layer mountain-back"
        />
        <img
          src="/assets/hero/mountain-summit.webp"
          alt=""
          width={1448}
          height={1448}
          decoding="async"
          fetchPriority="high"
          className="mountain-layer mountain-summit"
        />
        <img
          src="/assets/shared/mountain-front.webp"
          alt=""
          width={1448}
          height={1448}
          decoding="async"
          fetchPriority="high"
          className="mountain-layer mountain-front"
        />
        <canvas id="hero-webgl" aria-hidden="true" />
        <AlpineCloudDivider variant="hero" />
      </div>
      <div className="hero-copy reveal">
        <h1 id="hero-heading">
          From ideas.
          <br />
          <span>To meaningful</span>
          <br />
          possibilities.
        </h1>
        <p>
          We design and engineer digital products,
          <br className="desktop-break" /> intelligent systems, and experiences
          <br className="desktop-break" /> that move ideas forward.
        </p>
        <a href="/about" className="text-link">
          Explore the lab <span aria-hidden="true">↗</span>
        </a>
      </div>
      <Folio number="01" label="Home" note="Creative engineering lab" />
    </section>
  );
}
