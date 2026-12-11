import { CAPABILITIES } from '../../data/landingData';
import { AtlasArt } from '../common/AtlasArt';
import { Folio } from '../common/Folio';
import { SectionMarker } from '../common/SectionMarker';

const COLLAGE_PIECES = [0, 1, 2, 3];

export function AboutSection() {
  return (
    <section id="about" className="paper about" aria-labelledby="about-heading">
      <SectionMarker number="02" label="About" />
      <div className="about-intro reveal">
        <h2 id="about-heading">
          A creative
          <br />
          engineering lab.
        </h2>
        <p>
          Reditus Labs is a creative engineering lab focused on
          <br className="desktop-break" /> building digital products, intelligent systems, and
          <br className="desktop-break" /> technology experiences.
        </p>
      </div>
      <div className="about-mountain" aria-hidden="true" />
      <p className="margin-note mono about-note">
        Ideas
        <br />
        Products
        <br />
        Systems
        <br />
        Real impact
      </p>
      <div className="about-layout">
        <div
          className="about-art collage"
          role="img"
          aria-label="Mountains and engineering drawings woven into a human profile"
        >
          {COLLAGE_PIECES.map((piece) => (
            <div key={piece} className={`collage-piece collage-piece-${piece}`} aria-hidden="true">
              <AtlasArt name="collage-texture" x={512} y={0} w={512} h={512} label="" />
            </div>
          ))}
        </div>
        <div className="capabilities reveal">
          <h3>What we do.</h3>
          <ol>
            {CAPABILITIES.map((capability, index) => (
              <li key={capability}>
                <span className="mono">0{index + 1}</span>
                {capability}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <Folio number="02" label="About" note="Ideas to reality" />
    </section>
  );
}
