import { FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, Phone, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

interface FormState {
  name: string;
  phone: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'success'; text: string }
  | { type: 'error'; text: string }
  | { type: 'unconfigured' };

const NAME_REGEX = /^[a-zA-Z\s']+$/;
const PHONE_REGEX = /^[01]?[- .]?(\([2-9]\d{2}\)|[2-9]\d{2})[- .]?\d{3}[- .]?\d{4}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });

  const contactEndpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const trimmedName = form.name.trim();
    const trimmedPhone = form.phone.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMsg = form.message.trim();

    if (!trimmedName || !NAME_REGEX.test(trimmedName)) {
      next.name = 'Please enter a valid name (letters, spaces, and apostrophes only).';
    }
    if (!trimmedPhone || !PHONE_REGEX.test(trimmedPhone)) {
      next.phone = 'Please enter a valid 10-digit phone number (e.g., 512.267.3308).';
    }
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!trimmedMsg) {
      next.message = 'Please include details about your roofing project or request.';
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus({
        type: 'error',
        text: 'Please review the highlighted fields and try again.',
      });
      return;
    }

    if (!contactEndpoint) {
      setStatus({ type: 'unconfigured' });
      return;
    }

    setStatus({ type: 'submitting' });
    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          contactName: form.name.trim(),
          contactPhone: form.phone.trim(),
          contactEmail: form.email.trim(),
          contactMessage: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setStatus({
        type: 'success',
        text: 'Your message has been sent!',
      });
      setForm({ name: '', phone: '', email: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        text: 'Your message could not be sent right now. Please call 512.267.3308 or email jeremy@wrightbrothersroofing.com directly.',
      });
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Roofing Estimate Request from ${form.name.trim() || 'Website Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nPhone: ${form.phone.trim()}\nEmail: ${form.email.trim()}\n\nMessage:\n${form.message.trim()}`
    );
    return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {status.type === 'success' && (
        <div
          role="status"
          className="flex items-start gap-2.5 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <p className="font-medium">{status.text}</p>
        </div>
      )}

      {status.type === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-4 rounded-lg bg-red-50 border border-red-200 text-red-900 text-sm"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <p className="font-medium">{status.text}</p>
        </div>
      )}

      {status.type === 'unconfigured' && (
        <div
          role="alert"
          className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-[#0B1F3A] text-sm space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-[#D96B27] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">
                Online form delivery requires a backend endpoint configuration.
              </p>
              <p className="mt-1 text-[#253247] leading-relaxed">
                This static deployment validates your request, but is not connected to the legacy{' '}
                <code className="px-1 py-0.5 bg-white rounded border border-amber-200 text-xs">
                  classes/contact-usSubmit.php
                </code>{' '}
                mailer. Set <code className="px-1 py-0.5 bg-white rounded border border-amber-200 text-xs">VITE_CONTACT_FORM_ENDPOINT</code> to enable direct web delivery, or send your validated inquiry below:
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5 pl-7">
            <a
              href={buildMailtoHref()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B1F3A] hover:bg-[#102A4C] text-white text-xs font-semibold transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              Send via Email Client
            </a>
            <a
              href={COMPANY_INFO.primaryPhoneHref}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D96B27] hover:bg-[#C25A1B] text-white text-xs font-semibold transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" />
              Call {COMPANY_INFO.primaryPhone}
            </a>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contactName" className="block text-sm font-medium text-[#0B1F3A] mb-1.5">
            Name <span className="text-[#D96B27]">*</span>
          </label>
          <input
            id="contactName"
            name="contactName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, name: e.target.value }));
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-white text-[#253247] focus:outline-none focus:ring-2 focus:ring-[#D96B27] ${
              errors.name ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="contactPhone" className="block text-sm font-medium text-[#0B1F3A] mb-1.5">
            Phone <span className="text-[#D96B27]">*</span>
          </label>
          <input
            id="contactPhone"
            name="contactPhone"
            type="tel"
            autoComplete="tel"
            placeholder="512.267.3308"
            value={form.phone}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, phone: e.target.value }));
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            aria-invalid={Boolean(errors.phone)}
            className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-white text-[#253247] focus:outline-none focus:ring-2 focus:ring-[#D96B27] ${
              errors.phone ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="contactEmail" className="block text-sm font-medium text-[#0B1F3A] mb-1.5">
          Email <span className="text-[#D96B27]">*</span>
        </label>
        <input
          id="contactEmail"
          name="contactEmail"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, email: e.target.value }));
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          aria-invalid={Boolean(errors.email)}
          className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-white text-[#253247] focus:outline-none focus:ring-2 focus:ring-[#D96B27] ${
            errors.email ? 'border-red-500' : 'border-slate-300'
          }`}
        />
        {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="contactMessage" className="block text-sm font-medium text-[#0B1F3A] mb-1.5">
          Message <span className="text-[#D96B27]">*</span>
        </label>
        <textarea
          id="contactMessage"
          name="contactMessage"
          rows={5}
          placeholder="Tell us about your roof, repair needs, or inspection request..."
          value={form.message}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, message: e.target.value }));
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          aria-invalid={Boolean(errors.message)}
          className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-white text-[#253247] focus:outline-none focus:ring-2 focus:ring-[#D96B27] ${
            errors.message ? 'border-red-500' : 'border-slate-300'
          }`}
        />
        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={status.type === 'submitting'}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#D96B27] hover:bg-[#C25A1B] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4" />
        <span>{status.type === 'submitting' ? 'Sending...' : 'Submit Form'}</span>
      </button>
    </form>
  );
}
