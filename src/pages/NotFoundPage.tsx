import { ArrowIcon } from '../components/common/ArrowIcon';
import { SectionMarker } from '../components/common/SectionMarker';
import { SubpageLayout } from '../components/layout/SubpageLayout';

export function NotFoundPage() {
  return (
    <SubpageLayout backHref="/" backLabel="Back to Home">
      <section className="subpage-content" aria-labelledby="not-found-heading">
        <SectionMarker number="404 / NOT FOUND" label="Page unavailable" />
        <div className="subpage-hero">
          <div>
            <h1 id="not-found-heading">
              Page not
              <br />
              <span>found.</span>
            </h1>
            <div className="orange-stroke" aria-hidden="true" />
            <p className="subpage-lead">
              The route you requested does not exist or has moved. Return to the main lab page or
              explore our case studies and journal.
            </p>
          </div>
        </div>

        <div className="subpage-cta-band">
          <div>
            <h2>Explore Reditus Labs</h2>
            <p>Head back home or browse shipped engineering case studies.</p>
          </div>
          <a href="/" className="button">
            Return Home <ArrowIcon />
          </a>
        </div>
      </section>
    </SubpageLayout>
  );
}
