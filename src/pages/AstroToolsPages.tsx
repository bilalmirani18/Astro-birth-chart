import {
  ArrowRight,
  Calendar,
  Compass,
  Heart,
  Layers,
  Moon,
  Orbit,
  Sparkles,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { BirthChartForm } from '../components/BirthChartForm';
import { DominantPlanetsPanel, LunarPhaseAndHorizonVisual } from '../components/ChartVisuals';
import { AppRoute } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import {
  getChartRulerInterpretation,
  getLunarPhaseInterpretation,
  getPlanetSignInterpretation,
  getRisingSignInterpretation,
} from '../data/interpretations';
import {
  BirthInput,
  NatalChartResult,
  SynastryResult,
  VEDIC_TAMIL_RASI,
  calculateNatalChart,
  calculateSynastryCompatibility,
} from '../engine/astrology';

interface ToolPageProps {
  onNavigate: (path: AppRoute) => void;
  onOpenFullChart?: (input: BirthInput) => void;
}

function ToolBreadcrumb({
  label,
  onNavigate,
}: {
  label: string;
  onNavigate: (path: AppRoute) => void;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#A5ADC4] flex items-center gap-2">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/');
        }}
        className="hover:text-[#D9B76E] transition-colors"
      >
        Home
      </a>
      <span aria-hidden="true">/</span>
      <a
        href="/birth-chart-calculator"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/birth-chart-calculator');
        }}
        className="hover:text-[#D9B76E] transition-colors"
      >
        Astro Tools
      </a>
      <span aria-hidden="true">/</span>
      <span className="text-[#F5F3FF]">{label}</span>
    </nav>
  );
}

