import React, { useRef, useState } from 'react';
import { Leaf } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
  /** Enable interactive 3D tilt, lighting sheen, and subtle depth shadow */
  enable3D?: boolean;
  /** Gentle continuous 3D floating motion when idle */
  ambientFloat?: boolean;
  /** Maximum tilt angle in degrees */
  tiltStrength?: number;
  /** Stagger animation delay in seconds for adjacent cards */
  floatDelay?: number;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = '',
  loading = 'lazy',
  fallbackLabel,
  enable3D = true,
  ambientFloat = false,
  tiltStrength = 7,
  floatDelay = 0,
}) => {
  const [failed, setFailed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const stageRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enable3D || e.pointerType === 'touch') return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const ry = (px - 0.5) * 2 * tiltStrength;
    const rx = (0.5 - py) * 2 * tiltStrength;

    setTilt({
      rx,
      ry,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enable3D || e.pointerType === 'touch') return;
    setHovered(true);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const cardStyle: React.CSSProperties | undefined = enable3D
    ? {
        transform: hovered
          ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateZ(14px) scale(1.025)`
          : undefined,
        boxShadow: hovered
          ? `${(-tilt.ry * 2.2).toFixed(1)}px ${(tilt.rx * 2.2 + 22).toFixed(1)}px 44px -14px rgba(27, 63, 44, 0.34)`
          : '0 14px 32px -18px rgba(27, 63, 44, 0.24)',
        transition: hovered
          ? 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 180ms ease-out'
          : 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 420ms ease-out',
        animationDelay: ambientFloat && !hovered ? `${floatDelay}s` : undefined,
      }
    : undefined;

  const sheenStyle: React.CSSProperties = {
    background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0.08) 38%, rgba(255, 255, 255, 0) 72%)`,
    opacity: hovered ? 1 : 0,
    transition: 'opacity 260ms ease-out',
  };

  const imageParallaxStyle: React.CSSProperties | undefined = enable3D
    ? {
        transform: hovered
          ? `scale(1.06) translate(${(-tilt.ry * 1.1).toFixed(1)}px, ${(tilt.rx * 1.1).toFixed(1)}px)`
          : 'scale(1.0)',
        transition: hovered
          ? 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)'
          : 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
      }
    : undefined;

  const content =
    !src || failed ? (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F6F4EC] via-[#E8EFE9] to-[#DCE8DF] text-[#24543B] p-6 text-center"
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
    ) : (
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={imageParallaxStyle}
        className={className}
      />
    );

  if (!enable3D) {
    return <div className={`overflow-hidden bg-[#F6F4EC] ${wrapperClassName}`}>{content}</div>;
  }

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={`image-3d-stage ${wrapperClassName}`}
    >
      <div
        style={cardStyle}
        className={`image-3d-card relative w-full h-full overflow-hidden rounded-[inherit] bg-[#F6F4EC] ${
          ambientFloat && !hovered ? 'image-3d-ambient' : ''
        }`}
      >
        {content}
        <div
          aria-hidden="true"
          style={sheenStyle}
          className="pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/25"
        />
      </div>
    </div>
  );
};
