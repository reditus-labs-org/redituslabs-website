import { PROCESS_STEPS } from '../../data/landingData';
import { AtlasArt } from '../common/AtlasArt';
import { Folio } from '../common/Folio';
import { SectionMarker } from '../common/SectionMarker';

export function ProcessSection() {
  return (
    <section id="process" className="paper process" aria-labelledby="process-heading">
      <div className="process-stage">
        <SectionMarker number="05" label="Process" />
        <h2 id="process-heading" className="reveal">
          From a question.
          <br />
          <span>To what’s next.</span>
        </h2>
        <p className="margin-note mono process-note">
          Discover
          <br />
          Design
          <br />
          Engineer
          <br />
          Evolve
        </p>
        <div className="process-grid">
          {PROCESS_STEPS.map((step, index) => (
            <article key={step.title} className="process-step reveal">
              <div className="step-track">
                <span className="mono">0{index + 1}</span>
                <i aria-hidden="true" />
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
        <div className="road-wrap">
          <div className="road-scene">
            <AtlasArt
              name="process-art"
              x={512}
              y={512}
              w={512}
              h={512}
              label="One explorer centered on a winding mountain road"
            />
            <svg className="journey-overlay" viewBox="0 0 512 512" aria-hidden="true">
              <defs>
                <mask id="road-person-gap">
                  <rect width="512" height="512" fill="white" />
                  <rect x="335" y="269" width="30" height="82" rx="12" fill="black" />
                </mask>
              </defs>
              <path
                mask="url(#road-person-gap)"
                id="journey-path"
                d="M100 500 C175 460 365 405 380 352 C410 300 209 275 195 241 C165 206 347 195 331 168 C320 142 186 142 218 121 C245 101 313 101 298 89"
                fill="none"
                stroke="#ed501b"
                strokeWidth="2"
                strokeDasharray="4 5"
              />
              <circle
                className="journey-marker"
                mask="url(#road-person-gap)"
                cx="100"
                cy="500"
                r="5"
                fill="#ed501b"
                stroke="#f5f1e5"
                strokeWidth="2"
              />
            </svg>
          </div>
          <p className="mono road-left">
            From
            <br />
            ideas
            <br />
            to
            <br />
            reality
            <span className="short-rule" />
          </p>
          <p className="mono road-right">
            Same team
            <br />
            beyond
            <br />
            launch
            <span className="short-rule" />
          </p>
        </div>
      </div>
      <Folio number="05" label="Process" note={'Discover \u00a0 design \u00a0 engineer \u00a0 evolve'} />
    </section>
  );
}
