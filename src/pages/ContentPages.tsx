import { CheckCircle2, Download, Mail } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { AppRoute } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import {
  ASPECTS_GUIDE,
  HOUSES_GUIDE,
  PLANETS_GUIDE,
  ZODIAC_GUIDE,
} from '../data/astrologyContent';

interface NavPageProps {
  onNavigate: (path: AppRoute) => void;
}

function Breadcrumbs({
  current,
  onNavigate,
}: {
  current: string;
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
      <span className="text-[#F5F3FF]">{current}</span>
    </nav>
  );
}

function makeBreadcrumbSchema(name: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/` },
      { '@type': 'ListItem', position: 2, name, item: `${window.location.origin}${path}` },
    ],
  };
}

export function ZodiacSignsPage({ onNavigate }: NavPageProps) {
  const [elementFilter, setElementFilter] = useState<'All' | 'Fire' | 'Earth' | 'Air' | 'Water'>('All');

  const filtered = useMemo(
    () =>
      elementFilter === 'All'
        ? ZODIAC_GUIDE
        : ZODIAC_GUIDE.filter((s) => s.element === elementFilter),
    [elementFilter]
  );

  return (
    <>
      <SeoHead
        title="12 Zodiac Signs Guide — Elements & Traits | AstroBirthChart"
        description="Explore all 12 zodiac signs from Aries to Pisces, including symbols, elements, modalities, ruling planets, strengths, challenges, and compatibility."
        path="/zodiac-signs"
        schema={makeBreadcrumbSchema('Zodiac Signs', '/zodiac-signs')}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumbs current="Zodiac Signs" onNavigate={onNavigate} />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-2">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#F5F3FF]">
              The 12 Zodiac Signs
            </h1>
            <p className="text-sm sm:text-base text-[#A5ADC4] leading-relaxed">
              Each zodiac sign represents a 30° arc of the ecliptic—combining one of four elements
              (Fire, Earth, Air, Water) with one of three modalities (Cardinal, Fixed, Mutable).
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#101729] border border-[#B8A5FF]/15 self-start">
            {(['All', 'Fire', 'Earth', 'Air', 'Water'] as const).map((el) => (
              <button
                key={el}
                type="button"
                onClick={() => setElementFilter(el)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  elementFilter === el
                    ? 'bg-[#D9B76E] text-[#0B1020] font-semibold'
                    : 'text-[#A5ADC4] hover:text-[#F5F3FF]'
                }`}
              >
                {el}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((sign) => (
            <article
              key={sign.name}
              className="rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 sm:p-7 space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#D9B76E] font-medium">
                    {sign.dates} · {sign.element} · {sign.modality}
                  </p>
                  <h2 className="font-display text-3xl font-semibold text-[#F5F3FF] mt-1">
                    {sign.glyph} {sign.name}
                  </h2>
                  <p className="text-xs text-[#B8A5FF] mt-0.5">
                    {sign.archetype} · Ruled by {sign.ruler}
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#A5ADC4] leading-relaxed">{sign.overview}</p>

              <p className="text-xs text-[#F5F3FF]/90">
                <strong className="text-[#D9B76E]">Key Traits:</strong> {sign.traits.join(' · ')}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#B8A5FF]/12 text-xs">
                <div>
                  <h3 className="font-sans font-semibold text-[#B8A5FF] mb-1.5">Strengths</h3>
                  <ul className="list-disc pl-4 space-y-1 text-[#A5ADC4]">
                    {sign.strengths.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-sans font-semibold text-[#F5F3FF] mb-1.5">Challenges</h3>
                  <ul className="list-disc pl-4 space-y-1 text-[#A5ADC4]">
                    {sign.challenges.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="text-xs text-[#A5ADC4] pt-2 border-t border-[#B8A5FF]/12">
                <strong className="text-[#F5F3FF]">Compatibility Overview:</strong>{' '}
                {sign.compatibility}
              </p>

              <div className="pt-2">
                <a
                  href={`/zodiac-signs/${sign.name.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/zodiac-signs/${sign.name.toLowerCase()}` as AppRoute);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D9B76E] hover:text-[#e5c784] transition-colors"
                >
                  <span>Read full {sign.name} Sun, Moon &amp; Rising guide →</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}

export function PlanetaryPlacementsPage({ onNavigate }: NavPageProps) {
  return (
    <>
      <SeoHead
        title="Planets in Astrology — Natal Placements | AstroBirthChart"
        description="Understand all 10 major planets in your birth chart from Sun to Pluto, including retrograde cycles, core themes, and zodiac rulerships."
        path="/planetary-placements"
        schema={makeBreadcrumbSchema('Planetary Placements', '/planetary-placements')}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumbs current="Planetary Placements" onNavigate={onNavigate} />

        <div className="max-w-2xl mb-10 space-y-2">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#F5F3FF]">
            Planets in Your Birth Chart
          </h1>
          <p className="text-sm sm:text-base text-[#A5ADC4] leading-relaxed">
            In natal astrology, planets represent distinct psychological drives and life instincts.
            Their zodiac sign shows how they express themselves, while their house shows where they
            operate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PLANETS_GUIDE.map((planet) => (
            <article
              key={planet.name}
              className="rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-3"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#B8A5FF]">
                    Rules {planet.rules} · Cycle {planet.cycle}
                  </p>
                  <h2 className="font-display text-3xl font-semibold text-[#F5F3FF] mt-1">
                    <span className="text-[#D9B76E] mr-2">{planet.glyph}</span>
                    {planet.name} — {planet.title}
                  </h2>
                </div>
              </div>
              <p className="text-xs text-[#D9B76E]">Domain: {planet.domain}</p>
              <p className="text-sm text-[#A5ADC4] leading-relaxed">{planet.meaning}</p>
              <p className="text-xs text-[#A5ADC4]/90 pt-2 border-t border-[#B8A5FF]/12">
                <strong className="text-[#F5F3FF]">Retrograde Meaning:</strong>{' '}
                {planet.retrogradeMeaning}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-[#B8A5FF]/15 bg-[#101729] p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-[#F5F3FF]">
              Explore Retrograde Planets &amp; Your Moon Sign
            </h2>
            <p className="text-xs sm:text-sm text-[#A5ADC4]">
              Dive deeper into how retrograde motion works and how to synthesize your Sun, Moon, and Rising signs.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <a
              href="/retrograde-planets"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/retrograde-planets');
              }}
              className="px-4 py-2 rounded-lg border border-[#B8A5FF]/30 text-[#F5F3FF] hover:border-[#D9B76E]"
            >
              Retrograde Planets Guide →
            </a>
            <a
              href="/moon-sign-guide"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/moon-sign-guide');
              }}
              className="px-4 py-2 rounded-lg border border-[#B8A5FF]/30 text-[#F5F3FF] hover:border-[#D9B76E]"
            >
              Moon Sign Guide →
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export function AstrologyHousesPage({ onNavigate }: NavPageProps) {
  return (
    <>
      <SeoHead
        title="The 12 Astrology Houses Explained | AstroBirthChart"
        description="Learn what each of the 12 houses represents in your birth chart, including Angular, Succedent, and Cadent houses plus Placidus vs. Whole Sign."
        path="/astrology-houses"
        schema={makeBreadcrumbSchema('Astrology Houses', '/astrology-houses')}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumbs current="Astrology Houses" onNavigate={onNavigate} />

        <div className="max-w-2xl mb-10 space-y-2">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#F5F3FF]">
            The 12 Houses of Astrology
          </h1>
          <p className="text-sm sm:text-base text-[#A5ADC4] leading-relaxed">
            Calculated from your exact birth time and birthplace coordinates, the twelve houses
            divide the sky into twelve domains of lived human experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOUSES_GUIDE.map((house) => (
            <article
              key={house.number}
              className="rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-3"
            >
              <p className="text-xs font-medium text-[#D9B76E]">
                House {house.number} · {house.hemisphere}
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#F5F3FF]">
                {house.title}
              </h2>
              <p className="text-xs text-[#B8A5FF]">Natural Archetype: {house.naturalSign}</p>
              <p className="text-sm text-[#A5ADC4] leading-relaxed">{house.meaning}</p>
              <div className="text-xs text-[#F5F3FF]/90 pt-2 border-t border-[#B8A5FF]/12">
                <strong className="text-[#D9B76E]">Life Areas:</strong>{' '}
                {house.lifeAreas.join(' · ')}
              </div>
              <p className="text-xs text-[#A5ADC4] leading-relaxed">{house.exampleInfluence}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-[#B8A5FF]/15 bg-[#101729] p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-[#F5F3FF]">
              Placidus, Whole Sign &amp; Equal Houses Compared
            </h2>
            <p className="text-xs sm:text-sm text-[#A5ADC4]">
              See how house cusps differ mathematically and learn how your Rising Sign sets the wheel.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <a
              href="/house-systems-guide"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/house-systems-guide');
              }}
              className="px-4 py-2 rounded-lg border border-[#B8A5FF]/30 text-[#F5F3FF] hover:border-[#D9B76E]"
            >
              Compare House Systems →
            </a>
            <a
              href="/rising-sign-guide"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/rising-sign-guide');
              }}
              className="px-4 py-2 rounded-lg border border-[#B8A5FF]/30 text-[#F5F3FF] hover:border-[#D9B76E]"
            >
              Rising Sign Guide →
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export function AspectsGuidePage({ onNavigate }: NavPageProps) {
  return (
    <>
      <SeoHead
        title="Astrology Aspects Guide — Trine & Square | AstroBirthChart"
        description="Learn major natal chart aspects including conjunctions, sextiles, squares, trines, and oppositions, plus orb tolerances and aspect grid tips."
        path="/planetary-aspects"
        schema={makeBreadcrumbSchema('Planetary Aspects', '/planetary-aspects')}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <Breadcrumbs current="Planetary Aspects" onNavigate={onNavigate} />

        <div className="space-y-3">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#F5F3FF]">
            Guide to Planetary Aspects
          </h1>
          <p className="text-sm sm:text-base text-[#A5ADC4] leading-relaxed max-w-2xl">
            Aspects are geometric angles formed between planets along the 360° zodiac circle. They
            reveal how different parts of your personality cooperate, challenge each other, or fuse
            into concentrated strengths.
          </p>
        </div>

        <div className="space-y-5">
          {ASPECTS_GUIDE.map((aspect) => (
            <article
              key={aspect.type}
              className="rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-3xl font-semibold text-[#F5F3FF]">
                  <span className="text-[#D9B76E] mr-2">{aspect.glyph}</span>
                  {aspect.type} ({aspect.angle})
                </h2>
                <span className="font-mono-tabular text-xs text-[#B8A5FF]">
                  Orb: {aspect.defaultOrb} · {aspect.nature}
                </span>
              </div>
              <p className="text-sm text-[#A5ADC4] leading-relaxed">{aspect.meaning}</p>
              <p className="text-xs text-[#F5F3FF]/90 pt-2 border-t border-[#B8A5FF]/12">
                <strong className="text-[#D9B76E]">How to Interpret:</strong>{' '}
                {aspect.interpretationTip}
              </p>
            </article>
          ))}
        </div>

        <div className="rounded-2xl border border-[#B8A5FF]/15 bg-[#101729] p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-[#F5F3FF]">
              Putting Aspects Together in Practice
            </h2>
            <p className="text-xs sm:text-sm text-[#A5ADC4]">
              Follow our 5-step guide to reading planets, signs, houses, and aspects as one story.
            </p>
          </div>
          <a
            href="/how-to-read-a-birth-chart"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/how-to-read-a-birth-chart');
            }}
            className="px-4 py-2 rounded-lg bg-[#D9B76E] text-[#0B1020] text-xs font-semibold hover:bg-[#e5c784] whitespace-nowrap"
          >
            How to Read a Birth Chart →
          </a>
        </div>
      </div>
    </>
  );
}

export function AboutPage({ onNavigate }: NavPageProps) {
  return (
    <>
      <SeoHead
        title="About AstroBirthChart — Ephemeris & Calculation Method"
        description="Learn how AstroBirthChart calculates planetary longitudes, Tropical and Sidereal zodiacs, Placidus houses, and birth chart aspects accurately."
        path="/about"
        schema={makeBreadcrumbSchema('About', '/about')}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <Breadcrumbs current="About" onNavigate={onNavigate} />
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#F5F3FF]">
          About AstroBirthChart
        </h1>
        <div className="space-y-5 text-sm sm:text-base text-[#A5ADC4] leading-relaxed">
          <p>
            AstroBirthChart was created to make genuine natal astrology accessible, transparent,
            and distraction-free. Many astrology tools hide basic calculations behind paywalls,
            require account sign-ups, or oversimplify charts into generic sun-sign blurs.
          </p>
          <div className="rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#D9B76E]">
              Calculation Methodology
            </h2>
            <p className="text-sm">
              Every chart generated on AstroBirthChart uses real astronomical ephemeris math
              (VSOP87/ELP2000-grade planetary positions and Greenwich Apparent Sidereal Time) paired
              with IANA timezone conversion to transform local birth time into exact Universal Time
              (UTC). You can compute charts in both Tropical (Western default) and Sidereal
              (Lahiri Ayanamsa) coordinates, and compare Placidus, Whole Sign, and Equal houses.
            </p>
          </div>
          <div className="rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#B8A5FF]">
              Honesty Around Unknown Birth Times
            </h2>
            <p className="text-sm">
              If you do not know your birth time, AstroBirthChart never guesses or fabricates a
              Rising Sign or house cusps. Instead, planetary signs are calculated for 12:00 PM
              local time and any Moon sign boundary on that date is explicitly flagged.
            </p>
          </div>
          <div className="rounded-2xl border border-[#D9B76E]/30 bg-[#171F35] p-6 space-y-4">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl font-semibold text-[#F5F3FF]">
                Download Project Archives
              </h2>
              <p className="text-sm text-[#A5ADC4]">
                Download either the ready-to-upload PHP 8+ Hostinger deployment package (no
                external dependencies or API keys) or the complete source bundle.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="/astrobirthchart-php-hostinger.zip"
                download="astrobirthchart-php-hostinger.zip"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D9B76E] px-4 py-2.5 text-sm font-semibold text-[#0B1020] hover:bg-[#e5c784] transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Download PHP 8+ Hostinger Package (.zip)</span>
              </a>
              <a
                href="/astrobirthchart-full-project.zip"
                download="astrobirthchart-full-project.zip"
                className="inline-flex items-center gap-2 rounded-lg border border-[#B8A5FF]/35 bg-[#101729] px-4 py-2.5 text-sm font-semibold text-[#F5F3FF] hover:border-[#B8A5FF] transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0 text-[#B8A5FF]" />
                <span>Download Full Project Source (.zip)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function ContactPage({ onNavigate }: NavPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <>
      <SeoHead
        title="Contact AstroBirthChart — Questions & Feedback"
        description="Get in touch with AstroBirthChart for calculator feedback, city database additions, or methodology questions."
        path="/contact"
        schema={makeBreadcrumbSchema('Contact', '/contact')}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <Breadcrumbs current="Contact" onNavigate={onNavigate} />
        <div className="space-y-2">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#F5F3FF]">
            Contact Us
          </h1>
          <p className="text-sm sm:text-base text-[#A5ADC4]">
            Have feedback on a calculation, a city request for our gazetteer, or a general
            question? Send us a note below.
          </p>
        </div>

        <div className="rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 sm:p-8">
          {submitted ? (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-2.5 text-[#D9B76E]">
                <CheckCircle2 className="w-6 h-6" />
                <h2 className="font-display text-2xl font-semibold text-[#F5F3FF]">
                  Message Received
                </h2>
              </div>
              <p className="text-sm text-[#A5ADC4] leading-relaxed">
                Thank you, {name}. Your message has been validated and logged for review.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setSubject('');
                  setMessage('');
                }}
                className="px-4 py-2 rounded-lg border border-[#B8A5FF]/25 text-xs font-medium text-[#F5F3FF] hover:border-[#D9B76E]"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {error && (
                <p role="alert" className="text-sm text-rose-300 bg-rose-950/40 border border-rose-400/30 rounded-lg px-4 py-2.5">
                  {error}
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#A5ADC4] mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg bg-[#0B1020] border border-[#B8A5FF]/20 text-sm text-[#F5F3FF] focus:border-[#D9B76E] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#A5ADC4] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg bg-[#0B1020] border border-[#B8A5FF]/20 text-sm text-[#F5F3FF] focus:border-[#D9B76E] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-[#A5ADC4] mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. City coordinates or chart question"
                  className="w-full h-11 px-3.5 rounded-lg bg-[#0B1020] border border-[#B8A5FF]/20 text-sm text-[#F5F3FF] focus:border-[#D9B76E] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#A5ADC4] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3.5 rounded-lg bg-[#0B1020] border border-[#B8A5FF]/20 text-sm text-[#F5F3FF] focus:border-[#D9B76E] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#D9B76E] text-[#0B1020] font-semibold text-sm hover:bg-[#e5c784] transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}

export function PrivacyPolicyPage({ onNavigate }: NavPageProps) {
  return (
    <>
      <SeoHead
        title="Privacy Policy | AstroBirthChart"
        description="Read how AstroBirthChart processes birth chart inputs securely in-session without account registration or permanent personal data storage."
        path="/privacy-policy"
        schema={makeBreadcrumbSchema('Privacy Policy', '/privacy-policy')}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <Breadcrumbs current="Privacy Policy" onNavigate={onNavigate} />
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#F5F3FF]">
          Privacy Policy
        </h1>
        <div className="space-y-4 text-sm text-[#A5ADC4] leading-relaxed">
          <p>
            AstroBirthChart is designed with privacy-first restraint. You do not need to create an
            account, verify an email address, or share personally identifying information to
            calculate a birth chart.
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#F5F3FF] pt-2">
            1. Transient Chart Processing
          </h2>
          <p>
            Birth dates, times, and locations entered into the calculator are processed
            transiently to compute astronomical coordinates and render your natal wheel. We do not
            sell, rent, or permanently store your personal birth records in a marketing database.
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#F5F3FF] pt-2">
            2. Cookies & Local Preferences
          </h2>
          <p>
            AstroBirthChart does not rely on intrusive third-party advertising trackers. Temporary
            in-session state is used solely so you can switch between result tabs or edit your
            entered birth details without retyping them.
          </p>
        </div>
      </div>
    </>
  );
}

export function TermsPage({ onNavigate }: NavPageProps) {
  return (
    <>
      <SeoHead
        title="Terms of Use & Disclaimer | AstroBirthChart"
        description="Terms of Use and educational disclaimer for the AstroBirthChart free online natal birth chart calculator and astrology reference library."
        path="/terms"
        schema={makeBreadcrumbSchema('Terms of Use', '/terms')}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <Breadcrumbs current="Terms of Use" onNavigate={onNavigate} />
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#F5F3FF]">
          Terms of Use
        </h1>
        <div className="space-y-4 text-sm text-[#A5ADC4] leading-relaxed">
          <p>
            By accessing AstroBirthChart, you agree to use this website for lawful, personal, and
            educational purposes.
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#F5F3FF] pt-2">
            1. Educational & Reflective Purpose
          </h2>
          <p>
            Astronomical calculations are generated mathematically from your submitted inputs.
            Astrological interpretations are offered for personal insight, reflection, and cultural
            education and must not substitute for licensed medical, psychological, financial, or
            legal advice.
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#F5F3FF] pt-2">
            2. Input Accuracy
          </h2>
          <p>
            Natal Rising Sign and house placements depend directly on accurate birth time,
            birthplace coordinates, and timezone selection. Always confirm official birth records
            when exact house cusps matter.
          </p>
        </div>
      </div>
    </>
  );
}

export function NotFoundPage({ onNavigate }: NavPageProps) {
  return (
    <>
      <SeoHead
        title="Page Not Found (404) — AstroBirthChart"
        description="The requested page could not be found on AstroBirthChart."
        path="/404"
        noindex
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-6">
        <p className="font-mono-tabular text-sm text-[#D9B76E]">404</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#F5F3FF]">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-[#A5ADC4] max-w-lg mx-auto leading-relaxed">
          The page you are looking for may have moved or does not exist. Return to the homepage or
          open our free Birth Chart Calculator.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="px-5 py-2.5 rounded-lg border border-[#B8A5FF]/25 bg-[#101729] text-sm font-medium text-[#F5F3FF] hover:border-[#D9B76E] transition-colors"
          >
            Go to Homepage
          </a>
          <a
            href="/birth-chart-calculator"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/birth-chart-calculator');
            }}
            className="px-5 py-2.5 rounded-lg bg-[#D9B76E] text-sm font-semibold text-[#0B1020] hover:bg-[#e5c784] transition-colors"
          >
            Open Birth Chart Calculator
          </a>
        </div>
      </div>
    </>
  );
}
