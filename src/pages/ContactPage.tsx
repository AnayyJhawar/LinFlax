import React, { useState } from 'react';
import { BrandName, BrandText } from '../components/BrandName.tsx';
import { submitContactApi } from '../lib/api.ts';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Sizing & Fabric Inquiry');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('loading');
    setFeedback('');

    try {
      const response = await submitContactApi({ name, email, subject, message });
      if (response.ok) {
        setStatus('success');
        setFeedback(response.message);
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
        setFeedback(response.message);
      }
    } catch {
      setStatus('error');
      setFeedback('Unable to send your message right now. Please write to atelier@linflax.com.');
    }
  };

  return (
    <div id="contact" className="bg-[var(--ivory)] text-[var(--ink)]">
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-10 md:py-14">
        <div className="linflax-container">
          <p className="linflax-eyebrow text-[var(--olive)]">CLIENT CONCIERGE</p>
          <h1 className="mt-3 font-serif-editorial text-[clamp(2.3rem,4.3vw,3.6rem)] font-normal italic leading-[1.08] text-[var(--ink)]">
            Contact <BrandName />
          </h1>
          <p className="mt-4 max-w-[540px] text-[15px] leading-[1.78] text-[var(--muted)]">
            Questions about our pure flax weaves, LEA &amp; GSM specifications, or choosing between
            M-40, L-42, and XL-44? Write to our atelier team.
          </p>
        </div>
      </section>

      <section className="linflax-section">
        <div className="linflax-container grid grid-cols-1 gap-14 min-[801px]:grid-cols-12 min-[1101px]:gap-20">
          {/* Left Studio Details */}
          <div className="space-y-8 min-[801px]:col-span-5">
            <div className="border-t border-[var(--line)] pt-6">
              <p className="linflax-eyebrow text-[var(--olive)]">Email</p>
              <p className="mt-2 font-serif-editorial text-[24px] text-[var(--ink)]">
                atelier@linflax.com
              </p>
              <p className="mt-1 text-[13px] text-[var(--muted)]">
                Replies within one business day.
              </p>
            </div>

            <div className="border-t border-[var(--line)] pt-6">
              <p className="linflax-eyebrow text-[var(--olive)]">Studio Hours</p>
              <p className="mt-2 font-serif-editorial text-[22px] text-[var(--ink)]">
                Monday – Saturday, 10:00 – 19:00 IST
              </p>
            </div>

            <div className="border-t border-[var(--line)] pt-6">
              <p className="linflax-eyebrow text-[var(--olive)]">Ateliers</p>
              <p className="mt-2 text-[14px] leading-[1.8] text-[var(--muted)]">
                Jaipur &amp; Mumbai, India
                <br />
                Dedicated strictly to 100% pure flax tailoring.
              </p>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="border border-[var(--line)] bg-[var(--white)] p-7 md:p-10 min-[801px]:col-span-7">
            <h2 className="font-serif-editorial text-[28px] font-normal text-[var(--ink)]">
              Send Us a Note
            </h2>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
              <div className="grid grid-cols-1 gap-6 min-[561px]:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="linflax-eyebrow block text-[var(--muted)]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-2 w-full border-b border-[var(--line)] bg-transparent py-2 text-[14px] text-[var(--ink)] focus:border-[var(--olive-dark)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="linflax-eyebrow block text-[var(--muted)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="mt-2 w-full border-b border-[var(--line)] bg-transparent py-2 text-[14px] text-[var(--ink)] focus:border-[var(--olive-dark)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="linflax-eyebrow block text-[var(--muted)]"
                >
                  Topic
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-2 w-full border-b border-[var(--line)] bg-transparent py-2 text-[14px] text-[var(--ink)] focus:border-[var(--olive-dark)] focus:outline-none"
                >
                  <option value="Sizing & Fabric Inquiry">Sizing &amp; Fabric Inquiry</option>
                  <option value="Essential / Signature / Prestige Segments">
                    Essential / Signature / Prestige Segments
                  </option>
                  <option value="Returns, Shipping & Care">Returns, Shipping &amp; Care</option>
                  <option value="Press & Partnerships">Press &amp; Partnerships</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="linflax-eyebrow block text-[var(--muted)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How may our atelier assist you?"
                  className="mt-2 w-full resize-y border border-[var(--line)] bg-[var(--ivory)]/40 p-3 text-[14px] text-[var(--ink)] focus:border-[var(--olive-dark)] focus:outline-none"
                />
              </div>

              <div className="flex flex-col items-start justify-between gap-4 min-[561px]:flex-row min-[561px]:items-center">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="bg-[var(--olive-dark)] px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--white)] transition-colors hover:bg-[var(--ink)] disabled:opacity-60"
                >
                  {status === 'loading' ? 'Sending…' : 'Send Message →'}
                </button>

                <div role="status" aria-live="polite" className="text-[13px]">
                  {status === 'success' && (
                    <p className="text-[var(--olive-dark)]">
                      <BrandText text={feedback} />
                    </p>
                  )}
                  {status === 'error' && (
                    <p className="text-[#8b3a2b]">
                      <BrandText text={feedback} />
                    </p>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
