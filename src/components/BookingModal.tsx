import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Armchair,
  CheckCircle,
  CookingPot,
  HouseLine,
  Storefront,
  TelevisionSimple,
  WhatsappLogo,
  X,
  type Icon,
} from '@phosphor-icons/react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CONTACT_INFO } from '../data/content';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Visible, tabbable controls inside `root`, in DOM order. Radio groups keep only the checked (or first) radio. */
function getFocusable(root: HTMLElement): HTMLElement[] {
  const seenRadioGroups = new Set<string>();
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => {
    if (el.getClientRects().length === 0 && !(el instanceof HTMLInputElement)) return false;
    if (el instanceof HTMLInputElement && el.type === 'radio') {
      const group = root.querySelectorAll<HTMLInputElement>(`input[type="radio"][name="${el.name}"]`);
      const pick = Array.from(group).find((r) => r.checked) ?? group[0];
      if (seenRadioGroups.has(el.name) || el !== pick) return false;
      seenRadioGroups.add(el.name);
    }
    return true;
  });
}

interface BookingModalProps {
  isOpen: boolean;
  initialScope?: string;
  initialNote?: string;
  onClose: () => void;
}

interface EnquiryConfirmation {
  refCode: string;
  name: string;
  phone: string;
  area: string;
  scope: string;
  homeType: string;
  notes: string;
}

/* Step 1 tiles. `value` matches the enquiryScope strings used across the site. */
const NEEDS: { value: string; label: string; hint: string; icon: Icon }[] = [
  { value: 'Full Home Interiors', label: 'Full home interiors', hint: 'Every space, one team', icon: HouseLine },
  { value: 'Modular Kitchen', label: 'Modular kitchen', hint: 'Cabinets, lofts, counters', icon: CookingPot },
  { value: 'Wardrobes and Bedrooms', label: 'Wardrobes and bedrooms', hint: 'Sliding, hinged, lofts', icon: Armchair },
  { value: 'Pooja Room / TV Unit', label: 'Pooja room / TV unit', hint: 'Mandapams, feature walls', icon: TelevisionSimple },
  { value: 'Commercial Spaces', label: 'Commercial spaces', hint: 'Counters, displays, lighting', icon: Storefront },
];

const HOME_TYPES = [
  '2BHK apartment',
  '3BHK apartment',
  'Independent house / villa',
  'Commercial space',
  'Home renovation',
];

const STEP_TITLES = [
  'What would you like done?',
  'Tell us about the property',
  'Where can we reach you?',
];

const easeOut = [0.23, 1, 0.32, 1] as const;

