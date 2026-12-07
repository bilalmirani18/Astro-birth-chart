import { useMemo } from 'react';
import { BirthChartForm } from '../components/BirthChartForm';
import { ChartResultsView } from '../components/ChartResultsView';
import { AppRoute } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import { BirthInput, NatalChartResult } from '../engine/astrology';

interface CalculatorPageProps {
  onNavigate: (path: AppRoute) => void;
  lastInput: BirthInput | null;
  chartResult: NatalChartResult | null;
  showResults: boolean;
  onCalculate: (input: BirthInput) => void;
  onEditDetails: () => void;
  onCreateAnother: () => void;
}

export function CalculatorPage({
  onNavigate,
  lastInput,
  chartResult,
  showResults,
  onCalculate,
  onEditDetails,
  onCreateAnother,
}: CalculatorPageProps) {
  const schema = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'AstroBirthChart Natal Chart Calculator',
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'All',
        description:
          'Calculate your accurate birth chart by date, time, and birthplace with Sun, Moon, Rising sign, houses, and aspects.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to Use the AstroBirthChart Birth Chart Calculator',
        step: [
          {
            '@type': 'HowToStep',
            name: 'Enter your birth date and local time',
            text: 'Provide your birth date and exact birth time, or check Unknown Time to compute a noon chart without fabricated house cusps.',
          },
          {
            '@type': 'HowToStep',
            name: 'Select your birth city and timezone',
            text: 'Pick your birthplace from the global city gazetteer so latitude, longitude, and historical timezone rules are set accurately.',
          },
          {
            '@type': 'HowToStep',
            name: 'Choose zodiac and house systems',
            text: 'Calculate your natal chart in Tropical or Sidereal (Lahiri) coordinates using Placidus, Whole Sign, or Equal houses.',
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Birth Chart Calculator',
            item: `${window.location.origin}/birth-chart-calculator`,
          },
        ],
      },
    ],
    []
  );

  return (
    <>
      <SeoHead
        title="Birth Chart Calculator — Accurate Natal Wheel & Report"
        description="Free astrolabe birth chart calculator with Stellium check, Tropical & Vedic Sidereal (Tamil Rasi) modes, Lunar Nodes, Placidus houses, and plain-English readings."
        path="/birth-chart-calculator"
        schema={schema}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="no-print mb-6 text-xs text-[#A5ADC4] flex items-center gap-2">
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
          <span className="text-[#F5F3FF]">Birth Chart Calculator</span>
        </nav>

        {showResults && chartResult ? (
          <ChartResultsView
            chart={chartResult}
            onEditDetails={onEditDetails}
            onCreateAnother={onCreateAnother}
          />
        ) : (
          <div className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-8 rounded-2xl border border-[#B8A5FF]/18 bg-[#171F35] p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F3FF]">
                    Birth Chart Calculator
                  </h1>
                  <p className="text-sm text-[#A5ADC4] leading-relaxed">
                    Calculate your complete natal birth chart online using real planetary ephemeris
                    positions, historical timezone conversion, and your choice of Tropical or
                    Sidereal (Lahiri) zodiacs.
                  </p>
                </div>

                <BirthChartForm
                  initialValues={lastInput ?? undefined}
                  onSubmit={onCalculate}
                  submitLabel="Calculate My Birth Chart"
                />
              </div>

              <aside className="lg:col-span-4 space-y-5">
                <div className="rounded-2xl border border-[#B8A5FF]/15 bg-[#101729] p-6 space-y-3">
                  <h2 className="font-display text-2xl font-semibold text-[#D9B76E]">
                    What Your Natal Chart Includes
                  </h2>
                  <ul className="space-y-2.5 text-sm text-[#A5ADC4]">
                    <li>Interactive SVG natal wheel with zoom, SVG/PNG download, and print view</li>
                    <li>Sun, Moon, and Rising (Ascendant) breakdown</li>
                    <li>Exact degrees, signs, houses, and retrograde status for 10 planets</li>
                    <li>Lunar Nodes, Part of Fortune, Chart Shape &amp; Dominant Planets</li>
                    <li>Conjunction, sextile, square, trine, and opposition orbs with readings</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#B8A5FF]/15 bg-[#101729] p-6 space-y-2.5">
                  <h2 className="font-display text-xl font-semibold text-[#F5F3FF]">
                    No Account Required
                  </h2>
                  <p className="text-xs text-[#A5ADC4] leading-relaxed">
                    AstroBirthChart calculates your birth chart directly in your session without
                    requiring registration, email addresses, or permanent storage of your birth
                    details.
                  </p>
                </div>
              </aside>
            </div>

            {/* Editorial SEO Guide Section */}
            <section className="rounded-2xl border border-[#B8A5FF]/15 bg-[#101729]/80 p-6 sm:p-10 space-y-8">
              <div className="max-w-3xl space-y-2">
                <p className="text-xs font-medium text-[#D9B76E]">Natal Chart Methodology</p>
                <h2 className="font-display text-3xl font-semibold text-[#F5F3FF]">
                  How Our Free Birth Chart Calculator Works
                </h2>
                <p className="text-sm text-[#A5ADC4] leading-relaxed">
                  Every accurate natal chart calculator depends on three astronomical pillars: the
                  date and exact minute of birth converted to Universal Time (UTC), your birthplace
                  latitude and longitude, and the mathematical projection of the ecliptic onto the
                  twelve houses.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div className="space-y-2">
                  <h3 className="font-display text-xl font-semibold text-[#F5F3FF]">
                    Birth Chart With Rising Sign
                  </h3>
                  <p className="text-[#A5ADC4] leading-relaxed">
                    Entering your exact birth time allows the calculator to pinpoint your eastern
                    horizon degree—your{' '}
                    <a
                      href="/rising-sign-guide"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/rising-sign-guide');
                      }}
                      className="text-[#D9B76E] hover:underline"
                    >
                      Rising Sign (Ascendant)
                    </a>{' '}
                    and Midheaven—anchoring all twelve natal houses.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-xl font-semibold text-[#F5F3FF]">
                    Birth Chart Without Birth Time
                  </h3>
                  <p className="text-[#A5ADC4] leading-relaxed">
                    Don&apos;t know the hour you were born? Select &ldquo;I don&apos;t know my
                    birth time&rdquo; to compute planetary zodiac signs at 12:00 PM local time while
                    flagging any Moon sign boundary on your birthday.
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-xl font-semibold text-[#F5F3FF]">
                    Tropical, Vedic Sidereal &amp; Tamil Rasi
                  </h3>
                  <p className="text-[#A5ADC4] leading-relaxed">
                    Compare{' '}
                    <a
                      href="/tropical-vs-sidereal-astrology"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/tropical-vs-sidereal-astrology');
                      }}
                      className="text-[#D9B76E] hover:underline"
                    >
                      Tropical vs. Sidereal (Lahiri)
                    </a>{' '}
                    zodiacs—including Vedic Jyotish &amp; Tamil Rasi labels—and switch between{' '}
                    <a
                      href="/house-systems-guide"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/house-systems-guide');
                      }}
                      className="text-[#D9B76E] hover:underline"
                    >
                      Placidus, Whole Sign, and Equal Houses
                    </a>
                    .
                  </p>
                </div>
              </div>

              {/* Specialty Chart Readings & Keyword Intent Guide */}
              <div className="pt-6 border-t border-[#B8A5FF]/14 space-y-5">
                <div className="space-y-1.5">
                  <h2 className="font-display text-2xl font-semibold text-[#F5F3FF]">
                    Specialty Chart Checks &amp; Traditions Compared
                  </h2>
                  <p className="text-sm text-[#A5ADC4] leading-relaxed max-w-3xl">
                    Looking for a specific birth chart reading? Here is how our interactive astrolabe
                    natal wheel handles stelliums, karmic past-life nodes, Vedic/Tamil charts, and
                    specialty traditions.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                  <div className="rounded-xl border border-[#B8A5FF]/14 bg-[#171F35]/60 p-5 space-y-1.5">
                    <h3 className="font-display text-lg font-semibold text-[#D9B76E]">
                      Do I Have a Stellium in My Birth Chart?
                    </h3>
                    <p className="text-xs text-[#A5ADC4] leading-relaxed">
                      Whenever three or more planets occupy the same zodiac sign or house, you have a
                      stellium. Our calculator automatically runs a full sign and house stellium check
                      in every report so you can spot concentrated planetary energy right away.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#B8A5FF]/14 bg-[#171F35]/60 p-5 space-y-1.5">
                    <h3 className="font-display text-lg font-semibold text-[#D9B76E]">
                      Vedic &amp; Tamil Birth Chart (Rasi / Jathagam)
                    </h3>
                    <p className="text-xs text-[#A5ADC4] leading-relaxed">
                      Switch the Zodiac System selector above to <strong>Sidereal (Lahiri)</strong>{' '}
                      and House System to <strong>Whole Sign</strong> to view accurate Vedic natal
                      placements alongside traditional Sanskrit and Tamil Rasi sign names.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#B8A5FF]/14 bg-[#171F35]/60 p-5 space-y-1.5">
                    <h3 className="font-display text-lg font-semibold text-[#B8A5FF]">
                      Past Life &amp; Starseed Chart Indicators
                    </h3>
                    <p className="text-xs text-[#A5ADC4] leading-relaxed">
                      Karmic and past-life birth chart readings center on your{' '}
                      <strong>South Node (☋)</strong>, Saturn, and 12th House, while starseed
                      astrology examines exact ecliptic degrees and outer-planet aspects (Uranus,
                      Neptune, Pluto)—all printed with arcminute precision in your table.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#B8A5FF]/14 bg-[#171F35]/60 p-5 space-y-1.5">
                    <h3 className="font-display text-lg font-semibold text-[#B8A5FF]">
                      Astrolabe Wheel vs. Asteroid &amp; Mayan Calendars
                    </h3>
                    <p className="text-xs text-[#A5ADC4] leading-relaxed">
                      AstroBirthChart uses an interactive celestial astrolabe wheel covering the 10
                      major planets, Lunar Nodes, and Part of Fortune. By contrast, asteroid birth
                      charts add minor bodies like Chiron and Juno, and Mayan birth charts compute the
                      260-day Tzolkin day-sign rather than the 12-sign ecliptic zodiac.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </>
  );
}
