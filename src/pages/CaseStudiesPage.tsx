import { useEffect, useRef } from 'react';
import { AlpineCloudDivider } from '../components/common/AlpineCloudDivider';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { CASE_STUDIES } from '../data/caseStudiesData';
import { initCaseStudiesMotion } from '../lib/caseStudiesMotion';

const MOUNTAIN_BACK_PLATES = [
  '/assets/shared/mountain-back.webp',
  '/assets/case-studies/cs-mountain-summit.webp',
  '/assets/shared/mountain-back.webp',
];

const MOUNTAIN_FRONT_PLATES = [
  '/assets/shared/mountain-front.webp',
  '/assets/shared/mountain-back.webp',
  '/assets/shared/mountain-front.webp',
];

export function CaseStudiesPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    return initCaseStudiesMotion(root);
  }, []);

  const totalCount = CASE_STUDIES.length;
  const totalLabel = String(totalCount).padStart(2, '0');
  const plateCount = Math.max(6, Math.ceil(totalCount * 0.9));

  return (
    <div ref={rootRef} className="cs-page-wrapper">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="cs-header-wrap">
        <Header activeRoute="/case-studies" />
      </div>

      <main id="main">
        <section
          id="case-studies-stage"
          className="cs-stage"
          aria-labelledby="case-studies-heading"
        >
          <div className="cs-topbar">
            <h1 id="case-studies-heading" className="cs-headline">
              Case Studies
            </h1>

            <div className="cs-telemetry" aria-label={`Showing 1 to ${totalCount} case studies`}>
              <span data-cs-active-index="">01</span>
              <div className="cs-progress-track" aria-hidden="true">
                <div className="cs-progress-fill" />
              </div>
              <span>{totalLabel}</span>
            </div>
          </div>

          <div className="cs-viewport">
            <div className="cs-scroller-canvas">
              {/* Scrolling Swiss Editorial Columns (scalable 1 -> N) */}
              <div className="cs-columns-track" data-cs-track="">
                {CASE_STUDIES.map((study) => (
                  <article
                    key={study.slug}
                    className="cs-col"
                    data-case-number={study.number}
                  >
                    <div className="cs-col-head">
                      <span className="cs-col-pill">{study.tag}</span>
                      <a
                        href={`/case-studies/${study.slug}`}
                        className="cs-slant-arrow"
                        aria-label={`View full case study ${study.number}: ${study.title}`}
                        title={`Open Case Study #${study.number}`}
                      >
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>

                    <div className="cs-col-details">
                      <div className="cs-detail-block">
                        <h2>Challenge</h2>
                        <p>
                          <strong>{study.title}.</strong> {study.challengeBrief}
                        </p>
                      </div>

                      <div className="cs-detail-block">
                        <h2>System Built</h2>
                        <p>{study.systemBrief}</p>
                      </div>

                      <div className="cs-detail-block">
                        <h2>Outcome</h2>
                        <p>{study.outcomeBrief}</p>
                      </div>
                    </div>

                    <div className="cs-col-numeral-wrap">
                      <span className="cs-big-number" aria-hidden="true">
                        {study.number}
                      </span>
                      <div className="cs-numeral-meta">
                        <span className="cs-numeral-client">{study.client}</span>
                        <span className="cs-numeral-year">{study.year}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Parallax Horizontal Back Mountain Ridge */}
              <div className="cs-mountains-layer cs-mountains-back" aria-hidden="true">
                {Array.from({ length: plateCount }).map((_, idx) => {
                  const src = MOUNTAIN_BACK_PLATES[idx % MOUNTAIN_BACK_PLATES.length];
                  return (
                    <img
                      key={`back-${idx}`}
                      src={src}
                      alt=""
                      width={1448}
                      height={1448}
                      loading="lazy"
                      decoding="async"
                      className="cs-mountain-plate"
                      style={{
                        transform: idx % 2 === 1 ? 'scaleX(-1)' : undefined,
                      }}
                    />
                  );
                })}
              </div>

              {/* Foreground Mountain Ridge Masking Lower Portion of Giant Case Numbers */}
              <div className="cs-mountains-layer cs-mountains-front" aria-hidden="true">
                {Array.from({ length: plateCount }).map((_, idx) => {
                  const src = MOUNTAIN_FRONT_PLATES[idx % MOUNTAIN_FRONT_PLATES.length];
                  return (
                    <img
                      key={`front-${idx}`}
                      src={src}
                      alt=""
                      width={1448}
                      height={1448}
                      loading="lazy"
                      decoding="async"
                      className="cs-mountain-plate"
                      style={{
                        transform: idx % 2 === 1 ? 'scaleX(-1)' : undefined,
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <AlpineCloudDivider variant="case-studies" />
        </section>

        <div className="cs-footer-wrap">
          <Footer />
        </div>
      </main>
    </div>
  );
}