function makeToolSchema(name: string, path: string, description: string) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name,
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'All',
      description,
      url: `${window.location.origin}${path}`,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/` },
        { '@type': 'ListItem', position: 2, name, item: `${window.location.origin}${path}` },
      ],
    },
  ];
}

function RelatedToolsStrip({
  currentPath,
  onNavigate,
}: {
  currentPath: AppRoute;
  onNavigate: (path: AppRoute) => void;
}) {
  const tools: Array<{ path: AppRoute; label: string; desc: string }> = [
    {
      path: '/birth-chart-calculator',
      label: 'Full Birth Chart Calculator',
      desc: 'Complete 10-planet wheel, 12 houses & aspects',
    },
    {
      path: '/moon-sign-calculator',
      label: 'Moon Sign Calculator',
      desc: 'Lunar sign, Janma Rasi & Moon phase',
    },
    {
      path: '/rising-sign-calculator',
      label: 'Rising Sign Calculator',
      desc: 'Ascendant, Midheaven & Chart Ruler',
    },
    {
      path: '/synastry-compatibility',
      label: 'Synastry Compatibility',
      desc: 'Compare two birth charts side by side',
    },
    {
      path: '/stellium-calculator',
      label: 'Stellium Finder',
      desc: 'Detect 3+ planet sign & house clusters',
    },
    {
      path: '/planetary-transits',
      label: 'Live Planetary Transits',
      desc: 'Current sky degrees & retrogrades',
    },
  ];

  return (
    <section className="rounded-2xl border border-[#B8A5FF]/15 bg-[#101729] p-6 sm:p-8 space-y-4">
      <h2 className="font-display text-2xl font-semibold text-[#F5F3FF]">
        Explore More Free Astrology Tools
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {tools
          .filter((t) => t.path !== currentPath)
          .map((tool) => (
            <a
              key={tool.path}
              href={tool.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(tool.path);
              }}
              className="rounded-xl border border-[#B8A5FF]/14 bg-[#171F35] p-4 hover:border-[#D9B76E] transition-colors flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-sm font-semibold text-[#F5F3FF]">{tool.label}</p>
                <p className="text-xs text-[#A5ADC4] mt-0.5">{tool.desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#D9B76E] shrink-0" />
            </a>
          ))}
      </div>
    </section>
  );
}

// ── 1. MOON SIGN & LUNAR PHASE CALCULATOR ──
export function MoonSignCalculatorPage({ onNavigate, onOpenFullChart }: ToolPageProps) {
  const [chart, setChart] = useState<NatalChartResult | null>(null);
  const schema = useMemo(
    () =>
      makeToolSchema(
        'Moon Sign & Lunar Phase Calculator',
        '/moon-sign-calculator',
        'Calculate your exact Moon sign, natal lunar phase, illumination percentage, and Vedic/Tamil Janma Rasi.'
      ),
    []
  );

  const moon = chart?.planets.find((p) => p.planet === 'Moon');
  const sun = chart?.planets.find((p) => p.planet === 'Sun');

  return (
    <>
      <SeoHead
        title="Moon Sign & Lunar Phase Calculator | AstroBirthChart"
        description="Find your exact Moon sign, natal lunar phase, illumination percentage, and Vedic/Tamil Janma Rasi using astronomical calculations—even without birth time."
        path="/moon-sign-calculator"
        schema={schema}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        <ToolBreadcrumb label="Moon Sign Calculator" onNavigate={onNavigate} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-2xl border border-[#B8A5FF]/18 bg-[#171F35] p-6 sm:p-8 space-y-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#B8A5FF]">
                <Moon className="w-4 h-4" />
                <span>Lunar Ephemeris Tool</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F3FF]">
                Moon Sign &amp; Lunar Phase Calculator
              </h1>
              <p className="text-sm text-[#A5ADC4] leading-relaxed">
                Discover the zodiac sign your Moon occupied at birth, your exact Moon Phase, and your
                emotional instinct profile. Automatic Moon-sign boundary alerts are shown if you
                don&apos;t know your birth time.
              </p>
            </div>

            <BirthChartForm
              idPrefix="moon-tool"
              submitLabel="Find My Moon Sign"
              onSubmit={(input) => setChart(calculateNatalChart(input))}
            />
          </div>

          <div className="lg:col-span-5 space-y-5">
            {chart && moon && sun ? (
              <div className="rounded-2xl border border-[#D9B76E]/35 bg-[#171F35] p-6 space-y-5">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#D9B76E]">Your Natal Moon Result</p>
                  <h2 className="font-display text-3xl font-semibold text-[#F5F3FF]">
                    <span className="text-[#B8A5FF] mr-2">{moon.signGlyph}</span>
                    Moon in {moon.sign}
                  </h2>
                  <p className="text-xs font-mono-tabular text-[#A5ADC4]">
                    {moon.formattedDegree} · {moon.element} · {moon.modality}
                    {moon.house ? ` · House ${moon.house}` : ''}
                  </p>
                  <p className="text-xs text-[#B8A5FF]">
                    Vedic / Tamil Janma Rasi: {VEDIC_TAMIL_RASI[moon.sign].sanskrit} ·{' '}
                    {VEDIC_TAMIL_RASI[moon.sign].tamil}
                  </p>
                </div>

                {chart.moonBoundaryWarning && (
                  <p className="rounded-lg border border-amber-400/35 bg-amber-950/30 p-3 text-xs text-amber-200 leading-relaxed">
                    {chart.moonBoundaryWarning}
                  </p>
                )}

                <LunarPhaseAndHorizonVisual chart={chart} />

                <div className="space-y-2 text-sm text-[#A5ADC4] leading-relaxed">
                  <p className="font-semibold text-[#F5F3FF]">Emotional Interpretation</p>
                  <p>{getPlanetSignInterpretation(moon).text}</p>
                  <p className="text-xs text-[#A5ADC4] pt-2 border-t border-[#B8A5FF]/12">
                    <strong className="text-[#D9B76E]">{chart.lunarPhase.name} Phase:</strong>{' '}
                    {getLunarPhaseInterpretation(chart.lunarPhase.name, chart.lunarPhase.angleDeg)}
                  </p>
                </div>

                {onOpenFullChart && (
                  <button
                    type="button"
                    onClick={() => onOpenFullChart(chart.input)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#D9B76E] text-[#0B1020] text-xs font-semibold hover:bg-[#e5c784] transition-colors cursor-pointer"
                  >
                    <span>Open Full Birth Chart for {moon.sign} Moon</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ) : (
              <div className="rounded-2xl border border-[#B8A5FF]/15 bg-[#101729] p-6 space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#D9B76E]">
                  Why Calculate Your Moon Sign?
                </h2>
                <p className="text-sm text-[#A5ADC4] leading-relaxed">
                  The Moon completes a zodiac orbit every ~27.3 days, changing signs roughly every
                  2.3 days. While your Sun sign shows conscious purpose, your Moon sign reveals
                  emotional needs, intuition, and what brings inner comfort.
                </p>
                <a
                  href="/moon-sign-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/moon-sign-guide');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B8A5FF] hover:text-[#D9B76E]"
                >
                  <span>Read the complete Moon Sign Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>

        <RelatedToolsStrip currentPath="/moon-sign-calculator" onNavigate={onNavigate} />
      </div>
    </>
  );
}

// ── 2. RISING SIGN (ASCENDANT) CALCULATOR ──
export function RisingSignCalculatorPage({ onNavigate, onOpenFullChart }: ToolPageProps) {
  const [chart, setChart] = useState<NatalChartResult | null>(null);
  const schema = useMemo(
    () =>
      makeToolSchema(
        'Rising Sign (Ascendant) Calculator',
        '/rising-sign-calculator',
        'Calculate your Rising Sign (Ascendant), Midheaven, Descendant, and Chart Ruler from exact birth time and city coordinates.'
      ),
    []
  );

  return (
    <>
      <SeoHead
        title="Rising Sign (Ascendant) Calculator | AstroBirthChart"
        description="Calculate your exact Rising Sign (Ascendant), Midheaven, Descendant, and Chart Ruler from your birth date, time, and city coordinates."
        path="/rising-sign-calculator"
        schema={schema}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        <ToolBreadcrumb label="Rising Sign Calculator" onNavigate={onNavigate} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-2xl border border-[#B8A5FF]/18 bg-[#171F35] p-6 sm:p-8 space-y-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#D9B76E]">
                <Compass className="w-4 h-4" />
                <span>Horizon &amp; Ascendant Calculator</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F3FF]">
                Rising Sign (Ascendant) Calculator
              </h1>
              <p className="text-sm text-[#A5ADC4] leading-relaxed">
                Calculate the zodiac sign rising on the eastern horizon at your birth—plus your
                Midheaven (Career Peak), Descendant (Partnership angle), and Chart Ruler planet.
              </p>
            </div>

            <BirthChartForm
              idPrefix="rising-tool"
              submitLabel="Calculate My Rising Sign"
              onSubmit={(input) => setChart(calculateNatalChart(input))}
            />
          </div>

          <div className="lg:col-span-5 space-y-5">
            {chart ? (
              chart.ascendant ? (
                <div className="rounded-2xl border border-[#D9B76E]/35 bg-[#171F35] p-6 space-y-5">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[#D9B76E]">Your Ascendant &amp; Angles</p>
                    <h2 className="font-display text-3xl font-semibold text-[#F5F3FF]">
                      <span className="text-[#D9B76E] mr-2">{chart.ascendant.signGlyph}</span>
                      {chart.ascendant.sign} Rising
                    </h2>
                    <p className="text-xs font-mono-tabular text-[#A5ADC4]">
                      Ascendant {chart.ascendant.formattedDegree}
                    </p>
                    <p className="text-xs text-[#B8A5FF]">
                      Vedic / Tamil Lagna: {VEDIC_TAMIL_RASI[chart.ascendant.sign].sanskrit} ·{' '}
                      {VEDIC_TAMIL_RASI[chart.ascendant.sign].tamil}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    {chart.midheaven && (
                      <div className="rounded-xl border border-[#B8A5FF]/15 bg-[#101729] p-3">
                        <p className="text-[#A5ADC4]">Midheaven (MC)</p>
                        <p className="font-semibold text-[#F5F3FF] mt-0.5">
                          {chart.midheaven.signGlyph} {chart.midheaven.sign}
                        </p>
                      </div>
                    )}
                    {chart.descendant && (
                      <div className="rounded-xl border border-[#B8A5FF]/15 bg-[#101729] p-3">
                        <p className="text-[#A5ADC4]">Descendant (7th)</p>
                        <p className="font-semibold text-[#F5F3FF] mt-0.5">
                          {chart.descendant.signGlyph} {chart.descendant.sign}
                        </p>
                      </div>
                    )}
                  </div>

                  <p className="text-sm text-[#A5ADC4] leading-relaxed">
                    {getRisingSignInterpretation(chart.ascendant.sign)}
                  </p>

                  {chart.chartRuler && (
                    <div className="rounded-xl border border-[#B8A5FF]/15 bg-[#101729] p-4 space-y-1">
                      <p className="text-xs font-semibold text-[#D9B76E]">
                        Chart Ruler: {chart.chartRuler.glyph} {chart.chartRuler.planet} in{' '}
                        {chart.chartRuler.sign}
                      </p>
                      <p className="text-xs text-[#A5ADC4] leading-relaxed">
                        {getChartRulerInterpretation(chart)}
                      </p>
                    </div>
                  )}

                  {onOpenFullChart && (
                    <button
                      type="button"
                      onClick={() => onOpenFullChart(chart.input)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#D9B76E] text-[#0B1020] text-xs font-semibold hover:bg-[#e5c784] transition-colors cursor-pointer"
                    >
                      <span>View All 12 Houses &amp; Wheel</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ) : (
                <div className="rounded-2xl border border-amber-400/35 bg-[#171F35] p-6 space-y-3">
                  <h2 className="font-display text-2xl font-semibold text-[#D9B76E]">
                    Exact Birth Time Needed
                  </h2>
                  <p className="text-sm text-[#A5ADC4] leading-relaxed">
                    Because Earth completes a full rotation every 24 hours, your Rising Sign changes
                    roughly every two hours. Enter your exact birth time above (uncheck &ldquo;I
                    don&apos;t know my birth time&rdquo;) to compute your Ascendant and Chart Ruler.
                  </p>
                </div>
              )
            ) : (
              <div className="rounded-2xl border border-[#B8A5FF]/15 bg-[#101729] p-6 space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#D9B76E]">
                  How Rising Sign Works
                </h2>
                <p className="text-sm text-[#A5ADC4] leading-relaxed">
                  Your Rising Sign (Ascendant) is computed from Greenwich Apparent Sidereal Time,
                  your local longitude, and Earth&apos;s axial tilt (obliquity). It anchors the
                  First House cusp and defines your Chart Ruler planet.
                </p>
                <a
                  href="/rising-sign-guide"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/rising-sign-guide');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B8A5FF] hover:text-[#D9B76E]"
                >
                  <span>Read the Rising Sign Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>

        <RelatedToolsStrip currentPath="/rising-sign-calculator" onNavigate={onNavigate} />
      </div>
    </>
  );
}

// ── 3. SYNASTRY & BIRTH CHART COMPATIBILITY CALCULATOR ──
export function SynastryCompatibilityPage({ onNavigate }: ToolPageProps) {
  const [inputA, setInputA] = useState<BirthInput | null>(null);
  const [inputB, setInputB] = useState<BirthInput | null>(null);
  const [synastry, setSynastry] = useState<SynastryResult | null>(null);

  const schema = useMemo(
    () =>
      makeToolSchema(
        'Birth Chart Compatibility & Synastry Calculator',
        '/synastry-compatibility',
        'Compare two birth charts side by side and calculate inter-chart synastry aspects, orbs, and element chemistry.'
      ),
    []
  );

  const computeIfReady = (nextA: BirthInput | null, nextB: BirthInput | null) => {
    if (nextA && nextB) {
      const cA = calculateNatalChart(nextA);
      const cB = calculateNatalChart(nextB);
      setSynastry(calculateSynastryCompatibility(cA, cB));
    }
  };

  const loadSampleCouple = () => {
    const sampleA: BirthInput = {
      name: 'Maya',
      birthDate: '1994-05-11',
      birthTime: '08:15',
      unknownTime: false,
      city: 'London',
      country: 'United Kingdom',
      lat: 51.5074,
      lng: -0.1278,
      timezone: 'Europe/London',
      zodiacSystem: 'tropical',
      houseSystem: 'placidus',
    };
    const sampleB: BirthInput = {
      name: 'Rohan',
      birthDate: '1993-09-18',
      birthTime: '19:40',
      unknownTime: false,
      city: 'Karachi',
      country: 'Pakistan',
      lat: 24.8607,
      lng: 67.0011,
      timezone: 'Asia/Karachi',
      zodiacSystem: 'tropical',
      houseSystem: 'placidus',
    };
    setInputA(sampleA);
    setInputB(sampleB);
    computeIfReady(sampleA, sampleB);
  };

  return (
    <>
      <SeoHead
        title="Birth Chart Compatibility & Synastry Calculator | AstroBirthChart"
        description="Compare two birth charts side by side with our free synastry compatibility calculator. Compute real planetary aspects, orbs, and element chemistry."
        path="/synastry-compatibility"
        schema={schema}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        <ToolBreadcrumb label="Synastry Compatibility" onNavigate={onNavigate} />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#D9B76E]">
              <Heart className="w-4 h-4" />
              <span>Two-Chart Synastry Engine</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F3FF]">
              Birth Chart Compatibility &amp; Synastry Calculator
            </h1>
            <p className="text-sm text-[#A5ADC4] leading-relaxed">
              Submit Person A and Person B below to compute exact inter-chart planetary aspects,
              orbs, and relationship chemistry between two natal charts.
            </p>
          </div>
          <button
            type="button"
            onClick={loadSampleCouple}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#B8A5FF]/30 bg-[#171F35] text-xs font-semibold text-[#F5F3FF] hover:border-[#D9B76E] hover:text-[#D9B76E] transition-colors self-start cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4 text-[#D9B76E]" />
            <span>Compare Sample Couple</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[#B8A5FF]/18 bg-[#171F35] p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-semibold text-[#D9B76E]">
                Person A Birth Details
              </h2>
              {inputA && <span className="text-xs text-emerald-300 font-medium">Saved ✓</span>}
            </div>
            <BirthChartForm
              compact
              hideSampleButton
              idPrefix="syn-a"
              initialValues={inputA ?? undefined}
              submitLabel={inputA ? 'Update Person A' : 'Save Person A'}
              onSubmit={(d) => {
                setInputA(d);
                computeIfReady(d, inputB);
              }}
            />
          </div>

          <div className="rounded-2xl border border-[#B8A5FF]/18 bg-[#171F35] p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-semibold text-[#B8A5FF]">
                Person B Birth Details
              </h2>
              {inputB && <span className="text-xs text-emerald-300 font-medium">Saved ✓</span>}
            </div>
            <BirthChartForm
              compact
              hideSampleButton
              idPrefix="syn-b"
              initialValues={inputB ?? undefined}
              submitLabel={inputB ? 'Update Person B' : 'Save Person B & Compare'}
              onSubmit={(d) => {
                setInputB(d);
                computeIfReady(inputA, d);
              }}
            />
          </div>
        </div>

        {synastry && (
          <section className="rounded-2xl border border-[#D9B76E]/35 bg-[#171F35] p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#D9B76E]">Synastry Compatibility Score</p>
                <p className="font-display text-5xl font-semibold text-[#F5F3FF]">
                  {synastry.overallScore}%
                </p>
                <p className="text-xs text-[#A5ADC4]">
                  {synastry.harmonyPct}% supportive / harmonious planetary links
                </p>
              </div>
              <div className="md:col-span-2 space-y-2">
                <p className="text-xs font-semibold text-[#B8A5FF]">{synastry.elementChemistry}</p>
                <p className="text-sm text-[#F5F3FF]/95 leading-relaxed">{synastry.summary}</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#B8A5FF]/20 text-xs text-[#D9B76E]">
                    <th className="py-2.5 pr-3">Person A</th>
                    <th className="py-2.5 pr-3">Aspect</th>
                    <th className="py-2.5 pr-3">Person B</th>
                    <th className="py-2.5 pr-3">Orb</th>
                    <th className="py-2.5">Relationship Dynamic</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#B8A5FF]/12 text-xs sm:text-sm">
                  {synastry.aspects.slice(0, 16).map((asp, i) => (
                    <tr key={`${asp.personAPlanet}-${asp.personBPlanet}-${i}`}>
                      <td className="py-2.5 pr-3 font-medium text-[#F5F3FF] whitespace-nowrap">
                        {asp.personAGlyph} {asp.personAPlanet} ({asp.personASign})
                      </td>
                      <td
                        className={`py-2.5 pr-3 font-semibold whitespace-nowrap ${
                          asp.nature === 'Harmonious'
                            ? 'text-emerald-300'
                            : asp.nature === 'Dynamic'
                              ? 'text-amber-300'
                              : 'text-[#D9B76E]'
                        }`}
                      >
                        {asp.glyph} {asp.type}
                      </td>
                      <td className="py-2.5 pr-3 font-medium text-[#F5F3FF] whitespace-nowrap">
                        {asp.personBGlyph} {asp.personBPlanet} ({asp.personBSign})
                      </td>
                      <td className="py-2.5 pr-3 font-mono-tabular text-[#A5ADC4]">{asp.formattedOrb}</td>
                      <td className="py-2.5 text-[#A5ADC4]">{asp.insight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <RelatedToolsStrip currentPath="/synastry-compatibility" onNavigate={onNavigate} />
      </div>
    </>
  );
}

// ── 4. STELLIUM & DOMINANT PLANET FINDER ──
export function StelliumCalculatorPage({ onNavigate, onOpenFullChart }: ToolPageProps) {
  const [chart, setChart] = useState<NatalChartResult | null>(null);
  const schema = useMemo(
    () =>
      makeToolSchema(
        'Stellium & Dominant Planet Calculator',
        '/stellium-calculator',
        'Detect whether you have a 3+ planet sign or house stellium in your birth chart and rank your dominant planets.'
      ),
    []
  );

  return (
    <>
      <SeoHead
        title="Stellium & Dominant Planet Calculator | AstroBirthChart"
        description="Check if you have a stellium in your birth chart. Automatically detect 3+ planet sign or house stelliums alongside your dominant planets and chart shape."
        path="/stellium-calculator"
        schema={schema}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        <ToolBreadcrumb label="Stellium Finder" onNavigate={onNavigate} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-2xl border border-[#B8A5FF]/18 bg-[#171F35] p-6 sm:p-8 space-y-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#D9B76E]">
                <Layers className="w-4 h-4" />
                <span>Planetary Concentration Scanner</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F3FF]">
                Do I Have a Stellium in My Birth Chart?
              </h1>
              <p className="text-sm text-[#A5ADC4] leading-relaxed">
                A stellium occurs when three or more planets gather inside a single zodiac sign or
                astrological house. Run an instant stellium check and inspect your top dominant
                planets below.
              </p>
            </div>

            <BirthChartForm
              idPrefix="stellium-tool"
              submitLabel="Check My Chart for Stelliums"
              onSubmit={(input) => setChart(calculateNatalChart(input))}
            />
          </div>

          <div className="lg:col-span-5 space-y-5">
            {chart ? (
              <div className="rounded-2xl border border-[#D9B76E]/35 bg-[#171F35] p-6 space-y-5">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#D9B76E]">Stellium Analysis Result</p>
                  <h2 className="font-display text-2xl font-semibold text-[#F5F3FF]">
                    {chart.stelliums.length > 0
                      ? `${chart.stelliums.length} Stellium${chart.stelliums.length > 1 ? 's' : ''} Found`
                      : 'No 3+ Planet Stellium Detected'}
                  </h2>
                  {chart.stelliums.length > 0 ? (
                    <div className="space-y-2.5 pt-1">
                      {chart.stelliums.map((st) => (
                        <div
                          key={st.label}
                          className="rounded-xl border border-[#D9B76E]/25 bg-[#101729] p-4 space-y-1"
                        >
                          <p className="text-sm font-semibold text-[#F5F3FF]">{st.label}</p>
                          <p className="text-xs text-[#A5ADC4] leading-relaxed">{st.summary}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-[#A5ADC4] leading-relaxed">
                      Your 10 planets are distributed across multiple signs and houses rather than
                      crowded into a single cluster ({chart.chartShape.name} pattern).
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-[#B8A5FF]/14">
                  <DominantPlanetsPanel chart={chart} />
                </div>

                {onOpenFullChart && (
                  <button
                    type="button"
                    onClick={() => onOpenFullChart(chart.input)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#D9B76E] text-[#0B1020] text-xs font-semibold hover:bg-[#e5c784] transition-colors cursor-pointer"
                  >
                    <span>Open Full Natal Wheel &amp; Aspects</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ) : (
              <div className="rounded-2xl border border-[#B8A5FF]/15 bg-[#101729] p-6 space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#D9B76E]">
                  What Makes a True Stellium?
                </h2>
                <p className="text-sm text-[#A5ADC4] leading-relaxed">
                  Astrologers look for 3+ planets (Sun through Pluto) in one sign or house. Because
                  planets in a stellium sit close together, they act like a focused lens that blends
                  several life drives into one dominant theme.
                </p>
              </div>
            )}
          </div>
        </div>

        <RelatedToolsStrip currentPath="/stellium-calculator" onNavigate={onNavigate} />
      </div>
    </>
  );
}

// ── 5. LIVE PLANETARY TRANSITS & RETROGRADE TRACKER ──
export function PlanetaryTransitsPage({ onNavigate }: ToolPageProps) {
  const todayIso = useMemo(() => {
    const now = new Date();
    const y = now.getUTCFullYear();
    const m = String(now.getUTCMonth() + 1).padStart(2, '0');
    const d = String(now.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }, []);

  const [selectedDate, setSelectedDate] = useState(todayIso);
  const [zodiacSystem, setZodiacSystem] = useState<'tropical' | 'sidereal'>('tropical');

  const transitChart = useMemo(() => {
    return calculateNatalChart({
      name: 'Sky Ephemeris',
      birthDate: selectedDate || todayIso,
      birthTime: '12:00',
      unknownTime: true,
      city: 'London',
      country: 'United Kingdom',
      lat: 51.5074,
      lng: -0.1278,
      timezone: 'UTC',
      zodiacSystem,
      houseSystem: 'whole-sign',
    });
  }, [selectedDate, zodiacSystem, todayIso]);

  const retrogradeCount = transitChart.planets.filter((p) => p.isRetrograde).length;

  const schema = useMemo(
    () =>
      makeToolSchema(
        'Live Planetary Positions & Retrograde Tracker',
        '/planetary-transits',
        'View live planetary longitudes, zodiac signs, retrograde status, and lunar phase for today or any calendar date.'
      ),
    []
  );

  return (
    <>
      <SeoHead
        title="Live Planetary Positions & Retrograde Tracker | AstroBirthChart"
        description="Track today’s live planetary positions, zodiac degrees, retrograde planets, lunar phase, and major sky aspects for any date in Tropical or Sidereal time."
        path="/planetary-transits"
        schema={schema}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        <ToolBreadcrumb label="Live Planetary Transits" onNavigate={onNavigate} />

        <div className="rounded-2xl border border-[#B8A5FF]/18 bg-[#171F35] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#D9B76E]">
                <Orbit className="w-4 h-4" />
                <span>Real-Time Ephemeris Sky Snapshot (12:00 UTC)</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F3FF]">
                Live Planetary Positions &amp; Retrograde Tracker
              </h1>
              <p className="text-sm text-[#A5ADC4] leading-relaxed">
                Inspect exact planetary degrees, retrograde status (℞), lunar illumination, and
                active sky aspects for today or any date between 1800 and 2100.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div>
                <label htmlFor="transit-date" className="block text-[11px] text-[#A5ADC4] mb-1">
                  Target Date (UTC)
                </label>
                <div className="relative">
                  <Calendar className="w-3.5 h-3.5 text-[#A5ADC4] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="transit-date"
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="h-10 pl-8 pr-3 rounded-lg bg-[#0B1020] border border-[#B8A5FF]/25 text-xs font-mono-tabular text-[#F5F3FF] [color-scheme:dark]"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="transit-zodiac" className="block text-[11px] text-[#A5ADC4] mb-1">
                  Zodiac Frame
                </label>
                <select
                  id="transit-zodiac"
                  value={zodiacSystem}
                  onChange={(e) => setZodiacSystem(e.target.value as 'tropical' | 'sidereal')}
                  className="h-10 px-3 rounded-lg bg-[#0B1020] border border-[#B8A5FF]/25 text-xs text-[#F5F3FF]"
                >
                  <option value="tropical">Tropical (Western)</option>
                  <option value="sidereal">Sidereal (Lahiri / Vedic)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="rounded-xl border border-[#B8A5FF]/14 bg-[#101729] p-4">
              <p className="text-[#A5ADC4]">Lunar Phase</p>
              <p className="text-base font-semibold text-[#F5F3FF] mt-0.5">
                {transitChart.lunarPhase.name} ({transitChart.lunarPhase.illuminationPct}%)
              </p>
            </div>
            <div className="rounded-xl border border-[#B8A5FF]/14 bg-[#101729] p-4">
              <p className="text-[#A5ADC4]">Retrograde Planets Today</p>
              <p className="text-base font-semibold text-[#D9B76E] mt-0.5">
                {retrogradeCount} {retrogradeCount === 1 ? 'Planet' : 'Planets'} Retrograde (℞)
              </p>
            </div>
            <div className="rounded-xl border border-[#B8A5FF]/14 bg-[#101729] p-4">
              <p className="text-[#A5ADC4]">North Node Position</p>
              <p className="text-base font-semibold text-[#B8A5FF] mt-0.5">
                ☊ {transitChart.northNode.sign} ({transitChart.northNode.shortDegree})
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#B8A5FF]/20 text-xs text-[#D9B76E]">
                  <th className="py-2.5 pr-4">Planet</th>
                  <th className="py-2.5 pr-4">Zodiac Sign</th>
                  <th className="py-2.5 pr-4">Degree</th>
                  <th className="py-2.5 pr-4">Motion</th>
                  <th className="py-2.5">Element &amp; Modality</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#B8A5FF]/12 text-xs sm:text-sm">
                {transitChart.planets.map((p) => (
                  <tr key={p.planet}>
                    <td className="py-2.5 pr-4 font-semibold text-[#F5F3FF]">
                      <span className="text-[#D9B76E] mr-2">{p.glyph}</span>
                      {p.planet}
                    </td>
                    <td className="py-2.5 pr-4 text-[#F5F3FF]">
                      {p.signGlyph} {p.sign}
                    </td>
                    <td className="py-2.5 pr-4 font-mono-tabular text-[#A5ADC4]">
                      {p.formattedDegree}
                    </td>
                    <td className="py-2.5 pr-4">
                      {p.isRetrograde ? (
                        <span className="text-amber-300 font-semibold">℞ Retrograde</span>
                      ) : (
                        <span className="text-emerald-300">Direct</span>
                      )}
                    </td>
                    <td className="py-2.5 text-[#A5ADC4]">
                      {p.element} · {p.modality}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <RelatedToolsStrip currentPath="/planetary-transits" onNavigate={onNavigate} />
      </div>
    </>
  );
}
