import { ArrowIcon } from '../components/common/ArrowIcon';
import { SectionMarker } from '../components/common/SectionMarker';
import { SubpageLayout } from '../components/layout/SubpageLayout';
import { CONTACT_EMAIL } from '../data/landingData';

const PRIVACY_SECTIONS = [
  {
    number: '01',
    title: 'Information we collect',
    body: [
      'When you submit a project inquiry or book a discovery call through our website, we collect only the details you voluntarily provide: your name, email address, project description, preferred call date and time, time zone, and optional phone number.',
      'We do not run third-party advertising trackers, behavioral profiling scripts, or cross-site analytics cookies on this website.',
    ],
  },
  {
    number: '02',
    title: 'How we use your information',
    body: [
      'Your contact details are used strictly to respond to your inquiry, coordinate your requested discovery call, and scope potential engineering or design engagements with Reditus Labs.',
      'We never sell, rent, or trade your personal information to third parties or marketing brokers.',
    ],
  },
  {
    number: '03',
    title: 'Data storage & retention',
    body: [
      'Form submissions are transmitted over HTTPS directly to a private, access-restricted Google Workspace/Apps Script endpoint managed by Reditus Labs and stored in a private inquiry log solely for project communication.',
      'We retain inquiry records only as long as necessary to follow up on your request or maintain active client correspondence. You may request deletion at any time.',
    ],
  },
  {
    number: '04',
    title: 'Your rights & contact',
    body: [
      `You have the right to request access to, correction of, or deletion of any personal information you have shared with us. Email ${CONTACT_EMAIL} with your request and we will respond promptly.`,
    ],
  },
];

export function PrivacyPage() {
  return (
    <SubpageLayout activeRoute="/privacy" backHref="/" backLabel="Back to Home">
      <section className="subpage-content" aria-labelledby="privacy-heading">
        <SectionMarker number="06 / LEGAL" label="Privacy Policy" />
        <div className="subpage-hero">
          <div>
            <h1 id="privacy-heading">
              Privacy
              <br />
              <span>Policy.</span>
            </h1>
            <div className="orange-stroke" aria-hidden="true" />
            <p className="subpage-lead">
              Effective December 15, 2026. Reditus Labs collects only what is needed to respond to
              your project inquiry or schedule your discovery call—nothing more.
            </p>
          </div>
        </div>

        <div className="proof-cases-grid">
          {PRIVACY_SECTIONS.map((section) => (
            <article key={section.number} className="proof-case-card">
              <p className="mono">Section {section.number}</p>
              <h2>{section.title}</h2>
              {section.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </article>
          ))}
        </div>

        <div className="subpage-cta-band">
          <div>
            <h2>Questions about your data?</h2>
            <p>Reach out directly to {CONTACT_EMAIL} or review our Terms &amp; Conditions.</p>
          </div>
          <a href="/terms" className="button">
            Terms &amp; Conditions <ArrowIcon />
          </a>
        </div>
      </section>
    </SubpageLayout>
  );
}
