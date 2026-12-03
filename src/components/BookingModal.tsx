import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Armchair,
  Bathtub,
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

interface EnquiryDraft {
  scope: string;
  homeType: string;
  area: string;
  name: string;
  phone: string;
}

type FieldErrors = Partial<Record<'scope' | 'homeType' | 'area' | 'name' | 'phone', string>>;

/* Step 1 tiles. `value` matches the enquiryScope strings used across the site. */
const NEEDS: { value: string; label: string; hint: string; icon: Icon }[] = [
  { value: 'Full Home Interiors', label: 'Full home interiors', hint: 'Every room, one team', icon: HouseLine },
  { value: 'Modular Kitchen', label: 'Modular kitchen', hint: 'Cabinets, lofts, counters', icon: CookingPot },
  { value: 'Wardrobes and Bedrooms', label: 'Wardrobes and bedrooms', hint: 'Sliding, hinged, lofts', icon: Armchair },
  { value: 'Pooja Room / TV Unit', label: 'Pooja room / TV unit', hint: 'Mandapams, feature walls', icon: TelevisionSimple },
  { value: 'Bathroom or Single Room', label: 'Bathroom or single room', hint: 'Vanities, study, one room', icon: Bathtub },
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

const DRAFT_KEY = 'mn-enquiry-draft';
const EMPTY_DRAFT: EnquiryDraft = { scope: '', homeType: '', area: '', name: '', phone: '' };

function readDraft(): EnquiryDraft {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    return raw ? { ...EMPTY_DRAFT, ...JSON.parse(raw) } : EMPTY_DRAFT;
  } catch {
    return EMPTY_DRAFT;
  }
}

/** Keeps the last 10 digits, so "+91 98…", "098…" and "98…" all work. */
const mobileDigits = (value: string) => value.replace(/\D/g, '').slice(-10);

const easeOut = [0.23, 1, 0.32, 1] as const;

