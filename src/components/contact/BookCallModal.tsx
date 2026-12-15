import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { CONTACT_EMAIL } from '../../data/landingData';
import { useFocusTrap } from '../../lib/useFocusTrap';
import { submitInquiry } from '../../services/contactService';
import { ArrowIcon } from '../common/ArrowIcon';

type BookingStep = 'date' | 'time' | 'details';
type CallChannel = 'google-meet' | 'phone';

interface BookCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScheduled: (summary: string) => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

const TIME_SLOTS = [
  { label: '09:30 AM', hour: 9, minute: 30 },
  { label: '10:30 AM', hour: 10, minute: 30 },
  { label: '11:30 AM', hour: 11, minute: 30 },
  { label: '02:00 PM', hour: 14, minute: 0 },
  { label: '03:30 PM', hour: 15, minute: 30 },
  { label: '05:00 PM', hour: 17, minute: 0 },
  { label: '06:30 PM', hour: 18, minute: 30 },
  { label: '08:00 PM', hour: 20, minute: 0 },
] as const;

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatReadableDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function BookCallModal({ isOpen, onClose, onScheduled }: BookCallModalProps) {
  const mountedRef = useRef(true);
  const modalRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useFocusTrap(isOpen, modalRef);

  const [today] = useState(() => startOfDay(new Date()));
  const [viewMonth, setViewMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [step, setStep] = useState<BookingStep>('date');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [channel, setChannel] = useState<CallChannel>('google-meet');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showTermsNote, setShowTermsNote] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorText, setErrorText] = useState('');

  const timeZone = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Time';
    } catch {
      return 'Local Time';
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setStep('date');
    setSelectedDate(null);
    setSelectedTime('');
    setName('');
    setEmail('');
    setChannel('google-meet');
    setPhone('');
    setAcceptedTerms(false);
    setShowTermsNote(false);
    setErrorText('');
    const current = startOfDay(new Date());
    setViewMonth(new Date(current.getFullYear(), current.getMonth(), 1));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isSubmitting) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  useEffect(() => {
    if (isOpen && step === 'details') {
      const frame = window.requestAnimationFrame(() => nameInputRef.current?.focus());
      return () => window.cancelAnimationFrame(frame);
    }
  }, [isOpen, step]);

  const monthLabel = viewMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const canGoPrevMonth =
    viewMonth.getFullYear() > today.getFullYear() ||
    (viewMonth.getFullYear() === today.getFullYear() &&
      viewMonth.getMonth() > today.getMonth());

  const calendarCells = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: Array<{ date: Date | null; disabled: boolean; isToday: boolean }> = [];

    for (let i = 0; i < firstWeekday; i++) {
      cells.push({ date: null, disabled: true, isToday: false });
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const cellDate = new Date(year, month, day);
      cells.push({
        date: cellDate,
        disabled: cellDate.getTime() < today.getTime(),
        isToday: toDateKey(cellDate) === toDateKey(today),
      });
    }
    return cells;
  }, [viewMonth, today]);

  const isSlotDisabled = (hour: number, minute: number) => {
    if (!selectedDate) return true;
    if (toDateKey(selectedDate) !== toDateKey(today)) return false;
    const now = new Date();
    const slotTime = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth(),
      selectedDate.getDate(),
      hour,
      minute,
    );
    return slotTime.getTime() <= now.getTime() + 30 * 60 * 1000;
  };

  const handleScheduleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting || !selectedDate || !selectedTime) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();

    if (channel === 'phone' && !cleanPhone) {
      setErrorText('Please enter your phone number for a phone call.');
      return;
    }

    setIsSubmitting(true);
    setErrorText('');

    const readableDate = formatReadableDate(selectedDate);
    const channelSummary =
      channel === 'google-meet' ? 'Google Meet video call' : `Phone call (${cleanPhone})`;

    const bookingMessage = [
      'CALL BOOKING REQUEST',
      `Date: ${readableDate}`,
      `Time: ${selectedTime} (${timeZone})`,
      `Format: ${channelSummary}`,
      'Consent: Client accepted Terms & Conditions and Privacy Policy.',
    ].join('\n');

    try {
      await submitInquiry({
        name: cleanName,
        email: cleanEmail,
        message: bookingMessage,
        website: website.trim(),
      });
      if (!mountedRef.current) return;
      onClose();
      onScheduled(`${readableDate} · ${selectedTime}`);
    } catch {
      if (!mountedRef.current) return;
      setErrorText(
        `Unable to schedule your event right now. Please try again or email ${CONTACT_EMAIL} directly.`,
      );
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
        className="contact-modal booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
      >
        <div className="contact-modal-header">
          <div>
            <p className="mono contact-modal-eyebrow">
              Discovery Call · {step === 'date' ? '01 / Date' : step === 'time' ? '02 / Time' : '03 / Details'}
            </p>
            <h3 id="booking-modal-title">
              {step === 'date'
                ? 'Select a date.'
                : step === 'time'
                  ? 'Pick a convenient time.'
                  : 'Complete your booking.'}
            </h3>
          </div>
          <button
            type="button"
            className="contact-modal-close"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close booking calendar"
          >
            ×
          </button>
        </div>

        <div className="booking-steps-bar" aria-hidden="true">
          <span className={step === 'date' ? 'is-current' : 'is-done'}>01. Date</span>
          <span className={step === 'time' ? 'is-current' : step === 'details' ? 'is-done' : ''}>
            02. Time
          </span>
          <span className={step === 'details' ? 'is-current' : ''}>03. Details</span>
        </div>

        {step === 'date' && (
          <div className="booking-calendar" data-booking-step="date">
            <div className="calendar-nav">
              <button
                type="button"
                className="calendar-nav-btn"
                disabled={!canGoPrevMonth}
                onClick={() =>
                  setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1))
                }
                aria-label="Previous month"
              >
                ←
              </button>
              <strong className="calendar-month-label">{monthLabel}</strong>
              <button
                type="button"
                className="calendar-nav-btn"
                onClick={() =>
                  setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1))
                }
                aria-label="Next month"
              >
                →
              </button>
            </div>

            <div className="calendar-grid calendar-weekdays" aria-hidden="true">
              {WEEKDAYS.map((day) => (
                <span key={day} className="mono">
                  {day}
                </span>
              ))}
            </div>

            <div className="calendar-grid calendar-days">
              {calendarCells.map((cell, index) => {
                if (!cell.date) {
                  return <span key={`empty-${index}`} className="calendar-empty" />;
                }
                const key = toDateKey(cell.date);
                const selected = selectedDate ? toDateKey(selectedDate) === key : false;
                return (
                  <button
                    key={key}
                    type="button"
                    disabled={cell.disabled}
                    aria-label={formatReadableDate(cell.date)}
                    aria-pressed={selected}
                    className={`calendar-day${cell.isToday ? ' is-today' : ''}${selected ? ' is-selected' : ''}`}
                    onClick={() => {
                      setSelectedDate(cell.date);
                      setSelectedTime('');
                      setStep('time');
                    }}
                  >
                    {cell.date.getDate()}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 'time' && selectedDate && (
          <div className="booking-times" data-booking-step="time">
            <div className="booking-summary-bar">
              <div>
                <strong>{formatReadableDate(selectedDate)}</strong>
                <p className="mono">30 min · {timeZone}</p>
              </div>
              <button
                type="button"
                className="booking-back-link"
                onClick={() => setStep('date')}
              >
                ← Change date
              </button>
            </div>

            <div className="time-slots-grid">
              {TIME_SLOTS.map((slot) => {
                const disabled = isSlotDisabled(slot.hour, slot.minute);
                const active = selectedTime === slot.label;
                return (
                  <button
                    key={slot.label}
                    type="button"
                    disabled={disabled}
                    aria-pressed={active}
                    className={`time-slot-btn${active ? ' is-selected' : ''}`}
                    onClick={() => {
                      setSelectedTime(slot.label);
                      setStep('details');
                    }}
                  >
                    {slot.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 'details' && selectedDate && selectedTime && (
          <form
            className="contact-modal-form booking-details-form"
            data-booking-step="details"
            onSubmit={handleScheduleSubmit}
          >
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
            />
            <div className="booking-summary-bar">
              <div>
                <strong>
                  {formatReadableDate(selectedDate)} at {selectedTime}
                </strong>
                <p className="mono">{timeZone}</p>
              </div>
              <button
                type="button"
                className="booking-back-link"
                onClick={() => setStep('time')}
              >
                ← Change time
              </button>
            </div>

            <label>
              Your name
              <input
                ref={nameInputRef}
                name="bookingName"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                maxLength={200}
                required
              />
            </label>

            <label>
              Email address
              <input
                name="bookingEmail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                maxLength={254}
                required
              />
            </label>

            <fieldset className="booking-channel-fieldset">
              <legend>Call format</legend>
              <div className="booking-channel-options">
                <label
                  className={`booking-channel-card${channel === 'google-meet' ? ' is-selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="callChannel"
                    value="google-meet"
                    checked={channel === 'google-meet'}
                    onChange={() => setChannel('google-meet')}
                  />
                  <span>
                    <strong>Google Meet</strong>
                    <small>Calendar invite with video link</small>
                  </span>
                </label>

                <label
                  className={`booking-channel-card${channel === 'phone' ? ' is-selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="callChannel"
                    value="phone"
                    checked={channel === 'phone'}
                    onChange={() => setChannel('phone')}
                  />
                  <span>
                    <strong>Phone call</strong>
                    <small>We call you on your number</small>
                  </span>
                </label>
              </div>
            </fieldset>

            {channel === 'phone' && (
              <label>
                Phone number
                <input
                  name="phoneNumber"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 234-5678"
                  autoComplete="tel"
                  minLength={7}
                  maxLength={25}
                  required
                />
              </label>
            )}

            <div className="booking-legal-box">
              <label className="booking-consent-row">
                <input
                  type="checkbox"
                  name="bookingConsent"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  required
                />
                <span>
                  I accept the{' '}
                  <a href="/terms" target="_blank" rel="noopener noreferrer" className="booking-terms-toggle">
                    Terms &amp; Conditions
                  </a>{' '}
                  and{' '}
                  <a href="/privacy" target="_blank" rel="noopener noreferrer" className="booking-terms-toggle">
                    Privacy Policy
                  </a>
                  . My details are used solely to coordinate this scheduled call.{' '}
                  <button
                    type="button"
                    className="booking-terms-toggle"
                    onClick={() => setShowTermsNote((prev) => !prev)}
                  >
                    {showTermsNote ? 'Hide summary' : 'Quick summary'}
                  </button>
                </span>
              </label>
              {showTermsNote && (
                <p className="booking-legal-detail">
                  Reditus Labs collects your name, email, preferred call time, and optional phone
                  number strictly to schedule and host your consultation. Your information is stored
                  privately for sales scheduling and never sold or shared with third parties.
                </p>
              )}
            </div>

            {errorText && (
              <p className="booking-error-msg" role="alert">
                {errorText}
              </p>
            )}

            <button
              type="submit"
              className="button"
              disabled={isSubmitting}
              aria-busy={isSubmitting || undefined}
            >
              {isSubmitting ? 'Scheduling…' : <>Schedule Event <ArrowIcon /></>}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
