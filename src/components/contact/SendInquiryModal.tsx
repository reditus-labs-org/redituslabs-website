import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CONTACT_EMAIL } from '../../data/landingData';
import { useFocusTrap } from '../../lib/useFocusTrap';
import { submitInquiry } from '../../services/contactService';
import type { FormSubmissionState } from '../../types/content';
import { ArrowIcon } from '../common/ArrowIcon';

interface StatusMessage {
  state: FormSubmissionState;
  text: string;
}

interface SendInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitted: () => void;
}

export function SendInquiryModal({ isOpen, onClose, onSubmitted }: SendInquiryModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const mountedRef = useRef(true);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<StatusMessage>({ state: 'idle', text: '' });

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useFocusTrap(isOpen, modalRef, nameRef);

  useEffect(() => {
    if (!isOpen) return;
    setStatus({ state: 'idle', text: '' });
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isSubmitting) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, isSubmitting, onClose]);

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
        website: honeypotRef.current?.value.trim() || '',
      });
      if (!mountedRef.current) return;
      form.reset();
      setStatus({ state: 'idle', text: '' });
      onClose();
      onSubmitted();
    } catch {
      if (!mountedRef.current) return;
      setStatus({
        state: 'error',
        text: `Unable to send your inquiry right now. Please try again or email ${CONTACT_EMAIL} directly.`,
      });
    } finally {
      if (mountedRef.current) setIsSubmitting(false);
    }
  };

  return (
    <div
      className="contact-modal-backdrop"
      hidden={!isOpen}
      data-native-scroll=""
      onClick={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="contact-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-modal-title"
      >
        <div className="contact-modal-header">
          <div>
            <p className="mono contact-modal-eyebrow">Project Inquiry</p>
            <h3 id="inquiry-modal-title">Tell us what you are building.</h3>
          </div>
          <button
            type="button"
            className="contact-modal-close"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close inquiry modal"
          >
            ×
          </button>
        </div>

        <form ref={formRef} id="project-form" className="contact-modal-form" onSubmit={handleSubmit}>
          <input
            ref={honeypotRef}
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
          />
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
          <p className="form-note">
            Sends directly to our team — no email app needed.{' '}
            <a href="/privacy" target="_blank" rel="noopener noreferrer" className="legal-link">
              Privacy Policy
            </a>
            .
          </p>
          <p
            id="form-status"
            role="status"
            aria-live="polite"
            data-state={status.state === 'idle' ? undefined : status.state}
          >
            {status.text}
          </p>
        </form>
      </div>
    </div>
  );
}
