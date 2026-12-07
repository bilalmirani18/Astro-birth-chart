import { NatalChartResult } from '../engine/astrology';

/* ───────────────────────────────────────────────────────────────────────────
   1. 4-Axis Elemental Radar SVG + Chart Signature Sign
   ─────────────────────────────────────────────────────────────────────────── */
export function ElementRadarChart({ chart }: { chart: NatalChartResult }) {
  const size = 230;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 72;
  const maxVal = Math.max(5, ...Object.values(chart.elementsCount));

  // Axes: Fire (Top), Air (Right), Water (Bottom), Earth (Left)
  const axes: Array<{
    key: 'Fire' | 'Air' | 'Water' | 'Earth';
    label: string;
    angleDeg: number;
    color: string;
  }> = [
    { key: 'Fire', label: 'Fire', angleDeg: -90, color: '#F4A261' },
    { key: 'Air', label: 'Air', angleDeg: 0, color: '#B8A5FF' },
    { key: 'Water', label: 'Water', angleDeg: 90, color: '#67E8F9' },
    { key: 'Earth', label: 'Earth', angleDeg: 180, color: '#6EE7B7' },
  ];

  const pt = (r: number, deg: number) => {
    const rad = (deg * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };

  const ringLevels = [0.25, 0.5, 0.75, 1];
  const dataPts = axes.map((ax) => {
    const count = chart.elementsCount[ax.key];
    const r = Math.max(10, (count / maxVal) * maxR);
    return pt(r, ax.angleDeg);
  });
  const polygonPoints = dataPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <div className="flex flex-col sm:flex-row items-center gap-5">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-48 h-48 shrink-0 select-none"
        role="img"
        aria-label="Four-element natal distribution radar chart"
      >
        {ringLevels.map((lvl) => {
          const ringPts = axes
            .map((ax) => {
              const p = pt(maxR * lvl, ax.angleDeg);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(' ');
          return (
            <polygon
              key={lvl}
              points={ringPts}
              fill="none"
              stroke="var(--accent-lavender, #B8A5FF)"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
          );
        })}

        {axes.map((ax) => {
          const end = pt(maxR, ax.angleDeg);
          const lbl = pt(maxR + 22, ax.angleDeg);
          const count = chart.elementsCount[ax.key];
          return (
            <g key={ax.key}>
              <line
                x1={cx}
                y1={cy}
                x2={end.x}
                y2={end.y}
                stroke="var(--accent-lavender, #B8A5FF)"
                strokeOpacity="0.28"
                strokeWidth="1"
              />
              <text
                x={lbl.x}
                y={lbl.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="11"
                fontWeight="600"
                fill={ax.color}
              >
                {ax.label} ({count})
              </text>
            </g>
          );
        })}

        <polygon
          points={polygonPoints}
          fill="var(--accent-gold, #D9B76E)"
          fillOpacity="0.24"
          stroke="var(--accent-gold, #D9B76E)"
          strokeWidth="2"
        />

        {dataPts.map((p, i) => (
          <circle
            key={axes[i].key}
            cx={p.x}
            cy={p.y}
            r="3.8"
            fill={axes[i].color}
            stroke="var(--bg-midnight, #0B1020)"
            strokeWidth="1.2"
          />
        ))}
      </svg>

      <div className="flex-1 w-full space-y-3">
        <div className="rounded-xl border border-[#D9B76E]/30 bg-[#101729] p-3.5">
          <p className="text-[11px] font-medium text-[#D9B76E]">
            Chart Signature Sign ({chart.chartSignature.element} + {chart.chartSignature.modality})
          </p>
          <p className="font-display text-2xl font-semibold text-[#F5F3FF] mt-0.5">
            {chart.chartSignature.glyph} {chart.chartSignature.sign} Energy
          </p>
          <p className="text-xs text-[#A5ADC4] leading-relaxed mt-1">
            Combining your strongest element ({chart.chartSignature.element}) and action style (
            {chart.chartSignature.modality}) points to an overall {chart.chartSignature.sign}-like tone across your chart.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          {(['Cardinal', 'Fixed', 'Mutable'] as const).map((mod) => (
            <div key={mod} className="rounded-lg border border-[#B8A5FF]/15 bg-[#101729] px-2 py-2">
              <p className="text-[10px] text-[#A5ADC4]">{mod}</p>
              <p className="font-mono-tabular text-base font-semibold text-[#D9B76E]">
                {chart.modalitiesCount[mod]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   2. Chart Shape / Jones Pattern Constellation Diagram
   ─────────────────────────────────────────────────────────────────────────── */
export function ChartShapeDiagram({ chart }: { chart: NatalChartResult }) {
  const size = 152;
  const cx = size / 2;
  const cy = size / 2;
  const r = 54;
  const refLon = chart.ascendant ? chart.ascendant.longitude : 0;

  const pt = (radius: number, lon: number) => {
    const rad = ((180 - (lon - refLon)) * Math.PI) / 180;
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  };

  const sorted = [...chart.planets].sort((a, b) => a.longitude - b.longitude);
  const hullPts = sorted
    .map((p) => {
      const c = pt(r - 4, p.longitude);
      return `${c.x.toFixed(1)},${c.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="flex flex-col sm:flex-row items-center gap-5">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-36 h-36 shrink-0 select-none"
        role="img"
        aria-label={`${chart.chartShape.name} natal chart pattern diagram`}
      >
        <circle
          cx={cx}
          cy={cy}
          r={r + 8}
          fill="var(--bg-midnight, #0B1020)"
          stroke="var(--accent-lavender, #B8A5FF)"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="var(--accent-gold, #D9B76E)"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
        <polygon
          points={hullPts}
          fill="var(--accent-lavender, #B8A5FF)"
          fillOpacity="0.14"
          stroke="var(--accent-lavender, #B8A5FF)"
          strokeOpacity="0.55"
          strokeWidth="1.1"
        />
        {sorted.map((p) => {
          const pos = pt(r, p.longitude);
          const isFocus = chart.chartShape.focusPlanet === p.planet;
          return (
            <g key={p.planet}>
              <circle
                cx={pos.x}
                cy={pos.y}
                r={isFocus ? 5.5 : 3.5}
                fill={isFocus ? 'var(--accent-gold, #D9B76E)' : 'var(--text-primary, #F5F3FF)'}
                stroke="var(--bg-midnight, #0B1020)"
                strokeWidth="1"
              />
            </g>
          );
        })}
      </svg>

      <div className="flex-1 space-y-1.5">
        <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-[#D9B76E]">
          <span>Chart Pattern: {chart.chartShape.name}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular text-[#B8A5FF]">
            {chart.chartShape.spanDeg}° Span
          </span>
        </div>
        <h3 className="font-display text-2xl font-semibold text-[#F5F3FF]">
          {chart.chartShape.headline}
        </h3>
        <p className="text-xs sm:text-sm text-[#A5ADC4] leading-relaxed">
          {chart.chartShape.description}
        </p>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   3. Dynamic Moon Phase Disc & Solar Horizon Sect Visual
   ─────────────────────────────────────────────────────────────────────────── */
export function LunarPhaseAndHorizonVisual({ chart }: { chart: NatalChartResult }) {
  const angle = chart.lunarPhase.angleDeg; // 0 = New, 90 = First Quarter, 180 = Full, 270 = Last Quarter
  const rad = (angle * Math.PI) / 180;
  const r = 34;
  const cx = 44;
  const cy = 44;

  // Compute exact SVG terminator rx & sweep for astronomical illumination
  const rx = Math.abs(Math.cos(rad)) * r;
  const isWaxing = angle <= 180;
  const sunlitPath = (() => {
    if (angle < 4 || angle > 356) return ''; // New Moon
    if (Math.abs(angle - 180) < 4) {
      return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r} Z`;
    }
    const outerSweep = isWaxing ? 1 : 0;
    const innerSweep =
      angle < 90 ? 0 : angle < 180 ? 1 : angle < 270 ? 0 : 1;
    return `M ${cx} ${cy - r} A ${r} ${r} 0 0 ${outerSweep} ${cx} ${cy + r} A ${rx.toFixed(2)} ${r} 0 0 ${innerSweep} ${cx} ${cy - r} Z`;
  })();

  const sun = chart.planets.find((p) => p.planet === 'Sun');
  const isDay = chart.isDayChart;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* Moon Phase Illuminated Disc */}
      <div className="rounded-xl border border-[#B8A5FF]/15 bg-[#101729] p-4 flex items-center gap-4">
        <svg viewBox="0 0 88 88" className="w-20 h-20 shrink-0" role="img" aria-label={chart.lunarPhase.name}>
          <circle
            cx={cx}
            cy={cy}
            r={r + 5}
            fill="none"
            stroke="var(--accent-lavender, #B8A5FF)"
            strokeOpacity="0.22"
            strokeDasharray="2 3"
          />
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="#171F35"
            stroke="var(--accent-lavender, #B8A5FF)"
            strokeOpacity="0.45"
            strokeWidth="1.1"
          />
          {sunlitPath && (
            <path d={sunlitPath} fill="var(--accent-gold, #D9B76E)" fillOpacity="0.92" />
          )}
        </svg>
        <div className="space-y-1">
          <p className="text-[11px] font-medium text-[#B8A5FF]">Birthday Moon Phase</p>
          <p className="font-display text-xl font-semibold text-[#F5F3FF]">
            {chart.lunarPhase.name}
          </p>
          <p className="font-mono-tabular text-xs text-[#D9B76E]">
            {chart.lunarPhase.illuminationPct}% Illuminated · {chart.lunarPhase.angleDeg}°
          </p>
        </div>
      </div>

      {/* Solar Horizon Sect Arc */}
      <div className="rounded-xl border border-[#B8A5FF]/15 bg-[#101729] p-4 flex items-center gap-4">
        <svg viewBox="0 0 88 88" className="w-20 h-20 shrink-0" role="img" aria-label="Solar horizon altitude diagram">
          <circle
            cx={44}
            cy={44}
            r={34}
            fill="#0B1020"
            stroke="var(--accent-lavender, #B8A5FF)"
            strokeOpacity="0.25"
          />
          {/* Horizon Line */}
          <line
            x1="8"
            y1="44"
            x2="80"
            y2="44"
            stroke="var(--accent-lavender, #B8A5FF)"
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />
          {/* Sun Orb Above or Below Horizon */}
          {isDay !== null ? (
            <g>
              <circle
                cx="44"
                cy={isDay ? 24 : 64}
                r="7.5"
                fill={isDay ? '#D9B76E' : '#B8A5FF'}
              />
              <circle
                cx="44"
                cy={isDay ? 24 : 64}
                r="12"
                fill="none"
                stroke={isDay ? '#D9B76E' : '#B8A5FF'}
                strokeOpacity="0.4"
                strokeDasharray="2 2"
              />
            </g>
          ) : (
            <circle cx="44" cy="44" r="6" fill="#D9B76E" fillOpacity="0.7" />
          )}
        </svg>
        <div className="space-y-1">
          <p className="text-[11px] font-medium text-[#D9B76E]">Day / Night Sect</p>
          <p className="font-display text-xl font-semibold text-[#F5F3FF]">
            {isDay === null ? 'Solar Reference' : isDay ? 'Day Chart (Diurnal)' : 'Night Chart (Nocturnal)'}
          </p>
          <p className="text-xs text-[#A5ADC4]">
            {sun?.house
              ? `Sun in House ${sun.house} (${isDay ? 'above horizon' : 'below horizon'})`
              : 'Add birth time to resolve horizon'}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   4. Dominant Planets Weighted Telemetry Chart
   ─────────────────────────────────────────────────────────────────────────── */
export function DominantPlanetsPanel({ chart }: { chart: NatalChartResult }) {
  const topFive = chart.dominantPlanets.slice(0, 5);
  const maxPct = topFive[0]?.pct || 25;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-xl font-semibold text-[#F5F3FF]">
            Dominant Planetary Weights
          </h3>
          <p className="text-[11px] text-[#A5ADC4]">
            Ranked by Luminaries, Angles, Chart Rulership, Essential Dignity, and Tight Aspects
          </p>
        </div>
        <span className="font-mono-tabular text-xs text-[#D9B76E] shrink-0">
          #1 {topFive[0]?.glyph} {topFive[0]?.planet}
        </span>
      </div>

      <div className="space-y-2.5">
        {topFive.map((item, idx) => (
          <div key={item.planet} className="space-y-1">
            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-mono-tabular text-[#D9B76E] w-4">{idx + 1}.</span>
                <span className="font-medium text-[#F5F3FF] whitespace-nowrap">
                  {item.glyph} {item.planet}
                </span>
                {item.reasons.length > 0 && (
                  <span className="text-[11px] text-[#A5ADC4] truncate">
                    · {item.reasons.join(', ')}
                  </span>
                )}
              </div>
              <span className="font-mono-tabular text-[#B8A5FF] shrink-0">{item.pct}%</span>
            </div>
            <div className="h-2 rounded-full bg-[#0B1020] overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${Math.max(12, Math.round((item.pct / maxPct) * 100))}%`,
                  background:
                    idx === 0
                      ? 'var(--accent-gold, #D9B76E)'
                      : 'var(--accent-lavender, #B8A5FF)',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
