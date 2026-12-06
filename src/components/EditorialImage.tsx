import { useState } from 'react';
import { BrandName, BrandText } from './BrandName.tsx';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async';
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
  decoding = 'async',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-[#e8e2d5] p-6 text-center text-[#514733] ${className}`}
      >
        <span className="linflax-eyebrow mb-2 text-[#746447]">
          <BrandName />
        </span>
        <span className="font-serif-editorial text-lg italic text-[#302e27]">
          <BrandText text={fallbackLabel || alt} />
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
