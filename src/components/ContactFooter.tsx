import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE, SERVICES } from '../data/portfolio';
import './ContactFooter.css';

export interface ContactFooterProps {
  preselectedService?: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((service) => service.title),
  'Social Media Management Retainer',
  'Other Creative Brief',
];

const MARQUEE_ITEMS = Array.from({ length: 8 }, (_, index) => index);

function copyTextSafely(value: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard
      .writeText(value)
      .then(() => true)
      .catch(() => false);
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return Promise.resolve(ok);
  } catch {
    return Promise.resolve(false);
  }
}

export function ContactFooter({ preselectedService }: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [serviceSelection, setServiceSelection] = useState<{
    forProp: string | undefined;
    value: string;
  } | null>(null);
  const [details, setDetails] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedDraft, setSubmittedDraft] = useState<{
    forService: string;
    url: string;
  } | null>(null);

  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(
    null
  );
  const copyTimerRef = useRef<number | null>(null);

  const service =
    serviceSelection && serviceSelection.forProp === preselectedService
      ? serviceSelection.value
      : preselectedService && preselectedService.trim()
        ? preselectedService
        : SERVICE_OPTIONS[0];

  const submittedMailto =
    submittedDraft && submittedDraft.forService === service
      ? submittedDraft.url
      : null;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const availableOptions = useMemo(() => {
    if (service && !SERVICE_OPTIONS.includes(service)) {
      return [service, ...SERVICE_OPTIONS];
    }
    return SERVICE_OPTIONS;
  }, [service]);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    const success = await copyTextSafely(value);
    if (!success) return;

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    setCopiedField(field);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedField(null);
      copyTimerRef.current = null;
    }, 2500);
  };

  const formattedBriefBody = useMemo(() => {
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanDetails = details.trim();

    if (!cleanName && !cleanEmail && !cleanDetails) {
      return `Hi Gaurav, I would like to discuss ${service} for an upcoming project.`;
    }

    return [
      'Hi Gaurav,',
      '',
      `Name: ${cleanName || 'Not provided'}`,
      `Email: ${cleanEmail || 'Not provided'}`,
      `Service Needed: ${service}`,
      '',
      'Project Details:',
      cleanDetails || 'Let us discuss scope and timeline.',
    ].join('\n');
  }, [name, email, service, details]);

  const whatsappHref = useMemo(() => {
    return `https://wa.me/917268053237?text=${encodeURIComponent(
      formattedBriefBody
    )}`;
  }, [formattedBriefBody]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedDetails = details.trim();

    if (!trimmedName || !trimmedEmail || !trimmedDetails) {
      setFormError(
        'Please include your name, email address, and a brief outline of your project.'
      );
      setSubmittedDraft(null);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address so Gaurav can reply.');
      setSubmittedDraft(null);
      return;
    }

    setFormError(null);
    const subject = `Project Brief: ${service} — ${trimmedName}`;
    const mailtoUrl = `${PROFILE.emailHref}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(formattedBriefBody)}`;

    setSubmittedDraft({ forService: service, url: mailtoUrl });
    window.location.href = mailtoUrl;
  };

  return (
    <footer className="contact-footer">
      <div className="contact-ribbon" aria-label="Contact invitation banner">
        <div className="contact-ribbon__track" aria-hidden="true">
          <div className="contact-ribbon__group">
            {MARQUEE_ITEMS.map((idx) => (
              <span key={`a-${idx}`} className="contact-ribbon__item">
                <span>Contact Me</span>
                <span className="contact-ribbon__sep" />
                <span>Let&apos;s Create</span>
                <span className="contact-ribbon__sep" />
              </span>
            ))}
          </div>
          <div className="contact-ribbon__group">
            {MARQUEE_ITEMS.map((idx) => (
              <span key={`b-${idx}`} className="contact-ribbon__item">
                <span>Contact Me</span>
                <span className="contact-ribbon__sep" />
                <span>Let&apos;s Create</span>
                <span className="contact-ribbon__sep" />
              </span>
            ))}
          </div>
        </div>
      </div>

      <section id="contact" className="contact-console">
        <div className="wrap contact-console__grid">
          <div className="contact-info">
            <h2 className="contact-heading">
              Let&apos;s craft something <em>worth remembering</em>
            </h2>
            <p className="contact-lead">
              Ready for scroll-stopping social creatives, high-CTR YouTube
              thumbnails, event posters, or consistent agency-style brand
              management? Reach out directly or send a brief.
            </p>

            <div className="contact-profile-strip">
              <img
                src={PROFILE.portraitPhoto}
                alt={PROFILE.name}
                className="contact-profile-strip__img"
              />
              <div className="contact-profile-strip__meta">
                <span className="contact-profile-strip__name">
                  {PROFILE.name}
                </span>
                <span className="contact-profile-strip__status">
                  <span className="contact-status-dot" aria-hidden="true" />
                  <span>Available for Freelance &amp; Agency Projects</span>
                </span>
              </div>
            </div>

            <div className="contact-channels">
              <div className="contact-channel">
                <div className="contact-channel__main">
                  <span className="contact-channel__label">
                    <Mail size={14} aria-hidden="true" />
                    <span>Email</span>
                  </span>
                  <a href={PROFILE.emailHref} className="contact-channel__value">
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="contact-copy-btn"
                  onClick={() => handleCopy('email', PROFILE.email)}
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="contact-channel">
                <div className="contact-channel__main">
                  <span className="contact-channel__label">
                    <Phone size={14} aria-hidden="true" />
                    <span>Phone / WhatsApp</span>
                  </span>
                  <a
                    href={PROFILE.phoneHref}
                    className="contact-channel__value tabular-nums"
                  >
                    {PROFILE.phoneDisplay}
                  </a>
                </div>
                <button
                  type="button"
                  className="contact-copy-btn"
                  onClick={() => handleCopy('phone', PROFILE.phoneDisplay)}
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="contact-channel">
                <div className="contact-channel__main">
                  <span className="contact-channel__label">
                    <MapPin size={14} aria-hidden="true" />
                    <span>Location</span>
                  </span>
                  <span className="contact-channel__value">
                    {PROFILE.location}
                  </span>
                </div>
              </div>

              <div className="contact-channel">
                <div className="contact-channel__main">
                  <span className="contact-channel__label">
                    <FileText size={14} aria-hidden="true" />
                    <span>Resume PDF</span>
                  </span>
                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-channel__value contact-channel__resume"
                  >
                    <span>Download Gaurav_Rai_Resume.pdf</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <span className="sr-only" aria-live="polite">
              {copiedField === 'email'
                ? 'Email address copied to clipboard.'
                : copiedField === 'phone'
                  ? 'Phone number copied to clipboard.'
                  : ''}
            </span>
          </div>

          <div className="brief-card">
            <h3 className="brief-card__title">Start a project brief</h3>
            <p className="brief-card__subtitle">
              Fill in your scope below to prepare a formatted email draft or
              send straight to WhatsApp.
            </p>

            <form
              className="brief-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="brief-field-row">
                <div className="brief-field">
                  <label htmlFor="brief-name" className="brief-label">
                    Your Name
                  </label>
                  <input
                    id="brief-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="e.g. Aarav Verma"
                    className="brief-input"
                    autoComplete="name"
                  />
                </div>

                <div className="brief-field">
                  <label htmlFor="brief-email" className="brief-label">
                    Your Email
                  </label>
                  <input
                    id="brief-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="you@company.com"
                    className="brief-input"
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="brief-field">
                <label htmlFor="brief-service" className="brief-label">
                  Service Needed
                </label>
                <div className="brief-select-wrap">
                  <select
                    id="brief-service"
                    name="service"
                    value={service}
                    onChange={(event) => {
                      setServiceSelection({
                        forProp: preselectedService,
                        value: event.target.value,
                      });
                      if (formError) setFormError(null);
                    }}
                    className="brief-input brief-select"
                  >
                    {availableOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    className="brief-select-icon"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="brief-field">
                <label htmlFor="brief-details" className="brief-label">
                  Project Details
                </label>
                <textarea
                  id="brief-details"
                  name="details"
                  rows={4}
                  required
                  value={details}
                  onChange={(event) => {
                    setDetails(event.target.value);
                    if (formError) setFormError(null);
                  }}
                  placeholder="Share deliverables, target platforms (Instagram, LinkedIn, YouTube), and preferred deadline..."
                  className="brief-input brief-textarea"
                />
              </div>

              {formError && (
                <div className="brief-alert brief-alert--error" role="alert">
                  {formError}
                </div>
              )}

              {submittedMailto && (
                <div
                  className="brief-alert brief-alert--success"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <div>
                    <strong>Email brief drafted.</strong> If your mail app did
                    not open automatically,{' '}
                    <a href={submittedMailto} className="brief-alert__link">
                      click here to open the draft
                    </a>{' '}
                    or send directly on WhatsApp.
                  </div>
                </div>
              )}

              <div className="brief-actions">
                <button type="submit" className="btn-primary brief-submit-btn">
                  <Send size={16} aria-hidden="true" />
                  <span>Open Email Brief</span>
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-dark brief-whatsapp-btn"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
              </div>
            </form>
          </div>
        </div>

        <div className="wrap contact-footer-bar">
          <p className="contact-footer-bar__copy">
            © 2026 Gaurav Rai · Graphic Designer &amp; Social Media Manager ·
            Lucknow, India
          </p>

          <nav
            className="contact-footer-bar__links"
            aria-label="Direct contact links"
          >
            <a href={PROFILE.emailHref} className="footer-utility-link">
              Email
            </a>
            <a
              href={PROFILE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-utility-link"
            >
              WhatsApp
            </a>
            <a href={PROFILE.phoneHref} className="footer-utility-link">
              Call
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-utility-link"
            >
              Download Resume PDF
            </a>
          </nav>
        </div>
      </section>
    </footer>
  );
}
