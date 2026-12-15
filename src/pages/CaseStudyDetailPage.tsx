import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { CASE_STUDIES } from '../data/caseStudiesData';

interface CaseStudyDetailPageProps {
  slug: string;
}

export function CaseStudyDetailPage({ slug }: CaseStudyDetailPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  const currentIdx = CASE_STUDIES.findIndex((item) => item.slug === slug);
  const study = currentIdx >= 0 ? CASE_STUDIES[currentIdx] : CASE_STUDIES[0];
  const prevStudy = currentIdx > 0 ? CASE_STUDIES[currentIdx - 1] : null;
  const nextStudy =
    currentIdx >= 0 && currentIdx < CASE_STUDIES.length - 1
      ? CASE_STUDIES[currentIdx + 1]
      : null;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-cs-reveal]',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      );
    }, root);

    return () => ctx.revert();
  }, [slug]);

  return (
    <div ref={rootRef} className="cs-detail-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header activeRoute="#/case-studies" />

      <main id="main" className="cs-detail-main">
        <div className="cs-detail-topbar" data-cs-reveal="">
          <a href="#/case-studies" className="cs-back-link">
            <span aria-hidden="true">←</span> Back to all case studies
          </a>
          <span className="cs-col-pill">
            CASE #{String(study.number).padStart(2, '0')} · {study.tag}
          </span>
        </div>

        <section className="cs-detail-hero" aria-labelledby="cs-detail-title">
          <div data-cs-reveal="">
            <div className="cs-detail-numeral" aria-hidden="true">
              {String(study.number).padStart(2, '0')}
            </div>
            <h1 id="cs-detail-title" className="cs-detail-title">
              {study.title}
            </h1>
            <p className="cs-detail-summary">{study.summary}</p>
          </div>

          <aside className="cs-detail-visual" data-cs-reveal="" aria-label="Engagement metadata">
            <div style={{ display: 'grid', gap: '8px' }}>
              <span className="mono" style={{ fontSize: '11px', color: 'var(--teal)' }}>
                CLIENT · {study.client}
              </span>
              <span className="mono" style={{ fontSize: '11px', color: 'var(--teal)' }}>
                TIMELINE · {study.timeline} ({study.year})
              </span>
            </div>
            <img src="./assets/case-studies/cs-detail-peak.webp" alt="Mountain summit illustration" width={1024} height={1024} loading="lazy" decoding="async" />
          </aside>
        </section>

        <section className="cs-detail-metrics" aria-label="Verified outcomes" data-cs-reveal="">
          {study.metrics.map((m) => (
            <div key={m.label} className="cs-detail-metric-card">
              <span className="cs-detail-metric-value">{m.value}</span>
              <span className="cs-detail-metric-label">{m.label}</span>
            </div>
          ))}
        </section>

        <section className="cs-detail-grid" aria-label="Technical breakdown">
          <article className="cs-detail-card" data-cs-reveal="">
            <h2>The Challenge</h2>
            {study.challengeDetail.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </article>

          <article className="cs-detail-card" data-cs-reveal="">
            <h2>Architecture &amp; Engineering</h2>
            {study.architectureDetail.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </article>

          <article className="cs-detail-card" data-cs-reveal="">
            <h2>Key Deliverables</h2>
            <ul className="cs-detail-list">
              {study.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="cs-detail-card" data-cs-reveal="">
            <h2>Technology Stack</h2>
            <div className="cs-stack-pills">
              {study.stack.map((tech) => (
                <span key={tech} className="cs-stack-pill">
                  {tech}
                </span>
              ))}
            </div>
          </article>
        </section>

        <nav className="cs-detail-pagination" aria-label="Case study pagination" data-cs-reveal="">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {prevStudy && (
              <a href={`#/case-studies/${prevStudy.slug}`} className="cs-detail-pagelink">
                ← Case #{String(prevStudy.number).padStart(2, '0')}
              </a>
            )}
            {nextStudy && (
              <a href={`#/case-studies/${nextStudy.slug}`} className="cs-detail-pagelink">
                Case #{String(nextStudy.number).padStart(2, '0')} →
              </a>
            )}
          </div>

          <a href="#contact" className="cs-detail-cta">
            Discuss a similar build <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </main>

      <Footer />
    </div>
  );
}
