import { Fragment } from 'react';

interface BrandNameProps {
  trademark?: boolean;
  className?: string;
}

export function BrandName({ trademark = false, className = '' }: BrandNameProps) {
  return (
    <span className={`brand-name ${className}`.trim()}>
      LINFLAX
      {trademark && (
        <span className="ml-[0.02em] tracking-normal" aria-label="trademark">
          ™
        </span>
      )}
    </span>
  );
}

const BRAND_SPLIT_REGEX = /(LINFLAX™|LINFLAX)/g;

export function BrandText({ text }: { text: string }) {
  const parts = text.split(BRAND_SPLIT_REGEX);
  return (
    <>
      {parts.map((part, index) => {
        if (part === 'LINFLAX™') {
          return <BrandName key={index} trademark />;
        }
        if (part === 'LINFLAX') {
          return <BrandName key={index} />;
        }
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}
