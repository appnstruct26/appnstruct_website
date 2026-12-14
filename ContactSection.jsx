import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Globe,
  Info,
  MapPin,
  MessageSquare,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { COMPANY_INFO, CORE_SERVICES } from '../data/companyData';
import './ContactSection.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection({ prefilledSubject = '' }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedPayload, setSubmittedPayload] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setForm((prev) => ({
        ...prev,
        subject: prefilledSubject,
      }));
      setErrors((prev) => ({ ...prev, subject: '' }));
      setSubmittedPayload(null);
    }
  }, [prefilledSubject]);

  const validate = () => {
    const nextErrors = {};
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name.';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!trimmedSubject) {
      nextErrors.subject = 'Please specify a subject or service of interest.';
    } else if (trimmedSubject.length < 3) {
      nextErrors.subject = 'Subject must be at least 3 characters.';
    }

    if (!trimmedMessage) {
      nextErrors.message = 'Please enter your project details or inquiry.';
    } else if (trimmedMessage.length < 10) {
      nextErrors.message = 'Message should be at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedPayload(null);
      return;
    }

    setErrors({});
    setCopied(false);
    setSubmittedPayload({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    });
  };

  const handleCopySummary = async () => {
    if (!submittedPayload) return;
    const summaryText = [
      `Inquiry for ${COMPANY_INFO.contactHeadingName}`,
      `Name: ${submittedPayload.name}`,
      `Email: ${submittedPayload.email}`,
      `Subject: ${submittedPayload.subject}`,
      `Message: ${submittedPayload.message}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal>
          <div className="section-header section-header--center">
            <span className="section-eyebrow">
              <span className="section-eyebrow-dot" />
              Get In Touch
            </span>
            <h2 className="section-title">
              Ready to Transform Your Business?{' '}
              <span className="text-gradient">Contact Us</span>
            </h2>
            <p className="section-subtitle">
              Let&apos;s build something extraordinary together. Share your project vision
              or connect with {COMPANY_INFO.contactHeadingName} at our Coimbatore
              headquarters.
            </p>
          </div>
        </Reveal>

        <div className="contact__grid">
          {/* Office & Official Details */}
          <Reveal delay={0.05}>
            <div className="contact__info-stack">
              <div className="glass-card contact__brand-card">
                <span className="contact__brand-eyebrow">Official Headquarters</span>
                <h3 className="contact__brand-name">
                  {COMPANY_INFO.contactHeadingName}
                </h3>
                <p className="contact__brand-desc">
                  Ready to craft your custom digital strategy across marketing, software
                  engineering, mobile applications, websites, and brand events.
                </p>
              </div>

              <div className="glass-card contact__detail-card">
                <span className="contact__detail-icon">
                  <MapPin size={20} />
                </span>
                <div>
                  <span className="contact__detail-label">Our Office</span>
                  <address className="contact__address">
                    {COMPANY_INFO.addressLines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </address>
                </div>
              </div>

              <div className="glass-card contact__detail-card">
                <span className="contact__detail-icon">
                  <Globe size={20} />
                </span>
                <div>
                  <span className="contact__detail-label">Official Website</span>
                  <a
                    href={COMPANY_INFO.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__website-link"
                  >
                    <span>{COMPANY_INFO.websiteDisplay}</span>
                    <ExternalLink size={15} />
                  </a>
                </div>
              </div>

              <div className="glass-card contact__detail-card">
                <span className="contact__detail-icon">
                  <MessageSquare size={20} />
                </span>
                <div>
                  <span className="contact__detail-label">Let&apos;s Talk</span>
                  <p className="contact__detail-text">
                    Select a service topic in the inquiry form and outline your goals to
                    prepare your project brief.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Inquiry Form */}
          <Reveal delay={0.12}>
            <div className="glass-card contact__form-card">
              <div className="contact__form-header">
                <h3>Start Your Project</h3>
                <p>
                  Fill out the project brief below. All fields are validated before
                  submission.
                </p>
              </div>

              <div className="contact__topic-chips" aria-label="Quick subject selection">
                {CORE_SERVICES.map((svc) => {
                  const isSelected = form.subject === svc.title;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      className={`contact__chip ${
                        isSelected ? 'contact__chip--active' : ''
                      }`}
                      onClick={() => {
                        setForm((prev) => ({ ...prev, subject: svc.title }));
                        setErrors((prev) => ({ ...prev, subject: '' }));
                      }}
                    >
                      {svc.title}
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSubmit} noValidate className="contact__form">
                <div className="contact__row">
                  <div className="contact__field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                    />
                    {errors.name && (
                      <span id="error-name" className="contact__error" role="alert">
                        <AlertCircle size={14} />
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="contact__field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                    />
                    {errors.email && (
                      <span id="error-email" className="contact__error" role="alert">
                        <AlertCircle size={14} />
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="e.g., Digital Marketing, Website Development, Product MVP"
                    value={form.subject}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'error-subject' : undefined}
                  />
                  {errors.subject && (
                    <span id="error-subject" className="contact__error" role="alert">
                      <AlertCircle size={14} />
                      {errors.subject}
                    </span>
                  )}
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell us about your business goals, timeline, and what you would like to build..."
                    value={form.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                  />
                  {errors.message && (
                    <span id="error-message" className="contact__error" role="alert">
                      <AlertCircle size={14} />
                      {errors.message}
                    </span>
                  )}
                </div>

                <button type="submit" className="btn btn--primary contact__submit">
                  <span>Start Your Project</span>
                  <ArrowRight size={18} />
                </button>
              </form>

              {/* Honest Backend Integration Notice */}
              {submittedPayload ? (
                <div className="contact__notice contact__notice--warning" role="status">
                  <div className="contact__notice-head">
                    <Info size={18} />
                    <strong>
                      Form Validated — Backend Email Integration Required to Send
                    </strong>
                  </div>
                  <p>
                    Your inquiry details passed validation, but this static website does
                    not have a backend server or email delivery API configured yet. No
                    message was transmitted. Connect an email endpoint (such as a backend
                    API, Formspree, or EmailJS) to enable live submissions, or copy your
                    prepared brief below.
                  </p>
                  <div className="contact__notice-actions">
                    <button
                      type="button"
                      className="btn btn--ghost"
                      onClick={handleCopySummary}
                    >
                      {copied ? <Check size={15} /> : <Copy size={15} />}
                      <span>
                        {copied ? 'Inquiry Copied' : 'Copy Inquiry Details'}
                      </span>
                    </button>
                  </div>
                </div>
              ) : (
                <p className="contact__backend-hint">
                  <Info size={14} />
                  <span>
                    Note: Live form transmission requires connecting a backend API or
                    email service endpoint.
                  </span>
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
