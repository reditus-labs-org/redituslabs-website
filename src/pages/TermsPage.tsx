import { ArrowIcon } from '../components/common/ArrowIcon';
import { SectionMarker } from '../components/common/SectionMarker';
import { SubpageLayout } from '../components/layout/SubpageLayout';
import { CONTACT_EMAIL } from '../data/landingData';

const TERMS_SECTIONS = [
  {
    number: '01',
    title: 'Acceptance of terms',
    body: [
      'By accessing or using the Reditus Labs website (reditus-labs.netlify.app), submitting an inquiry, or requesting a discovery call, you agree to be bound by these Terms & Conditions.',
    ],
  },
  {
    number: '02',
    title: 'Informational scope & consultations',
    body: [
      'Content, case studies, and capability descriptions on this site are provided for informational purposes. Submitting an inquiry or scheduling request does not establish a binding client-agency contract or guarantee availability until confirmed in writing.',
      'Project deliverables, timelines, fees, and intellectual property ownership are governed by a separate Statement of Work or Master Services Agreement executed between you and Reditus Labs.',
    ],
  },
  {
    number: '03',
    title: 'Intellectual property',
    body: [
      'All original copy, editorial layouts, custom illustrations, code, and trademarks displayed on this website are the property of Reditus Labs unless otherwise noted. You may not republish, scrape, or redistribute site assets for commercial use without prior written permission.',
    ],
  },
  {
    number: '04',
    title: 'Acceptable use & liability',
    body: [
      'You agree not to submit automated spam, malicious payloads, or unlawful content through our contact forms. To the fullest extent permitted by law, Reditus Labs provides this website "as is" without warranties of any kind.',
      `For legal notices or questions regarding these terms, contact ${CONTACT_EMAIL}.`,
    ],
  },
];

export function TermsPage() {
  return (
    <SubpageLayout activeRoute="/terms" backHref="/" backLabel="Back to Home">
      <section className="subpage-content" aria-labelledby="terms-heading">
        <SectionMarker number="07 / LEGAL" label="Terms & Conditions" />
        <div className="subpage-hero">
          <div>
            <h1 id="terms-heading">
              Terms &amp;
              <br />
              <span>Conditions.</span>
            </h1>
            <div className="orange-stroke" aria-hidden="true" />
            <p className="subpage-lead">
              Effective December 15, 2026. Clear terms governing the use of the Reditus Labs
              website, inquiry submissions, and discovery call requests.
            </p>
          </div>
        </div>

        <div className="proof-cases-grid">
          {TERMS_SECTIONS.map((section) => (
            <article key={section.number} className="proof-case-card">
              <p className="mono">Clause {section.number}</p>
              <h2>{section.title}</h2>
              {section.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </article>
          ))}
        </div>

        <div className="subpage-cta-band">
          <div>
            <h2>Review how we handle data</h2>
            <p>Read our Privacy Policy or head back to start a project conversation.</p>
          </div>
          <a href="/privacy" className="button">
            Privacy Policy <ArrowIcon />
          </a>
        </div>
      </section>
    </SubpageLayout>
  );
}
