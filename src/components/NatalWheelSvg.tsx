import {
  Compass,
  Download,
  Eye,
  EyeOff,
  Layers,
  Palette,
  Printer,
  RotateCcw,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  NatalChartResult,
  PlanetName,
  PlanetPosition,
  ZODIAC_SIGNS,
  normDeg,
} from '../engine/astrology';

interface NatalWheelSvgProps {
  chart: NatalChartResult;
  onSelectPlanet: (planet: PlanetName) => void;
}

interface PlacedPlanet {
  position: PlanetPosition;
  trueLon: number;
  displayLon: number;
}

type AspectFilter = 'all' | 'harmonious' | 'dynamic' | 'conjunction';
type WheelThemeId = 'observatory' | 'parchment' | 'obsidian' | 'indigo' | 'sage' | 'blueprint';
type WheelMode = 'standard' | 'detailed' | 'minimal' | 'aspects';
type RingColorStyle = 'elements' | 'polarity' | 'classic';
type WheelOrientation = 'ascendant' | 'aries';

interface WheelPalette {
  id: WheelThemeId;
  name: string;
  isLight: boolean;
  bg: string;
  ringBg: string;
  sectorAltA: string;
  sectorAltB: string;
  innerBg: string;
  ink: string;
  muted: string;
  gold: string;
  lavender: string;
  planetNodeBg: string;
  chordHarmonic: string;
  chordDynamic: string;
  chordConj: string;
  hoverInk: string;
}

const WHEEL_THEMES: WheelPalette[] = [
  {
    id: 'observatory',
    name: 'Midnight Observatory',
    isLight: false,
    bg: '#0B1020',
    ringBg: '#101729',
    sectorAltA: '#171F35',
    sectorAltB: '#101729',
    innerBg: '#0B1020',
    ink: '#F5F3FF',
    muted: '#A5ADC4',
    gold: '#D9B76E',
    lavender: '#B8A5FF',
    planetNodeBg: '#171F35',
    chordHarmonic: '#B8A5FF',
    chordDynamic: '#F472B6',
    chordConj: '#D9B76E',
    hoverInk: '#0B1020',
  },
  {
    id: 'parchment',
    name: 'Editorial Parchment',
    isLight: true,
    bg: '#FFFDF8',
    ringBg: '#F6F1E6',
    sectorAltA: '#F5EFE2',
    sectorAltB: '#EFE7D6',
    innerBg: '#FFFDF8',
    ink: '#182033',
    muted: '#4C5670',
    gold: '#9A6B1A',
    lavender: '#58459B',
    planetNodeBg: '#FFFDF8',
    chordHarmonic: '#4338CA',
    chordDynamic: '#BE185D',
    chordConj: '#B45309',
    hoverInk: '#FFFDF8',
  },
  {
    id: 'obsidian',
    name: 'Obsidian & Brass',
    isLight: false,
    bg: '#06070B',
    ringBg: '#0E1118',
    sectorAltA: '#151924',
    sectorAltB: '#0D1017',
    innerBg: '#06070B',
    ink: '#F4F6FB',
    muted: '#94A3B8',
    gold: '#E5C57B',
    lavender: '#38BDF8',
    planetNodeBg: '#111520',
    chordHarmonic: '#38BDF8',
    chordDynamic: '#FB7185',
    chordConj: '#E5C57B',
    hoverInk: '#06070B',
  },
  {
    id: 'indigo',
    name: 'Royal Indigo',
    isLight: false,
    bg: '#101228',
    ringBg: '#171A38',
    sectorAltA: '#1E2247',
    sectorAltB: '#141733',
    innerBg: '#0D0F23',
    ink: '#F5F3FF',
    muted: '#B4B8D8',
    gold: '#FBBF24',
    lavender: '#C4B5FD',
    planetNodeBg: '#1C2042',
    chordHarmonic: '#60A5FA',
    chordDynamic: '#F472B6',
    chordConj: '#FBBF24',
    hoverInk: '#101228',
  },
  {
    id: 'sage',
    name: 'Astral Forest',
    isLight: false,
    bg: '#091413',
    ringBg: '#10201E',
    sectorAltA: '#162C28',
    sectorAltB: '#0E1C1A',
    innerBg: '#091413',
    ink: '#F1F8F5',
    muted: '#99B7AE',
    gold: '#D9B76E',
    lavender: '#7ED4B8',
    planetNodeBg: '#132623',
    chordHarmonic: '#7ED4B8',
    chordDynamic: '#F59E0B',
    chordConj: '#D9B76E',
    hoverInk: '#091413',
  },
  {
    id: 'blueprint',
    name: 'Clean Blueprint',
    isLight: true,
    bg: '#F8FAFC',
    ringBg: '#F1F5F9',
    sectorAltA: '#E2E8F0',
    sectorAltB: '#F1F5F9',
    innerBg: '#FFFFFF',
    ink: '#0F172A',
    muted: '#475569',
    gold: '#1D4ED8',
    lavender: '#0284C7',
    planetNodeBg: '#FFFFFF',
    chordHarmonic: '#0284C7',
    chordDynamic: '#DC2626',
    chordConj: '#1D4ED8',
    hoverInk: '#FFFFFF',
  },
];

