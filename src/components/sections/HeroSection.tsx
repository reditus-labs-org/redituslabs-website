import { ArrowIcon } from '../common/ArrowIcon';
import { Folio } from '../common/Folio';
import { Header } from '../layout/Header';

export function HeroSection() {
  return (
    <section id="home" className="paper hero" aria-labelledby="hero-heading">
      <Header />
      <div className="hero-art" data-hero-art="" aria-hidden="true">
        <div className="hero-sun" />
        <img
          src="./assets/hero/mountain-back.png"
          alt=""
          className="mountain-layer mountain-back"
        />
        <img
          src="./assets/hero/mountain-summit.png"
          alt=""
          className="mountain-layer mountain-summit"
        />
        <img
          src="./assets/hero/mountain-front.png"
          alt=""
          className="mountain-layer mountain-front"
        />
        <canvas id="hero-webgl" aria-hidden="true" />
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
        <a href="#about" className="text-link">
          Explore the lab <span aria-hidden="true">↓</span>
        </a>
      </div>
      <aside className="hero-invite reveal">
        <h2>Let’s build what’s next.</h2>
        <p>From the first question to the next iteration.</p>
        <a href="#contact" className="button">
          Start a conversation <ArrowIcon />
        </a>
      </aside>
      <Folio number="01" label="Home" note="Creative engineering lab" />
    </section>
  );
}
