import {
  ArrowRight,
  ChevronDown,
  Compass,
  Heart,
  Layers,
  Moon,
  Orbit,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import celestialMapImg from '../assets/images/celestial_ecliptic_map_1796445605646.jpg';
import lunarMoonImg from '../assets/images/lunar_moon_archetype_1796445606732.jpg';
import risingHorizonImg from '../assets/images/rising_horizon_archetype_1796445605584.jpg';
import solarSunImg from '../assets/images/solar_sun_archetype_1796445605937.jpg';
import { BirthChartForm } from '../components/BirthChartForm';
import { HeroAstrolabe } from '../components/HeroAstrolabe';
import { AppRoute } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import { HOMEPAGE_FAQS } from '../data/astrologyContent';
import { BirthInput } from '../engine/astrology';

interface HomePageProps {
  onNavigate: (path: AppRoute) => void;
  onCalculateFromHome: (input: BirthInput) => void;
}

export function HomePage({ onNavigate, onCalculateFromHome }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const schema = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'AstroBirthChart',
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'All',
        description:
          'Free online astrology birth chart calculator computing Sun, Moon, Rising sign, planetary placements, astrological houses, and aspects.',
        publisher: {
          '@type': 'Organization',
          name: 'AstroBirthChart',
          logo: `${window.location.origin}/logo.svg`,
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to Calculate Your Free Birth Chart Online',
        description:
          'Generate an accurate natal chart wheel with your Sun, Moon, Rising sign, houses, and planetary aspects in three steps.',
        step: [
          {
            '@type': 'HowToStep',
            name: 'Enter your birth date, time, and city',
            text: 'Provide your birth date, exact local birth time (or mark unknown time), and birth city so coordinates and historical timezone offsets are resolved.',
          },
          {
            '@type': 'HowToStep',
            name: 'Calculate planetary positions and houses',
            text: 'Choose Tropical or Sidereal zodiac and Placidus, Whole Sign, or Equal houses to compute geocentric longitudes, retrograde motion, and aspects.',
          },
          {
            '@type': 'HowToStep',
            name: 'Read your natal wheel and interpretations',
            text: 'Inspect your interactive SVG natal wheel, planetary table, element balance, and beginner-friendly plain-English chart summary.',
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOMEPAGE_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
    []
  );

  return (
    <>
      <SeoHead
        title="Free Birth Chart Calculator Online | AstroBirthChart"
        description="Free online birth chart calculator using real astronomical positions. Find your Sun, Moon, and Rising signs, natal wheel, houses, and aspects instantly."
        path="/"
        schema={schema}
      />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-medium tracking-wide text-[#D9B76E]">
              Astronomical Ephemeris · Tropical & Sidereal Astrology
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F5F3FF] leading-[1.08] [text-wrap:balance]">
              Free Birth Chart Calculator — Discover Your Cosmic Blueprint
            </h1>
            <p className="text-base sm:text-lg text-[#A5ADC4] leading-relaxed max-w-xl">
              Calculate your complete natal chart online for free. Uncover your Sun, Moon, and
              Rising signs, exact planetary placements, astrological houses, and aspects in seconds.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="/birth-chart-calculator"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/birth-chart-calculator');
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#D9B76E] text-[#0B1020] font-semibold text-sm hover:bg-[#e5c784] transition-colors whitespace-nowrap"
              >
                <span>Open Full Birth Chart Calculator</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() =>
                  onCalculateFromHome({
                    name: 'Sample Chart',
                    birthDate: '1995-08-14',
                    birthTime: '09:42',
                    unknownTime: false,
                    city: 'London',
                    country: 'United Kingdom',
                    lat: 51.5074,
                    lng: -0.1278,
                    timezone: 'Europe/London',
                    zodiacSystem: 'tropical',
                    houseSystem: 'placidus',
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-[#B8A5FF]/30 bg-[#101729] text-[#F5F3FF] font-medium text-sm hover:border-[#D9B76E] hover:text-[#D9B76E] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>View Sample Chart</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroAstrolabe onNavigate={onNavigate} />
          </div>
        </div>
      </section>

      {/* Birth Chart Calculator Preview */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-2xl border border-[#B8A5FF]/20 bg-[#171F35] p-6 sm:p-10">
          <div className="mb-6 space-y-1.5">
            <h2 className="font-display text-3xl font-semibold text-[#F5F3FF]">
              Online Natal Birth Chart Calculator
            </h2>
            <p className="text-sm text-[#A5ADC4]">
              Enter your birth date, local birth time, and birthplace to compute accurate planetary
              longitudes, houses, and your interactive natal wheel.
            </p>
          </div>
          <BirthChartForm compact onSubmit={onCalculateFromHome} />
        </div>
      </section>

      {/* What is a Birth Chart? */}
      <section className="border-y border-[#B8A5FF]/12 bg-[#101729]/70 py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
            <p className="text-xs font-medium text-[#B8A5FF]">Celestial Foundations</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F3FF] [text-wrap:balance]">
              What Is a Birth Chart?
            </h2>
            <p className="text-sm sm:text-base text-[#A5ADC4] leading-relaxed">
              A birth chart—also known as a natal chart—is an astronomical map of the sky
              calculated for the exact date, minute, and geographic coordinates of your birth.
              While sun-sign horoscopes look only at the calendar month you were born, a complete
              natal chart tracks ten celestial bodies across all twelve zodiac signs and twelve
              life houses.
            </p>
            <p className="text-sm sm:text-base text-[#A5ADC4] leading-relaxed">
              By converting your local birth time to Universal Time (UTC) and projecting Earth’s
              horizon onto the ecliptic, AstroBirthChart reveals how your core identity (Sun),
              emotional instincts (Moon), outward demeanor (Rising Sign), and planetary aspects
              fit together into one coherent portrait.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] rounded-2xl border border-[#B8A5FF]/20 bg-[#0B1020] overflow-hidden relative">
              <img
                src={celestialMapImg}
                alt="Brass astronomical armillary sphere and ecliptic constellation map"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1020]/55 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </section>

      {/* The Big Three */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl mb-10 space-y-2">
          <p className="text-xs font-medium text-[#D9B76E]">The Cornerstones</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F3FF]">
            Your Astrological Big Three
          </h2>
          <p className="text-sm text-[#A5ADC4]">
            Together, your Sun, Moon, and Rising signs form the foundational triad of your natal
            chart.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="rounded-2xl border border-[#B8A5FF]/16 bg-[#171F35] overflow-hidden flex flex-col">
            <div className="aspect-[4/3] bg-[#0B1020] overflow-hidden relative">
              <img
                src={solarSunImg}
                alt="Golden solar corona and planetary orbits over an observatory"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171F35] via-transparent to-transparent"
              />
            </div>
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[#D9B76E]">
                  <Sun className="w-4 h-4" />
                  <span className="text-xs font-medium">Core Identity</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#F5F3FF]">Sun Sign</h3>
                <p className="text-sm text-[#A5ADC4] leading-relaxed">
                  Your Sun sign illuminates conscious purpose, creative vitality, and the qualities you
                  are steadily developing across your life.
                </p>
              </div>
              <a
                href="/sun-moon-rising-signs"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/sun-moon-rising-signs');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D9B76E] hover:text-[#e5c784] pt-2"
              >
                <span>Explore the Big Three</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>

          <article className="rounded-2xl border border-[#B8A5FF]/16 bg-[#171F35] overflow-hidden flex flex-col">
            <div className="aspect-[4/3] bg-[#0B1020] overflow-hidden relative">
              <img
                src={lunarMoonImg}
                alt="Lunar phases and waxing moon arc above a starry observatory"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171F35] via-transparent to-transparent"
              />
            </div>
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[#B8A5FF]">
                  <Moon className="w-4 h-4" />
                  <span className="text-xs font-medium">Emotional World</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#F5F3FF]">Moon Sign</h3>
                <p className="text-sm text-[#A5ADC4] leading-relaxed">
                  Your Moon sign speaks to instinct, memory, and emotional nourishment—what feels safe,
                  familiar, and restorative beneath daily appearances.
                </p>
              </div>
              <a
                href="/moon-sign-guide"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/moon-sign-guide');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8A5FF] hover:text-[#D9B76E] pt-2"
              >
                <span>Read Moon sign guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>

          <article className="rounded-2xl border border-[#B8A5FF]/16 bg-[#171F35] overflow-hidden flex flex-col">
            <div className="aspect-[4/3] bg-[#0B1020] overflow-hidden relative">
              <img
                src={risingHorizonImg}
                alt="Eastern horizon golden astrolabe sightline above mountain observatory"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171F35] via-transparent to-transparent"
              />
            </div>
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[#D9B76E]">
                  <Compass className="w-4 h-4" />
                  <span className="text-xs font-medium">Outward Lens</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#F5F3FF]">Rising Sign</h3>
                <p className="text-sm text-[#A5ADC4] leading-relaxed">
                  Your Ascendant is the zodiac sign rising on the eastern horizon at birth. It shapes
                  first impressions, demeanor, and the layout of your twelve houses.
                </p>
              </div>
              <a
                href="/rising-sign-guide"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/rising-sign-guide');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D9B76E] hover:text-[#e5c784] pt-2"
              >
                <span>Read Rising sign guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* Free Astrology Tools Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-[#D9B76E]">Interactive Calculators</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F3FF]">
              Free Astrology Calculators &amp; Tools
            </h2>
            <p className="text-sm text-[#A5ADC4]">
              Explore dedicated tools for your Moon sign, Rising sign, relationship compatibility,
              stellium scanner, and live planetary transits.
            </p>
          </div>
          <a
            href="/birth-chart-calculator"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/birth-chart-calculator');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D9B76E] hover:underline whitespace-nowrap"
          >
            <span>Open Full Natal Chart Calculator</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            {
              title: 'Moon Sign Calculator',
              desc: 'Find your Moon sign, lunar phase, illumination %, and Vedic Janma Rasi.',
              path: '/moon-sign-calculator' as AppRoute,
              icon: Moon,
            },
            {
              title: 'Rising Sign Calculator',
              desc: 'Compute your Ascendant, Midheaven, Descendant, and Chart Ruler.',
              path: '/rising-sign-calculator' as AppRoute,
              icon: Compass,
            },
            {
              title: 'Synastry Compatibility',
              desc: 'Compare two birth charts side by side for love & relationship aspects.',
              path: '/synastry-compatibility' as AppRoute,
              icon: Heart,
            },
            {
              title: 'Stellium Finder',
              desc: 'Scan for 3+ planet sign or house stelliums and dominant planets.',
              path: '/stellium-calculator' as AppRoute,
              icon: Layers,
            },
            {
              title: 'Live Sky Transits',
              desc: 'Check today’s planetary degrees, retrograde planets (℞), and nodes.',
              path: '/planetary-transits' as AppRoute,
              icon: Orbit,
            },
          ].map((tool) => {
            const Icon = tool.icon;
            return (
              <a
                key={tool.path}
                href={tool.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(tool.path);
                }}
                className="group rounded-2xl border border-[#B8A5FF]/16 bg-[#171F35] p-5 flex flex-col justify-between gap-4 hover:border-[#D9B76E]/65 transition-colors"
              >
                <div className="space-y-2.5">
                  <Icon className="w-5 h-5 text-[#D9B76E]" />
                  <h3 className="font-display text-xl font-semibold text-[#F5F3FF] group-hover:text-[#D9B76E] transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-xs text-[#A5ADC4] leading-relaxed">{tool.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8A5FF] group-hover:text-[#D9B76E]">
                  <span>Open tool</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            );
          })}
        </div>
      </section>

      {/* Explore Your Chart */}
      <section id="explore-chart" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-2xl mb-10 space-y-2">
          <p className="text-xs font-medium text-[#B8A5FF]">Reference Library</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F3FF]">
            Explore Your Chart
          </h2>
          <p className="text-sm text-[#A5ADC4]">
            Learn the four building blocks behind every natal chart calculation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              title: 'Planets',
              desc: 'Understand the 10 celestial bodies from Sun to Pluto, including retrograde motion.',
              path: '/planetary-placements' as AppRoute,
              icon: Orbit,
            },
            {
              title: 'Zodiac Signs',
              desc: 'Browse all 12 signs by element, modality, ruling planet, strengths, and compatibility.',
              path: '/zodiac-signs' as AppRoute,
              icon: Sparkles,
            },
            {
              title: 'Houses',
              desc: 'Explore the 12 astrological houses mapping home, creativity, partnership, and career.',
              path: '/astrology-houses' as AppRoute,
              icon: Compass,
            },
            {
              title: 'Aspects',
              desc: 'Decode conjunctions, sextiles, squares, trines, and oppositions across your wheel.',
              path: '/planetary-aspects' as AppRoute,
              icon: Sun,
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <a
                key={card.path}
                href={card.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(card.path);
                }}
                className="group rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 flex flex-col justify-between gap-4 hover:border-[#D9B76E]/55 transition-colors"
              >
                <div className="space-y-2.5">
                  <Icon className="w-5 h-5 text-[#D9B76E]" />
                  <h3 className="font-display text-2xl font-semibold text-[#F5F3FF] group-hover:text-[#D9B76E] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#A5ADC4] leading-relaxed">{card.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8A5FF] group-hover:text-[#D9B76E]">
                  <span>Read guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            );
          })}
        </div>

        {/* Direct Links to 12 Zodiac Sign Pages & 8 Deep-Dive Guides */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[#B8A5FF]/15 bg-[#101729] p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-semibold text-[#F5F3FF]">
                All 12 Zodiac Sign Guides
              </h3>
              <a
                href="/zodiac-signs"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/zodiac-signs');
                }}
                className="text-xs font-medium text-[#D9B76E] hover:underline"
              >
                Compare all →
              </a>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {(
                [
                  ['♈ Aries', '/zodiac-signs/aries'],
                  ['♉ Taurus', '/zodiac-signs/taurus'],
                  ['♊ Gemini', '/zodiac-signs/gemini'],
                  ['♋ Cancer', '/zodiac-signs/cancer'],
                  ['♌ Leo', '/zodiac-signs/leo'],
                  ['♍ Virgo', '/zodiac-signs/virgo'],
                  ['♎ Libra', '/zodiac-signs/libra'],
                  ['♏ Scorpio', '/zodiac-signs/scorpio'],
                  ['♐ Sagittarius', '/zodiac-signs/sagittarius'],
                  ['♑ Capricorn', '/zodiac-signs/capricorn'],
                  ['♒ Aquarius', '/zodiac-signs/aquarius'],
                  ['♓ Pisces', '/zodiac-signs/pisces'],
                ] as Array<[string, AppRoute]>
              ).map(([label, path]) => (
                <a
                  key={path}
                  href={path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(path);
                  }}
                  className="px-2.5 py-2 rounded-lg border border-[#B8A5FF]/15 bg-[#171F35]/80 text-xs text-[#F5F3FF] hover:border-[#D9B76E] hover:text-[#D9B76E] transition-colors text-center whitespace-nowrap"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#B8A5FF]/15 bg-[#101729] p-6 space-y-4">
            <h3 className="font-display text-2xl font-semibold text-[#F5F3FF]">
              Natal Chart Study Guides
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(
                [
                  ['The Big Three: Sun, Moon & Rising', '/sun-moon-rising-signs'],
                  ['Rising Sign (Ascendant) Guide', '/rising-sign-guide'],
                  ['Moon Sign & Emotional Needs', '/moon-sign-guide'],
                  ['Tropical vs. Sidereal Astrology', '/tropical-vs-sidereal-astrology'],
                  ['Placidus vs. Whole Sign Houses', '/house-systems-guide'],
                  ['Retrograde Planets Explained', '/retrograde-planets'],
                  ['Elements & Modalities Balance', '/elements-and-modalities'],
                  ['How to Read Your Birth Chart', '/how-to-read-a-birth-chart'],
                ] as Array<[string, AppRoute]>
              ).map(([label, path]) => (
                <a
                  key={path}
                  href={path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(path);
                  }}
                  className="px-3 py-2 rounded-lg border border-[#B8A5FF]/15 bg-[#171F35]/80 text-xs text-[#A5ADC4] hover:border-[#D9B76E] hover:text-[#F5F3FF] transition-colors flex items-center justify-between gap-2"
                >
                  <span className="truncate">{label}</span>
                  <ArrowRight className="w-3 h-3 shrink-0 text-[#D9B76E]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y border-[#B8A5FF]/12 bg-[#101729]/70 py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-xs font-medium text-[#D9B76E]">Simple Process</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F3FF]">
              How Our Free Birth Chart Calculator Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01. Enter your birth details',
                desc: 'Provide your date, time (or mark unknown time), and birthplace so the calculator resolves exact coordinates and historical timezone offsets.',
              },
              {
                step: '02. Calculate your planetary positions',
                desc: 'Our astronomical engine converts local time to UTC and computes geocentric longitudes, retrograde states, houses, and major aspects.',
              },
              {
                step: '03. Explore your chart & interpretations',
                desc: 'Inspect your interactive SVG natal wheel, review every placement and aspect orb, and read tailored interpretations or print your chart.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-2.5"
              >
                <h3 className="font-display text-2xl font-semibold text-[#F5F3FF]">
                  {item.step}
                </h3>
                <p className="text-sm text-[#A5ADC4] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-10 space-y-2">
          <p className="text-xs font-medium text-[#B8A5FF]">Common Questions</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F3FF]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {HOMEPAGE_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className="rounded-xl border border-[#B8A5FF]/15 bg-[#171F35] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#101729]/50 transition-colors cursor-pointer"
                >
                  <span className="font-medium text-sm sm:text-base text-[#F5F3FF]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#D9B76E] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-[#A5ADC4] leading-relaxed border-t border-[#B8A5FF]/10 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
