import { AppLink } from '../lib/router.tsx';
import { BrandName, BrandText } from '../components/BrandName.tsx';

const CARE_ANCHORS = [
  { id: 'faq', label: 'FAQ' },
  { id: 'returns', label: 'Returns & Exchanges' },
  { id: 'shipping', label: 'Shipping' },
  { id: 'tracking', label: 'Order Tracking' },
  { id: 'care-guide', label: 'Care Guide' },
] as const;

const FAQ_ITEMS = [
  {
    q: 'Are LINFLAX shirts made from 100% pure linen?',
    a: 'Yes. Every LINFLAX shirt is crafted strictly from 100% lab-tested European flax fibres—never blended with polyester, viscose, or hidden synthetic fillers.',
  },
  {
    q: 'What do LEA and GSM mean on your fabrics?',
    a: 'LEA measures the fineness of the linen yarn (higher LEA means finer, smoother thread), while GSM (grams per square metre) measures fabric weight. We calibrate both for breathable comfort and crisp structure.',
  },
  {
    q: 'How do LINFLAX sizes M-40, L-42, and XL-44 fit?',
    a: 'Our shirts follow a refined contemporary regular fit designed for airflow without excess volume. Every shirt is pre-washed prior to finishing to minimise post-wash shrinkage.',
  },
  {
    q: 'Will pure linen crease during the day?',
    a: 'Natural creases are the authentic hallmark of pure flax. Because our shirts use long-staple high-LEA yarns, creases drape softly and release naturally with body warmth or light steam.',
  },
] as const;

const SIZE_MEASUREMENTS = [
  { size: 'M-40', chest: '40"', shoulder: '17.8"', length: '29.0"', sleeve: '24.8"' },
  { size: 'L-42', chest: '42"', shoulder: '18.5"', length: '29.8"', sleeve: '25.4"' },
  { size: 'XL-44', chest: '44"', shoulder: '19.3"', length: '30.5"', sleeve: '26.0"' },
] as const;

