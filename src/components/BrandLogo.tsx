import { useId } from 'react';

interface BrandLogoProps {
  variant?: 'header' | 'footer' | 'mark';
  showTagline?: boolean;
  className?: string;
}

export function BrandMark({
  size = 38,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const ringGradId = `astro-ring-${uid}`;
  const starGradId = `astro-star-${uid}`;
  const glowGradId = `astro-glow-${uid}`;

  // 12 zodiac wheel division ticks (every 30 deg)
  const ticks = Array.from({ length: 12 }, (_, idx) => {
    const angle = (idx * 30 * Math.PI) / 180;
    const isCardinal = idx % 3 === 0;
    const rOuter = 26.5;
    const rInner = isCardinal ? 21.8 : 23.8;
    const x1 = 32 + Math.cos(angle) * rInner;
    const y1 = 32 + Math.sin(angle) * rInner;
    const x2 = 32 + Math.cos(angle) * rOuter;
    const y2 = 32 + Math.sin(angle) * rOuter;
    return { idx, isCardinal, x1, y1, x2, y2 };
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <radialGradient id={glowGradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent-gold, #D9B76E)" stopOpacity="0.22" />
          <stop offset="68%" stopColor="var(--accent-lavender, #B8A5FF)" stopOpacity="0.09" />
          <stop offset="100%" stopColor="var(--bg-card, #171F35)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={ringGradId} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--accent-gold, #D9B76E)" stopOpacity="0.95" />
          <stop offset="50%" stopColor="var(--accent-lavender, #B8A5FF)" stopOpacity="0.85" />
          <stop offset="100%" stopColor="var(--accent-gold, #D9B76E)" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={starGradId} x1="18" y1="14" x2="46" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--accent-gold-hover, #E8CA87)" />
          <stop offset="55%" stopColor="var(--accent-gold, #D9B76E)" />
          <stop offset="100%" stopColor="var(--accent-lavender, #B8A5FF)" />
        </linearGradient>
      </defs>

      {/* Subtle ambient celestial disc */}
      <circle cx="32" cy="32" r="30" fill={`url(#${glowGradId})`} />

      {/* Outer astrolabe bezel */}
      <circle
        cx="32"
        cy="32"
        r="27.5"
        stroke={`url(#${ringGradId})`}
        strokeWidth="1.5"
      />

      {/* Inner ecliptic ring */}
      <circle
        cx="32"
        cy="32"
        r="19.5"
        stroke="var(--accent-lavender, #B8A5FF)"
        strokeOpacity="0.45"
        strokeWidth="1.05"
      />

      {/* 12 Zodiac house ticks */}
      {ticks.map((t) => (
        <line
          key={t.idx}
          x1={t.x1.toFixed(2)}
          y1={t.y1.toFixed(2)}
          x2={t.x2.toFixed(2)}
          y2={t.y2.toFixed(2)}
          stroke={t.isCardinal ? 'var(--accent-gold, #D9B76E)' : 'var(--accent-lavender, #B8A5FF)'}
          strokeOpacity={t.isCardinal ? '0.95' : '0.58'}
          strokeWidth={t.isCardinal ? '1.6' : '1.05'}
          strokeLinecap="round"
        />
      ))}

      {/* Subtle diagonal orbital arc */}
      <path
        d="M15.5 23.5 A 19 19 0 0 1 41.5 15.2"
        stroke="var(--accent-gold, #D9B76E)"
        strokeOpacity="0.42"
        strokeWidth="1"
        strokeDasharray="2 2.5"
      />

      {/* Upper-left waxing lunar crescent */}
      <path
        d="M21.2 13.8 C18.5 15.4 17.6 18.9 19.3 21.5 C20.6 23.4 22.8 24.3 25 23.9 C23.1 23.5 21.6 22.1 21.1 20.1 C20.5 17.8 21.4 15.4 23.2 14.1 C22.5 13.8 21.8 13.7 21.2 13.8 Z"
        fill="var(--accent-lavender, #B8A5FF)"
      />

      {/* Secondary orbital planetary node */}
      <circle cx="46.2" cy="18.2" r="2.1" fill="var(--accent-gold, #D9B76E)" />
      <circle
        cx="46.2"
        cy="18.2"
        r="3.6"
        stroke="var(--accent-gold, #D9B76E)"
        strokeOpacity="0.4"
        strokeWidth="0.9"
      />

      {/* Diagonal secondary star rays */}
      <path
        d="M32 24.5 L34.6 29.4 L39.5 32 L34.6 34.6 L32 39.5 L29.4 34.6 L24.5 32 L29.4 29.4 Z"
        transform="rotate(45 32 32)"
        fill="var(--accent-lavender, #B8A5FF)"
        fillOpacity="0.72"
      />

      {/* Primary 4-point Polaris / Natal Sunburst star */}
      <path
        d="M32 14.5 L34.5 29.5 L49.5 32 L34.5 34.5 L32 49.5 L29.5 34.5 L14.5 32 L29.5 29.5 Z"
        fill={`url(#${starGradId})`}
      />

      {/* Center observatory pupil */}
      <circle
        cx="32"
        cy="32"
        r="3.4"
        fill="var(--bg-midnight, #0B1020)"
        stroke="var(--text-primary, #F5F3FF)"
        strokeWidth="1.25"
      />
      <circle cx="32" cy="32" r="1.25" fill="var(--accent-gold, #D9B76E)" />
    </svg>
  );
}

export function BrandLogo({
  variant = 'header',
  showTagline = true,
  className = '',
}: BrandLogoProps) {
  if (variant === 'mark') {
    return <BrandMark size={44} className={className} />;
  }

  const isFooter = variant === 'footer';
  const markSize = isFooter ? 42 : 36;

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <BrandMark size={markSize} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold tracking-tight ${
            isFooter ? 'text-2xl' : 'text-[1.4rem] sm:text-2xl'
          }`}
        >
          <span style={{ color: 'var(--text-primary, #F5F3FF)' }}>Astro</span>
          <span style={{ color: 'var(--accent-gold, #D9B76E)' }}>BirthChart</span>
        </span>
        {showTagline && (
          <span
            className="text-[9px] font-semibold uppercase tracking-[0.2em] mt-0.5"
            style={{ color: 'var(--text-muted, #A5ADC4)' }}
          >
            {isFooter ? 'Astronomical Natal Observatory' : 'Natal Observatory'}
          </span>
        )}
      </span>
    </span>
  );
}
