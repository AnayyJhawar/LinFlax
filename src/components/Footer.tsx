import React, { useState } from 'react';
import { ArrowRight, Leaf, Lock, RotateCcw } from 'lucide-react';
import { BRAND_LOGO, EDITORIAL_MEDIA } from '../data/catalog.ts';
import { subscribeNewsletterApi } from '../lib/api.ts';
import { AppLink } from '../lib/router.tsx';
import { EditorialImage } from './EditorialImage.tsx';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const BRAND_PROMISES = [
  {
    title: 'Natural Fabrics',
    subtitle: 'Made from flax',
    Icon: Leaf,
  },
  {
    title: 'Easy Returns',
    subtitle: 'Hassle-free within 7 days',
    Icon: RotateCcw,
  },
  {
    title: 'Secure Payments',
    subtitle: 'Safe and trusted checkout',
    Icon: Lock,
  },
] as const;

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [logoError, setLogoError] = useState(false);

  const handleNewsletterSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    setFeedback('');

    try {
      const response = await subscribeNewsletterApi(trimmed);
      if (response.ok) {
        setStatus('success');
        setFeedback(response.message);
        setEmail('');
      } else {
        setStatus('error');
        setFeedback(response.message);
      }
    } catch {
      setStatus('error');
      setFeedback('Unable to reach our studio list right now. Please try again.');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--footer-bg)] text-[var(--ink)]">
      {/* Pre-Footer Brand Band: Textured Linen Backdrop + LF Logo + Tagline */}
      <div className="relative overflow-hidden border-b border-[var(--line)] py-14 text-center md:py-16">
        <div className="absolute inset-0">
          <EditorialImage
            src={EDITORIAL_MEDIA.preFooterLinen}
            alt="Soft natural linen weave backdrop"
            fallbackLabel="LINFLAX"
            className="h-full w-full object-cover opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[var(--ivory)]/72"
          />
        </div>

        <div className="linflax-container relative z-10 flex flex-col items-center">
          {!logoError && (
            <img
              src={BRAND_LOGO}
              alt="LINFLAX Emblem"
              onError={() => setLogoError(true)}
              className="h-14 w-auto object-contain mix-blend-multiply md:h-16"
            />
          )}
          <p className="mt-3 font-serif-editorial text-[26px] font-medium tracking-[0.28em] text-[var(--ink)] md:text-[30px]">
            LINFLAX
          </p>
          <div className="mt-3 flex w-full max-w-[460px] items-center justify-center gap-4">
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--line)]" />
            <p className="font-serif-editorial text-[17px] italic text-[var(--olive-dark)] md:text-[19px]">
              Rooted in Nature, Crafted for Modern Living.
            </p>
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--line)]" />
          </div>
        </div>
      </div>

      {/* Main 4-Column Footer (Stay in Touch | Explore | Customer Care | Brand Promise) */}
      <div className="linflax-container pt-14 pb-10 md:pt-16 md:pb-12">
        <div className="grid grid-cols-1 gap-12 min-[561px]:grid-cols-2 min-[1101px]:grid-cols-[1.5fr_1fr_1fr_1.15fr] min-[1101px]:gap-10">
          {/* Column 1: Stay in Touch */}
          <div>
            <h3 className="font-serif-editorial text-[22px] font-medium italic text-[var(--ink)]">
              Stay in Touch
            </h3>
            <p className="mt-3 max-w-[300px] text-[13px] leading-[1.7] text-[var(--muted)]">
              Be the first to know about new collections, linen stories and exclusive updates.
            </p>

            <form onSubmit={handleNewsletterSubmit} noValidate className="mt-5 max-w-[310px]">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <div className="flex border border-[var(--line)] bg-[var(--white)]">
                <input
                  id="footer-newsletter-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === 'error') {
                      setStatus('idle');
                      setFeedback('');
                    }
                  }}
                  disabled={status === 'loading'}
                  placeholder="Enter your email"
                  aria-invalid={status === 'error'}
                  aria-describedby="footer-newsletter-status"
                  className="min-w-0 flex-1 bg-transparent px-3.5 py-2.5 text-[13px] text-[var(--ink)] placeholder:text-[var(--muted)]/80 focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  aria-label="Subscribe to LINFLAX newsletter"
                  className="inline-flex w-11 shrink-0 items-center justify-center bg-[var(--olive-dark)] text-[var(--white)] transition-colors hover:bg-[var(--ink)] disabled:opacity-60"
                >
                  <ArrowRight className="h-4 w-4 stroke-[1.7]" />
                </button>
              </div>
              <div
                id="footer-newsletter-status"
                role="status"
                aria-live="polite"
                className="mt-2 min-h-[18px] text-[12px]"
              >
                {status === 'success' && <p className="text-[var(--olive-dark)]">{feedback}</p>}
                {status === 'error' && <p className="text-[#8b3a2b]">{feedback}</p>}
              </div>
            </form>

            {/* Social Links: Instagram, Facebook, LinkedIn, YouTube */}
            <div className="mt-5 flex flex-wrap items-center gap-4 text-[12px] font-medium text-[var(--ink)]">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LINFLAX on Instagram"
                className="linflax-link-underline text-[var(--muted)] hover:text-[var(--olive-dark)]"
              >
                Instagram
              </a>
              <span aria-hidden="true" className="text-[var(--line)]">·</span>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LINFLAX on Facebook"
                className="linflax-link-underline text-[var(--muted)] hover:text-[var(--olive-dark)]"
              >
                Facebook
              </a>
              <span aria-hidden="true" className="text-[var(--line)]">·</span>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LINFLAX on LinkedIn"
                className="linflax-link-underline text-[var(--muted)] hover:text-[var(--olive-dark)]"
              >
                LinkedIn
              </a>
              <span aria-hidden="true" className="text-[var(--line)]">·</span>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LINFLAX on YouTube"
                className="linflax-link-underline text-[var(--muted)] hover:text-[var(--olive-dark)]"
              >
                YouTube
              </a>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div>
            <h3 className="font-serif-editorial text-[22px] font-medium italic text-[var(--ink)]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[var(--ink)]">
              <li>
                <AppLink to="/shop" className="linflax-link-underline hover:text-[var(--olive)]">
                  Shop
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/our-story"
                  className="linflax-link-underline hover:text-[var(--olive)]"
                >
                  Our Story
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/journey-of-linen"
                  className="linflax-link-underline hover:text-[var(--olive)]"
                >
                  Journey of Linen
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/contact"
                  className="linflax-link-underline hover:text-[var(--olive)]"
                >
                  Contact Us
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Care (Direct anchored links to /customer-care#...) */}
          <div>
            <h3 className="font-serif-editorial text-[22px] font-medium italic text-[var(--ink)]">
              Customer Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[var(--ink)]">
              <li>
                <AppLink
                  to="/customer-care#faq"
                  className="linflax-link-underline hover:text-[var(--olive)]"
                >
                  FAQ
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/customer-care#returns"
                  className="linflax-link-underline hover:text-[var(--olive)]"
                >
                  Returns &amp; Exchanges
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/customer-care#shipping"
                  className="linflax-link-underline hover:text-[var(--olive)]"
                >
                  Shipping
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/customer-care#tracking"
                  className="linflax-link-underline hover:text-[var(--olive)]"
                >
                  Order Tracking
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/customer-care#care-guide"
                  className="linflax-link-underline hover:text-[var(--olive)]"
                >
                  Care Guide
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Column 4: Brand Promise */}
          <div>
            <h3 className="font-serif-editorial text-[22px] font-medium italic text-[var(--ink)]">
              Brand Promise
            </h3>
            <ul className="mt-4 space-y-4">
              {BRAND_PROMISES.map(({ title, subtitle, Icon }) => (
                <li key={title} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--line)] bg-[var(--ivory)]/75 text-[var(--olive-dark)]">
                    <Icon className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold text-[var(--ink)]">{title}</p>
                    <p className="text-[12px] text-[var(--muted)]">{subtitle}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Utility Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--line)] pt-6 text-[12px] text-[var(--muted)] min-[561px]:flex-row min-[561px]:items-center">
          <p>© {new Date().getFullYear()} LINFLAX. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <span>India</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium tracking-[0.14em] uppercase text-[var(--olive-dark)] transition-colors hover:text-[var(--ink)]"
            >
              <span>Back to top</span>
              <span aria-hidden="true">↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
