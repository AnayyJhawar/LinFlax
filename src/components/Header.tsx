import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO } from '../data/catalog.ts';
import { AppLink, useRouter } from '../lib/router.tsx';

const NAV_LINKS = [
  { label: 'Shop', to: '/shop' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'The Journey of Linen', to: '/journey-of-linen' },
  { label: 'Contact', to: '/contact' },
] as const;

export function Header() {
  const { pathname } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const drawerEl = drawerRef.current;
    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusables = drawerEl
      ? Array.from(drawerEl.querySelectorAll<HTMLElement>(focusableSelector))
      : [];
    focusables[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === 'Tab' && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--ivory)]/95 backdrop-blur-md">
        <div className="linflax-container flex h-[68px] items-center justify-between gap-8 md:h-[78px]">
          {/* Zone 1: Brand Mark (Logo.jpeg + LINFLAX wordmark) */}
          <AppLink
            to="/"
            aria-label="LINFLAX Home"
            className="flex shrink-0 items-center gap-3 py-1"
          >
            {!logoError && (
              <img
                src={BRAND_LOGO}
                alt="LINFLAX Emblem"
                onError={() => setLogoError(true)}
                className="h-9 w-auto object-contain mix-blend-multiply md:h-10"
              />
            )}
            <span className="font-serif-editorial whitespace-nowrap text-[22px] font-medium tracking-[0.26em] text-[var(--ink)] md:text-[25px]">
              LINFLAX
            </span>
          </AppLink>

          {/* Zone 2: Exact 4 Primary Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 min-[801px]:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.to;
              return (
                <AppLink
                  key={link.to}
                  to={link.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={`linflax-link-underline whitespace-nowrap shrink-0 text-[12px] font-medium tracking-[0.14em] uppercase transition-colors ${
                    isActive
                      ? 'text-[var(--olive-dark)] after:scale-x-100'
                      : 'text-[var(--ink)] hover:text-[var(--olive)]'
                  }`}
                >
                  {link.label}
                </AppLink>
              );
            })}
          </nav>

          {/* Zone 3: Quiet Editorial Right Anchor (Mobile trigger <= 800px / Desktop CTA) */}
          <div className="flex shrink-0 items-center">
            <AppLink
              to="/shop"
              className="hidden whitespace-nowrap border border-[var(--olive-dark)] px-5 py-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--olive-dark)] transition-colors hover:bg-[var(--olive-dark)] hover:text-[var(--white)] min-[1101px]:inline-flex"
            >
              Explore Collection
            </AppLink>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="linflax-mobile-drawer"
              className="inline-flex h-10 w-10 items-center justify-center text-[var(--ink)] transition-colors hover:text-[var(--olive)] min-[801px]:hidden"
            >
              <Menu className="h-5 w-5 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu Drawer (<= 800px) */}
      {mobileMenuOpen && (
        <div
          id="linflax-mobile-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--ivory)] px-6 py-6 text-[var(--ink)] min-[801px]:hidden"
        >
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-5">
            <AppLink
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5"
            >
              {!logoError && (
                <img
                  src={BRAND_LOGO}
                  alt="LINFLAX Emblem"
                  className="h-8 w-auto object-contain mix-blend-multiply"
                />
              )}
              <span className="font-serif-editorial text-[22px] tracking-[0.24em] text-[var(--ink)]">
                LINFLAX
              </span>
            </AppLink>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                menuButtonRef.current?.focus();
              }}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-[var(--line)] text-[var(--ink)] transition-colors hover:border-[var(--olive-dark)]"
            >
              <X className="h-5 w-5 stroke-[1.5]" />
            </button>
          </div>

          <nav aria-label="Mobile pages" className="my-auto flex flex-col gap-6 py-8">
            <p className="linflax-eyebrow text-[var(--muted)]">Explore LINFLAX</p>
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.to;
              return (
                <AppLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-serif-editorial text-[34px] leading-tight transition-colors ${
                    isActive ? 'text-[var(--olive-dark)]' : 'text-[var(--ink)] hover:text-[var(--olive)]'
                  }`}
                >
                  {link.label}
                </AppLink>
              );
            })}
          </nav>

          <div className="border-t border-[var(--line)] pt-5">
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-[var(--muted)]">
              <AppLink
                to="/customer-care#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[var(--ink)]"
              >
                FAQ
              </AppLink>
              <AppLink
                to="/customer-care#returns"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[var(--ink)]"
              >
                Returns &amp; Exchanges
              </AppLink>
              <AppLink
                to="/customer-care#care-guide"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[var(--ink)]"
              >
                Care Guide
              </AppLink>
            </div>
            <p className="mt-4 font-serif-editorial text-[15px] italic text-[var(--olive-dark)]">
              Rooted in Nature, Crafted for Modern Living.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
