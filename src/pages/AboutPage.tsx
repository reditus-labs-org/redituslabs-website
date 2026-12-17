import { useEffect, useRef } from 'react';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { MissionSection } from '../components/sections/MissionSection';
import { ABOUT_EDITORIAL_CONTENT, ABOUT_HERO_IMAGE, ABOUT_TEAM_MEMBERS } from '../data/aboutPageData';
import { initAboutMotion } from '../lib/aboutMotion';

/**
 * Dedicated About Us page routed via /about with five distinct bands:
 * 1. Expanded hero image, 2. Dedicated ABOUT US editorial story & studio frame,
 * 3. Dedicated staggered bento metrics & manifesto grid with flowing contours,
 * 4. Purpose drives progress (Mission & Vision), 5. Swiss grid Team showcase.
 */
export function AboutPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    return initAboutMotion(root);
  }, []);

  const topRightMember = ABOUT_TEAM_MEMBERS.find((m) => m.placement === 'top-right')!;
  const midCenterMember = ABOUT_TEAM_MEMBERS.find((m) => m.placement === 'mid-center')!;
  const bottomLeftMember = ABOUT_TEAM_MEMBERS.find((m) => m.placement === 'bottom-left')!;
  const bottomRightMember = ABOUT_TEAM_MEMBERS.find((m) => m.placement === 'bottom-right')!;

  return (
    <div ref={rootRef} className="about-page-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="about-page-header">
        <Header activeRoute="/about" />
      </div>

      <main id="main">
        {/* Band 1: Expanded full-bleed hero image */}
        <section className="about-hero-visual" aria-label="About Reditus Labs studio showcase">
          <img
            src={ABOUT_HERO_IMAGE.src}
            alt={ABOUT_HERO_IMAGE.alt}
            width={1024}
            height={576}
            decoding="async"
            fetchPriority="high"
            className="about-hero-visual-img"
            data-about-hero-img=""
          />
        </section>

        {/* Band 2: Dedicated ABOUT US editorial story & studio frame */}
        <section className="about-editorial" aria-labelledby="about-editorial-heading">
          <div className="about-editorial-inner">
            <div className="about-editorial-top">
              <h1 id="about-editorial-heading" className="about-monolith">
                <span className="about-monolith-abo" data-about-monolith-letter="">
                  ABO
                </span>
                <span className="about-monolith-u-wrap" data-about-monolith-letter="" aria-hidden="true">
                  <svg viewBox="0 0 88 212" preserveAspectRatio="none" className="about-monolith-u-svg">
                    <path
                      d="M 8 2 H 26 V 172 C 26 188 34 196 44 196 C 54 196 62 188 62 172 V 2 H 80 V 170 C 80 198 65 212 44 212 C 23 212 8 198 8 170 Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <span className="about-monolith-t" data-about-monolith-letter="">
                  T
                </span>
                <span className="about-monolith-s" data-about-monolith-letter="">
                  S
                </span>
              </h1>

              <div className="about-story-col" data-about-fade="">
                {ABOUT_EDITORIAL_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
                <a href="#mission" className="about-readmore-btn">
                  {ABOUT_EDITORIAL_CONTENT.readMoreLabel}
                </a>
              </div>

              <div className="about-story-frame">
                <img
                  src={ABOUT_EDITORIAL_CONTENT.storyImage.src}
                  alt={ABOUT_EDITORIAL_CONTENT.storyImage.alt}
                  width={864}
                  height={1152}
                  loading="lazy"
                  decoding="async"
                  className="about-story-photo"
                  data-about-story-photo=""
                />
              </div>
            </div>
          </div>
        </section>

        {/* Band 3: Separate staggered bento metrics & manifesto grid section */}
        <section
          id="about-metrics"
          className="about-metrics-section"
          aria-label="Engineering manifesto and studio metrics"
        >
          <svg
            className="about-editorial-waves"
            viewBox="0 0 1440 420"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
              <path
                key={idx}
                d={`M -40 ${250 + idx * 14} C 320 ${130 + idx * 10}, 620 ${410 - idx * 8}, 1020 ${255 + idx * 11} S 1320 ${125 + idx * 9}, 1490 ${260 + idx * 12}`}
                fill="none"
                stroke="rgba(162, 187, 196, 0.14)"
                strokeWidth="1.2"
              />
            ))}
          </svg>

          <div className="about-metrics-inner">
            <div className="about-editorial-mosaic">
              <div className="about-manifesto" data-about-manifesto="">
                <p>
                  {ABOUT_EDITORIAL_CONTENT.manifestoLead}
                  <span className="about-accent">{ABOUT_EDITORIAL_CONTENT.manifestoHighlightOne}</span>
                  {ABOUT_EDITORIAL_CONTENT.manifestoMid}
                  <span className="about-accent">{ABOUT_EDITORIAL_CONTENT.manifestoHighlightTwo}</span>
                  {ABOUT_EDITORIAL_CONTENT.manifestoEnd}
                  <span className="about-accent">{ABOUT_EDITORIAL_CONTENT.manifestoHighlightThree}</span>
                </p>
              </div>

              {ABOUT_EDITORIAL_CONTENT.metrics.map((metric) => (
                <article
                  key={metric.index}
                  className={`about-metric-card about-metric-card--${metric.variant} about-metric-pos-${metric.index}`}
                  data-about-metric=""
                >
                  <span className="about-metric-idx mono">{metric.index}</span>
                  <div className="about-metric-bottom">
                    <span className="about-metric-label">{metric.label}</span>
                    <strong className="about-metric-value">{metric.value}</strong>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Band 3: Existing Mission & Vision ("Purpose drives progress.") */}
        <div className="about-purpose-wrapper">
          <MissionSection />
          <div className="paper about-capabilities-strip">
            <p className="mono about-capabilities-kicker">Explore practice proofs</p>
            <div className="about-capabilities-row">
              {ABOUT_EDITORIAL_CONTENT.capabilityQuickLinks.map((cap) => (
                <a key={cap.slug} href={`/about/${cap.slug}`} className="about-cap-pill">
                  <span className="mono">{cap.number}</span>
                  <span>{cap.title}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Band 4: Swiss 4x4 grid Team section */}
        <section className="paper about-team-section" aria-labelledby="about-team-heading">
          <h2 id="about-team-heading" className="sr-only">
            Our Team
          </h2>
          <p className="team-mobile-heading" aria-hidden="true">
            team
          </p>

          <div className="about-team-grid">
            {/* Row 1 */}
            <div className="team-cell team-cell--letter-t" aria-hidden="true">
              <span className="team-big-letter" data-team-letter="">
                t
              </span>
            </div>
            <div className="team-cell team-cell--letter-e" aria-hidden="true">
              <span className="team-big-letter" data-team-letter="">
                e
              </span>
            </div>
            <div className="team-cell team-cell--bio team-cell--align-top-right" data-about-fade="">
              <p className="team-name">{topRightMember.name}</p>
              <p className="team-role">{topRightMember.role}</p>
              <p className="team-handle">{topRightMember.handle}</p>
            </div>
            <div className="team-cell team-cell--photo">
              <img
                src={topRightMember.imageSrc}
                alt={`${topRightMember.name}, ${topRightMember.role}`}
                width={900}
                height={900}
                loading="lazy"
                decoding="async"
                className="team-portrait"
                data-team-portrait=""
              />
            </div>

            {/* Row 2 */}
            <div className="team-cell" aria-hidden="true" />
            <div className="team-cell" aria-hidden="true" />
            <div className="team-cell team-cell--letter-a" aria-hidden="true">
              <span className="team-big-letter" data-team-letter="">
                a
              </span>
            </div>
            <div className="team-cell team-cell--letter-m" aria-hidden="true">
              <span className="team-big-letter" data-team-letter="">
                m
              </span>
            </div>

            {/* Row 3 */}
            <div className="team-cell team-cell--bio team-cell--align-mid-left" data-about-fade="">
              <p className="team-name">{midCenterMember.name}</p>
              <p className="team-role">{midCenterMember.role}</p>
              <p className="team-handle">{midCenterMember.handle}</p>
            </div>
            <div className="team-cell team-cell--photo">
              <img
                src={midCenterMember.imageSrc}
                alt={`${midCenterMember.name}, ${midCenterMember.role}`}
                width={900}
                height={900}
                loading="lazy"
                decoding="async"
                className="team-portrait"
                data-team-portrait=""
              />
            </div>
            <div className="team-cell" aria-hidden="true" />
            <div className="team-cell team-cell--submark" aria-hidden="true">
              <span className="mono">Our crew</span>
            </div>

            {/* Row 4 */}
            <div className="team-cell team-cell--photo">
              <img
                src={bottomLeftMember.imageSrc}
                alt={`${bottomLeftMember.name}, ${bottomLeftMember.role}`}
                width={900}
                height={900}
                loading="lazy"
                decoding="async"
                className="team-portrait"
                data-team-portrait=""
              />
            </div>
            <div className="team-cell team-cell--bio team-cell--align-mid-left" data-about-fade="">
              <p className="team-name">{bottomLeftMember.name}</p>
              <p className="team-role">{bottomLeftMember.role}</p>
              <p className="team-handle">{bottomLeftMember.handle}</p>
            </div>
            <div className="team-cell team-cell--bio team-cell--align-bottom-right" data-about-fade="">
              <p className="team-name">{bottomRightMember.name}</p>
              <p className="team-role">{bottomRightMember.role}</p>
              <p className="team-handle">{bottomRightMember.handle}</p>
            </div>
            <div className="team-cell team-cell--photo">
              <img
                src={bottomRightMember.imageSrc}
                alt={`${bottomRightMember.name}, ${bottomRightMember.role}`}
                width={900}
                height={900}
                loading="lazy"
                decoding="async"
                className="team-portrait"
                data-team-portrait=""
              />
            </div>
          </div>

          <div className="about-footer-wrap">
            <Footer />
          </div>
        </section>
      </main>
    </div>
  );
}
