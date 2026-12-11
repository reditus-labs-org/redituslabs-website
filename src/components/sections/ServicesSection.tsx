import { Fragment } from 'react';
import { SERVICES } from '../../data/landingData';
import { AtlasArt } from '../common/AtlasArt';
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
          return (
            <article key={titleLabel} className="service-item reveal">
              <div className="service-heading">
                <AtlasArt
                  name="service-art"
                  x={service.atlasX}
                  y={service.atlasY}
                  w={158}
                  h={139}
                  label={`${titleLabel} collage`}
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
        <AtlasArt
          name="research-art"
          x={17}
          y={837}
          w={253}
          h={143}
          label="An abstract mountain collage"
        />
      </article>
      <Folio number="04" label="Services" note={'Ideas \u00a0 products \u00a0 systems \u00a0 real impact'} />
    </section>
  );
}
