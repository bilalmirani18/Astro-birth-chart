import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { ZODIAC_GUIDE } from '../data/astrologyContent';
import { AppRoute } from './Layout';

const ELEMENT_FILL: Record<'Fire' | 'Earth' | 'Air' | 'Water', string> = {
  Fire: '#E07A5F',
  Earth: '#52B788',
  Air: '#B8A5FF',
  Water: '#56CFE1',
};

interface HeroAstrolabeProps {
  onNavigate?: (path: AppRoute) => void;
}

export function HeroAstrolabe({ onNavigate }: HeroAstrolabeProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeSign = ZODIAC_GUIDE[activeIndex];

  const cx = 240;
  const cy = 240;
  const outerR = 216;
  const signRingInner = 166;
  const innerTrack = 118;

  const polar = (r: number, angleDeg: number) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  };

  const signSlug = `/zodiac-signs/${activeSign.name.toLowerCase()}` as AppRoute;

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg
        viewBox="0 0 480 480"
        className="w-full max-w-[460px] h-auto select-none"
        role="img"
        aria-label="Interactive zodiac wheel and celestial astrolabe illustration"
      >
        <defs>
          <radialGradient id="heroOrbGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D9B76E" stopOpacity="0.16" />
            <stop offset="52%" stopColor="#B8A5FF" stopOpacity="0.13" />
            <stop offset="82%" stopColor="#171F35" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0B1020" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle ambient core */}
        <circle cx={cx} cy={cy} r={outerR + 18} fill="url(#heroOrbGlow)" />

        {/* Outer brass calibration halo */}
        <circle
          cx={cx}
          cy={cy}
          r={outerR + 8}
          fill="none"
          stroke="#D9B76E"
          strokeOpacity="0.22"
          strokeWidth="0.9"
          strokeDasharray="2 4"
        />

        {/* Outer ring & degree rim */}
        <circle
          cx={cx}
          cy={cy}
          r={outerR}
          fill="#101729"
          fillOpacity="0.78"
          stroke="#B8A5FF"
          strokeOpacity="0.32"
          strokeWidth="1.2"
        />
        <circle
          cx={cx}
          cy={cy}
          r={signRingInner}
          fill="none"
          stroke="#D9B76E"
          strokeOpacity="0.42"
          strokeWidth="1.1"
        />
        <circle
          cx={cx}
          cy={cy}
          r={innerTrack}
          fill="#0B1020"
          fillOpacity="0.9"
          stroke="#B8A5FF"
          strokeOpacity="0.28"
          strokeWidth="1"
        />

        {/* 144 Vernier Degree Ticks (every 2.5°) */}
        {Array.from({ length: 144 }).map((_, idx) => {
          const angle = idx * 2.5;
          const isMajor = idx % 12 === 0;
          const isMid = idx % 4 === 0;
          const p1 = polar(outerR, angle);
          const p2 = polar(outerR - (isMajor ? 10 : isMid ? 6 : 3), angle);
          return (
            <line
              key={idx}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke={isMajor ? '#D9B76E' : '#B8A5FF'}
              strokeOpacity={isMajor ? 0.65 : isMid ? 0.35 : 0.16}
              strokeWidth={isMajor ? 1.2 : 0.7}
            />
          );
        })}

        {/* 12 Element-Coded Interactive Zodiac Wedges */}
        {ZODIAC_GUIDE.map((sign, idx) => {
          const startAngle = idx * 30;
          const endAngle = startAngle + 30;
          const midAngle = startAngle + 15;
          const pOut1 = polar(outerR, startAngle);
          const pOut2 = polar(outerR, endAngle);
          const pIn2 = polar(signRingInner, endAngle);
          const pIn1 = polar(signRingInner, startAngle);
          const labelPos = polar((outerR + signRingInner) / 2, midAngle);
          const isSelected = idx === activeIndex;
          const elColor = ELEMENT_FILL[sign.element];

          const pathD = [
            `M ${pOut1.x.toFixed(2)} ${pOut1.y.toFixed(2)}`,
            `A ${outerR} ${outerR} 0 0 1 ${pOut2.x.toFixed(2)} ${pOut2.y.toFixed(2)}`,
            `L ${pIn2.x.toFixed(2)} ${pIn2.y.toFixed(2)}`,
            `A ${signRingInner} ${signRingInner} 0 0 0 ${pIn1.x.toFixed(2)} ${pIn1.y.toFixed(2)}`,
            'Z',
          ].join(' ');

          return (
            <g
              key={sign.name}
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              className="cursor-pointer transition-opacity"
              tabIndex={0}
              role="button"
              aria-label={`Inspect ${sign.name}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveIndex(idx);
                }
              }}
            >
              <path
                d={pathD}
                fill={isSelected ? '#D9B76E' : elColor}
                fillOpacity={isSelected ? 0.25 : 0.12}
                stroke={isSelected ? '#D9B76E' : elColor}
                strokeOpacity={isSelected ? 0.9 : 0.3}
                strokeWidth={isSelected ? 1.4 : 0.8}
              />
              <text
                x={labelPos.x}
                y={labelPos.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="20"
                fill={isSelected ? '#D9B76E' : '#F5F3FF'}
                fillOpacity={isSelected ? 1 : 0.88}
              >
                {sign.glyph}
              </text>
            </g>
          );
        })}

        {/* Inner Star Geometry Chords */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => {
          const p1 = polar(innerTrack, a);
          const p2 = polar(innerTrack, a + 150);
          return (
            <line
              key={a}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke="#B8A5FF"
              strokeOpacity="0.14"
              strokeWidth="0.85"
            />
          );
        })}

        {/* Gold Orbital Accent Ring + Active Sector Pointer */}
        <circle cx={cx} cy={cy} r={96} fill="none" stroke="#D9B76E" strokeOpacity="0.24" strokeDasharray="3 5" />
        <circle
          cx={polar(signRingInner - 12, activeIndex * 30 + 15).x}
          cy={polar(signRingInner - 12, activeIndex * 30 + 15).y}
          r="4"
          fill="#D9B76E"
        />

        {/* Central Active Sign Medallion */}
        <text x={cx} y={cy - 30} textAnchor="middle" fontSize="36" fill="#D9B76E">
          {activeSign.glyph}
        </text>
        <text
          x={cx}
          y={cy + 6}
          textAnchor="middle"
          fontSize="24"
          fontWeight="600"
          fill="#F5F3FF"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          {activeSign.name}
        </text>
        <text x={cx} y={cy + 27} textAnchor="middle" fontSize="11.5" fill="#A5ADC4">
          {activeSign.element} · {activeSign.modality}
        </text>
        <text x={cx} y={cy + 45} textAnchor="middle" fontSize="10.5" fill="#B8A5FF">
          Ruled by {activeSign.ruler} · {activeSign.dates}
        </text>
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-xs text-[#A5ADC4]">
        <span>Hover or click any sign sector</span>
        {onNavigate && (
          <a
            href={signSlug}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(signSlug);
            }}
            className="inline-flex items-center gap-1 font-medium text-[#D9B76E] hover:underline"
          >
            <span>Open {activeSign.name} Guide</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}