const WHEEL_MODES: Array<{ id: WheelMode; label: string; desc: string }> = [
  { id: 'standard', label: 'Standard', desc: 'Balanced signs, houses, planets & chords' },
  { id: 'detailed', label: 'Astrolabe Pro', desc: 'Adds Decan rings, degree minutes & reticle' },
  { id: 'minimal', label: 'Minimal', desc: 'Clean serene rings without peripheral clutter' },
  { id: 'aspects', label: 'Aspect Web', desc: 'Emboldens geometry & tight aspect glyphs' },
];

const WHEEL_THEME_KEY = 'astrobirthchart_wheel_theme';
const WHEEL_MODE_KEY = 'astrobirthchart_wheel_mode';

const ELEMENT_FILL: Record<'Fire' | 'Earth' | 'Air' | 'Water', string> = {
  Fire: '#E07A5F',
  Earth: '#52B788',
  Air: '#8E9AAF',
  Water: '#56CFE1',
};

const ELEMENT_STROKE_DARK: Record<'Fire' | 'Earth' | 'Air' | 'Water', string> = {
  Fire: '#F4A261',
  Earth: '#6EE7B7',
  Air: '#B8A5FF',
  Water: '#67E8F9',
};

const ELEMENT_STROKE_LIGHT: Record<'Fire' | 'Earth' | 'Air' | 'Water', string> = {
  Fire: '#C2410C',
  Earth: '#047857',
  Air: '#4338CA',
  Water: '#0369A1',
};

