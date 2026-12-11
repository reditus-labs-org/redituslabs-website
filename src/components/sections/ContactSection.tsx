import { useRef, useState, type FormEvent } from 'react';
import { CONTACT_EMAIL } from '../../data/landingData';
import { submitInquiry } from '../../services/contactService';
import type { FormSubmissionState } from '../../types/content';
import { ArrowIcon } from '../common/ArrowIcon';
import { AtlasArt } from '../common/AtlasArt';
import { SectionMarker } from '../common/SectionMarker';
import { Footer } from '../layout/Footer';

interface StatusMessage {
  state: FormSubmissionState;
  text: string;
}

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<StatusMessage>({ state: 'idle', text: '' });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const form = formRef.current;
    const nameInput = nameRef.current;
    const emailInput = emailRef.current;
    const messageInput = messageRef.current;
    if (!form || !nameInput || !emailInput || !messageInput) return;

    nameInput.value = nameInput.value.trim();
    emailInput.value = emailInput.value.trim();
    messageInput.value = messageInput.value.trim();

    if (!form.reportValidity()) return;

    setIsSubmitting(true);
    setStatus({ state: 'pending', text: 'Sending your inquiry…' });

    try {
      await submitInquiry({
        name: nameInput.value,
        email: emailInput.value,
        message: messageInput.value,
      });
      form.reset();
      setStatus({
        state: 'success',
        text: 'Thank you — your project inquiry has been sent. We will get back to you soon.',
      });
    } catch {
      setStatus({
        state: 'error',
        text: `Unable to send your inquiry right now. Please try again or email ${CONTACT_EMAIL} directly.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="paper contact" aria-labelledby="contact-heading">
      <SectionMarker number="06" label="Contact" />
      <h2 id="contact-heading" className="reveal">
        Great things start
        <br />
        with a conversation.
      </h2>
      <div className="orange-stroke" aria-hidden="true" />
      <p className="contact-intro reveal">
        Tell us what you have in mind. Let’s build what comes next.
      </p>
      <div className="contact-body">
        <form ref={formRef} id="project-form" className="reveal" onSubmit={handleSubmit}>
          <label>
            Your name
            <input ref={nameRef} name="name" autoComplete="name" maxLength={200} required />
          </label>
          <label>
            Email address
            <input
              ref={emailRef}
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
            />
          </label>
          <label>
            Tell us about your project
            <textarea ref={messageRef} name="message" rows={3} maxLength={5000} required />
          </label>
          <button
            type="submit"
            className="button"
            disabled={isSubmitting}
            aria-busy={isSubmitting || undefined}
          >
            {isSubmitting ? 'Sending…' : <>Send inquiry <ArrowIcon /></>}
          </button>
          <p className="form-note">Sends directly to our team — no email app needed.</p>
          <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          <p
            id="form-status"
            role="status"
            aria-live="polite"
            data-state={status.state === 'idle' ? undefined : status.state}
          >
            {status.text}
          </p>
        </form>
        <AtlasArt
          name="contact-art"
          x={1024}
          y={512}
          w={512}
          h={512}
          label="A mountain peak silhouetted against an orange sun"
        />
      </div>
      <Footer />
    </section>
  );
}