export function BookingModal({
  isOpen,
  initialScope = '',
  initialNote = '',
  onClose,
}: BookingModalProps) {
  const [step, setStep] = useState(0);
  const [scope, setScope] = useState('');
  const [homeType, setHomeType] = useState('');
  const [area, setArea] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<EnquiryConfirmation | null>(null);
  const advanceTimer = useRef<number | undefined>(undefined);
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocusTo = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  const scopeLabel = NEEDS.find((n) => n.value === scope)?.label ?? scope;

  useEffect(() => {
    if (isOpen) {
      setStep(0);
      setScope(NEEDS.some((n) => n.value === initialScope) ? initialScope : '');
      setHomeType('');
      setArea('');
      setName('');
      setPhone('');
      setError(null);
      setConfirmation(null);
    }
    return () => window.clearTimeout(advanceTimer.current);
  }, [isOpen, initialScope]);

  // While open, everything behind the dialog is inert: no clicks, no Tab stops,
  // hidden from screen readers. On close, focus goes back to whatever opened it.
  useEffect(() => {
    if (!isOpen) return;
    returnFocusTo.current = document.activeElement as HTMLElement | null;
    const overlay = overlayRef.current;
    const siblings = overlay?.parentElement
      ? Array.from(overlay.parentElement.children).filter(
          (el): el is HTMLElement => el !== overlay && el instanceof HTMLElement && !el.inert,
        )
      : [];
    siblings.forEach((el) => (el.inert = true));
    return () => {
      siblings.forEach((el) => (el.inert = false));
      returnFocusTo.current?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  // Each step (and the confirmation) replaces the controls under focus, so move
  // focus to the new step's first control rather than letting it fall to <body>.
  useEffect(() => {
    if (!isOpen) return;
    const frame = requestAnimationFrame(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const first = getFocusable(panel).find((el) => !el.classList.contains('enq-close'));
      (first ?? panel).focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [isOpen, step, confirmation]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      // Keep Tab cycling inside the dialog.
      if (e.key === 'Tab' && panelRef.current) {
        const items = getFocusable(panelRef.current);
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || !panelRef.current.contains(active))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (active === last || !panelRef.current.contains(active))) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const stepReady =
    step === 0 ? scope !== '' : step === 1 ? homeType !== '' && area.trim().length >= 2 : true;

  const pickScope = (value: string) => {
    setScope(value);
    // Picking a tile is the whole of step 1, so move on after a beat to show the selection.
    window.clearTimeout(advanceTimer.current);
    advanceTimer.current = window.setTimeout(() => setStep((s) => (s === 0 ? 1 : s)), 180);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (step < 2) {
      if (stepReady) {
        setError(null);
        setStep(step + 1);
      }
      return;
    }

    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your name.');
      return;
    }

    if (digitsOnly.length < 10 || digitsOnly.length > 12) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setError(null);
    const randomNum = Math.floor(100 + Math.random() * 900);
    setConfirmation({
      refCode: `MN-TN-${randomNum}`,
      name: trimmedName,
      phone: digitsOnly.slice(-10),
      area: area.trim(),
      homeType,
      scope: scopeLabel,
      notes: initialNote.trim(),
    });
  };

  const buildWhatsappConfirmHref = (c: EnquiryConfirmation) => {
    const lines = [
      `Hi MN Interiors, I just submitted an enquiry (${c.refCode}).`,
      `Name: ${c.name}`,
      `Phone: +91 ${c.phone}`,
      `Area: ${c.area}`,
      `Property: ${c.homeType}`,
      `Requirement: ${c.scope}`,
      c.notes ? `Notes: ${c.notes}` : '',
    ].filter(Boolean);
    return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const stepMotion = {
    initial: reduceMotion
      ? { opacity: 0 }
      : { opacity: 0, transform: 'translateY(8px)' },
    animate: { opacity: 1, transform: 'translateY(0px)' },
    transition: { duration: 0.22, ease: easeOut },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="enquiry-overlay"
          ref={overlayRef}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--ink-overlay)] p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.2, ease: easeOut } }}
          exit={{ opacity: 0, transition: { duration: 0.15, ease: easeOut } }}
        >
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            className="enq-modal outline-none max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-[20px] bg-[var(--white)] p-[32px] text-[var(--ink)] max-[680px]:px-[20px] max-[680px]:py-[24px]"
            onClick={(e) => e.stopPropagation()}
            initial={
              reduceMotion
                ? { opacity: 0, transform: 'scale(1)' }
                : { opacity: 0, transform: 'scale(0.96)' }
            }
            animate={{
              opacity: 1,
              transform: 'scale(1)',
              transition: { duration: 0.25, ease: easeOut },
            }}
            exit={
              reduceMotion
                ? { opacity: 0, transition: { duration: 0.15 } }
                : {
                    opacity: 0,
                    transform: 'scale(0.96)',
                    transition: { duration: 0.15, ease: easeOut },
                  }
            }
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow-label text-[var(--pink-aa)]">
                  {confirmation ? 'Enquiry ready to send' : 'Consultation call · 3 quick questions'}
                </p>
                <h2
                  id="enquiry-modal-title"
                  className="font-display mt-1.5 text-[30px] leading-[1.1] font-medium tracking-[-0.01em]"
                >
                  {confirmation
                    ? `Thank you, ${confirmation.name.split(' ')[0]}`
                    : "Let's plan your interiors"}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry dialog"
                className="enq-close flex h-[40px] w-[40px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--mist)] text-[var(--graphite)]"
              >
                <X size={18} weight="bold" aria-hidden="true" />
              </button>
            </div>

            {confirmation ? (
              <motion.div className="mt-6" {...stepMotion}>
                <div className="flex items-center gap-3 rounded-[14px] border border-[#EFD3C6] bg-[#FBF1EC] p-5">
                  <motion.span
                    className="inline-flex shrink-0"
                    initial={
                      reduceMotion
                        ? { opacity: 0, transform: 'scale(1)' }
                        : { opacity: 0, transform: 'scale(0.9)' }
                    }
                    animate={{ opacity: 1, transform: 'scale(1)' }}
                    transition={
                      reduceMotion
                        ? { duration: 0.2 }
                        : { type: 'spring', duration: 0.5, bounce: 0.2, delay: 0.1 }
                    }
                  >
                    <CheckCircle size={30} weight="fill" className="text-[var(--pink)]" />
                  </motion.span>
                  <div>
                    <p className="text-[14px] text-[var(--muted)]">Enquiry reference</p>
                    <p className="text-[20px] font-bold tracking-[-0.01em] tabular-nums">
                      {confirmation.refCode}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-[16px] leading-[1.6] text-[var(--graphite)]">
                  For the fastest reply, send these details to us on WhatsApp, or call{' '}
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="font-semibold text-[var(--ink)] underline decoration-[var(--pink)] underline-offset-4 tabular-nums"
                  >
                    {CONTACT_INFO.phoneLocal}
                  </a>
                  .
                </p>

                <dl className="mt-4 divide-y divide-[var(--line)] rounded-[14px] border border-[var(--line)] bg-white px-5">
                  {[
                    ['Area', confirmation.area],
                    ['Property', confirmation.homeType],
                    ['Requirement', confirmation.scope],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-3 py-3 text-[15px]">
                      <dt className="text-[var(--muted)]">{label}</dt>
                      <dd className="text-right font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href={buildWhatsappConfirmHref(confirmation)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pink btn-md w-full"
                  >
                    <WhatsappLogo size={19} weight="fill" aria-hidden="true" />
                    <span>Send details on WhatsApp</span>
                  </a>
                  <button type="button" onClick={onClose} className="enq-back btn-md w-full">
                    Done
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="enq-progress" aria-hidden="true">
                  {STEP_TITLES.map((t, i) => (
                    <i key={t} className={i <= step ? 'is-on' : undefined}>
                      <b />
                    </i>
                  ))}
                </div>

                <p className="text-[14px] font-semibold text-[var(--muted)]">
                  Step {step + 1} of 3
                </p>

                <motion.div key={step} className="mt-2" {...stepMotion}>
                  {step === 0 && (
                    <fieldset>
                      <legend className="mb-3 text-[17px] font-bold">{STEP_TITLES[0]}</legend>
                      <div className="enq-tiles">
                        {NEEDS.map(({ value, label, hint, icon: TileIcon }) => (
                          <label key={value} className="enq-tile">
                            <input
                              type="radio"
                              name="enquiry-scope"
                              value={value}
                              checked={scope === value}
                              onChange={() => pickScope(value)}
                            />
                            <span>
                              <TileIcon size={22} weight="duotone" aria-hidden="true" />
                              <b>{label}</b>
                              <small>{hint}</small>
                            </span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  )}

                  {step === 1 && (
                    <div className="space-y-5">
                      <fieldset>
                        <legend className="mb-3 text-[17px] font-bold">{STEP_TITLES[1]}</legend>
                        <div className="enq-chips">
                          {HOME_TYPES.map((t) => (
                            <label key={t} className="enq-chip">
                              <input
                                type="radio"
                                name="enquiry-hometype"
                                value={t}
                                checked={homeType === t}
                                onChange={() => setHomeType(t)}
                              />
                              <span>{t}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>

                      <div>
                        <label htmlFor="enquiry-area" className="enq-label">
                          Your area
                        </label>
                        <input
                          id="enquiry-area"
                          type="text"
                          value={area}
                          onChange={(e) => setArea(e.target.value)}
                          placeholder="e.g. Porur, Tambaram, Coimbatore"
                          autoComplete="address-level2"
                          className="enq-input"
                        />
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-4">
                      <p className="text-[17px] font-bold">{STEP_TITLES[2]}</p>
                      <div>
                        <label htmlFor="enquiry-name" className="enq-label">
                          Your name
                        </label>
                        <input
                          id="enquiry-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Karthik Sundar"
                          autoComplete="name"
                          className="enq-input"
                        />
                      </div>
                      <div>
                        <label htmlFor="enquiry-phone" className="enq-label">
                          Mobile number
                        </label>
                        <input
                          id="enquiry-phone"
                          type="tel"
                          inputMode="numeric"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="98403 84824"
                          autoComplete="tel"
                          className="enq-input tabular-nums"
                        />
                      </div>
                      <p className="text-[14px] text-[var(--muted)]">
                        {scopeLabel} · {homeType} · {area.trim()}
                      </p>
                    </div>
                  )}
                </motion.div>

                {error && (
                  <p
                    role="alert"
                    className="mt-4 rounded-[10px] border border-[var(--accent-border)] bg-[var(--accent-wash)] px-3.5 py-2.5 text-[15px] font-medium text-[var(--pink-aa)]"
                  >
                    {error}
                  </p>
                )}

                <div className="mt-6 flex gap-2.5">
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setError(null);
                        setStep(step - 1);
                      }}
                      className="enq-back px-5"
                    >
                      Back
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={!stepReady}
                    className="btn-pink btn-lg flex-1 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <span>{step === 2 ? 'Book my consultation' : 'Next'}</span>
                    <ArrowRight size={16} weight="bold" className="btn-arrow" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-4 text-center text-[14px] text-[var(--muted)]">
                  Prefer to talk? Call{' '}
                  <a href={CONTACT_INFO.phoneHref} className="font-semibold text-[var(--ink)] underline underline-offset-4 tabular-nums">
                    {CONTACT_INFO.phoneLocal}
                  </a>{' '}
                  or{' '}
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[var(--ink)] underline underline-offset-4"
                  >
                    WhatsApp us
                  </a>
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