export function NatalWheelSvg({ chart, onSelectPlanet }: NatalWheelSvgProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [hoveredPlanet, setHoveredPlanet] = useState<PlanetPosition | null>(null);
  const [aspectFilter, setAspectFilter] = useState<AspectFilter>('all');

  const [wheelTheme, setWheelTheme] = useState<WheelThemeId>(() => {
    try {
      const saved = localStorage.getItem(WHEEL_THEME_KEY) as WheelThemeId | null;
      return saved && WHEEL_THEMES.some((t) => t.id === saved) ? saved : 'observatory';
    } catch {
      return 'observatory';
    }
  });

  const [wheelMode, setWheelMode] = useState<WheelMode>(() => {
    try {
      const saved = localStorage.getItem(WHEEL_MODE_KEY) as WheelMode | null;
      return saved && WHEEL_MODES.some((m) => m.id === saved) ? saved : 'standard';
    } catch {
      return 'standard';
    }
  });

  const [ringStyle, setRingStyle] = useState<RingColorStyle>('elements');
  const [orientation, setOrientation] = useState<WheelOrientation>('ascendant');
  const [showExtraPoints, setShowExtraPoints] = useState<boolean>(true);
  const [showDegrees, setShowDegrees] = useState<boolean>(true);

  useEffect(() => {
    try {
      localStorage.setItem(WHEEL_THEME_KEY, wheelTheme);
    } catch {
      // ignore storage errors
    }
  }, [wheelTheme]);

  useEffect(() => {
    try {
      localStorage.setItem(WHEEL_MODE_KEY, wheelMode);
    } catch {
      // ignore storage errors
    }
  }, [wheelMode]);

  const pal = useMemo(
    () => WHEEL_THEMES.find((t) => t.id === wheelTheme) || WHEEL_THEMES[0],
    [wheelTheme]
  );

  const elementStrokeMap = pal.isLight ? ELEMENT_STROKE_LIGHT : ELEMENT_STROKE_DARK;

  const size = 660;
  const cx = size / 2;
  const cy = size / 2;
  const outerR = 286;
  const signInnerR = 240;
  const decanInnerR = wheelMode === 'detailed' ? 226 : 240;
  const degreeInnerR = wheelMode === 'detailed' ? 210 : 222;
  const planetR = wheelMode === 'detailed' ? 176 : 184;
  const extraPointR = 148;
  const houseInnerR = wheelMode === 'aspects' ? 132 : 124;

  const isMinimal = wheelMode === 'minimal';
  const isDetailed = wheelMode === 'detailed';
  const isAspectWeb = wheelMode === 'aspects';

  // Effective degrees/extra points based on mode + user toggles
  const effectiveShowExtra = showExtraPoints && !isMinimal;
  const effectiveShowDegrees = showDegrees && !isMinimal;

  // Reference longitude at 9 o'clock (180° SVG angle)
  const refLon =
    orientation === 'ascendant' && chart.ascendant ? chart.ascendant.longitude : 0;
  const lonToSvgAngleDeg = (lon: number) => 180 - (lon - refLon);

  const polarFromLon = (r: number, lon: number) => {
    const rad = (lonToSvgAngleDeg(lon) * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  };

  // Spread planets gently when tightly conjunct so glyphs never collide
  const placedPlanets: PlacedPlanet[] = useMemo(() => {
    const sorted = [...chart.planets].sort((a, b) => a.longitude - b.longitude);
    const items: PlacedPlanet[] = sorted.map((p) => ({
      position: p,
      trueLon: p.longitude,
      displayLon: p.longitude,
    }));

    const minSep = 9.2;
    for (let pass = 0; pass < 7; pass++) {
      for (let i = 0; i < items.length; i++) {
        const nextIdx = (i + 1) % items.length;
        const diff = normDeg(items[nextIdx].displayLon - items[i].displayLon);
        if (diff < minSep && diff > 0) {
          const push = (minSep - diff) / 2;
          items[i].displayLon = normDeg(items[i].displayLon - push);
          items[nextIdx].displayLon = normDeg(items[nextIdx].displayLon + push);
        }
      }
    }
    return items;
  }, [chart.planets]);

  const visibleAspects = useMemo(() => {
    if (aspectFilter === 'all') return chart.aspects;
    if (aspectFilter === 'conjunction')
      return chart.aspects.filter((a) => a.type === 'Conjunction');
    if (aspectFilter === 'harmonious')
      return chart.aspects.filter((a) => a.nature === 'Harmonious');
    return chart.aspects.filter((a) => a.nature === 'Dynamic');
  }, [chart.aspects, aspectFilter]);

  const extraPoints = useMemo(() => {
    const pts = [
      {
        label: 'North Node',
        short: 'NN',
        glyph: '☊',
        lon: chart.northNode.longitude,
        sign: chart.northNode.sign,
      },
      {
        label: 'South Node',
        short: 'SN',
        glyph: '☋',
        lon: chart.southNode.longitude,
        sign: chart.southNode.sign,
      },
    ];
    if (chart.partOfFortune) {
      pts.push({
        label: 'Part of Fortune',
        short: 'PF',
        glyph: '⊕',
        lon: chart.partOfFortune.longitude,
        sign: chart.partOfFortune.sign,
      });
    }
    return pts;
  }, [chart.northNode, chart.southNode, chart.partOfFortune]);

  const handleDownloadSvg = () => {
    if (!svgRef.current) return;
    const serializer = new XMLSerializer();
    let source = serializer.serializeToString(svgRef.current);
    if (!source.includes('xmlns="http://www.w3.org/2000/svg"')) {
      source = source.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    }
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `astrobirthchart-${chart.input.birthDate}-${wheelTheme}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPng = () => {
    if (!svgRef.current) return;
    const serializer = new XMLSerializer();
    let source = serializer.serializeToString(svgRef.current);
    if (!source.includes('xmlns="http://www.w3.org/2000/svg"')) {
      source = source.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    }
    const svgBlob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1320;
      canvas.height = 1320;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = pal.bg;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const pngUrl = canvas.toDataURL('image/png');
        const a = document.createElement('a');
        a.href = pngUrl;
        a.download = `astrobirthchart-${chart.input.birthDate}-${wheelTheme}.png`;
        a.click();
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const aspectColor = (type: string) => {
    switch (type) {
      case 'Conjunction':
        return pal.chordConj;
      case 'Trine':
      case 'Sextile':
        return pal.chordHarmonic;
      case 'Square':
      case 'Opposition':
        return pal.chordDynamic;
      default:
        return pal.muted;
    }
  };

  const cycleRingStyle = () => {
    setRingStyle((prev) =>
      prev === 'elements' ? 'polarity' : prev === 'polarity' ? 'classic' : 'elements'
    );
  };

  return (
    <div className="space-y-4">
      {/* Precision Observatory Wheel Studio Toolbar */}
      <div className="no-print space-y-3 pb-3.5 border-b border-[#B8A5FF]/15">
        {/* Row 1: Wheel Modes + Wheel Theme Dropdown + Export */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Wheel Display Modes Segmented Control */}
          <div
            role="group"
            aria-label="Natal Wheel Display Mode"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#101729] border border-[#B8A5FF]/18"
          >
            {WHEEL_MODES.map((m) => {
              const active = wheelMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  title={m.desc}
                  onClick={() => setWheelMode(m.id)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#D9B76E] text-[#0B1020] font-semibold'
                      : 'text-[#A5ADC4] hover:text-[#F5F3FF]'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          {/* Theme Swatch Picker + Export */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 h-9 rounded-lg border border-[#B8A5FF]/25 bg-[#101729]">
              <Palette className="w-3.5 h-3.5 text-[#D9B76E] shrink-0" />
              <label htmlFor="wheel-theme-select" className="sr-only">
                Natal Wheel Theme
              </label>
              <select
                id="wheel-theme-select"
                value={wheelTheme}
                onChange={(e) => setWheelTheme(e.target.value as WheelThemeId)}
                className="bg-transparent text-xs font-medium text-[#F5F3FF] focus:outline-none cursor-pointer pr-1"
              >
                {WHEEL_THEMES.map((t) => (
                  <option key={t.id} value={t.id} className="bg-[#101729] text-[#F5F3FF]">
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleDownloadSvg}
              title="Download high-resolution SVG vector chart"
              className="inline-flex items-center gap-1.5 px-2.5 h-9 rounded-lg border border-[#B8A5FF]/25 bg-[#101729] text-xs font-medium text-[#F5F3FF] hover:border-[#D9B76E] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-[#D9B76E]" />
              <span>SVG</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadPng}
              title="Download 1320x1320 PNG image in current wheel theme"
              className="inline-flex items-center gap-1.5 px-2.5 h-9 rounded-lg border border-[#B8A5FF]/25 bg-[#101729] text-xs font-medium text-[#F5F3FF] hover:border-[#D9B76E] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-[#B8A5FF]" />
              <span>PNG</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 h-9 rounded-lg bg-[#D9B76E] text-xs font-semibold text-[#0B1020] hover:bg-[#e5c784] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
          </div>
        </div>

        {/* Row 2: Quick Theme Swatches + Ring Style + Orientation + Layer Toggles + Zoom */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {/* Quick Circular Wheel Theme Swatches */}
            <div
              role="group"
              aria-label="Quick Wheel Theme Swatches"
              className="inline-flex items-center gap-1 px-2 h-8 rounded-lg border border-[#B8A5FF]/15 bg-[#101729]"
            >
              {WHEEL_THEMES.map((t) => {
                const selected = t.id === wheelTheme;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setWheelTheme(t.id)}
                    title={`Wheel Theme: ${t.name}`}
                    aria-label={`Select ${t.name} wheel theme`}
                    aria-pressed={selected}
                    className={`w-4 h-4 rounded-full border transition-transform cursor-pointer ${
                      selected ? 'scale-110 ring-2 ring-[#D9B76E]' : 'opacity-80 hover:opacity-100'
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${t.bg} 50%, ${t.gold} 50%)`,
                      borderColor: t.lavender,
                    }}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={cycleRingStyle}
              title="Cycle zodiac ring coloring: Elements / Polarity / Classic"
              className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg border border-[#B8A5FF]/20 bg-[#101729] text-[11px] font-medium text-[#F5F3FF] hover:border-[#D9B76E] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Layers className="w-3.5 h-3.5 text-[#D9B76E]" />
              <span>
                Ring:{' '}
                {ringStyle === 'elements'
                  ? 'Elements'
                  : ringStyle === 'polarity'
                    ? 'Yin/Yang'
                    : 'Classic'}
              </span>
            </button>

            {chart.ascendant && (
              <button
                type="button"
                onClick={() =>
                  setOrientation((o) => (o === 'ascendant' ? 'aries' : 'ascendant'))
                }
                title="Switch wheel anchor between Ascendant horizon (left) and Natural 0° Aries"
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg border border-[#B8A5FF]/20 bg-[#101729] text-[11px] font-medium text-[#F5F3FF] hover:border-[#D9B76E] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Compass className="w-3.5 h-3.5 text-[#B8A5FF]" />
                <span>{orientation === 'ascendant' ? 'Anchor: ASC' : 'Anchor: 0° Aries'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowDegrees((v) => !v)}
              disabled={isMinimal}
              title="Toggle planet degree labels inside the wheel"
              className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg border border-[#B8A5FF]/20 bg-[#101729] text-[11px] font-medium text-[#F5F3FF] hover:border-[#D9B76E] disabled:opacity-45 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D9B76E]" />
              <span>{effectiveShowDegrees ? 'Degrees On' : 'Degrees Off'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowExtraPoints((v) => !v)}
              disabled={isMinimal}
              title="Show or hide Lunar Nodes and Part of Fortune on the wheel"
              className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg border border-[#B8A5FF]/20 bg-[#101729] text-[11px] font-medium text-[#F5F3FF] hover:border-[#D9B76E] disabled:opacity-45 transition-colors cursor-pointer whitespace-nowrap"
            >
              {effectiveShowExtra ? (
                <Eye className="w-3.5 h-3.5 text-[#D9B76E]" />
              ) : (
                <EyeOff className="w-3.5 h-3.5 text-[#A5ADC4]" />
              )}
              <span>Nodes &amp; ⊕</span>
            </button>
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
              aria-label="Zoom out chart"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#B8A5FF]/20 bg-[#101729] text-[#F5F3FF] hover:border-[#D9B76E] transition-colors cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono-tabular text-[11px] text-[#A5ADC4] px-1">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.75, Number((z + 0.15).toFixed(2))))}
              aria-label="Zoom in chart"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#B8A5FF]/20 bg-[#101729] text-[#F5F3FF] hover:border-[#D9B76E] transition-colors cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            {zoom !== 1 && (
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Reset zoom"
                className="inline-flex items-center gap-1 px-2 h-8 rounded-lg border border-[#B8A5FF]/20 bg-[#101729] text-[11px] text-[#A5ADC4] hover:text-[#F5F3FF] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Row 3: Aspect Filter Segmented Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <span className="text-[11px] font-medium text-[#A5ADC4]">
            Aspect Lines Shown · {pal.name} ({WHEEL_MODES.find((m) => m.id === wheelMode)?.label}):
          </span>
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#101729] border border-[#B8A5FF]/15">
            {(
              [
                ['all', `All (${chart.aspects.length})`],
                ['harmonious', 'Harmonious △⚹'],
                ['dynamic', 'Dynamic □☍'],
                ['conjunction', 'Conjunctions ☌'],
              ] as Array<[AspectFilter, string]>
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setAspectFilter(key)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  aspectFilter === key
                    ? 'bg-[#D9B76E] text-[#0B1020] font-semibold'
                    : 'text-[#A5ADC4] hover:text-[#F5F3FF]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive SVG Container */}
      <div
        className="relative overflow-auto rounded-2xl border border-[#B8A5FF]/15 p-3 sm:p-4 flex flex-col items-center transition-colors"
        style={{ backgroundColor: pal.bg }}
      >
        <div
          style={{
            width: `${Math.round(zoom * 100)}%`,
            maxWidth: `${Math.round(660 * zoom)}px`,
            minWidth: '300px',
          }}
          className="transition-all duration-150"
        >
          <svg
            ref={svgRef}
            viewBox={`0 0 ${size} ${size}`}
            className="w-full h-auto select-none"
            role="img"
            aria-label={`Calculated Natal Birth Chart Wheel in ${pal.name} theme (${wheelMode} mode)`}
          >
            <rect width={size} height={size} fill={pal.bg} rx="18" />

            {/* Outer Subtle Observatory Ring */}
            {!isMinimal && (
              <circle
                cx={cx}
                cy={cy}
                r={outerR + 8}
                fill="none"
                stroke={pal.gold}
                strokeOpacity="0.24"
                strokeWidth="0.9"
              />
            )}
            <circle
              cx={cx}
              cy={cy}
              r={outerR}
              fill={pal.ringBg}
              stroke={pal.lavender}
              strokeOpacity="0.4"
              strokeWidth="1.2"
            />
            <circle
              cx={cx}
              cy={cy}
              r={signInnerR}
              fill="none"
              stroke={pal.gold}
              strokeOpacity="0.45"
              strokeWidth="1.15"
            />
            {isDetailed && (
              <circle
                cx={cx}
                cy={cy}
                r={decanInnerR}
                fill="none"
                stroke={pal.lavender}
                strokeOpacity="0.34"
                strokeWidth="0.85"
              />
            )}
            <circle
              cx={cx}
              cy={cy}
              r={degreeInnerR}
              fill="none"
              stroke={pal.lavender}
              strokeOpacity={isMinimal ? 0.16 : 0.3}
              strokeWidth="0.9"
            />
            <circle
              cx={cx}
              cy={cy}
              r={houseInnerR}
              fill={pal.innerBg}
              stroke={pal.lavender}
              strokeOpacity={isAspectWeb ? 0.55 : 0.35}
              strokeWidth={isAspectWeb ? 1.45 : 1.15}
            />
            {!isMinimal && (
              <circle
                cx={cx}
                cy={cy}
                r={houseInnerR - 4}
                fill="none"
                stroke={pal.gold}
                strokeOpacity="0.18"
                strokeWidth="0.8"
                strokeDasharray="2 3"
              />
            )}

            {/* Astrolabe Pro Inner Core Crosshair Reticle */}
            {isDetailed && (
              <g opacity="0.24">
                <line
                  x1={cx - houseInnerR + 8}
                  y1={cy}
                  x2={cx + houseInnerR - 8}
                  y2={cy}
                  stroke={pal.lavender}
                  strokeWidth="0.7"
                  strokeDasharray="3 4"
                />
                <line
                  x1={cx}
                  y1={cy - houseInnerR + 8}
                  x2={cx}
                  y2={cy + houseInnerR - 8}
                  stroke={pal.lavender}
                  strokeWidth="0.7"
                  strokeDasharray="3 4"
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r="48"
                  fill="none"
                  stroke={pal.gold}
                  strokeWidth="0.7"
                  strokeDasharray="2 3"
                />
              </g>
            )}

            {/* 12 Zodiac Sign Sectors (counter-clockwise) */}
            {ZODIAC_SIGNS.map((sign, idx) => {
              const startLon = idx * 30;
              const endLon = startLon + 30;
              const midLon = startLon + 15;

              const pOut1 = polarFromLon(outerR, startLon);
              const pOut2 = polarFromLon(outerR, endLon);
              const pIn2 = polarFromLon(signInnerR, endLon);
              const pIn1 = polarFromLon(signInnerR, startLon);
              const glyphPos = polarFromLon(
                (outerR + signInnerR) / 2 - (isDetailed ? 4 : 0),
                midLon
              );
              const namePos = polarFromLon(outerR - 9, midLon);

              const pathD = [
                `M ${pOut1.x.toFixed(2)} ${pOut1.y.toFixed(2)}`,
                `A ${outerR} ${outerR} 0 0 0 ${pOut2.x.toFixed(2)} ${pOut2.y.toFixed(2)}`,
                `L ${pIn2.x.toFixed(2)} ${pIn2.y.toFixed(2)}`,
                `A ${signInnerR} ${signInnerR} 0 0 1 ${pIn1.x.toFixed(2)} ${pIn1.y.toFixed(2)}`,
                'Z',
              ].join(' ');

              let fillHex = idx % 2 === 0 ? pal.sectorAltA : pal.sectorAltB;
              let fillOp = 0.72;
              let strokeColor = pal.lavender;
              let glyphColor = pal.ink;

              if (ringStyle === 'elements') {
                fillHex = ELEMENT_FILL[sign.element];
                fillOp = pal.isLight ? 0.14 : isAspectWeb ? 0.1 : 0.18;
                strokeColor = elementStrokeMap[sign.element];
                glyphColor = elementStrokeMap[sign.element];
              } else if (ringStyle === 'polarity') {
                fillHex = sign.polarity === 'Yang' ? pal.gold : pal.lavender;
                fillOp = sign.polarity === 'Yang' ? 0.16 : 0.12;
                strokeColor = sign.polarity === 'Yang' ? pal.gold : pal.lavender;
                glyphColor = sign.polarity === 'Yang' ? pal.gold : pal.lavender;
              }

              return (
                <g key={sign.name}>
                  <path
                    d={pathD}
                    fill={fillHex}
                    fillOpacity={fillOp}
                    stroke={strokeColor}
                    strokeOpacity={ringStyle === 'elements' ? 0.42 : 0.28}
                    strokeWidth="0.95"
                  />
                  <text
                    x={glyphPos.x}
                    y={glyphPos.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={isDetailed ? '17' : '19'}
                    fill={glyphColor}
                  >
                    {sign.glyph}
                  </text>
                  {isDetailed && (
                    <text
                      x={namePos.x}
                      y={namePos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="7.2"
                      fontWeight="600"
                      letterSpacing="0.8"
                      fill={pal.muted}
                      fontFamily="'Plus Jakarta Sans', sans-serif"
                    >
                      {sign.name.slice(0, 3).toUpperCase()}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Astrolabe Pro 10° Decan Subdivision Ticks & Labels */}
            {isDetailed &&
              Array.from({ length: 36 }).map((_, decIdx) => {
                const lon = decIdx * 10;
                const decNum = (decIdx % 3) + 1;
                const pOut = polarFromLon(signInnerR, lon);
                const pIn = polarFromLon(decanInnerR, lon);
                const labelPos = polarFromLon((signInnerR + decanInnerR) / 2, lon + 5);
                return (
                  <g key={`decan-${decIdx}`}>
                    <line
                      x1={pOut.x}
                      y1={pOut.y}
                      x2={pIn.x}
                      y2={pIn.y}
                      stroke={pal.gold}
                      strokeOpacity="0.45"
                      strokeWidth="0.8"
                    />
                    <text
                      x={labelPos.x}
                      y={labelPos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="6.8"
                      fill={pal.muted}
                      fontFamily="'JetBrains Mono', monospace"
                    >
                      {decNum === 1 ? 'I' : decNum === 2 ? 'II' : 'III'}
                    </text>
                  </g>
                );
              })}

            {/* Shaded Angular House Wedges (1, 4, 7, 10) */}
            {!isMinimal &&
              chart.houses.length === 12 &&
              chart.houses
                .filter((c) => [1, 4, 7, 10].includes(c.house))
                .map((cusp) => {
                  const nextCusp = chart.houses[cusp.house % 12];
                  const pOut1 = polarFromLon(degreeInnerR, cusp.longitude);
                  const pOut2 = polarFromLon(degreeInnerR, nextCusp.longitude);
                  const pIn2 = polarFromLon(houseInnerR, nextCusp.longitude);
                  const pIn1 = polarFromLon(houseInnerR, cusp.longitude);
                  const span = normDeg(nextCusp.longitude - cusp.longitude);
                  const largeArc = span > 180 ? 1 : 0;
                  const wedgeD = [
                    `M ${pOut1.x.toFixed(2)} ${pOut1.y.toFixed(2)}`,
                    `A ${degreeInnerR} ${degreeInnerR} 0 ${largeArc} 0 ${pOut2.x.toFixed(2)} ${pOut2.y.toFixed(2)}`,
                    `L ${pIn2.x.toFixed(2)} ${pIn2.y.toFixed(2)}`,
                    `A ${houseInnerR} ${houseInnerR} 0 ${largeArc} 1 ${pIn1.x.toFixed(2)} ${pIn1.y.toFixed(2)}`,
                    'Z',
                  ].join(' ');
                  return (
                    <path
                      key={`ang-wedge-${cusp.house}`}
                      d={wedgeD}
                      fill={pal.gold}
                      fillOpacity={pal.isLight ? '0.07' : '0.055'}
                    />
                  );
                })}

            {/* Precision 1° / 5° / 10° Vernier Degree Ticks inside Ecliptic Ring */}
            {!isMinimal &&
              Array.from({ length: 360 }).map((_, lon) => {
                const isSignBound = lon % 30 === 0;
                const isTenDeg = lon % 10 === 0;
                const isFiveDeg = lon % 5 === 0;
                if (isAspectWeb && !isSignBound && !isFiveDeg) return null;
                const tickLen = isSignBound
                  ? decanInnerR - degreeInnerR
                  : isTenDeg
                    ? 10.5
                    : isFiveDeg
                      ? 7
                      : 3.2;
                const p1 = polarFromLon(decanInnerR, lon);
                const p2 = polarFromLon(decanInnerR - tickLen, lon);
                return (
                  <line
                    key={`deg-${lon}`}
                    x1={p1.x.toFixed(1)}
                    y1={p1.y.toFixed(1)}
                    x2={p2.x.toFixed(1)}
                    y2={p2.y.toFixed(1)}
                    stroke={isSignBound ? pal.gold : pal.lavender}
                    strokeOpacity={
                      isAspectWeb
                        ? isSignBound
                          ? 0.55
                          : 0.2
                        : isSignBound
                          ? 0.85
                          : isTenDeg
                            ? 0.45
                            : isFiveDeg
                              ? 0.3
                              : 0.14
                    }
                    strokeWidth={isSignBound ? 1.35 : isTenDeg ? 0.95 : 0.6}
                  />
                );
              })}

            {/* House Cusps & Numbers */}
            {chart.houses.length === 12 &&
              chart.houses.map((cusp, idx) => {
                const nextCusp = chart.houses[(idx + 1) % 12];
                const span = normDeg(nextCusp.longitude - cusp.longitude);
                const midHouseLon = normDeg(cusp.longitude + span / 2);
                const isAngular = [1, 4, 7, 10].includes(cusp.house);

                const pOut = polarFromLon(degreeInnerR, cusp.longitude);
                const pIn = polarFromLon(houseInnerR, cusp.longitude);
                const numPos = polarFromLon(houseInnerR + 16, midHouseLon);

                return (
                  <g key={cusp.house}>
                    <line
                      x1={pOut.x}
                      y1={pOut.y}
                      x2={pIn.x}
                      y2={pIn.y}
                      stroke={isAngular ? pal.gold : pal.lavender}
                      strokeOpacity={isAngular ? 0.95 : isMinimal ? 0.2 : 0.32}
                      strokeWidth={isAngular ? 2 : 0.9}
                    />
                    <text
                      x={numPos.x}
                      y={numPos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="10.5"
                      fontWeight={isAngular ? '600' : '400'}
                      fill={isAngular ? pal.gold : pal.muted}
                      fontFamily="'JetBrains Mono', monospace"
                    >
                      {cusp.house}
                    </text>
                  </g>
                );
              })}

            {/* ASC / DSC / MC / IC Outer Axis Callouts */}
            {!isMinimal &&
              chart.ascendant &&
              chart.midheaven && (
                <g>
                  {[
                    {
                      label: `ASC ${Math.floor(chart.ascendant.degreeInSign)}°${chart.ascendant.signGlyph}`,
                      lon: chart.ascendant.longitude,
                    },
                    {
                      label: `DSC ${Math.floor(chart.descendant!.degreeInSign)}°${chart.descendant!.signGlyph}`,
                      lon: normDeg(chart.ascendant.longitude + 180),
                    },
                    {
                      label: `MC ${Math.floor(chart.midheaven.degreeInSign)}°${chart.midheaven.signGlyph}`,
                      lon: chart.midheaven.longitude,
                    },
                    {
                      label: `IC ${Math.floor(chart.imumCoeli!.degreeInSign)}°${chart.imumCoeli!.signGlyph}`,
                      lon: normDeg(chart.midheaven.longitude + 180),
                    },
                  ].map((ang) => {
                    const lineStart = polarFromLon(outerR, ang.lon);
                    const lineEnd = polarFromLon(outerR + 8, ang.lon);
                    const pos = polarFromLon(outerR + 24, ang.lon);
                    return (
                      <g key={ang.label}>
                        <line
                          x1={lineStart.x}
                          y1={lineStart.y}
                          x2={lineEnd.x}
                          y2={lineEnd.y}
                          stroke={pal.gold}
                          strokeWidth="1.8"
                        />
                        <text
                          x={pos.x}
                          y={pos.y}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fontSize="10"
                          fontWeight="700"
                          fill={pal.gold}
                          fontFamily="'JetBrains Mono', monospace"
                        >
                          {ang.label}
                        </text>
                      </g>
                    );
                  })}
                </g>
              )}

            {/* Aspect Chords in Center (with hover focus + Aspect Web glyph markers) */}
            {visibleAspects.map((asp, idx) => {
              const pA = chart.planets.find((p) => p.planet === asp.planetA);
              const pB = chart.planets.find((p) => p.planet === asp.planetB);
              if (!pA || !pB) return null;
              const posA = polarFromLon(houseInnerR - 4, pA.longitude);
              const posB = polarFromLon(houseInnerR - 4, pB.longitude);
              const midX = (posA.x + posB.x) / 2;
              const midY = (posA.y + posB.y) / 2;

              const isRelatedToHovered =
                hoveredPlanet &&
                (asp.planetA === hoveredPlanet.planet || asp.planetB === hoveredPlanet.planet);

              const baseOp = isAspectWeb
                ? asp.orb < 2.5
                  ? 0.96
                  : 0.65
                : asp.orb < 2
                  ? 0.88
                  : 0.48;

              const opacity = hoveredPlanet ? (isRelatedToHovered ? 0.98 : 0.08) : baseOp;

              const strokeWidth = isRelatedToHovered
                ? 2.4
                : isAspectWeb
                  ? asp.orb < 2.5
                    ? 2.1
                    : 1.35
                  : asp.orb < 2
                    ? 1.65
                    : 1.0;

              const chordColor = aspectColor(asp.type);
              const showChordBadge =
                (isAspectWeb && asp.orb <= 3.0 && (!hoveredPlanet || isRelatedToHovered)) ||
                (isRelatedToHovered && asp.orb <= 5.0);

              return (
                <g key={`${asp.planetA}-${asp.planetB}-${idx}`}>
                  <line
                    x1={posA.x}
                    y1={posA.y}
                    x2={posB.x}
                    y2={posB.y}
                    stroke={chordColor}
                    strokeOpacity={opacity}
                    strokeWidth={strokeWidth}
                    strokeDasharray={
                      asp.type === 'Opposition' || asp.type === 'Square' ? '4 3' : undefined
                    }
                  />
                  {showChordBadge && (
                    <g opacity={hoveredPlanet && !isRelatedToHovered ? 0.15 : 0.95}>
                      <circle
                        cx={midX}
                        cy={midY}
                        r="7.2"
                        fill={pal.innerBg}
                        stroke={chordColor}
                        strokeWidth="0.85"
                      />
                      <text
                        x={midX}
                        y={midY}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize="8.5"
                        fill={chordColor}
                      >
                        {asp.glyph}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Optional Lunar Nodes & Part of Fortune */}
            {effectiveShowExtra &&
              extraPoints.map((pt) => {
                const pos = polarFromLon(extraPointR, pt.lon);
                const tickA = polarFromLon(degreeInnerR, pt.lon);
                const tickB = polarFromLon(degreeInnerR - 7, pt.lon);
                return (
                  <g key={pt.short}>
                    <line
                      x1={tickA.x}
                      y1={tickA.y}
                      x2={tickB.x}
                      y2={tickB.y}
                      stroke={pal.lavender}
                      strokeOpacity="0.6"
                      strokeWidth="1.1"
                    />
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="9.5"
                      fill={pal.bg}
                      stroke={pal.lavender}
                      strokeOpacity="0.55"
                      strokeWidth="1"
                      strokeDasharray="2 1.5"
                    />
                    <text
                      x={pos.x}
                      y={pos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="11"
                      fill={pal.lavender}
                    >
                      {pt.glyph}
                    </text>
                  </g>
                );
              })}

            {/* 10 Planets */}
            {placedPlanets.map(({ position, trueLon, displayLon }) => {
              const tickOuter = polarFromLon(degreeInnerR, trueLon);
              const tickInner = polarFromLon(degreeInnerR - 12, trueLon);
              const glyphPos = polarFromLon(planetR, displayLon);
              const degLabelPos = polarFromLon(planetR - 23, displayLon);
              const isHovered = hoveredPlanet?.planet === position.planet;

              return (
                <g
                  key={position.planet}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredPlanet(position)}
                  onMouseLeave={() => setHoveredPlanet(null)}
                  onClick={() => onSelectPlanet(position.planet)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${position.planet} in ${position.sign} at ${position.shortDegree}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectPlanet(position.planet);
                    }
                  }}
                >
                  <line
                    x1={tickOuter.x}
                    y1={tickOuter.y}
                    x2={tickInner.x}
                    y2={tickInner.y}
                    stroke={pal.gold}
                    strokeWidth="1.7"
                  />
                  <line
                    x1={tickInner.x}
                    y1={tickInner.y}
                    x2={glyphPos.x}
                    y2={glyphPos.y}
                    stroke={isHovered ? pal.gold : pal.lavender}
                    strokeOpacity={isHovered ? 0.85 : 0.3}
                    strokeWidth={isHovered ? 1.1 : 0.75}
                  />
                  <circle
                    cx={glyphPos.x}
                    cy={glyphPos.y}
                    r={isHovered ? 16.5 : 14.5}
                    fill={isHovered ? pal.gold : pal.planetNodeBg}
                    stroke={
                      isHovered
                        ? pal.ink
                        : ringStyle === 'classic'
                          ? pal.gold
                          : elementStrokeMap[position.element]
                    }
                    strokeOpacity={isHovered ? 0.95 : 0.72}
                    strokeWidth={isHovered ? 1.6 : 1.15}
                  />
                  <text
                    x={glyphPos.x}
                    y={glyphPos.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="15.5"
                    fill={isHovered ? pal.hoverInk : pal.ink}
                  >
                    {position.glyph}
                  </text>
                  {effectiveShowDegrees && (
                    <text
                      x={degLabelPos.x}
                      y={degLabelPos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={isDetailed ? '8' : '8.5'}
                      fill={pal.muted}
                      fontFamily="'JetBrains Mono', monospace"
                    >
                      {isDetailed
                        ? `${Math.floor(position.degreeInSign)}°${String(
                            Math.floor((position.degreeInSign % 1) * 60)
                          ).padStart(2, '0')}'${position.isRetrograde ? '℞' : ''}`
                        : `${Math.floor(position.degreeInSign)}°${position.isRetrograde ? '℞' : ''}`}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Interactive Telemetry HUD Readout */}
        <div
          className="mt-3 min-h-[30px] text-xs text-center"
          style={{ color: pal.muted }}
        >
          {hoveredPlanet ? (
            <span
              className="inline-flex flex-wrap items-center justify-center gap-2"
              style={{ color: pal.ink }}
            >
              <strong style={{ color: pal.gold }}>
                {hoveredPlanet.glyph} {hoveredPlanet.planet}
              </strong>
              <span>in {hoveredPlanet.sign}</span>
              <span className="font-mono-tabular" style={{ color: pal.lavender }}>
                {hoveredPlanet.formattedDegree}
              </span>
              {hoveredPlanet.house !== null && <span>· House {hoveredPlanet.house}</span>}
              <span>· {hoveredPlanet.dignity}</span>
              {hoveredPlanet.isRetrograde && (
                <span style={{ color: pal.chordDynamic }}>· Retrograde</span>
              )}
              <span style={{ color: pal.muted }}>(Click to inspect full reading)</span>
            </span>
          ) : (
            <span>
              Hover any planet to isolate its aspect chords and inspect exact longitude, or click for its interpretation.
            </span>
          )}
        </div>

        {/* Legend */}
        <div
          className="mt-2 pt-3 w-full flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px]"
          style={{
            borderTop: `1px solid ${pal.isLight ? 'rgba(15,23,42,0.12)' : 'rgba(184,165,255,0.14)'}`,
            color: pal.muted,
          }}
        >
          <span className="inline-flex items-center gap-1.5">
            <span
              className="w-3 h-0.5 inline-block"
              style={{ backgroundColor: pal.chordConj }}
            />{' '}
            Conjunction (0°)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="w-3 h-0.5 inline-block"
              style={{ backgroundColor: pal.chordHarmonic }}
            />{' '}
            Trine (120°) / Sextile (60°)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="w-3 h-0.5 inline-block"
              style={{ backgroundColor: pal.chordDynamic }}
            />{' '}
            Square (90°) / Opposition (180°)
          </span>
          {effectiveShowExtra && (
            <span className="inline-flex items-center gap-1.5" style={{ color: pal.lavender }}>
              ☊ North Node · ☋ South Node · ⊕ Part of Fortune
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
