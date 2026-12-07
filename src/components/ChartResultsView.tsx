import {
  ArrowLeft,
  BookOpen,
  Check,
  Copy,
  Info,
  PlusCircle,
  Printer,
  Share2,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { HOUSES_GUIDE } from '../data/astrologyContent';
import {
  DIGNITY_PLAIN_LABELS,
  describeAngleAspect,
  describeAspectPair,
  generateNatalSynthesis,
  generatePlainEnglishSummary,
  getAspectPlainBadge,
  getChartRulerInterpretation,
  getHemisphereInterpretation,
  getHouseDetailedReading,
  getHousePlainTitle,
  getLunarNodeInterpretation,
  getLunarPhaseInterpretation,
  getPartOfFortuneInterpretation,
  getPlanetSignInterpretation,
  getRisingSignInterpretation,
} from '../data/interpretations';
import { NatalChartResult, PlanetName, VEDIC_TAMIL_RASI } from '../engine/astrology';
import { BrandLogo } from './BrandLogo';
import {
  ChartShapeDiagram,
  DominantPlanetsPanel,
  ElementRadarChart,
  LunarPhaseAndHorizonVisual,
} from './ChartVisuals';
import { NatalWheelSvg } from './NatalWheelSvg';

interface ChartResultsViewProps {
  chart: NatalChartResult;
  onEditDetails: () => void;
  onCreateAnother: () => void;
}

type ResultTab = 'overview' | 'placements' | 'interpretations' | 'houses' | 'aspects' | 'reading';

const TABS: Array<{ id: ResultTab; label: string }> = [
  { id: 'overview', label: 'Overview & Signature' },
  { id: 'placements', label: 'Placements & Dignities' },
  { id: 'interpretations', label: 'Planets in Signs & Houses' },
  { id: 'houses', label: '12 Houses & Rulers' },
  { id: 'aspects', label: 'Aspects & Grid' },
  { id: 'reading', label: 'Complete Full Report' },
];

export function ChartResultsView({
  chart,
  onEditDetails,
  onCreateAnother,
}: ChartResultsViewProps) {
  const [activeTab, setActiveTab] = useState<ResultTab>('overview');
  const [highlightedPlanet, setHighlightedPlanet] = useState<PlanetName | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [plainMode, setPlainMode] = useState<'simple' | 'detailed'>('detailed');
  const [plainCopied, setPlainCopied] = useState(false);
  const shareRef = useRef<HTMLDivElement>(null);

  const sun = chart.planets.find((p) => p.planet === 'Sun')!;
  const moon = chart.planets.find((p) => p.planet === 'Moon')!;
  const synthesis = useMemo(() => generateNatalSynthesis(chart), [chart]);
  const chartRulerReading = useMemo(() => getChartRulerInterpretation(chart), [chart]);
  const hemisphereReading = useMemo(() => getHemisphereInterpretation(chart), [chart]);
  const plainSummaryText = useMemo(
    () => generatePlainEnglishSummary(chart, plainMode),
    [chart, plainMode]
  );

  const shareUrl = useMemo(
    () => `${window.location.origin}/birth-chart-calculator`,
    []
  );

  const bigThreeSummary = useMemo(() => {
    const heading = chart.input.name
      ? `${chart.input.name}’s Natal Big Three`
      : 'My Natal Big Three';
    const sunPart = `Sun: ${sun.signGlyph} ${sun.sign} (${sun.shortDegree})`;
    const moonPart = `Moon: ${moon.signGlyph} ${moon.sign} (${moon.shortDegree})`;
    const risingPart = chart.ascendant
      ? `Rising: ${chart.ascendant.signGlyph} ${chart.ascendant.sign} (${chart.ascendant.formattedDegree.slice(0, 7)})`
      : 'Rising: Unavailable (birth time unknown)';
    return `${heading}\n${sunPart} · ${moonPart} · ${risingPart}\nCalculated with AstroBirthChart`;
  }, [chart, sun, moon]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (shareRef.current && !shareRef.current.contains(e.target as Node)) {
        setShareOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShareOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const copyTextToClipboard = async (text: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
  };

  const handleCopyBigThree = async () => {
    await copyTextToClipboard(`${bigThreeSummary}\n${shareUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCopyPlainSummary = async () => {
    await copyTextToClipboard(plainSummaryText);
    setPlainCopied(true);
    setTimeout(() => setPlainCopied(false), 2500);
  };

  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title: 'My Natal Big Three — AstroBirthChart',
        text: bigThreeSummary,
        url: shareUrl,
      });
      setShareOpen(false);
    } catch {
      // User dismissed share sheet
    }
  };

  const handleSelectPlanetFromWheel = (planet: PlanetName) => {
    setHighlightedPlanet(planet);
    setActiveTab('interpretations');
    setTimeout(() => {
      const el = document.getElementById(`interp-${planet}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
  };

  const dignityColor = (dignity: string) => {
    switch (dignity) {
      case 'Domicile':
      case 'Exaltation':
        return 'text-[#D9B76E] font-medium';
      case 'Detriment':
      case 'Fall':
        return 'text-[#B8A5FF]';
      default:
        return 'text-[#A5ADC4]/80';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Metadata & Actions */}
      <div className="print-surface rounded-2xl border border-[#B8A5FF]/18 bg-[#171F35] p-6 sm:p-8">
        <div className="hidden print:flex items-center justify-between border-b border-slate-300 pb-3 mb-4">
          <BrandLogo variant="header" />
          <span className="text-xs font-medium text-slate-600">Personal Natal Chart Report</span>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#D9B76E]">
              {chart.input.zodiacSystem === 'tropical'
                ? 'Tropical Zodiac (Standard Western)'
                : `Sidereal Zodiac (Lahiri Ayanamsa ${chart.ayanamsaDeg.toFixed(2)}°)`}{' '}
              · {chart.effectiveHouseSystem}
              {chart.isDayChart !== null ? (chart.isDayChart ? ' · Born During Day' : ' · Born at Night') : ''}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F3FF] print-text-dark">
              {chart.input.name ? `${chart.input.name}’s Natal Birth Chart` : 'Your Natal Birth Chart'}
            </h1>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#A5ADC4] print-text-muted">
              <span className="font-mono-tabular">{chart.input.birthDate}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">
                {chart.input.unknownTime
                  ? 'Time unknown (12:00 PM reference)'
                  : `${chart.input.birthTime} (${chart.input.timezone})`}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {chart.input.city}, {chart.input.country}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular text-xs">
                {chart.input.lat.toFixed(2)}°, {chart.input.lng.toFixed(2)}°
              </span>
            </div>
          </div>

          <div className="no-print flex flex-wrap items-center gap-3 shrink-0">
            <div ref={shareRef} className="relative">
              <button
                type="button"
                onClick={() => setShareOpen((v) => !v)}
                aria-expanded={shareOpen}
                aria-haspopup="dialog"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#B8A5FF]/35 bg-[#101729] text-sm font-medium text-[#B8A5FF] hover:border-[#D9B76E] hover:text-[#D9B76E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>

              {shareOpen && (
                <div
                  role="dialog"
                  aria-label="Share Big Three Summary"
                  className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] z-30 rounded-xl border border-[#B8A5FF]/25 bg-[#101729] p-4 shadow-2xl space-y-3"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[#D9B76E]">Share Your Big Three</p>
                    <p className="text-xs text-[#A5ADC4] whitespace-pre-line rounded-lg border border-[#B8A5FF]/15 bg-[#0B1020] p-2.5 leading-relaxed">
                      {bigThreeSummary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyBigThree}
                    className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#D9B76E] text-xs font-semibold text-[#0B1020] hover:bg-[#e5c784] transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied Big Three!' : 'Copy Big Three Summary'}</span>
                  </button>

                  {canNativeShare && (
                    <button
                      type="button"
                      onClick={handleNativeShare}
                      className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg border border-[#B8A5FF]/25 bg-[#171F35] text-xs font-medium text-[#F5F3FF] hover:border-[#D9B76E] transition-colors cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5 text-[#B8A5FF]" />
                      <span>Share via Device…</span>
                    </button>
                  )}

                  <div className="pt-2 border-t border-[#B8A5FF]/15 space-y-2">
                    <p className="text-[11px] font-medium text-[#A5ADC4]">Share on social media</p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <a
                        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(bigThreeSummary)}&url=${encodeURIComponent(shareUrl)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-2 rounded-lg border border-[#B8A5FF]/20 bg-[#171F35] text-center text-[#F5F3FF] hover:border-[#D9B76E] hover:text-[#D9B76E] transition-colors"
                      >
                        X / Twitter
                      </a>
                      <a
                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(bigThreeSummary)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-2 rounded-lg border border-[#B8A5FF]/20 bg-[#171F35] text-center text-[#F5F3FF] hover:border-[#D9B76E] hover:text-[#D9B76E] transition-colors"
                      >
                        Facebook
                      </a>
                      <a
                        href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`${bigThreeSummary}\n${shareUrl}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-2 rounded-lg border border-[#B8A5FF]/20 bg-[#171F35] text-center text-[#F5F3FF] hover:border-[#D9B76E] hover:text-[#D9B76E] transition-colors"
                      >
                        WhatsApp
                      </a>
                      <a
                        href={`mailto:?subject=${encodeURIComponent('My Natal Big Three — AstroBirthChart')}&body=${encodeURIComponent(`${bigThreeSummary}\n${shareUrl}`)}`}
                        className="px-3 py-2 rounded-lg border border-[#B8A5FF]/20 bg-[#171F35] text-center text-[#F5F3FF] hover:border-[#D9B76E] hover:text-[#D9B76E] transition-colors"
                      >
                        Email
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#D9B76E]/50 bg-[#101729] text-sm font-medium text-[#D9B76E] hover:bg-[#D9B76E] hover:text-[#0B1020] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Chart</span>
            </button>
            <button
              type="button"
              onClick={onEditDetails}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#B8A5FF]/25 bg-[#101729] text-sm font-medium text-[#F5F3FF] hover:border-[#D9B76E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Modify Details</span>
            </button>
            <button
              type="button"
              onClick={onCreateAnother}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#D9B76E] text-sm font-semibold text-[#0B1020] hover:bg-[#e5c784] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>New Chart</span>
            </button>
          </div>
        </div>

        {/* Unknown Birth Time Notice */}
        {chart.input.unknownTime && (
          <div className="mt-5 rounded-xl border border-[#D9B76E]/35 bg-[#D9B76E]/10 p-4 flex items-start gap-3 text-sm text-[#F5F3FF]">
            <Info className="w-5 h-5 text-[#D9B76E] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-medium text-[#D9B76E]">
                Birth Time Unknown — Rising Sign, Houses &amp; Part of Fortune Omitted
              </p>
              <p className="text-xs text-[#A5ADC4] leading-relaxed">
                Planetary signs, Lunar Nodes, and Moon phase are calculated for 12:00 PM local time.
                Because Earth turns every 2 hours, your Rising Sign (Ascendant), Midheaven, Part of
                Fortune, and 12 Houses require an exact birth minute.
              </p>
              {chart.moonBoundaryWarning && (
                <p className="text-xs text-amber-200 leading-relaxed pt-1">
                  {chart.moonBoundaryWarning}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Interactive Wheel + Executive Chart Summary Split */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        <div className="xl:col-span-7 print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#F5F3FF] print-text-dark">
                Natal Chart Wheel
              </h2>
              <p className="text-xs text-[#A5ADC4]">
                Click or hover any planet symbol to read what it means in plain language.
              </p>
            </div>
            <span className="font-mono-tabular text-xs text-[#A5ADC4] shrink-0">
              UTC {chart.utcDateIso.replace('T', ' ').slice(0, 16)}
            </span>
          </div>
          <NatalWheelSvg chart={chart} onSelectPlanet={handleSelectPlanetFromWheel} />
        </div>

        <div className="xl:col-span-5 space-y-4">
          {/* Core Points & Angles */}
          <div className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-semibold text-[#F5F3FF] print-text-dark">
                Your Big Three &amp; Core Points
              </h2>
              <span className="text-xs text-[#D9B76E] font-medium">
                {chart.lunarPhase.name} ({chart.lunarPhase.illuminationPct}%)
              </span>
            </div>

            <div className="space-y-2.5">
              {/* Sun */}
              <div className="p-3.5 rounded-xl border border-[#B8A5FF]/15 bg-[#101729]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#A5ADC4]">
                    Sun Sign · Your Main Personality &amp; Core Identity
                  </span>
                  <span className="font-mono-tabular text-xs text-[#D9B76E]">
                    {sun.shortDegree}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-lg font-display font-semibold text-[#F5F3FF]">
                  <span className="text-[#D9B76E]">{sun.signGlyph}</span>
                  <span>{sun.sign}</span>
                  {sun.house && (
                    <span className="text-xs font-sans font-normal text-[#A5ADC4]">
                      · House {sun.house} ({getHousePlainTitle(sun.house)})
                    </span>
                  )}
                </div>
                {chart.input.zodiacSystem === 'sidereal' && (
                  <p className="mt-0.5 text-[11px] text-[#B8A5FF]">
                    Vedic / Tamil Rasi: {VEDIC_TAMIL_RASI[sun.sign].sanskrit} · {VEDIC_TAMIL_RASI[sun.sign].tamil}
                  </p>
                )}
              </div>

              {/* Moon */}
              <div className="p-3.5 rounded-xl border border-[#B8A5FF]/15 bg-[#101729]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#A5ADC4]">
                    Moon Sign · Your Feelings &amp; Inner Needs
                  </span>
                  <span className="font-mono-tabular text-xs text-[#B8A5FF]">
                    {moon.shortDegree}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-lg font-display font-semibold text-[#F5F3FF]">
                  <span className="text-[#B8A5FF]">{moon.signGlyph}</span>
                  <span>{moon.sign}</span>
                  {moon.house && (
                    <span className="text-xs font-sans font-normal text-[#A5ADC4]">
                      · House {moon.house} ({getHousePlainTitle(moon.house)})
                    </span>
                  )}
                </div>
                {chart.input.zodiacSystem === 'sidereal' && (
                  <p className="mt-0.5 text-[11px] text-[#B8A5FF]">
                    Vedic / Tamil Janma Rasi: {VEDIC_TAMIL_RASI[moon.sign].sanskrit} · {VEDIC_TAMIL_RASI[moon.sign].tamil}
                  </p>
                )}
              </div>

              {/* Rising & MC */}
              <div className="p-3.5 rounded-xl border border-[#B8A5FF]/15 bg-[#101729]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#A5ADC4]">
                    Rising Sign · First Impression (and Career Peak MC)
                  </span>
                  {chart.ascendant && (
                    <span className="font-mono-tabular text-xs text-[#D9B76E]">
                      {chart.ascendant.formattedDegree.slice(0, 7)}
                    </span>
                  )}
                </div>
                {chart.ascendant ? (
                  <>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-display font-semibold text-[#F5F3FF]">
                      <span>
                        <span className="text-[#D9B76E] mr-1">{chart.ascendant.signGlyph}</span>
                        {chart.ascendant.sign} Rising
                      </span>
                      {chart.midheaven && (
                        <span className="text-xs font-sans font-normal text-[#B8A5FF]">
                          · Career Peak: {chart.midheaven.signGlyph} {chart.midheaven.sign}
                        </span>
                      )}
                      {chart.chartRuler && (
                        <span className="text-xs font-sans font-normal text-[#A5ADC4]">
                          · Chart Captain: {chart.chartRuler.glyph} {chart.chartRuler.planet} in {chart.chartRuler.sign}
                        </span>
                      )}
                    </div>
                    {chart.input.zodiacSystem === 'sidereal' && (
                      <p className="mt-0.5 text-[11px] text-[#B8A5FF]">
                        Vedic / Tamil Lagna: {VEDIC_TAMIL_RASI[chart.ascendant.sign].sanskrit} · {VEDIC_TAMIL_RASI[chart.ascendant.sign].tamil}
                      </p>
                    )}
                  </>
                ) : (
                  <p className="mt-1 text-sm text-[#A5ADC4]">Unavailable without birth time</p>
                )}
              </div>

              {/* Nodes (Growth + Past Life South Node) & Part of Fortune */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="p-3 rounded-xl border border-[#B8A5FF]/15 bg-[#101729]">
                  <div className="flex items-center justify-between text-[11px] text-[#A5ADC4]">
                    <span>☊ Growth Path · ☋ Past Life Node</span>
                    <span className="font-mono-tabular text-[#D9B76E]">{chart.northNode.shortDegree}</span>
                  </div>
                  <p className="mt-0.5 text-sm font-semibold text-[#F5F3FF]">
                    {chart.northNode.signGlyph} {chart.northNode.sign}
                    {chart.northNode.house ? ` · H${chart.northNode.house}` : ''}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#A5ADC4]">
                    ☋ South Node (Past Life Habit): {chart.southNode.signGlyph} {chart.southNode.sign}
                    {chart.southNode.house ? ` · H${chart.southNode.house}` : ''}
                  </p>
                </div>

                <div className="p-3 rounded-xl border border-[#B8A5FF]/15 bg-[#101729]">
                  <div className="flex items-center justify-between text-[11px] text-[#A5ADC4]">
                    <span>⊕ Natural Flow (Fortune)</span>
                    {chart.partOfFortune && (
                      <span className="font-mono-tabular text-[#B8A5FF]">
                        {chart.partOfFortune.shortDegree}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-sm font-semibold text-[#F5F3FF]">
                    {chart.partOfFortune
                      ? `${chart.partOfFortune.signGlyph} ${chart.partOfFortune.sign}${chart.partOfFortune.house ? ` · House ${chart.partOfFortune.house}` : ''}`
                      : 'Requires birth time'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Element Radar, Chart Signature & Balance */}
          <div className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#F5F3FF] print-text-dark">
                  Elemental Balance &amp; Chart Signature
                </h3>
                <p className="text-[11px] text-[#A5ADC4]">
                  Visual distribution across Fire, Earth, Air &amp; Water
                </p>
              </div>
              <span className="font-mono-tabular text-xs text-[#A5ADC4] shrink-0">
                Active {chart.polaritiesCount.Yang} / Reflective {chart.polaritiesCount.Yin}
              </span>
            </div>

            <ElementRadarChart chart={chart} />

            {chart.houseTypesCount && chart.hemispheresCount && (
              <div className="pt-4 border-t border-[#B8A5FF]/12 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <p className="text-[#A5ADC4] font-medium">Life Area Focus</p>
                  <p className="text-[#F5F3FF]">
                    Action Houses: <span className="text-[#D9B76E] font-mono-tabular">{chart.houseTypesCount.Angular}</span> ·
                    Stability: <span className="text-[#D9B76E] font-mono-tabular">{chart.houseTypesCount.Succedent}</span> ·
                    Learning: <span className="text-[#D9B76E] font-mono-tabular">{chart.houseTypesCount.Cadent}</span>
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-[#A5ADC4] font-medium">Chart Balance</p>
                  <p className="text-[#F5F3FF]">
                    Self {chart.hemispheresCount.Eastern} / Partners {chart.hemispheresCount.Western} · Home {chart.hemispheresCount.Northern} / Career {chart.hemispheresCount.Southern}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* VISUAL CHART ANALYTICS: Pattern Shape, Dominant Planets, Lunar Phase & Horizon Sect */}
      <section aria-label="Visual Chart Geometry and Dominants" className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 flex flex-col justify-between gap-5">
            <ChartShapeDiagram chart={chart} />
            <LunarPhaseAndHorizonVisual chart={chart} />
          </div>
          <div className="lg:col-span-6 print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 flex flex-col justify-between gap-5">
            <DominantPlanetsPanel chart={chart} />
            <div className="pt-4 border-t border-[#B8A5FF]/12 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-semibold text-[#D9B76E]">
                  Stellium Check (3+ Planets in One Sign or House)
                </h3>
                <span className="font-mono-tabular text-[11px] text-[#B8A5FF]">
                  {chart.stelliums.length > 0
                    ? `${chart.stelliums.length} Detected`
                    : 'Balanced Spread'}
                </span>
              </div>
              {chart.stelliums.length > 0 ? (
                <div className="space-y-2">
                  {chart.stelliums.map((st) => (
                    <div
                      key={st.label}
                      className="rounded-lg border border-[#D9B76E]/25 bg-[#101729] p-3 space-y-0.5"
                    >
                      <p className="text-xs font-semibold text-[#F5F3FF]">{st.label}</p>
                      <p className="text-xs text-[#A5ADC4] leading-relaxed">{st.summary}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#A5ADC4] leading-relaxed">
                  No 3+ planet stellium appears in a single sign or house of this chart—meaning your planetary energy is distributed evenly across multiple zodiac signs rather than concentrated in one spotlight.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* DEDICATED PLAIN-ENGLISH SUMMARY TEXT BOX FOR NON-PROFESSIONALS */}
      <section
        aria-label="Plain-English Summary Text Box"
        className="print-surface rounded-2xl border border-[#D9B76E]/35 bg-[#171F35] p-6 sm:p-8 space-y-5"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#D9B76E]">
              <BookOpen className="w-4 h-4" />
              <span>Easy-to-Read Plain-English Text Box (No Astrology Background Needed)</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F3FF] print-text-dark">
              Your Birth Chart Explained in Everyday Language
            </h2>
            <p className="text-sm text-[#A5ADC4]">
              New to astrology? Read this clear summary box or copy it to save for later—every symbol is translated into simple, practical English.
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex rounded-lg border border-[#B8A5FF]/25 bg-[#101729] p-1">
              <button
                type="button"
                onClick={() => setPlainMode('simple')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  plainMode === 'simple'
                    ? 'bg-[#B8A5FF] text-[#0B1020] font-semibold'
                    : 'text-[#A5ADC4] hover:text-[#F5F3FF]'
                }`}
              >
                1-Minute Simple
              </button>
              <button
                type="button"
                onClick={() => setPlainMode('detailed')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  plainMode === 'detailed'
                    ? 'bg-[#D9B76E] text-[#0B1020] font-semibold'
                    : 'text-[#A5ADC4] hover:text-[#F5F3FF]'
                }`}
              >
                Detailed Walkthrough
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyPlainSummary}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D9B76E] text-xs font-semibold text-[#0B1020] hover:bg-[#e5c784] transition-colors cursor-pointer"
            >
              {plainCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{plainCopied ? 'Copied Summary!' : 'Copy Text'}</span>
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="plain-english-summary-box" className="sr-only">
            Plain-English Birth Chart Summary Text Box
          </label>
          <textarea
            id="plain-english-summary-box"
            readOnly
            rows={plainMode === 'detailed' ? 17 : 13}
            value={plainSummaryText}
            className="w-full rounded-xl border border-[#B8A5FF]/25 bg-[#0B1020] p-4 sm:p-5 text-sm sm:text-[15px] text-[#F5F3FF] leading-relaxed font-sans resize-y focus:border-[#D9B76E] focus:outline-none"
          />
        </div>

        {/* Quick 4-Card Beginner Cheat Sheet */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          <div className="rounded-xl border border-[#B8A5FF]/15 bg-[#101729] p-3.5 space-y-1">
            <p className="text-xs font-semibold text-[#D9B76E]">Sun vs. Moon vs. Rising</p>
            <p className="text-xs text-[#A5ADC4] leading-relaxed">
              <strong className="text-[#F5F3FF]">Sun</strong> = who you are inside.{' '}
              <strong className="text-[#F5F3FF]">Moon</strong> = how you feel.{' '}
              <strong className="text-[#F5F3FF]">Rising</strong> = your first impression.
            </p>
          </div>
          <div className="rounded-xl border border-[#B8A5FF]/15 bg-[#101729] p-3.5 space-y-1">
            <p className="text-xs font-semibold text-[#B8A5FF]">What are Houses (1–12)?</p>
            <p className="text-xs text-[#A5ADC4] leading-relaxed">
              Houses are the 12 everyday areas of life—such as home (4), love (7), and career (10)—showing <em>where</em> each planet shows up.
            </p>
          </div>
          <div className="rounded-xl border border-[#B8A5FF]/15 bg-[#101729] p-3.5 space-y-1">
            <p className="text-xs font-semibold text-[#D9B76E]">What does Dignity / ℞ mean?</p>
            <p className="text-xs text-[#A5ADC4] leading-relaxed">
              <strong className="text-[#F5F3FF]">Domicile/Exaltation</strong> = planet feels comfortable &amp; strong.{' '}
              <strong className="text-[#F5F3FF]">℞ Retrograde</strong> = thoughtful, inner-directed energy.
            </p>
          </div>
          <div className="rounded-xl border border-[#B8A5FF]/15 bg-[#101729] p-3.5 space-y-1">
            <p className="text-xs font-semibold text-[#B8A5FF]">What are Aspects?</p>
            <p className="text-xs text-[#A5ADC4] leading-relaxed">
              Angles between planets: <strong className="text-[#F5F3FF]">Trine/Sextile</strong> = easy teamwork;{' '}
              <strong className="text-[#F5F3FF]">Square/Opposition</strong> = healthy push for growth.
            </p>
          </div>
        </div>
      </section>

      {/* Results Navigation Tabs */}
      <div className="no-print border-b border-[#B8A5FF]/15 overflow-x-auto">
        <div role="tablist" aria-label="Birth Chart Result Sections" className="flex items-center gap-1 min-w-max pb-2">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#D9B76E] text-[#0B1020] font-semibold'
                    : 'text-[#A5ADC4] hover:text-[#F5F3FF] hover:bg-[#171F35]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB A: Overview & Cosmic Signature */}
      <section
        aria-label="Birth Chart Overview"
        className={`space-y-6 ${activeTab === 'overview' ? 'block' : 'hidden print:block print-section'}`}
      >
        <div className="print-surface rounded-2xl border border-[#D9B76E]/25 bg-[#101729] p-6 space-y-2">
          <p className="text-xs font-medium text-[#D9B76E]">Your Overall Temperament &amp; Chart Rhythm</p>
          <p className="text-sm sm:text-base text-[#F5F3FF]/95 leading-relaxed">
            {synthesis.cosmicOverview}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-3">
            <div className="text-xs font-medium text-[#D9B76E]">Sun in {sun.sign} · Core Self</div>
            <h3 className="font-display text-2xl font-semibold text-[#F5F3FF] print-text-dark">
              {sun.signGlyph} Core Identity
            </h3>
            <p className="text-sm text-[#A5ADC4] leading-relaxed">
              {getPlanetSignInterpretation(sun).text}
            </p>
            <p className="text-xs text-[#F5F3FF]/85 pt-2 border-t border-[#B8A5FF]/12 leading-relaxed">
              <strong className="text-[#D9B76E]">Everyday example:</strong> {getPlanetSignInterpretation(sun).everydayExample}
            </p>
          </div>

          <div className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-3">
            <div className="text-xs font-medium text-[#B8A5FF]">Moon in {moon.sign} · Feelings</div>
            <h3 className="font-display text-2xl font-semibold text-[#F5F3FF] print-text-dark">
              {moon.signGlyph} Emotional World
            </h3>
            <p className="text-sm text-[#A5ADC4] leading-relaxed">
              {getPlanetSignInterpretation(moon).text}
            </p>
            <p className="text-xs text-[#F5F3FF]/85 pt-2 border-t border-[#B8A5FF]/12 leading-relaxed">
              <strong className="text-[#B8A5FF]">Helpful tip:</strong> {getPlanetSignInterpretation(moon).helpfulTip}
            </p>
          </div>

          <div className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-3">
            <div className="text-xs font-medium text-[#D9B76E]">
              {chart.ascendant ? `${chart.ascendant.sign} Rising · First Impression` : 'Rising Sign'}
            </div>
            <h3 className="font-display text-2xl font-semibold text-[#F5F3FF] print-text-dark">
              {chart.ascendant ? `${chart.ascendant.signGlyph} Ascendant` : 'Time Needed'}
            </h3>
            <p className="text-sm text-[#A5ADC4] leading-relaxed">
              {chart.ascendant
                ? getRisingSignInterpretation(chart.ascendant.sign)
                : 'Enter an exact birth time to calculate your Ascendant (Rising Sign), Chart Ruler, and all twelve life-area houses.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-2.5">
            <p className="text-xs font-medium text-[#B8A5FF]">
              Moon Phase on Your Birthday · {chart.lunarPhase.illuminationPct}% Lit
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#F5F3FF] print-text-dark">
              {chart.lunarPhase.name}
            </h3>
            <p className="text-sm text-[#A5ADC4] leading-relaxed">
              {getLunarPhaseInterpretation(chart.lunarPhase.name, chart.lunarPhase.angleDeg)}
            </p>
          </article>

          <article className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-2.5">
            <p className="text-xs font-medium text-[#D9B76E]">
              ☊ North Node {chart.northNode.sign} / ☋ South Node {chart.southNode.sign}
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#F5F3FF] print-text-dark">
              Your Growth Direction &amp; Natural Habits
            </h3>
            <p className="text-sm text-[#A5ADC4] leading-relaxed">
              {getLunarNodeInterpretation(chart.northNode, chart.southNode)}
            </p>
          </article>

          {chartRulerReading && chart.chartRuler && (
            <article className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-2.5">
              <p className="text-xs font-medium text-[#D9B76E]">
                Chart Captain · {chart.chartRuler.glyph} {chart.chartRuler.planet}
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#F5F3FF] print-text-dark">
                Your Chart’s Steering Planet
              </h3>
              <p className="text-sm text-[#A5ADC4] leading-relaxed">{chartRulerReading}</p>
            </article>
          )}

          {chart.partOfFortune && (
            <article className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-2.5">
              <p className="text-xs font-medium text-[#B8A5FF]">
                ⊕ Part of Fortune in {chart.partOfFortune.sign}
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#F5F3FF] print-text-dark">
                Where Things Flow Naturally
              </h3>
              <p className="text-sm text-[#A5ADC4] leading-relaxed">
                {getPartOfFortuneInterpretation(chart.partOfFortune, chart.isDayChart)}
              </p>
            </article>
          )}
        </div>

        {hemisphereReading && (
          <div className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-2">
            <h3 className="font-display text-xl font-semibold text-[#F5F3FF]">
              Where Your Energy Focuses Most (Chart Balance)
            </h3>
            <p className="text-sm text-[#A5ADC4] leading-relaxed">{hemisphereReading}</p>
          </div>
        )}
      </section>

      {/* TAB B: Planetary Placements & Dignities Table */}
      <section
        aria-label="Planetary Placements and Dignities Table"
        className={`space-y-6 ${
          activeTab === 'placements' ? 'block' : 'hidden print:block print-section'
        }`}
      >
        <div className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#F5F3FF] print-text-dark">
                Planetary Placements &amp; Comfort Level
              </h2>
              <p className="text-xs text-[#A5ADC4]">
                Exact sky positions translated with plain-English comfort ratings (Dignity) and motion status.
              </p>
            </div>
            <p className="text-xs text-[#A5ADC4] shrink-0">
              {chart.input.zodiacSystem === 'tropical' ? 'Tropical' : 'Sidereal (Lahiri)'} longitudes
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#B8A5FF]/20 text-xs font-semibold text-[#A5ADC4]">
                  <th className="py-3 pr-4">Planet</th>
                  <th className="py-3 px-3">Zodiac Sign</th>
                  <th className="py-3 px-3">Degree</th>
                  <th className="py-3 px-3">Sub-Tone (Decan)</th>
                  <th className="py-3 px-3">Comfort Level (Dignity)</th>
                  <th className="py-3 px-3">Life Area (House)</th>
                  <th className="py-3 pl-3">Motion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#B8A5FF]/10 text-sm">
                {chart.planets.map((p) => (
                  <tr key={p.planet} className="hover:bg-[#101729]/60 transition-colors">
                    <td className="py-3 pr-4 font-medium text-[#F5F3FF] whitespace-nowrap">
                      <span className="inline-block w-6 text-[#D9B76E]">{p.glyph}</span>
                      {p.planet}
                    </td>
                    <td className="py-3 px-3 text-[#F5F3FF] whitespace-nowrap">
                      <span className="mr-1.5 text-[#B8A5FF]">{p.signGlyph}</span>
                      {p.sign}
                    </td>
                    <td className="py-3 px-3 font-mono-tabular text-[#D9B76E] whitespace-nowrap">
                      {p.formattedDegree}
                    </td>
                    <td className="py-3 px-3 text-xs text-[#A5ADC4] whitespace-nowrap">
                      Decan {p.decan} ({p.decanRuler})
                    </td>
                    <td className={`py-3 px-3 text-xs whitespace-nowrap ${dignityColor(p.dignity)}`}>
                      {DIGNITY_PLAIN_LABELS[p.dignity]}
                    </td>
                    <td className="py-3 px-3 text-xs text-[#A5ADC4] whitespace-nowrap">
                      {p.house !== null ? `House ${p.house} · ${getHousePlainTitle(p.house)}` : '—'}
                    </td>
                    <td className="py-3 pl-3 text-xs whitespace-nowrap">
                      {p.planet === 'Sun' || p.planet === 'Moon' ? (
                        <span className="text-[#A5ADC4] font-mono-tabular">
                          Forward (+{p.speedDegPerDay.toFixed(2)}°/d)
                        </span>
                      ) : p.isRetrograde ? (
                        <span className="text-amber-300 font-medium font-mono-tabular">
                          ℞ Retrograde ({p.speedDegPerDay.toFixed(2)}°/d)
                        </span>
                      ) : (
                        <span className="text-[#A5ADC4] font-mono-tabular">
                          Direct ({p.speedDegPerDay.toFixed(2)}°/d)
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Angles & Special Points */}
        <div className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6">
          <h3 className="font-display text-xl font-semibold text-[#F5F3FF] print-text-dark mb-1">
            Chart Angles, Growth Nodes &amp; Special Points
          </h3>
          <p className="text-xs text-[#A5ADC4] mb-4">
            Key compass points of your chart and what each point represents in everyday life.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#B8A5FF]/20 text-xs font-semibold text-[#A5ADC4]">
                  <th className="py-2.5 pr-4">Point</th>
                  <th className="py-2.5 px-3">Sign</th>
                  <th className="py-2.5 px-3">Degree</th>
                  <th className="py-2.5 pl-3">What It Means</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#B8A5FF]/10">
                <tr>
                  <td className="py-3 pr-4 font-medium text-[#D9B76E]">☊ North Node</td>
                  <td className="py-3 px-3 text-[#F5F3FF]">{chart.northNode.signGlyph} {chart.northNode.sign}</td>
                  <td className="py-3 px-3 font-mono-tabular text-[#D9B76E]">{chart.northNode.formattedDegree}</td>
                  <td className="py-3 pl-3 text-xs text-[#A5ADC4]">
                    {chart.northNode.house ? `House ${chart.northNode.house} · ` : ''}Life growth direction &amp; new skills to embrace
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium text-[#B8A5FF]">☋ South Node</td>
                  <td className="py-3 px-3 text-[#F5F3FF]">{chart.southNode.signGlyph} {chart.southNode.sign}</td>
                  <td className="py-3 px-3 font-mono-tabular text-[#D9B76E]">{chart.southNode.formattedDegree}</td>
                  <td className="py-3 pl-3 text-xs text-[#A5ADC4]">
                    {chart.southNode.house ? `House ${chart.southNode.house} · ` : ''}Natural comfort habits you already know well
                  </td>
                </tr>
                {chart.partOfFortune && (
                  <tr>
                    <td className="py-3 pr-4 font-medium text-[#D9B76E]">⊕ Part of Fortune</td>
                    <td className="py-3 px-3 text-[#F5F3FF]">{chart.partOfFortune.signGlyph} {chart.partOfFortune.sign}</td>
                    <td className="py-3 px-3 font-mono-tabular text-[#D9B76E]">{chart.partOfFortune.formattedDegree}</td>
                    <td className="py-3 pl-3 text-xs text-[#A5ADC4]">
                      {chart.partOfFortune.house ? `House ${chart.partOfFortune.house} · ` : ''}Where effort turns smoothly into good fortune
                    </td>
                  </tr>
                )}
                {chart.ascendant && chart.descendant && chart.midheaven && chart.imumCoeli && (
                  <>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-[#F5F3FF]">ASC · Ascendant (Rising)</td>
                      <td className="py-3 px-3 text-[#F5F3FF]">{chart.ascendant.signGlyph} {chart.ascendant.sign}</td>
                      <td className="py-3 px-3 font-mono-tabular text-[#D9B76E]">{chart.ascendant.formattedDegree}</td>
                      <td className="py-3 pl-3 text-xs text-[#A5ADC4]">House 1 · First impressions, demeanor &amp; outlook</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-[#F5F3FF]">DSC · Descendant</td>
                      <td className="py-3 px-3 text-[#F5F3FF]">{chart.descendant.signGlyph} {chart.descendant.sign}</td>
                      <td className="py-3 px-3 font-mono-tabular text-[#D9B76E]">{chart.descendant.formattedDegree}</td>
                      <td className="py-3 pl-3 text-xs text-[#A5ADC4]">House 7 · Qualities you attract in close partners</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-[#F5F3FF]">MC · Midheaven</td>
                      <td className="py-3 px-3 text-[#F5F3FF]">{chart.midheaven.signGlyph} {chart.midheaven.sign}</td>
                      <td className="py-3 px-3 font-mono-tabular text-[#D9B76E]">{chart.midheaven.formattedDegree}</td>
                      <td className="py-3 pl-3 text-xs text-[#A5ADC4]">House 10 · Career direction &amp; public reputation</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-[#F5F3FF]">IC · Imum Coeli</td>
                      <td className="py-3 px-3 text-[#F5F3FF]">{chart.imumCoeli.signGlyph} {chart.imumCoeli.sign}</td>
                      <td className="py-3 px-3 font-mono-tabular text-[#D9B76E]">{chart.imumCoeli.formattedDegree}</td>
                      <td className="py-3 pl-3 text-xs text-[#A5ADC4]">House 4 · Home life, family roots &amp; private peace</td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* TAB C: Planet Interpretations (Signs, Everyday Examples, Tips & Houses) */}
      <section
        aria-label="Planet Interpretations"
        className={`space-y-4 ${
          activeTab === 'interpretations' ? 'block' : 'hidden print:block print-section'
        }`}
      >
        <h2 className="hidden print:block font-display text-2xl font-semibold text-[#0f172a]">
          Planets in Signs &amp; Houses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {chart.planets.map((p) => {
            const interp = getPlanetSignInterpretation(p);
            const isHighlighted = highlightedPlanet === p.planet;
            return (
              <article
                id={`interp-${p.planet}`}
                key={p.planet}
                className={`print-surface rounded-2xl border p-6 space-y-3 transition-colors ${
                  isHighlighted
                    ? 'border-[#D9B76E] bg-[#171F35]'
                    : 'border-[#B8A5FF]/15 bg-[#171F35]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#B8A5FF]">
                      {interp.role}
                      {p.dignity !== 'Peregrine' ? ` · ${p.dignity}` : ''}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#F5F3FF] print-text-dark mt-0.5">
                      {p.glyph} {p.planet} in {p.sign} {p.signGlyph}
                      {p.house !== null ? ` · House ${p.house}` : ''}
                    </h3>
                    <p className="text-[11px] text-[#A5ADC4]/90 mt-0.5">{interp.plainSubtitle}</p>
                  </div>
                  <span className="font-mono-tabular text-xs text-[#D9B76E] shrink-0">
                    {p.shortDegree}
                    {p.isRetrograde ? ' ℞' : ''}
                  </span>
                </div>

                <p className="text-sm text-[#A5ADC4] leading-relaxed">{interp.text}</p>

                <div className="rounded-xl border border-[#B8A5FF]/12 bg-[#101729] p-3.5 space-y-1.5 text-xs">
                  <p className="text-[#F5F3FF]/95 leading-relaxed">
                    <strong className="text-[#D9B76E]">In Everyday Life:</strong> {interp.everydayExample}
                  </p>
                  <p className="text-[#A5ADC4] leading-relaxed">
                    <strong className="text-[#B8A5FF]">Practical Tip:</strong> {interp.helpfulTip}
                  </p>
                </div>

                {interp.houseContext && (
                  <p className="text-xs text-[#F5F3FF]/90 pt-2 border-t border-[#B8A5FF]/12 leading-relaxed">
                    {interp.houseContext}
                  </p>
                )}

                <p className="text-xs text-[#A5ADC4]/90 leading-relaxed">{interp.decanNote}</p>

                {interp.dignityNote && (
                  <p className="text-xs text-[#D9B76E]/95 leading-relaxed">{interp.dignityNote}</p>
                )}

                {interp.retrogradeNote && (
                  <p className="text-xs text-amber-200/90 leading-relaxed">
                    {interp.retrogradeNote}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* TAB D: Houses & House Rulers */}
      <section
        aria-label="Astrological Houses"
        className={`space-y-6 ${
          activeTab === 'houses' ? 'block' : 'hidden print:block print-section'
        }`}
      >
        <h2 className="hidden print:block font-display text-2xl font-semibold text-[#0f172a]">
          The 12 Life Areas (Houses) &amp; Their Guiding Planets
        </h2>
        {chart.houses.length === 0 ? (
          <div className="rounded-2xl border border-[#D9B76E]/30 bg-[#171F35] p-8 text-center space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#F5F3FF]">
              Life-Area Houses Require Birth Time
            </h2>
            <p className="text-sm text-[#A5ADC4] max-w-xl mx-auto leading-relaxed">
              Because the 12 life-area houses depend on the exact eastern horizon at the minute you were born,
              they are hidden when birth time is unknown. Click “Modify Details” above if you find your birth time.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {chart.houses.map((cusp) => {
              const guide = HOUSES_GUIDE.find((h) => h.number === cusp.house)!;
              return (
                <article
                  key={cusp.house}
                  className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#D9B76E]">
                      House {cusp.house} · {cusp.signGlyph} {cusp.sign}
                    </span>
                    <span className="font-mono-tabular text-xs text-[#A5ADC4]">
                      {cusp.formattedDegree}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#F5F3FF] print-text-dark">
                      {getHousePlainTitle(cusp.house)}
                    </h3>
                    <p className="text-[11px] text-[#B8A5FF]">{guide.title}</p>
                  </div>
                  <p className="text-xs text-[#A5ADC4] leading-relaxed">
                    {getHouseDetailedReading(cusp)}
                  </p>
                  <div className="pt-2 border-t border-[#B8A5FF]/12 text-xs space-y-1">
                    <div>
                      <span className="text-[#A5ADC4]">Managing Planet: </span>
                      <span className="text-[#B8A5FF] font-medium">
                        {cusp.ruler} in {cusp.rulerSign}
                        {cusp.rulerHouse ? ` (House ${cusp.rulerHouse})` : ''}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#A5ADC4]">Planets Inside: </span>
                      {cusp.planets.length > 0 ? (
                        <span className="text-[#F5F3FF] font-medium">
                          {cusp.planets.join(', ')}
                        </span>
                      ) : (
                        <span className="text-[#A5ADC4]/75">Empty (guided calmly by {cusp.sign})</span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* TAB E: Aspects, Angle Aspects & Grid Matrix */}
      <section
        aria-label="Planetary Aspects"
        className={`space-y-6 ${
          activeTab === 'aspects' ? 'block' : 'hidden print:block print-section'
        }`}
      >
        <div className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-[#F5F3FF] print-text-dark">
              How Your Planets Interact ({chart.aspects.length} Major Connections)
            </h2>
            <p className="text-xs text-[#A5ADC4]">
              Aspects are geometry angles between planets—showing which parts of your personality cooperate smoothly and which push you to grow.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-2 text-xs">
            <div className="rounded-lg border border-[#D9B76E]/25 bg-[#101729] p-2.5 text-[#A5ADC4]">
              <strong className="text-[#D9B76E]">☌ Conjunction:</strong> Blended together
            </div>
            <div className="rounded-lg border border-[#B8A5FF]/25 bg-[#101729] p-2.5 text-[#A5ADC4]">
              <strong className="text-[#B8A5FF]">△ Trine:</strong> Easy natural talent
            </div>
            <div className="rounded-lg border border-[#B8A5FF]/25 bg-[#101729] p-2.5 text-[#A5ADC4]">
              <strong className="text-[#B8A5FF]">⚹ Sextile:</strong> Helpful opportunity
            </div>
            <div className="rounded-lg border border-pink-400/25 bg-[#101729] p-2.5 text-[#A5ADC4]">
              <strong className="text-pink-300">□ Square:</strong> Motivating friction
            </div>
            <div className="rounded-lg border border-pink-400/25 bg-[#101729] p-2.5 text-[#A5ADC4]">
              <strong className="text-pink-300">☍ Opposition:</strong> Balancing act
            </div>
          </div>

          {chart.aspects.length === 0 ? (
            <p className="text-sm text-[#A5ADC4]">
              No major planetary aspects fall within the configured orb limits for this chart.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#B8A5FF]/20 text-xs font-semibold text-[#A5ADC4]">
                    <th className="py-3 pr-4">Connection</th>
                    <th className="py-3 px-4">How They Interact</th>
                    <th className="py-3 px-4">Tightness (Orb)</th>
                    <th className="py-3 pl-4">Plain-English Meaning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#B8A5FF]/10 text-sm">
                  {chart.aspects.map((asp, i) => (
                    <tr key={`${asp.planetA}-${asp.planetB}-${i}`}>
                      <td className="py-3.5 pr-4 font-medium text-[#F5F3FF] whitespace-nowrap">
                        {asp.planetA}{' '}
                        <span className="text-[#D9B76E] mx-1">{asp.glyph}</span>{' '}
                        {asp.planetB}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap text-xs text-[#B8A5FF]">
                        {asp.type} · {getAspectPlainBadge(asp.type)}
                      </td>
                      <td className="py-3.5 px-4 font-mono-tabular text-[#D9B76E] whitespace-nowrap">
                        {asp.formattedOrb}
                      </td>
                      <td className="py-3.5 pl-4 text-xs text-[#A5ADC4] leading-relaxed min-w-[280px]">
                        {describeAspectPair(asp)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Aspects to Ascendant & Midheaven */}
        {chart.angleAspects.length > 0 && (
          <div className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6">
            <h3 className="font-display text-xl font-semibold text-[#F5F3FF] print-text-dark mb-1">
              Planets Shaping First Impressions &amp; Career ({chart.angleAspects.length})
            </h3>
            <p className="text-xs text-[#A5ADC4] mb-4">
              Connections directly touching your Rising Sign (Ascendant) or Career Peak (Midheaven).
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#B8A5FF]/20 text-xs font-semibold text-[#A5ADC4]">
                    <th className="py-2.5 pr-4">Aspect</th>
                    <th className="py-2.5 px-4">Type</th>
                    <th className="py-2.5 px-4">Orb</th>
                    <th className="py-2.5 pl-4">Plain-English Meaning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#B8A5FF]/10">
                  {chart.angleAspects.map((aa, idx) => (
                    <tr key={`${aa.planet}-${aa.angleName}-${idx}`}>
                      <td className="py-3 pr-4 font-medium text-[#F5F3FF] whitespace-nowrap">
                        {aa.planet} <span className="text-[#D9B76E] mx-1">{aa.glyph}</span> {aa.angleName}
                      </td>
                      <td className="py-3 px-4 text-xs text-[#B8A5FF] whitespace-nowrap">
                        {aa.type} · {getAspectPlainBadge(aa.type)}
                      </td>
                      <td className="py-3 px-4 font-mono-tabular text-[#D9B76E] whitespace-nowrap">
                        {aa.formattedOrb}
                      </td>
                      <td className="py-3 pl-4 text-xs text-[#A5ADC4] leading-relaxed min-w-[260px]">
                        {describeAngleAspect(aa)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Aspect Grid Matrix */}
        <div className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6">
          <h3 className="font-display text-xl font-semibold text-[#F5F3FF] print-text-dark mb-1">
            Aspect Grid Matrix
          </h3>
          <p className="text-xs text-[#A5ADC4] mb-4">
            Hover over any cell to see the exact relationship between two planets.
          </p>
          <div className="overflow-x-auto">
            <table className="text-xs border-collapse font-mono-tabular">
              <thead>
                <tr>
                  <th className="p-2 text-left text-[#A5ADC4]">Planet</th>
                  {chart.planets.map((p) => (
                    <th key={p.planet} className="p-2 text-center text-[#F5F3FF]" title={p.planet}>
                      {p.glyph}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {chart.planets.map((rowP, rIdx) => (
                  <tr key={rowP.planet} className="border-t border-[#B8A5FF]/10">
                    <td className="p-2 font-sans font-medium text-[#F5F3FF] whitespace-nowrap">
                      {rowP.glyph} {rowP.planet}
                    </td>
                    {chart.planets.map((colP, cIdx) => {
                      if (cIdx >= rIdx) {
                        return (
                          <td
                            key={colP.planet}
                            className="p-2 text-center bg-[#0B1020]/35 text-[#A5ADC4]/25"
                          >
                            {cIdx === rIdx ? rowP.glyph : ''}
                          </td>
                        );
                      }
                      const match = chart.aspects.find(
                        (a) =>
                          (a.planetA === colP.planet && a.planetB === rowP.planet) ||
                          (a.planetA === rowP.planet && a.planetB === colP.planet)
                      );
                      return (
                        <td
                          key={colP.planet}
                          title={
                            match
                              ? `${match.planetA} ${match.type} ${match.planetB} (${match.formattedOrb})`
                              : 'No major aspect'
                          }
                          className={`p-2 text-center border border-[#B8A5FF]/10 ${
                            match
                              ? match.nature === 'Harmonious'
                                ? 'text-[#B8A5FF] bg-[#B8A5FF]/10'
                                : match.nature === 'Dynamic'
                                ? 'text-pink-300 bg-pink-500/10'
                                : 'text-[#D9B76E] bg-[#D9B76E]/10'
                              : 'text-[#A5ADC4]/30'
                          }`}
                        >
                          {match ? match.glyph : '·'}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* TAB F: Complete Full Report */}
      <section
        aria-label="Complete Full Birth Chart Report"
        className={`space-y-8 ${
          activeTab === 'reading' ? 'block' : 'hidden print:block print-section'
        }`}
      >
        <div className="print-surface rounded-2xl border border-[#D9B76E]/30 bg-[#101729] p-6 sm:p-8 space-y-3">
          <p className="text-xs font-medium text-[#D9B76E]">Complete Astrological Consultation Dossier</p>
          <h2 className="font-display text-3xl font-semibold text-[#F5F3FF] print-text-dark">
            {chart.input.name ? `${chart.input.name}’s Full Birth Chart Report` : 'Full Birth Chart Report'}
          </h2>
          <p className="text-sm sm:text-base text-[#A5ADC4] leading-relaxed">
            {synthesis.cosmicOverview}
          </p>
        </div>

        {/* Life Areas Synthesis */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: '1. Core Personality & Ego', body: synthesis.corePersonality },
            { title: '2. Emotional Inner World', body: synthesis.emotionalPatterns },
            { title: '3. Intellect & Communication', body: synthesis.communicationStyle },
            { title: '4. Love, Values & Relationships', body: synthesis.loveAndRelationships },
            { title: '5. Vocation, Discipline & Calling', body: synthesis.careerAndAmbitions },
            { title: '6. Lunar Nodes & Life Direction', body: synthesis.karmicAndNodes },
          ].map((block) => (
            <article
              key={block.title}
              className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-2.5"
            >
              <h3 className="font-display text-2xl font-semibold text-[#D9B76E]">
                {block.title}
              </h3>
              <p className="text-sm text-[#A5ADC4] leading-relaxed">{block.body}</p>
            </article>
          ))}

          <article className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-3">
            <h3 className="font-display text-2xl font-semibold text-[#B8A5FF]">
              7. Your Natural Strengths
            </h3>
            <ul className="list-disc pl-5 space-y-2 text-sm text-[#A5ADC4]">
              {synthesis.strengths.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ul>
          </article>

          <article className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-3">
            <h3 className="font-display text-2xl font-semibold text-[#F5F3FF] print-text-dark">
              8. Growth Challenges &amp; Practical Advice
            </h3>
            <ul className="list-disc pl-5 space-y-2 text-sm text-[#A5ADC4]">
              {synthesis.challenges.map((c, idx) => (
                <li key={idx}>{c}</li>
              ))}
            </ul>
            <p className="text-xs text-[#A5ADC4] pt-2 border-t border-[#B8A5FF]/12 leading-relaxed">
              {synthesis.personalGrowthThemes}
            </p>
          </article>
        </div>

        {/* Full Planetary Readings inside Complete Report */}
        <div className="space-y-4">
          <h3 className="font-display text-2xl font-semibold text-[#F5F3FF] print-text-dark">
            9. Detailed Planetary Placements, Everyday Examples &amp; Life Areas
          </h3>
          <div className="space-y-4">
            {chart.planets.map((p) => {
              const interp = getPlanetSignInterpretation(p);
              return (
                <article
                  key={`full-${p.planet}`}
                  className="print-surface rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="font-display text-2xl font-semibold text-[#F5F3FF] print-text-dark">
                        {p.glyph} {p.planet} in {p.sign} {p.signGlyph}
                        {p.house !== null ? ` — House ${p.house} (${getHousePlainTitle(p.house)})` : ''}
                      </h4>
                      <p className="text-xs text-[#B8A5FF]">{interp.plainSubtitle}</p>
                    </div>
                    <span className="font-mono-tabular text-xs text-[#D9B76E]">
                      {p.formattedDegree} · {DIGNITY_PLAIN_LABELS[p.dignity]}
                      {p.isRetrograde ? ' · ℞ Retrograde' : ''}
                    </span>
                  </div>
                  <p className="text-sm text-[#A5ADC4] leading-relaxed">{interp.text}</p>
                  <p className="text-xs text-[#F5F3FF]/90 leading-relaxed">
                    <strong className="text-[#D9B76E]">In Everyday Life:</strong> {interp.everydayExample}{' '}
                    <strong className="text-[#B8A5FF]">Tip:</strong> {interp.helpfulTip}
                  </p>
                  {interp.houseContext && (
                    <p className="text-sm text-[#F5F3FF]/90 leading-relaxed">{interp.houseContext}</p>
                  )}
                  {interp.dignityNote && (
                    <p className="text-xs text-[#D9B76E]/90 leading-relaxed">{interp.dignityNote}</p>
                  )}
                  {interp.retrogradeNote && (
                    <p className="text-xs text-amber-200/90 leading-relaxed">{interp.retrogradeNote}</p>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Key Aspect Highlights inside Complete Report */}
        {chart.aspects.length > 0 && (
          <div className="space-y-4">
            <h3 className="font-display text-2xl font-semibold text-[#F5F3FF] print-text-dark">
              10. Key Planetary Connections Explained
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {chart.aspects.slice(0, 14).map((asp, idx) => (
                <article
                  key={`full-asp-${idx}`}
                  className="print-surface rounded-xl border border-[#B8A5FF]/15 bg-[#171F35] p-5 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-lg font-semibold text-[#F5F3FF] print-text-dark">
                      {asp.planetA} {asp.glyph} {asp.type} {asp.planetB}
                    </h4>
                    <span className="font-mono-tabular text-xs text-[#D9B76E]">
                      {asp.formattedOrb}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#B8A5FF]">{getAspectPlainBadge(asp.type)}</p>
                  <p className="text-xs text-[#A5ADC4] leading-relaxed">
                    {describeAspectPair(asp)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
