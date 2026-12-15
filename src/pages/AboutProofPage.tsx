import { useEffect, useState } from 'react';
import { ArrowIcon } from '../components/common/ArrowIcon';
import { ArtworkImage } from '../components/common/ArtworkImage';
import { SectionMarker } from '../components/common/SectionMarker';
import { SubpageLayout } from '../components/layout/SubpageLayout';
import { CAPABILITY_PROOFS } from '../data/aboutProofData';
import type { CapabilitySlug } from '../types/content';

interface AboutProofPageProps {
  initialCapability?: CapabilitySlug;
}

export function AboutProofPage({ initialCapability }: AboutProofPageProps) {
  const [selectedSlug, setSelectedSlug] = useState<CapabilitySlug | 'all'>(
    initialCapability ?? 'all',
  );

  useEffect(() => {
    setSelectedSlug(initialCapability ?? 'all');
  }, [initialCapability]);

  const visibleProofs =
    selectedSlug === 'all'
      ? CAPABILITY_PROOFS
      : CAPABILITY_PROOFS.filter((item) => item.slug === selectedSlug);

  return (
    <SubpageLayout activeRoute="#/about" backHref="#/about" backLabel="Back to About Us">
      <section className="subpage-content" aria-labelledby="about-proof-heading">
        <SectionMarker number="02 / PROOF" label="About — Capabilities in Practice" />
        <div className="subpage-hero">
          <div>
            <h1 id="about-proof-heading">
              Proof behind
              <br />
              <span>what we do.</span>
            </h1>
            <div className="orange-stroke" aria-hidden="true" />
            <p className="subpage-lead">
              Every discipline inside Reditus Labs is grounded in shipped systems, verifiable
              metrics, and clean engineering handovers. Select a capability to inspect the proof.
            </p>
          </div>
          <ArtworkImage
            src="./assets/about/about-collage.png"
            alt="Mountains and engineering drawings woven into a human profile"
            className="subpage-hero-art"
          />
        </div>

        <div className="filter-bar" role="tablist" aria-label="Capability proof filter">
          <a
            href="#/about/all"
            role="tab"
            aria-selected={selectedSlug === 'all'}
            className={`filter-pill${selectedSlug === 'all' ? ' is-active' : ''}`}
            onClick={() => setSelectedSlug('all')}
          >
            All capabilities
          </a>
          {CAPABILITY_PROOFS.map((item) => (
            <a
              key={item.slug}
              href={`#/about/${item.slug}`}
              role="tab"
              aria-selected={selectedSlug === item.slug}
              className={`filter-pill${selectedSlug === item.slug ? ' is-active' : ''}`}
              onClick={() => setSelectedSlug(item.slug)}
            >
              <span className="mono">{item.number}</span> {item.title}
            </a>
          ))}
        </div>

        <div className="proof-stack">
          {visibleProofs.map((item) => (
            <article key={item.slug} id={`proof-${item.slug}`} className="proof-block">
              <div className="proof-header">
                <div>
                  <p className="mono">
                    {item.number} / {item.title}
                  </p>
                  <h2>{item.headline}</h2>
                  <p className="proof-thesis">{item.thesis}</p>
                </div>
                <ArtworkImage
                  src={item.imageSrc}
                  alt={`${item.title} illustration`}
                  className="proof-art"
                />
              </div>

              <div className="metrics-strip">
                {item.metrics.map((metric) => (
                  <div key={metric.label} className="metric-cell">
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>

              <div className="proof-cases-grid">
                {item.cases.map((proofCase) => (
                  <div key={proofCase.title} className="proof-case-card">
                    <p className="mono">{proofCase.clientType}</p>
                    <h3>{proofCase.title}</h3>
                    <p>{proofCase.summary}</p>
                    <ul className="tag-list" aria-label="Key deliverables">
                      {proofCase.deliverables.map((deliverable) => (
                        <li key={deliverable}>{deliverable}</li>
                      ))}
                    </ul>
                    <p className="proof-outcome">
                      <strong>Outcome:</strong> {proofCase.outcome}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="subpage-cta-band">
          <div>
            <h2>Ready to validate your next build?</h2>
            <p>Tell us which problem you are solving and we will scope the first iteration.</p>
          </div>
          <a href="#contact" className="button">
            Start a conversation <ArrowIcon />
          </a>
        </div>
      </section>
    </SubpageLayout>
  );
}
