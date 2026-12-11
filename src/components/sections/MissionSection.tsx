import { MISSION_STATEMENTS, PRINCIPLES } from '../../data/landingData';
import { AtlasArt } from '../common/AtlasArt';
import { Folio } from '../common/Folio';
import { SectionMarker } from '../common/SectionMarker';

export function MissionSection() {
  return (
    <section id="mission" className="paper mission" aria-labelledby="mission-heading">
      <SectionMarker number="03" label="Mission" />
      <h2 id="mission-heading" className="reveal">
        Purpose drives
        <br />
        progress.
      </h2>
      <div className="orange-stroke" aria-hidden="true" />
      <div className="mission-grid reveal">
        {MISSION_STATEMENTS.map((statement) => (
          <article key={statement.title}>
            <h3>{statement.title}</h3>
            <p>{statement.description}</p>
          </article>
        ))}
      </div>
      <div className="lab-dna reveal">
        <div>
          <h3>The lab DNA</h3>
          <p>
            Our team brings together a rare mix of disciplines.
            <br className="desktop-break" /> We bridge the gap between technology, design, and human
            insight to create digital experiences that are both ambitious and grounded in real-world
            impact.
          </p>
        </div>
        <AtlasArt
          name="mission-art"
          x={1024}
          y={0}
          w={512}
          h={512}
          label="An eye rendered as an engineering collage"
        />
      </div>
      <div className="principles-grid reveal">
        {PRINCIPLES.map((principle) => (
          <article key={principle.title}>
            <h4>{principle.title}</h4>
            <p>{principle.description}</p>
          </article>
        ))}
      </div>
      <Folio number="03" label="Mission" note={'People \u00a0 ideas \u00a0 technology \u00a0 real impact'} />
    </section>
  );
}
