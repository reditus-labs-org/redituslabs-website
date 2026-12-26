import { ArrowIcon } from '../components/common/ArrowIcon';
import { SectionMarker } from '../components/common/SectionMarker';
import { SubpageLayout } from '../components/layout/SubpageLayout';
import { CONTACT_EMAIL } from '../data/landingData';

export function PrivacyPage() {
  return (
    <SubpageLayout activeRoute="/privacy" backHref="/" backLabel="Back to Home">
      <section className="subpage-content legal-page" aria-labelledby="privacy-heading">
        <SectionMarker number="06 / LEGAL" label="Reditus Labs · Last updated 15 December 2026" />
        <div className="subpage-hero subpage-hero-compact">
          <div>
            <h1 id="privacy-heading">
              Privacy
              <br />
              <span>Policy.</span>
            </h1>
            <div className="orange-stroke" aria-hidden="true" />
            <p className="subpage-lead">
              We are a small engineering lab. This page explains what personal data we collect
              through this website, why we collect it, and what you can do about it. It is written
              to be read, not skimmed past.
            </p>
          </div>
        </div>

        <div className="legal-stack">
          <article className="legal-card">
            <p className="mono">Section 01</p>
            <h2>1. Who we are</h2>
            <p>
              Reditus Labs is a sole proprietorship operating from Yelahanka, Bengaluru, India. We
              decide how and why the personal data described here is used, which makes us the data
              fiduciary for it under India&apos;s Digital Personal Data Protection Act, 2023. When
              the business is incorporated, the company that takes it over becomes the data
              fiduciary and this page will name it.
            </p>
            <p>
              What we do: engineering services. We design and build AI systems, SaaS products,
              websites and mobile apps, UI and UX work, and we take over and repair apps that were
              built with AI tools.
            </p>
            <p>
              This page is the notice we give you under section 5 of the Act when you choose to
              write to us, and it carries the details the DPDP Rules, 2025 ask a notice to carry.
            </p>
            <p>
              Questions, requests and complaints:{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="legal-link">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Section 02</p>
            <h2>2. The short version</h2>
            <ul className="legal-list">
              <li>We get your data in one way only: you send us a message through the contact form.</li>
              <li>We use it to reply to you. Nothing else.</li>
              <li>No accounts, no payments, no analytics, no cookies of our own, no selling.</li>
              <li>You can ask to see, correct or delete what we hold, and we will do it.</li>
            </ul>
          </article>

          <article className="legal-card">
            <p className="mono">Section 03</p>
            <h2>3. What we collect</h2>
            <p>
              <strong>When you use the contact form.</strong> When you submit an inquiry or call
              request on this site, we receive what you put in it: your name, your email address,
              your project details, preferred call timing (if booking), and anything else you
              include. If you never submit the form, we get nothing.
            </p>
            <p>
              <strong>When you load a page.</strong> Our host, Netlify, keeps standard server logs:
              your IP address, browser and device type, the page you asked for, and the time. We use
              them to keep the site online and to block abuse. We do not use them to profile you.
            </p>
            <p>
              <strong>What we do not collect.</strong> No account, no login, no password. No payment
              details: the site takes no payments and has no checkout. No analytics. No advertising
              or tracking pixels. No contact lists, bought or scraped.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Section 04</p>
            <h2>4. Why we use it</h2>
            <ul className="legal-list">
              <li>To read your message and reply to it.</li>
              <li>To work out whether we can help, and to keep a record of who asked us what.</li>
              <li>To run the site, keep it secure, and fix faults.</li>
            </ul>
            <p>
              We do not use your details for marketing, we do not add you to a mailing list, and we
              do not run automated decision-making or profiling on them. If we ever want to send you
              something beyond a reply, we will ask first.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Section 05</p>
            <h2>5. What allows us to use it</h2>
            <p>Two things under the Act:</p>
            <ul className="legal-list">
              <li>
                <strong>Your consent.</strong> You chose to write to us, for the purpose of hearing
                back. You can withdraw that at any time (section 10).
              </li>
              <li>
                <strong>Legitimate use under section 7(a).</strong> Where you send us your own
                details asking for something specific, the Act lets us use them for that purpose
                unless you tell us to stop.
              </li>
            </ul>
            <p>For server logs, the basis is the same: keeping the site working and secure.</p>
          </article>

          <article className="legal-card">
            <p className="mono">Section 06</p>
            <h2>6. Cookies and tracking</h2>
            <p>
              We set no cookies. We run no analytics and no advertising. If our host sets anything,
              it is strictly necessary to serve pages and protect the site, not to follow you
              around. If that ever changes, this page will say so before anything new is added.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Section 07</p>
            <h2>7. Who we share it with</h2>
            <p>
              We do not sell or rent personal data, and we do not share it for anyone else&apos;s
              marketing. It passes through two service providers, who need it to do their job for
              us:
            </p>
            <div className="legal-table-wrap">
              <table className="legal-table">
                <thead>
                  <tr>
                    <th>Provider</th>
                    <th>What it does</th>
                    <th>What it sees</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Netlify</td>
                    <td>Hosts this website</td>
                    <td>Server logs, including IP address</td>
                  </tr>
                  <tr>
                    <td>Google (Apps Script, Sheets &amp; Gmail)</td>
                    <td>Receives form submissions and holds the {CONTACT_EMAIL} mailbox</td>
                    <td>The inquiries and emails you send us</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              If we bring in a lawyer, accountant or insurer over a matter that involves your data,
              they see what that matter needs. If the law requires a disclosure, we give the
              authority what it asks for and nothing more.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Section 08</p>
            <h2>8. Where your data is held</h2>
            <p>
              Our email is held by Google and our site by Netlify, so your data can sit on servers
              outside India. India&apos;s DPDP Rules, 2025 allow personal data to be transferred
              outside India, subject to any restrictions the Government notifies. We do not move
              your data anywhere ourselves beyond using those two providers.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Section 09</p>
            <h2>9. How long we keep it</h2>
            <ul className="legal-list">
              <li>
                <strong>Messages that do not lead to work:</strong> 24 months from your last
                message, then deleted.
              </li>
              <li>
                <strong>Messages that become a project:</strong> for the project, then as the signed
                agreement and the law require.
              </li>
              <li>
                <strong>Server logs:</strong> for the short period our host keeps them.
              </li>
            </ul>
            <p>
              If you ask us to delete your data sooner, we will (section 10), unless we are required
              to keep it.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Section 10</p>
            <h2>10. Your rights</h2>
            <p>Under the Act you can:</p>
            <ul className="legal-list">
              <li>
                <strong>See</strong> what we hold about you, and why.
              </li>
              <li>
                <strong>Correct</strong> anything wrong or out of date.
              </li>
              <li>
                <strong>Delete</strong> it, where we are not required to keep it.
              </li>
              <li>
                <strong>Withdraw consent</strong> at any time. One line to us is enough, and it is
                as easy as giving it.
              </li>
              <li>
                <strong>Nominate</strong> someone to exercise these rights for you if you die or
                become unable to.
              </li>
              <li>
                <strong>Complain</strong> to us first, and then to the Data Protection Board of
                India.
              </li>
            </ul>
            <p>
              Email{' '}
              <a href={`mailto:${CONTACT_EMAIL}?subject=Data%20request`} className="legal-link">
                {CONTACT_EMAIL}
              </a>{' '}
              with the subject line &ldquo;Data request&rdquo;. We reply within 30 days, well inside
              the 90 days the rules allow. We may ask you to confirm you are the person the data is
              about before we act.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Section 11</p>
            <h2>11. If you are under 18</h2>
            <p>
              This site is for businesses. We do not knowingly collect the personal data of anyone
              under 18, and we do not process children&apos;s data for tracking, advertising or any
              behaviour-monitoring purpose. If a minor has sent us data, tell us and we will delete
              it.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Section 12</p>
            <h2>12. Keeping it safe</h2>
            <p>
              Access to the mailbox and the host account is limited to the team, and both use
              two-factor authentication. The site is served over HTTPS. We keep no public visitor
              database, and inquiry records are restricted to the team.
            </p>
            <p>
              If a breach affects your data, we will tell you what happened, what it means for you,
              what we are doing about it, and what you can do, and we will report it to the Data
              Protection Board of India within 72 hours, as the DPDP Rules require.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Section 13</p>
            <h2>13. Changes to this page</h2>
            <p>
              If we change how we handle personal data, we update this page and its date. If the
              change matters, we say so on the site rather than burying it in a revision note.
            </p>
          </article>

          <article className="legal-card">
            <p className="mono">Section 14</p>
            <h2>14. Contact and complaints</h2>
            <p>
              Write to the CTO at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="legal-link">
                {CONTACT_EMAIL}
              </a>
              , or by post to the address in section 1. We answer data questions and complaints
              within 30 days.
            </p>
            <p>
              If our answer does not settle it, you can complain to the{' '}
              <strong>Data Protection Board of India</strong>, whose contact details are published
              on its website.
            </p>
          </article>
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