export function BookingModal({
  isOpen,
  initialScope = '',
  initialNote = '',
  onClose,
}: BookingModalProps) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<EnquiryDraft>(EMPTY_DRAFT);
  const [errors, setErrors] = useState<FieldErrors>({});
  // Set once WhatsApp has been opened with the details: the visitor finishes there.
  const [handedOff, setHandedOff] = useState<string | null>(null);
  const advanceTimer = useRef<number | undefined>(undefined);
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocusTo = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  const { scope, homeType, area, name, phone } = draft;
  const scopeLabel = NEEDS.find((n) => n.value === scope)?.label ?? scope;
  const interest = initialNote.replace(/^Interested in a similar style to:\s*/i, '').trim();

  const update = (patch: Partial<EnquiryDraft>) => {
    setDraft((d) => ({ ...d, ...patch }));
    setErrors((e) => {
      const next = { ...e };
      (Object.keys(patch) as (keyof EnquiryDraft)[]).forEach((k) => delete next[k]);
      return next;
    });
  };

  // Opening restores an unfinished draft (an accidental close loses nothing). A scope
  // chosen on the page wins, and then step 1 is already answered.
  useEffect(() => {
    if (!isOpen) return;
    const saved = readDraft();
    const preset = NEEDS.some((n) => n.value === initialScope) ? initialScope : '';
    const next = preset ? { ...saved, scope: preset } : saved;
    setDraft(next);
    // Resume at the first step that still needs an answer.
    setStep(!next.scope ? 0 : !next.homeType || next.area.trim().length < 2 ? 1 : 2);
    setErrors({});
    setHandedOff(null);
    return () => window.clearTimeout(advanceTimer.current);
  }, [isOpen, initialScope]);

  useEffect(() => {
    if (!isOpen || handedOff) return;
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      /* private mode: the draft just isn't kept */
    }
  }, [draft, isOpen, handedOff]);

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

  // Each step (and the hand-off screen) replaces the controls under focus, so move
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
  }, [isOpen, step, handedOff]);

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

  const pickScope = (value: string) => {
    update({ scope: value });
    // Picking a tile is the whole of step 1, so move on after a beat to show the selection.
    window.clearTimeout(advanceTimer.current);
    advanceTimer.current = window.setTimeout(() => setStep((s) => (s === 0 ? 1 : s)), 180);
  };

  const validate = (forStep: number): FieldErrors => {
    const found: FieldErrors = {};
    if (forStep === 0 && !scope) found.scope = 'Choose what you would like done.';
    if (forStep === 1) {
      if (!homeType) found.homeType = 'Choose the type of property.';
      if (area.trim().length < 2) found.area = 'Enter your area or town, for example Porur.';
    }
    if (forStep === 2) {
      if (name.trim().length < 2) found.name = 'Enter your name.';
      if (mobileDigits(phone).length !== 10) found.phone = 'Enter a 10-digit mobile number.';
    }
    return found;
  };

  const buildWhatsappHref = () => {
    const lines = [
      'Hi MN Interiors, I would like a free quote.',
      `Name: ${name.trim()}`,
      `Mobile: +91 ${mobileDigits(phone)}`,
      `Area: ${area.trim()}`,
      `Property: ${homeType}`,
      `Requirement: ${scopeLabel}`,
      interest ? `Interested in: ${interest}` : '',
    ].filter(Boolean);
    return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(step);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // Send focus to the first field that needs attention.
      const firstKey = Object.keys(found)[0];
      requestAnimationFrame(() =>
        panelRef.current
          ?.querySelector<HTMLElement>(`[data-field="${firstKey}"]`)
          ?.focus({ preventScroll: false }),
      );
      return;
    }
    if (step < 2) {
      setStep(step + 1);
      return;
    }
    // The enquiry is delivered by WhatsApp: open the chat with every detail typed in.
    const href = buildWhatsappHref();
    window.open(href, '_blank', 'noopener,noreferrer');
    setHandedOff(href);
    try {
      sessionStorage.removeItem(DRAFT_KEY);
    } catch {
      /* ignore */
    }
  };

  const errorText = (key: keyof FieldErrors) =>
    errors[key] ? (
      <p id={`enquiry-${key}-error`} className="enq-error">
        {errors[key]}
      </p>
    ) : null;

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
          // Backdrop taps close it; the draft is kept, so nothing typed is lost.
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
              <h2
                id="enquiry-modal-title"
                className="font-display text-[30px] leading-[1.1] font-medium tracking-[-0.01em]"
              >
                {handedOff ? 'Finish in WhatsApp' : 'Get a free quote'}
              </h2>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry dialog"
                className="enq-close flex h-[40px] w-[40px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--mist)] text-[var(--graphite)]"
              >
                <X size={18} weight="bold" aria-hidden="true" />
              </button>
            </div>

            {handedOff ? (
              <motion.div className="mt-4" {...stepMotion}>
                <p className="text-[16px] leading-[1.6] text-[var(--graphite)]">
                  WhatsApp has opened with your details typed in. <span className="say-touch">Tap</span><span className="say-pointer">Click</span> <b>Send</b> there and we will
                  reply to fix a free site visit.
                </p>
                <p className="mt-3 text-[15px] leading-[1.6] text-[var(--muted)]">
                  Didn't open? Use the button below, or call us on{' '}
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="font-semibold text-[var(--ink)] underline decoration-[var(--pink)] underline-offset-4 tabular-nums"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                  .
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href={handedOff}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pink btn-md w-full"
                  >
                    <WhatsappLogo size={19} weight="fill" aria-hidden="true" />
                    <span>Open WhatsApp again</span>
                  </a>
                  <button type="button" onClick={onClose} className="enq-back btn-md w-full">
                    Close
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-4">
                <div className="enq-progress" aria-hidden="true">
                  {STEP_TITLES.map((t, i) => (
                    <i key={t} className={i <= step ? 'is-on' : undefined}>
                      <b />
                    </i>
                  ))}
                </div>

                <p className="text-[13px] font-semibold text-[var(--muted)]">
                  Step {step + 1} of 3
                </p>

                <motion.div key={step} className="mt-2" {...stepMotion}>
                  {step === 0 && (
                    <fieldset
                      aria-describedby={errors.scope ? 'enquiry-scope-error' : undefined}
                    >
                      <legend className="mb-3 text-[17px] font-bold">{STEP_TITLES[0]}</legend>
                      <div className="enq-tiles">
                        {NEEDS.map(({ value, label, hint, icon: TileIcon }, i) => (
                          <label key={value} className="enq-tile">
                            <input
                              type="radio"
                              name="enquiry-scope"
                              value={value}
                              checked={scope === value}
                              onChange={() => pickScope(value)}
                              data-field={i === 0 ? 'scope' : undefined}
                            />
                            <span>
                              <TileIcon size={22} weight="duotone" aria-hidden="true" />
                              <b>{label}</b>
                              <small>{hint}</small>
                            </span>
                          </label>
                        ))}
                      </div>
                      {errorText('scope')}
                    </fieldset>
                  )}

                  {step === 1 && (
                    <div className="space-y-5">
                      <div className="enq-chosen">
                        <span>
                          {scopeLabel}
                          {interest ? ` · ${interest}` : ''}
                        </span>
                        <button type="button" onClick={() => setStep(0)}>
                          Change
                        </button>
                      </div>
                      <fieldset
                        aria-describedby={errors.homeType ? 'enquiry-homeType-error' : undefined}
                      >
                        <legend className="mb-3 text-[17px] font-bold">{STEP_TITLES[1]}</legend>
                        <div className="enq-chips">
                          {HOME_TYPES.map((t, i) => (
                            <label key={t} className="enq-chip">
                              <input
                                type="radio"
                                name="enquiry-hometype"
                                value={t}
                                checked={homeType === t}
                                onChange={() => update({ homeType: t })}
                                data-field={i === 0 ? 'homeType' : undefined}
                              />
                              <span>{t}</span>
                            </label>
                          ))}
                        </div>
                        {errorText('homeType')}
                      </fieldset>

                      <div>
                        <label htmlFor="enquiry-area" className="enq-label">
                          Your area
                        </label>
                        <input
                          id="enquiry-area"
                          data-field="area"
                          type="text"
                          value={area}
                          onChange={(e) => update({ area: e.target.value })}
                          placeholder="e.g. Porur, Tambaram, Coimbatore"
                          autoComplete="address-level2"
                          aria-invalid={Boolean(errors.area)}
                          aria-describedby={errors.area ? 'enquiry-area-error' : undefined}
                          className="enq-input"
                        />
                        {errorText('area')}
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
                          data-field="name"
                          type="text"
                          value={name}
                          onChange={(e) => update({ name: e.target.value })}
                          placeholder="Karthik Sundar"
                          autoComplete="name"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                          className="enq-input"
                        />
                        {errorText('name')}
                      </div>
                      <div>
                        <label htmlFor="enquiry-phone" className="enq-label">
                          Mobile number
                        </label>
                        <div className="enq-tel">
                          <span aria-hidden="true">+91</span>
                          <input
                            id="enquiry-phone"
                            data-field="phone"
                            type="tel"
                            inputMode="numeric"
                            value={phone}
                            onChange={(e) => update({ phone: e.target.value })}
                            placeholder="10-digit mobile"
                            maxLength={15}
                            autoComplete="tel-national"
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                            className="enq-input tabular-nums"
                          />
                        </div>
                        {errorText('phone')}
                      </div>
                      <p className="text-[14px] text-[var(--muted)]">
                        {scopeLabel} · {homeType} · {area.trim()}
                      </p>
                    </div>
                  )}
                </motion.div>

                <div className="mt-6 flex gap-2.5">
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setErrors({});
                        setStep(step - 1);
                      }}
                      className="enq-back px-5"
                    >
                      Back
                    </button>
                  )}
                  <button type="submit" className="btn-pink btn-lg flex-1">
                    {step === 2 ? (
                      <>
                        <WhatsappLogo size={19} weight="fill" aria-hidden="true" />
                        <span>Send on WhatsApp</span>
                      </>
                    ) : (
                      <>
                        <span>Next</span>
                        <ArrowRight size={16} weight="bold" className="btn-arrow" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-4 text-center text-[14px] text-[var(--muted)]">
                  {step === 2
                    ? <>Opens WhatsApp with these details typed in. Nothing is sent until you <span className="say-touch">tap</span><span className="say-pointer">click</span> Send.</>
                    : null}
                  {step === 2 ? <br /> : null}
                  Prefer to talk? Call{' '}
                  <a href={CONTACT_INFO.phoneHref} className="font-semibold text-[var(--ink)] underline underline-offset-4 tabular-nums">
                    {CONTACT_INFO.phoneDisplay}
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
