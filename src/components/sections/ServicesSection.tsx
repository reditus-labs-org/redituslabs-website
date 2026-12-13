import { Fragment } from 'react';
import { SERVICES } from '../../data/landingData';
import { ArrowIcon } from '../common/ArrowIcon';
import { ArtworkImage } from '../common/ArtworkImage';
import { Folio } from '../common/Folio';
import { SectionMarker } from '../common/SectionMarker';

export function ServicesSection() {
  return (
    <section id="services" className="paper services" aria-labelledby="services-heading">
      <SectionMarker number="04" label="Services" />
      <h2 id="services-heading" className="reveal">
        What we build.
      </h2>
      <div className="services-grid">
        {SERVICES.map((service) => {
          const titleLabel = service.titleLines.join(' ');
          const content = (
            <>
              <div className="service-heading">
                <ArtworkImage
                  src={service.imageSrc}
                  alt={`${titleLabel} collage`}
                  className="service-art"
                />
                <h3>
                  {service.titleLines.map((line, index) => (
                    <Fragment key={line}>
                      {index > 0 && <br />}
                      {line}
                    </Fragment>
                  ))}
                </h3>
              </div>
              <p>{service.description}</p>
              {service.ctaLabel && (
                <span className="mono service-link-cue">
                  {service.ctaLabel} <ArrowIcon />
                </span>
              )}
            </>
          );

          if (service.href) {
            return (
              <a
                key={titleLabel}
                href={service.href}
                className="service-item service-item-link reveal"
              >
                {content}
              </a>
            );
          }

          return (
            <article key={titleLabel} className="service-item reveal">
              {content}
            </article>
          );
        })}
      </div>
      <article className="research reveal">
        <div>
          <h3>Research &amp; Emerging Technology</h3>
          <p>
            Prototypes and feasibility studies that test new technology against real problems before
            you commit to building.
          </p>
        </div>
        <ArtworkImage
          src="./assets/services/services-research.png"
          alt="An abstract mountain collage"
          className="research-art"
        />
      </article>
      <Folio number="04" label="Services" note={'Ideas \u00a0 products \u00a0 systems \u00a0 real impact'} />
    </section>
  );
}
