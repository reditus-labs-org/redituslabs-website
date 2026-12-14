import { Fragment } from 'react';
import { SERVICES } from '../../data/landingData';
import { ArrowIcon } from '../common/ArrowIcon';
import { ArtworkImage } from '../common/ArtworkImage';
import { Folio } from '../common/Folio';
import { SectionMarker } from '../common/SectionMarker';

export function ServicesSection() {
  const totalCards = SERVICES.length + 1;
  const totalLabel = String(totalCards).padStart(2, '0');

  return (
    <section id="services" className="paper services" aria-labelledby="services-heading">
      <div className="services-stage" data-services-stage="">
        <div className="services-header">
          <div className="services-header-copy">
            <SectionMarker number="04" label="Services" />
            <h2 id="services-heading" className="reveal">
              What we <span>build.</span>
            </h2>
          </div>
          <div className="services-telemetry" aria-hidden="true">
            <div className="services-telemetry-meta">
              <span className="mono" data-services-counter="">
                01 / {totalLabel}
              </span>
              <span className="mono services-telemetry-cue" data-services-status="">
                Scroll horizontally →
              </span>
            </div>
            <div className="services-progress-track">
              <span className="services-progress-fill" data-services-progress="" />
            </div>
          </div>
        </div>

        <div className="services-viewport" data-services-viewport="">
          <div className="services-track" data-services-track="">
            {SERVICES.map((service, idx) => {
              const titleLabel = service.titleLines.join(' ');
              const cardIndex = String(idx + 1).padStart(2, '0');
              const cardInner = (
                <div className="service-card-shell">
                  <div className="service-card-meta">
                    <span className="mono service-card-index">{cardIndex}</span>
                    <span className="mono service-card-tag">
                      {service.href ? 'Featured Track' : 'Capability'}
                    </span>
                  </div>
                  <div className="service-art-frame">
                    <ArtworkImage
                      src={service.imageSrc}
                      alt={`${titleLabel} collage`}
                      className="service-art"
                    />
                  </div>
                  <div className="service-card-body">
                    <h3>
                      {service.titleLines.map((line, lineIndex) => (
                        <Fragment key={line}>
                          {lineIndex > 0 && <br />}
                          {line}
                        </Fragment>
                      ))}
                    </h3>
                    <p>{service.description}</p>
                    {service.ctaLabel && (
                      <span className="mono service-link-cue">
                        {service.ctaLabel} <ArrowIcon />
                      </span>
                    )}
                  </div>
                </div>
              );

              if (service.href) {
                return (
                  <a
                    key={titleLabel}
                    href={service.href}
                    className={`service-item service-item-link service-card--slot-${(idx % 6) + 1}${idx === 0 ? ' is-active' : ''}`}
                    data-service-card={cardIndex}
                  >
                    {cardInner}
                  </a>
                );
              }

              return (
                <article
                  key={titleLabel}
                  className={`service-item service-card--slot-${(idx % 6) + 1}${idx === 0 ? ' is-active' : ''}`}
                  data-service-card={cardIndex}
                >
                  {cardInner}
                </article>
              );
            })}

            <article
              className="service-item research service-card--research service-card--slot-7"
              data-service-card={totalLabel}
            >
              <div className="service-card-shell service-card-shell--research">
                <div className="service-card-meta">
                  <span className="mono service-card-index">{totalLabel}</span>
                  <span className="mono service-card-tag">Lab R&amp;D</span>
                </div>
                <div className="research-card-layout">
                  <div className="service-card-body">
                    <h3>Research &amp; Emerging Technology</h3>
                    <p>
                      Prototypes and feasibility studies that test new technology against real
                      problems before you commit to building.
                    </p>
                  </div>
                  <div className="service-art-frame service-art-frame--research">
                    <ArtworkImage
                      src="./assets/services/services-research.png"
                      alt="An abstract mountain collage"
                      className="research-art"
                    />
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        <Folio
          number="04"
          label="Services"
          note={'Ideas \u00a0 products \u00a0 systems \u00a0 real impact'}
        />
      </div>
    </section>
  );
}
