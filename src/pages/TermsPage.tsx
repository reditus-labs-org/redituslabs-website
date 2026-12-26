import { ArrowIcon } from '../components/common/ArrowIcon';
import { SectionMarker } from '../components/common/SectionMarker';
import { SubpageLayout } from '../components/layout/SubpageLayout';
import { CONTACT_EMAIL } from '../data/landingData';

export function TermsPage() {
  return (
    <SubpageLayout activeRoute="/terms" backHref="/" backLabel="Back to Home">
      <section className="subpage-content legal-page" aria-labelledby="terms-heading">
        <SectionMarker number="07 / LEGAL" label="Reditus Labs · Last updated 15 December 2026" />
        <div className="subpage-hero subpage-hero-compact">
          <div>
            <h1 id="terms-heading">
              Terms &amp;
              <br />
              <span>Conditions.</span>
            </h1>
            <div className="orange-stroke" aria-hidden="true" />
            <p className="subpage-lead">
              These terms govern your use of this website. They are short on purpose. Read them
              once; they are the whole agreement about the site itself.
            </p>
          </div>
        </div>

        <div className="legal-stack">
          <article className="legal-card">
            <p className="mono">Clause 01</p>
            <h2>1. Who we are</h2>
            <p>
              Reditus Labs is a sole proprietorship operating from Yelahanka, Bengaluru, India.
              &ldquo;We&rdquo; and &ldquo;us&rdquo; mean Reditus Labs. &ldquo;You&rdquo; means
              whoever visits this site. If Reditus Labs is later incorporated, the company that
              takes over the business becomes the party to these terms and the rest of the page
              stays as it is.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Clause 02</p>
            <h2>2. Using the site means accepting these terms</h2>
            <p>
              If you do not accept them, please do not use the site. If you use it for a company,
              you confirm you are allowed to accept these terms for that company.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Clause 03</p>
            <h2>3. What this site is, and what it is not</h2>
            <p>It describes what we do and how to reach us. That is all.</p>
            <ul className="legal-list">
              <li>Nothing on it is an offer, a quotation, or a promise of a particular result.</li>
              <li>Browsing the site or sending an enquiry does not create a contract between us.</li>
              <li>
                The site has no checkout and takes no payments. Any fees are invoiced under a signed
                agreement.
              </li>
              <li>
                If we work together, the engagement is governed by a separate signed agreement or
                statement of work covering scope, fees, timelines, ownership of the work and
                liability. Where that agreement and these terms differ, that agreement wins for the
                work.
              </li>
            </ul>
          </article>

          <article className="legal-card">
            <p className="mono">Clause 04</p>
            <h2>4. Enquiries</h2>
            <p>
              We read every enquiry and try to answer it. We are not obliged to reply, quote, or
              take on any particular work, and we may decline without giving reasons.
            </p>
            <p>
              Please do not send confidential information, trade secrets, source code or other
              people&apos;s personal data in a first enquiry. We do not owe confidentiality for
              material sent before we sign an NDA or an agreement, and we may already be working on
              something similar. If you need confidentiality first, say so in one line and we will
              sign an NDA before you share anything.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Clause 05</p>
            <h2>5. Acceptable use</h2>
            <p>
              Do not attempt to break into, probe or overload the site. Do not scrape it or copy it
              wholesale. Do not use it to break the law, to impersonate anyone, or to send malware
              through the contact form.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Clause 06</p>
            <h2>6. Our content</h2>
            <p>
              The text, layout, design, code, logo and name on this site belong to Reditus Labs. You
              may read the site, link to it, and quote short passages with attribution. You may not
              copy it onto your own commercial site or present it as yours.
            </p>
            <p>
              Case studies name a client only where we have that client&apos;s written approval.
              Where we do not have it, the work is described without naming the client.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Clause 07</p>
            <h2>7. Links to other sites</h2>
            <p>
              Some pages may link elsewhere. We do not control those sites and are not responsible
              for them, their content or their privacy practices.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Clause 08</p>
            <h2>8. No promises about the site</h2>
            <p>
              The site is provided as it is. We do not promise it will always be available or free
              of errors, or that everything on it is current: services, availability and the team
              change. Figures, timelines and examples on the site are illustrative, not
              commitments.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Clause 09</p>
            <h2>9. Limit on our liability</h2>
            <p>
              To the extent the law allows, we are not liable for indirect or consequential loss, or
              for lost profits, data or opportunity, arising from your use of the site. Our total
              liability for anything arising out of the site itself is limited to INR 1,000.
            </p>
            <p>
              This clause does not limit liability that cannot be limited by law, and it does not
              touch a signed engagement, which carries its own terms. Nothing in these terms takes
              away rights you have as a consumer under Indian law that cannot be excluded.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Clause 10</p>
            <h2>10. Your responsibility</h2>
            <p>
              If your use of the site breaks these terms or the law, or harms someone else, you
              cover us for the resulting loss and claims.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Clause 11</p>
            <h2>11. Privacy</h2>
            <p>
              Our{' '}
              <a href="/privacy" className="legal-link">
                Privacy Policy
              </a>{' '}
              explains what we do with personal data. It forms part of these terms.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Clause 12</p>
            <h2>12. Changes to these terms</h2>
            <p>
              We may update these terms. The date at the top changes when we do. If you keep using
              the site after a change, the new terms apply. If a change is significant, we will flag
              it on the site.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Clause 13</p>
            <h2>13. Law and courts</h2>
            <p>
              These terms are governed by Indian law, including the Indian Contract Act, 1872 and
              the Information Technology Act, 2000. The courts at Bengaluru, Karnataka have
              exclusive jurisdiction over disputes about the site.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Clause 14</p>
            <h2>14. Contact</h2>
            <p>
              Write to us at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="legal-link">
                {CONTACT_EMAIL}
              </a>
              , or by post to the address in section 1.
            </p>
          </article>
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