export function CustomerCarePage() {
  return (
    <div className="bg-[var(--ivory)] text-[var(--ink)]">
      {/* Header Band */}
      <section className="border-b border-[var(--line)] bg-[var(--paper)] py-10 md:py-14">
        <div className="linflax-container">
          <p className="linflax-eyebrow text-[var(--olive)]">CLIENT ASSISTANCE</p>
          <h1 className="mt-3 font-serif-editorial text-[clamp(2.3rem,4.3vw,3.6rem)] font-normal italic leading-[1.08] text-[var(--ink)]">
            Customer Care
          </h1>
          <p className="mt-4 max-w-[580px] text-[15px] leading-[1.78] text-[var(--muted)]">
            Everything you need to know about pure flax garments, sizing, pan-India shipping,
            hassle-free returns, and preserving your linen for years to come.
          </p>

          {/* Direct Section Jump Bar */}
          <nav
            aria-label="Customer Care sections"
            className="mt-8 flex flex-wrap gap-2.5 border-t border-[var(--line)] pt-6"
          >
            {CARE_ANCHORS.map((anchor) => (
              <AppLink
                key={anchor.id}
                to={`/customer-care#${anchor.id}`}
                className="border border-[var(--line)] bg-[var(--white)] px-4 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--ink)] transition-colors hover:border-[var(--olive-dark)] hover:text-[var(--olive-dark)]"
              >
                {anchor.label}
              </AppLink>
            ))}
          </nav>
        </div>
      </section>

      {/* Anchored Customer Care Sections */}
      <div className="linflax-container max-w-[960px] divide-y divide-[var(--line)] py-4 md:py-6">
        {/* #faq */}
        <section id="faq" className="scroll-mt-24 py-8 md:py-10">
          <p className="linflax-eyebrow text-[var(--olive)]">01 · QUESTIONS</p>
          <h2 className="mt-2 font-serif-editorial text-[clamp(1.9rem,3vw,2.6rem)] font-normal text-[var(--ink)]">
            Frequently Asked Questions
          </h2>
          <dl className="mt-8 space-y-6">
            {FAQ_ITEMS.map((item) => (
              <div key={item.q} className="border border-[var(--line)] bg-[var(--white)] p-6">
                <dt className="font-serif-editorial text-[22px] font-medium text-[var(--ink)]">
                  <BrandText text={item.q} />
                </dt>
                <dd className="mt-2.5 text-[14px] leading-[1.8] text-[var(--muted)]">
                  <BrandText text={item.a} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* #returns */}
        <section id="returns" className="scroll-mt-24 py-8 md:py-10">
          <p className="linflax-eyebrow text-[var(--olive)]">02 · EASY RETURNS</p>
          <h2 className="mt-2 font-serif-editorial text-[clamp(1.9rem,3vw,2.6rem)] font-normal text-[var(--ink)]">
            Returns &amp; Exchanges
          </h2>
          <div className="mt-5 space-y-4 text-[15px] leading-[1.82] text-[var(--muted)]">
            <p>
              We stand behind every shirt we craft. If the fit or shade is not quite right,{' '}
              <BrandName /> offers{' '}
              <strong className="font-medium text-[var(--ink)]">
                hassle-free returns and size exchanges within 7 days
              </strong>{' '}
              of delivery.
            </p>
            <ul className="space-y-2.5 border-t border-[var(--line)] pt-5 text-[14px]">
              <li>
                <strong className="text-[var(--ink)]">Eligibility:</strong> Garments must be
                unworn, unwashed, and returned with original linen tags and dust bag intact.
              </li>
              <li>
                <strong className="text-[var(--ink)]">Size Exchanges:</strong> Complimentary
                reverse pickup and replacement dispatch for exchanges between M-40, L-42, and XL-44.
              </li>
              <li>
                <strong className="text-[var(--ink)]">Refund Timeline:</strong> Approved refunds
                are credited to your original payment method within 5–7 business days of quality
                inspection.
              </li>
            </ul>
          </div>
        </section>

        {/* #shipping */}
        <section id="shipping" className="scroll-mt-24 py-8 md:py-10">
          <p className="linflax-eyebrow text-[var(--olive)]">03 · DELIVERY</p>
          <h2 className="mt-2 font-serif-editorial text-[clamp(1.9rem,3vw,2.6rem)] font-normal text-[var(--ink)]">
            Shipping
          </h2>
          <div className="mt-5 space-y-4 text-[15px] leading-[1.82] text-[var(--muted)]">
            <p>
              Every <BrandName /> shirt is hand-inspected, steamed, and presented in breathable plastic-free
              packaging designed to reflect the purity of natural flax.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-5 min-[561px]:grid-cols-2">
              <div className="border border-[var(--line)] bg-[var(--white)] p-6">
                <p className="linflax-eyebrow text-[var(--olive-dark)]">Dispatch Window</p>
                <p className="mt-2 font-serif-editorial text-[22px] text-[var(--ink)]">
                  Within 24 – 48 Hours
                </p>
                <p className="mt-2 text-[13px] leading-[1.7] text-[var(--muted)]">
                  Orders placed before 2:00 PM IST Monday through Saturday are prepared the same
                  working day.
                </p>
              </div>
              <div className="border border-[var(--line)] bg-[var(--white)] p-6">
                <p className="linflax-eyebrow text-[var(--olive-dark)]">Pan-India Transit</p>
                <p className="mt-2 font-serif-editorial text-[22px] text-[var(--ink)]">
                  2 – 5 Business Days
                </p>
                <p className="mt-2 text-[13px] leading-[1.7] text-[var(--muted)]">
                  Express insured delivery across major metro cities (2–3 days) and rest of India
                  (4–5 days).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* #tracking */}
        <section id="tracking" className="scroll-mt-24 py-8 md:py-10">
          <p className="linflax-eyebrow text-[var(--olive)]">04 · DISPATCH STATUS</p>
          <h2 className="mt-2 font-serif-editorial text-[clamp(1.9rem,3vw,2.6rem)] font-normal text-[var(--ink)]">
            Order Tracking
          </h2>
          <div className="mt-5 space-y-4 text-[15px] leading-[1.82] text-[var(--muted)]">
            <p>
              Once your <BrandName /> parcel leaves our studio, you receive an automated tracking link via
              email and SMS with live courier milestones from dispatch to doorstep.
            </p>
            <p>
              Need immediate assistance with a shipment or address adjustment? Reach our studio team
              directly through our{' '}
              <AppLink
                to="/contact"
                className="linflax-link-underline font-medium text-[var(--olive-dark)]"
              >
                Contact page
              </AppLink>{' '}
              with your order reference number.
            </p>
          </div>
        </section>

        {/* #care-guide */}
        <section id="care-guide" className="scroll-mt-24 py-8 md:py-10">
          <p className="linflax-eyebrow text-[var(--olive)]">05 · LONGEVITY &amp; SIZING</p>
          <h2 className="mt-2 font-serif-editorial text-[clamp(1.9rem,3vw,2.6rem)] font-normal text-[var(--ink)]">
            Care Guide
          </h2>
          <div className="mt-5 space-y-4 text-[15px] leading-[1.82] text-[var(--muted)]">
            <p>
              Genuine flax linen becomes softer and more lustrous with every wash when cared for
              gently.
            </p>
            <ul className="space-y-3 border-t border-[var(--line)] pt-5 text-[14px]">
              <li>
                <strong className="text-[var(--ink)]">Washing:</strong> Machine wash cold (30°C
                max) on a gentle cycle or hand wash using a mild liquid detergent. Never use bleach
                or optical whiteners.
              </li>
              <li>
                <strong className="text-[var(--ink)]">Drying:</strong> Avoid high-heat tumble
                drying. Shake out softly while damp and hang on a wide wooden hanger in shade.
              </li>
              <li>
                <strong className="text-[var(--ink)]">Pressing:</strong> Steam or medium-iron
                while the fabric is slightly damp for a refined collar and placket finish.
              </li>
            </ul>

            <div className="pt-6">
              <p className="linflax-eyebrow mb-3 text-[var(--olive-dark)]">
                Garment Size Reference (Inches)
              </p>
              <div className="overflow-x-auto border border-[var(--line)] bg-[var(--white)]">
                <table className="w-full border-collapse text-left text-[13px]">
                  <thead>
                    <tr className="border-b border-[var(--line)] bg-[var(--paper)]/80 text-[10px] font-semibold tracking-[0.18em] uppercase text-[var(--olive-dark)]">
                      <th className="px-4 py-3">Size</th>
                      <th className="px-4 py-3">Chest</th>
                      <th className="px-4 py-3">Shoulder</th>
                      <th className="px-4 py-3">Length</th>
                      <th className="px-4 py-3">Sleeve</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--line)] tabular-nums text-[var(--ink)]">
                    {SIZE_MEASUREMENTS.map((row) => (
                      <tr key={row.size}>
                        <td className="px-4 py-3 font-semibold">{row.size}</td>
                        <td className="px-4 py-3">{row.chest}</td>
                        <td className="px-4 py-3">{row.shoulder}</td>
                        <td className="px-4 py-3">{row.length}</td>
                        <td className="px-4 py-3">{row.sleeve}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
