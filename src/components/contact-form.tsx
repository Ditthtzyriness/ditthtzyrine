'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { contactSchema } from '@/lib/validations';
import { site } from '@/data/site';
import { cn } from '@/lib/utils';

type Status = 'idle' | 'submitting' | 'success' | 'error';
type SuccessData = { delivered: boolean; message?: string };

const inputClass =
  'w-full rounded-md border bg-obsidian/60 px-4 py-3 text-[15px] text-ivory placeholder:text-muted/60 transition-colors duration-300 focus:border-olive focus:outline-none';
const errorBorder = 'border-[#C99B7A]';
const errorText = 'mt-1.5 text-xs text-[#C99B7A]';

const emptyFieldErrors = { name: '', email: '', subject: '', message: '' };

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>(emptyFieldErrors);
  const [result, setResult] = useState<SuccessData | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const reduce = useReducedMotion();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const parsed = contactSchema.safeParse({
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      subject: String(data.get('subject') ?? ''),
      message: String(data.get('message') ?? ''),
      company: String(data.get('company') ?? '')
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = { ...emptyFieldErrors };
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors(emptyFieldErrors);
    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data)
      });
      const data = await response.json();

      if (response.ok && data.ok) {
        setResult({ delivered: Boolean(data.delivered), message: data.message });
        setStatus('success');
        form.reset();
      } else {
        if (data.fieldErrors) {
          const nextErrors: Record<string, string> = { ...emptyFieldErrors };
          for (const [key, message] of Object.entries<string>(data.fieldErrors)) {
            if (key in nextErrors) nextErrors[key] = message;
          }
          setFieldErrors(nextErrors);
        }
        setErrorMessage(
          typeof data.error === 'string' && data.error.length > 0
            ? data.error
            : 'Something went wrong. Please try again.'
        );
        setStatus('error');
      }
    } catch {
      setErrorMessage(
        'The request could not be completed. Please check your connection and try again.'
      );
      setStatus('error');
    }
  }

  function reset() {
    setStatus('idle');
    setResult(null);
    setErrorMessage('');
  }

  if (status === 'success' && result) {
    return (
      <motion.div
        initial={reduce ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        role="status"
        aria-live="polite"
        className="rounded-lg border bg-surface-2 p-8"
      >
        <CheckCircle2 className="h-6 w-6 text-olive" aria-hidden />
        {result.delivered ? (
          <>
            <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-ivory">
              Message sent.
            </h3>
            <p className="body mt-3">
              Thank you — your message was delivered. I read every message personally and reply as
              soon as possible.
            </p>
          </>
        ) : (
          <>
            <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-ivory">
              Almost there.
            </h3>
            <p className="body mt-3">
              {result.message ??
                'Your message passed validation, but direct email delivery is not configured on this deployment yet.'}{' '}
              Please reach out directly at{' '}
              <a
                href={`mailto:${site.email}`}
                className="text-olive underline underline-offset-4 transition-colors hover:text-beige"
              >
                {site.email}
              </a>
              .
            </p>
          </>
        )}
        <button type="button" onClick={reset} className="btn-secondary mt-7">
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="relative rounded-lg border bg-surface-2 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label-muted block">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? 'name-error' : undefined}
            className={cn(inputClass, 'mt-2', fieldErrors.name && errorBorder)}
          />
          {fieldErrors.name && (
            <p id="name-error" className={errorText}>
              {fieldErrors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="label-muted block">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'email-error' : undefined}
            className={cn(inputClass, 'mt-2', fieldErrors.email && errorBorder)}
          />
          {fieldErrors.email && (
            <p id="email-error" className={errorText}>
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="subject" className="label-muted block">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          autoComplete="off"
          required
          aria-invalid={Boolean(fieldErrors.subject)}
          aria-describedby={fieldErrors.subject ? 'subject-error' : undefined}
          className={cn(inputClass, 'mt-2', fieldErrors.subject && errorBorder)}
        />
        {fieldErrors.subject && (
          <p id="subject-error" className={errorText}>
            {fieldErrors.subject}
          </p>
        )}
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="label-muted block">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? 'message-error' : undefined}
          className={cn(inputClass, 'mt-2 resize-y', fieldErrors.message && errorBorder)}
        />
        {fieldErrors.message && (
          <p id="message-error" className={errorText}>
            {fieldErrors.message}
          </p>
        )}
      </div>

      {/* Honeypot — hidden from humans, visible to bots. Must stay empty. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === 'error' && (
        <p
          role="alert"
          className="mt-5 flex items-start gap-2 text-sm text-[#C99B7A]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn-primary mt-7 disabled:cursor-wait disabled:opacity-70"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden />
            Send Message
          </>
        )}
      </button>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        Submissions are validated server-side and rate limited. No tracking, no newsletters.
      </p>
    </form>
  );
}
