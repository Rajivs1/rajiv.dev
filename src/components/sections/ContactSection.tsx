import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE_DATA } from '../../data/portfolio';
import { Reveal, SectionHead } from '../ui/Reveal';

const REASONS = [
  "Let's Collaborate",
  'Hire Me',
  'Discuss a Project',
  'Contact Me',
] as const;

export function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setStatus('error');
      setFeedback('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }
    if (!form.subject.trim()) {
      setStatus('error');
      setFeedback('Please enter a subject.');
      return;
    }
    if (form.message.trim().length < 10) {
      setStatus('error');
      setFeedback('Please enter a message (at least 10 characters).');
      return;
    }

    const web3Key =
      (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined) ||
      'ced4ffc5-7dc1-479d-b93b-b39ce7f040cd';
    const customEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT as
      | string
      | undefined;

    setStatus('submitting');
    setFeedback('');

    try {
      let response: Response;
      if (customEndpoint) {
        response = await fetch(customEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });
      } else {
        const formData = new FormData();
        formData.append('access_key', web3Key);
        formData.append('from_name', 'Rajiv Portfolio (rajiv.dev)');
        formData.append('name', form.name.trim());
        formData.append('email', form.email.trim());
        formData.append('replyto', form.email.trim());
        formData.append('subject', `[rajiv.dev] ${form.subject.trim()}`);
        formData.append('message', form.message.trim());

        response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData,
        });
      }
      const data = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      if (!response.ok || data?.success === false || data?.success === 'false') {
        throw new Error(
          data?.message || 'Unable to deliver your message right now.'
        );
      }

      setStatus('success');
      setFeedback('Message sent successfully! Thank you for reaching out.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      setFeedback(
        err instanceof Error && err.message
          ? err.message
          : 'Unable to deliver your message right now. Please try again later.'
      );
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-24 sm:px-8">
      <SectionHead
        chapter="ch. 08"
        tag="send a message"
        title={
          <>
            say <em className="italic text-[var(--accent)]">hello</em>
          </>
        }
        lede="Hit me up if you want to collaborate, hire me, discuss a project, or talk cloud & full-stack engineering."
      />

      {/* Tilted quick-action chips like adrijachatterjee.github.io */}
      <Reveal className="mb-8 flex flex-wrap justify-center gap-3">
        {REASONS.map((reason, i) => (
          <button
            key={reason}
            type="button"
            onClick={() => setForm((prev) => ({ ...prev, subject: reason }))}
            style={{ transform: `rotate(${i % 2 ? 2 : -2}deg)` }}
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition hover:rotate-0 hover:scale-105 ${
              form.subject === reason
                ? 'border-transparent bg-gradient-to-r from-[#7c3aed] to-[#ff7eb3] text-white shadow-md'
                : 'border-[var(--glass-border)] bg-[var(--glass)] text-[var(--ink)]'
            }`}
          >
            {reason}
          </button>
        ))}
      </Reveal>

      <div className="grid gap-6 md:grid-cols-[260px_1fr]">
        <Reveal className="glass-card-ghibli flex flex-col justify-between p-6">
          <div>
            <p className="font-hand text-2xl text-[var(--accent)]">find me at</p>
            <div className="mt-4 space-y-2.5 text-xs">
              <a
                href={PROFILE_DATA.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] px-3.5 py-2.5 font-semibold text-[var(--ink)] transition hover:border-[var(--accent)]"
              >
                <Github className="h-4 w-4 text-[var(--accent)]" />
                <span>@{PROFILE_DATA.githubUsername}</span>
              </a>
              <a
                href={PROFILE_DATA.linkedinPlaceholder}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] px-3.5 py-2.5 font-semibold text-[var(--ink)] transition hover:border-[var(--accent)]"
              >
                <Linkedin className="h-4 w-4 shrink-0 text-[var(--cyan)]" />
                <span className="truncate">LinkedIn Profile</span>
              </a>
              <a
                href={`mailto:${PROFILE_DATA.emailPlaceholder}`}
                className="flex items-center gap-2.5 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] px-3.5 py-2.5 font-semibold text-[var(--ink)] transition hover:border-[var(--accent)]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[var(--accent-2)]" />
                <span className="truncate">{PROFILE_DATA.emailPlaceholder}</span>
              </a>
            </div>
          </div>

          <a
            href={PROFILE_DATA.resumePath}
            download="Rajiv_Ranjan_Resume.pdf"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#ff7eb3] px-4 py-2.5 text-xs font-semibold text-white shadow-md transition hover:brightness-110"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Resume</span>
          </a>
        </Reveal>

        <Reveal className="glass-card-ghibli p-6 sm:p-8" delay={0.08}>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="mb-1 block text-xs font-semibold text-[var(--ink)]">
                  Name
                </label>
                <input
                  id="c-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] px-4 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--ink-soft)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="c-email" className="mb-1 block text-xs font-semibold text-[var(--ink)]">
                  Email
                </label>
                <input
                  id="c-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] px-4 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--ink-soft)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="c-subject" className="mb-1 block text-xs font-semibold text-[var(--ink)]">
                Subject
              </label>
              <input
                id="c-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                placeholder="What would you like to discuss?"
                className="w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] px-4 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--ink-soft)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="c-message" className="mb-1 block text-xs font-semibold text-[var(--ink)]">
                Message
              </label>
              <textarea
                id="c-message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                placeholder="Write your message here..."
                className="w-full resize-none rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] px-4 py-2.5 text-sm text-[var(--ink)] placeholder-[var(--ink-soft)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            {feedback && (
              <div
                role="status"
                className={`flex flex-col gap-2 rounded-2xl border p-3 text-xs ${
                  status === 'success'
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-200'
                }`}
              >
                <div className="flex items-start gap-2">
                  {status === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{feedback}</span>
                </div>
                {status === 'error' && (
                  <a
                    href={`mailto:${PROFILE_DATA.emailPlaceholder}?subject=${encodeURIComponent(
                      form.subject || 'Portfolio Inquiry'
                    )}&body=${encodeURIComponent(
                      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
                    )}`}
                    className="ml-6 inline-flex w-fit items-center gap-1.5 rounded-full border border-current px-3 py-1 font-semibold transition hover:opacity-80"
                  >
                    <Mail className="h-3 w-3" />
                    <span>Send via Email App instead</span>
                  </a>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#ff7eb3] px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:brightness-110 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
