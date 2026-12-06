import { BrandName } from './BrandName.tsx';

export function AnnouncementBar() {
  return (
    <>
      <a href="#main-content" className="linflax-skip-link">
        Skip to content
      </a>
      <div
        role="region"
        aria-label="Brand announcement"
        className="w-full bg-[var(--olive-dark)] px-4 py-2 text-center text-[var(--white)]"
      >
        <p className="linflax-eyebrow tracking-[0.22em] text-[10px] text-[var(--white)]/95">
          Natural fabric. Thoughtful design. The <BrandName /> way.
        </p>
      </div>
    </>
  );
}
