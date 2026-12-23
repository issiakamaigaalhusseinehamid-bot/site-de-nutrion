import React, { useState } from 'react';
import { Leaf } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = '',
  loading = 'lazy',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F6F4EC] via-[#E8EFE9] to-[#DCE8DF] text-[#24543B] p-6 text-center ${wrapperClassName}`}
        role="img"
        aria-label={alt}
      >
        <Leaf className="w-7 h-7 stroke-[1.5] text-[#438B62]" aria-hidden="true" />
        {fallbackLabel && (
          <span className="text-xs font-medium text-[#24543B]/80 max-w-[200px]">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F6F4EC] ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
};
