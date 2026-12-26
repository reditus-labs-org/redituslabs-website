import { Fragment } from 'react';
import { SERVICES } from '../../data/landingData';
import { ArrowIcon } from '../common/ArrowIcon';
import { ArtworkImage } from '../common/ArtworkImage';
import { Folio } from '../common/Folio';

interface CapabilityCardData {
  number: string;
  titleLines: string[];
  description: string;
  imageSrc: string;
  imageAlt: string;
  href?: string;
  ctaLabel?: string;
}

export function ServicesSection() {
  const capabilityCards: CapabilityCardData[] = [
    ...SERVICES.map((service, idx) => ({
      number: String(idx + 1),
      titleLines: service.titleLines,
      description: service.description,
      imageSrc: service.imageSrc,
      imageAlt: `${service.titleLines.join(' ')} illustration`,
      href: service.href,
      ctaLabel: service.ctaLabel,
    })),
    {
      number: String(SERVICES.length + 1),
      titleLines: ['Research & Emerging', 'Technology'],
      description:
        'Prototypes and feasibility studies that test new technology against real problems before you commit to building.',
      imageSrc: '/assets/services/services-research.webp',
      imageAlt: 'Research and emerging technology illustration',
    },
  ];

  const totalCount = capabilityCards.length;

  return (
    <section id="services" className="paper services" aria-labelledby="services-heading">
      <div className="services-stage">
        <div className="services-heading">
          <h2 id="services-heading">Capabilities</h2>
          <span className="services-count" aria-label={`${totalCount} areas of expertise`}>
            <strong>{String(totalCount).padStart(2, '0')}</strong>
            <span>Areas of expertise</span>
          </span>
        </div>

        <div className="services-viewport">
          <div className="services-grid">
            {capabilityCards.map((card, idx) => {
              const titleText = card.titleLines.join(' ');
              const cardContent = (
                <div className="service-card-shell">
                  <div className="service-card-meta">
                    <span className="service-card-index">{card.number}</span>
                    {card.ctaLabel && (
                      <span className="mono service-link-cue">
                        {card.ctaLabel} <ArrowIcon />
                      </span>
                    )}
                  </div>

                  {/* Cursor-tracking floating preview card shown smoothly on hover */}
                  <div className="service-hover-preview" aria-hidden="true">
                    <ArtworkImage
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      className="service-hover-img"
                    />
                  </div>

                  <div className="service-card-body">
                    <h3>
                      {card.titleLines.map((line, lineIndex) => (
                        <Fragment key={line}>
                          {lineIndex > 0 && <br />}
                          {line.toUpperCase()}
                        </Fragment>
                      ))}
                    </h3>
                    <p>{card.description}</p>
                  </div>
                </div>
              );

              if (card.href) {
                return (
                  <a
                    key={titleText}
                    href={card.href}
                    className="service-item service-item-link"
                  >
                    {cardContent}
                  </a>
                );
              }

              return (
                <article
                  key={titleText}
                  className="service-item"
                >
                  {cardContent}
                </article>
              );
            })}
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
