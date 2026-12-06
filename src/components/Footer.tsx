import React, { useState } from 'react';
import { ArrowRight, Leaf, Lock, RotateCcw } from 'lucide-react';
import { BRAND_LOGO, EDITORIAL_MEDIA } from '../data/catalog.ts';
import { subscribeNewsletterApi } from '../lib/api.ts';
import { AppLink } from '../lib/router.tsx';
import { BrandName, BrandText } from './BrandName.tsx';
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

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-[18px] w-[18px]"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-[18px] w-[18px]"
    >
      <path d="M14.5 21v-8h2.8l.5-3.2h-3.3V7.7c0-1 .3-1.7 1.8-1.7H18V3.1c-.4-.1-1.4-.2-2.6-.2-2.6 0-4.4 1.6-4.4 4.5v2.4H8.2V13H11v8h3.5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-[18px] w-[18px]"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" />
      <path d="M7.5 10.2v6.3" />
      <circle cx="7.5" cy="7.3" r="0.8" fill="currentColor" stroke="none" />
      <path d="M11.5 16.5v-6.3" />
      <path d="M11.5 12.6a2.5 2.5 0 0 1 5 0v3.9" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-[18px] w-[18px]"
    >
      <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
      <path d="M10.2 9.4 15.2 12l-5 2.6V9.4Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://instagram.com', Icon: InstagramIcon },
  { name: 'Facebook', href: 'https://facebook.com', Icon: FacebookIcon },
  { name: 'LinkedIn', href: 'https://linkedin.com', Icon: LinkedInIcon },
  { name: 'YouTube', href: 'https://youtube.com', Icon: YouTubeIcon },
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
      <div className="relative overflow-hidden border-b border-[var(--line)] py-10 text-center md:py-12">
        <div className="absolute inset-0">
          <EditorialImage
            src={EDITORIAL_MEDIA.preFooterLinen}
            alt="Soft natural linen weave backdrop"
            fallbackLabel="LINFLAX"
            className="h-full w-full object-cover opacity-35"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[var(--ivory)]/72" />
        </div>

        <div className="linflax-container relative z-10 flex flex-col items-center">
          {!logoError && (
            <img
              src={BRAND_LOGO}
              alt="LINFLAX Emblem"
              onError={() => setLogoError(true)}
              className="h-12 w-auto object-contain mix-blend-multiply md:h-14"
            />
          )}
          <p className="mt-2.5 text-[24px] text-[var(--ink)] md:text-[28px]">
            <BrandName />
          </p>
          <div className="mt-2.5 flex w-full max-w-[460px] items-center justify-center gap-4">
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--line)]" />
            <p className="font-serif-editorial text-[16px] italic text-[var(--olive-dark)] md:text-[18px]">
              Rooted in Nature, Crafted for Modern Living.
            </p>
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--line)]" />
          </div>
        </div>
      </div>

      {/* Main 4-Column Footer (Stay in Touch | Explore | Customer Care | Brand Promise) */}
      <div className="linflax-container pt-10 pb-8 md:pt-12 md:pb-10">
        <div className="grid grid-cols-1 gap-10 min-[561px]:grid-cols-2 min-[1101px]:grid-cols-[1.5fr_1fr_1fr_1.15fr] min-[1101px]:gap-10">
          {/* Column 1: Stay in Touch */}
          <div>
            <h3 className="font-serif-editorial text-[22px] font-medium italic text-[var(--ink)]">
              Stay in Touch
            </h3>
            <p className="mt-2.5 max-w-[300px] text-[13px] leading-[1.68] text-[var(--muted)]">
              Be the first to know about new collections, linen stories and exclusive updates.
            </p>

            <form onSubmit={handleNewsletterSubmit} noValidate className="mt-4 max-w-[310px]">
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
            </form>

            {/* Minimal Monochrome Social Media SVG Icons */}
            <div className="mt-4 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`LINFLAX on ${name}`}
                  title={name}
                  className="inline-flex h-9 w-9 items-center justify-center border border-[var(--line)] bg-[var(--ivory)]/55 text-[var(--ink)] transition-colors hover:border-[var(--olive-dark)] hover:bg-[var(--olive-dark)] hover:text-[var(--white)]"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Explore */}
          <div>
            <h3 className="font-serif-editorial text-[22px] font-medium italic text-[var(--ink)]">
              Explore
            </h3>
            <ul className="mt-3.5 space-y-2 text-[14px] text-[var(--ink)]">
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

          {/* Column 3: Customer Care */}
          <div>
            <h3 className="font-serif-editorial text-[22px] font-medium italic text-[var(--ink)]">
              Customer Care
            </h3>
            <ul className="mt-3.5 space-y-2 text-[14px] text-[var(--ink)]">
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
            <ul className="mt-3.5 space-y-3.5">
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

        {/* Bottom Trademark & Utility Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--line)] pt-5 text-[12px] text-[var(--muted)] min-[561px]:flex-row min-[561px]:items-center">
          <p>
            <BrandName trademark /> · All rights reserved.
          </p>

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
