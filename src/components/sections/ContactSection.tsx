import { useEffect, useRef, useState } from 'react';
import { ArrowIcon } from '../common/ArrowIcon';
import { SectionMarker } from '../common/SectionMarker';
import { BookCallModal } from '../contact/BookCallModal';
import { SendInquiryModal } from '../contact/SendInquiryModal';
import { Footer } from '../layout/Footer';

const TOOLTIP_DURATION_MS = 5000;

type ActiveModal = 'none' | 'inquiry' | 'booking';

interface TooltipState {
  visible: boolean;
  target: 'inquiry' | 'booking';
  message: string;
}

export function ContactSection() {
  const tooltipTimerRef = useRef<number | null>(null);
  const mountedRef = useRef(true);

  const [activeModal, setActiveModal] = useState<ActiveModal>('none');
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    target: 'inquiry',
    message: '',
  });

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (tooltipTimerRef.current !== null) {
        window.clearTimeout(tooltipTimerRef.current);
      }
    };
  }, []);

  const triggerTooltip = (target: 'inquiry' | 'booking', message: string) => {
    if (tooltipTimerRef.current !== null) {
      window.clearTimeout(tooltipTimerRef.current);
      tooltipTimerRef.current = null;
    }
    setTooltip({ visible: true, target, message });
    tooltipTimerRef.current = window.setTimeout(() => {
      tooltipTimerRef.current = null;
      if (mountedRef.current) {
        setTooltip((prev) => ({ ...prev, visible: false }));
      }
    }, TOOLTIP_DURATION_MS);
  };

  return (
    <section id="contact" className="paper contact" aria-labelledby="contact-heading">
      <div className="contact-bg" aria-hidden="true">
        <div className="contact-sun" />
        <img
          src="./assets/hero/mountain-back.png"
          alt=""
          className="contact-mountain contact-mountain--back"
        />
        <img
          src="./assets/hero/mountain-summit.png"
          alt=""
          className="contact-mountain contact-mountain--summit"
        />
        <img
          src="./assets/hero/mountain-front.png"
          alt=""
          className="contact-mountain contact-mountain--front"
        />
        <div className="contact-scrim" />
      </div>

      <div className="contact-stage">
        <div className="contact-center reveal">
          <SectionMarker number="06" label="Contact" />
          <h2 id="contact-heading">
            Great things start
            <br />
            <span>with a conversation.</span>
          </h2>
          <div className="orange-stroke contact-stroke" aria-hidden="true" />

          <div className="contact-cta-group">
            <div className="submit-tooltip-anchor">
              {tooltip.visible && tooltip.target === 'inquiry' && (
                <div
                  id="inquiry-tooltip"
                  className="inquiry-tooltip"
                  role="status"
                  aria-live="polite"
                >
                  <span className="inquiry-tooltip-badge" aria-hidden="true">
                    ✓
                  </span>
                  <p>{tooltip.message}</p>
                  <span className="inquiry-tooltip-track" aria-hidden="true">
                    <span className="inquiry-tooltip-timer" />
                  </span>
                </div>
              )}
              <button
                type="button"
                id="open-inquiry-btn"
                className="button"
                onClick={() => setActiveModal('inquiry')}
              >
                Send inquiry <ArrowIcon />
              </button>
            </div>

            <div className="submit-tooltip-anchor">
              {tooltip.visible && tooltip.target === 'booking' && (
                <div
                  id="booking-tooltip"
                  className="inquiry-tooltip inquiry-tooltip--right"
                  role="status"
                  aria-live="polite"
                >
                  <span className="inquiry-tooltip-badge" aria-hidden="true">
                    ✓
                  </span>
                  <p>{tooltip.message}</p>
                  <span className="inquiry-tooltip-track" aria-hidden="true">
                    <span className="inquiry-tooltip-timer" />
                  </span>
                </div>
              )}
              <button
                type="button"
                id="open-booking-btn"
                className="button button-outline"
                onClick={() => setActiveModal('booking')}
              >
                Book a call <ArrowIcon />
              </button>
            </div>
          </div>
        </div>
      </div>

      <SendInquiryModal
        isOpen={activeModal === 'inquiry'}
        onClose={() => setActiveModal('none')}
        onSubmitted={() =>
          triggerTooltip(
            'inquiry',
            'Your requirements were collected and the sales team will contact you shortly.',
          )
        }
      />

      <BookCallModal
        isOpen={activeModal === 'booking'}
        onClose={() => setActiveModal('none')}
        onScheduled={(summary) =>
          triggerTooltip(
            'booking',
            `Your call (${summary}) is confirmed and our sales team will connect with you shortly.`,
          )
        }
      />

      <Footer />
    </section>
  );
}
