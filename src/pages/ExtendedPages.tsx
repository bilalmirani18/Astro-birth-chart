import { ArrowLeft, ArrowRight, Compass, Moon, Sparkles, Sun } from 'lucide-react';
import { AppRoute } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import {
  GUIDE_PAGES,
  GuideRoute,
  ZODIAC_DETAIL_PAGES,
  ZodiacSlug,
} from '../data/extendedPagesData';

interface ZodiacSignDetailPageProps {
  slug: ZodiacSlug;
  onNavigate: (path: AppRoute) => void;
}

export function ZodiacSignDetailPage({ slug, onNavigate }: ZodiacSignDetailPageProps) {
  const index = ZODIAC_DETAIL_PAGES.findIndex((s) => s.slug === slug);
  const sign = ZODIAC_DETAIL_PAGES[index >= 0 ? index : 0];
  const prevSign =
    ZODIAC_DETAIL_PAGES[(index - 1 + ZODIAC_DETAIL_PAGES.length) % ZODIAC_DETAIL_PAGES.length];
  const nextSign = ZODIAC_DETAIL_PAGES[(index + 1) % ZODIAC_DETAIL_PAGES.length];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/` },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Zodiac Signs',
        item: `${window.location.origin}/zodiac-signs`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: sign.name,
        item: `${window.location.origin}${sign.route}`,
      },
    ],
  };

  return (
    <>
      <SeoHead
        title={sign.seoTitle}
        description={sign.seoDescription}
        path={sign.route}
        schema={schema}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#A5ADC4] flex flex-wrap items-center gap-2">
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
            href="/zodiac-signs"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/zodiac-signs');
            }}
            className="hover:text-[#D9B76E] transition-colors"
          >
            Zodiac Signs
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#F5F3FF]">{sign.name}</span>
        </nav>

        {/* Hero Header */}
        <header className="rounded-2xl border border-[#B8A5FF]/18 bg-[#171F35] p-7 sm:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2.5">
              <p className="text-xs font-medium text-[#D9B76E]">
                {sign.dates} · {sign.archetype}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#F5F3FF]">
                <span className="text-[#D9B76E] mr-2.5">{sign.glyph}</span>
                {sign.name} Zodiac Sign
              </h1>
              <p className="text-sm sm:text-base text-[#A5ADC4] leading-relaxed max-w-2xl">
                {sign.summary}
              </p>
            </div>
            <a
              href="/birth-chart-calculator"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/birth-chart-calculator');
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#D9B76E] text-[#0B1020] font-semibold text-sm hover:bg-[#e5c784] transition-colors whitespace-nowrap shrink-0 self-start"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Check {sign.name} in Your Chart</span>
            </a>
          </div>

          {/* Astrological Metadata Strip */}
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-[#B8A5FF]/14 text-xs">
            <div>
              <dt className="text-[#A5ADC4]">Element</dt>
              <dd className="text-[#F5F3FF] font-semibold mt-0.5">{sign.element}</dd>
            </div>
            <div>
              <dt className="text-[#A5ADC4]">Modality</dt>
              <dd className="text-[#F5F3FF] font-semibold mt-0.5">{sign.modality}</dd>
            </div>
            <div>
              <dt className="text-[#A5ADC4]">Ruling Planet</dt>
              <dd className="text-[#D9B76E] font-semibold mt-0.5">{sign.ruler}</dd>
            </div>
            <div>
              <dt className="text-[#A5ADC4]">Natural House</dt>
              <dd className="text-[#B8A5FF] font-semibold mt-0.5">{sign.naturalHouse}</dd>
            </div>
          </dl>
        </header>

        {/* Big Three Placements in This Sign */}
        <section className="space-y-4">
          <h2 className="font-display text-3xl font-semibold text-[#F5F3FF]">
            {sign.name} Across Your Big Three
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <article className="rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#D9B76E] text-xs font-medium">
                <Sun className="w-4 h-4" />
                <span>Solar Expression</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#F5F3FF]">
                Sun in {sign.name}
              </h3>
              <p className="text-sm text-[#A5ADC4] leading-relaxed">{sign.sunInSign}</p>
            </article>

            <article className="rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#B8A5FF] text-xs font-medium">
                <Moon className="w-4 h-4" />
                <span>Emotional World</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#F5F3FF]">
                Moon in {sign.name}
              </h3>
              <p className="text-sm text-[#A5ADC4] leading-relaxed">{sign.moonInSign}</p>
            </article>

            <article className="rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#D9B76E] text-xs font-medium">
                <Compass className="w-4 h-4" />
                <span>Ascendant Lens</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#F5F3FF]">
                {sign.name} Rising
              </h3>
              <p className="text-sm text-[#A5ADC4] leading-relaxed">{sign.risingInSign}</p>
            </article>
          </div>
        </section>

        {/* Strengths, Challenges, Love & Career */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#D9B76E]">
              Core Strengths &amp; Growth Edges
            </h2>
            <p className="text-xs text-[#F5F3FF]">
              <strong className="text-[#B8A5FF]">Keywords:</strong> {sign.keywords.join(' · ')}
            </p>
            <div className="space-y-3 text-sm">
              <div>
                <h3 className="font-sans text-xs font-semibold text-[#F5F3FF] mb-1.5">Strengths</h3>
                <ul className="list-disc pl-4 space-y-1 text-[#A5ADC4]">
                  {sign.strengths.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div className="pt-2 border-t border-[#B8A5FF]/12">
                <h3 className="font-sans text-xs font-semibold text-[#F5F3FF] mb-1.5">Challenges</h3>
                <ul className="list-disc pl-4 space-y-1 text-[#A5ADC4]">
                  {sign.challenges.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#B8A5FF]">
              Love, Compatibility &amp; Vocation
            </h2>
            <div className="space-y-3 text-sm text-[#A5ADC4] leading-relaxed">
              <div>
                <h3 className="font-sans text-xs font-semibold text-[#F5F3FF] mb-1">
                  Relationships &amp; Compatibility
                </h3>
                <p>{sign.loveAndRelationships}</p>
              </div>
              <div className="pt-3 border-t border-[#B8A5FF]/12">
                <h3 className="font-sans text-xs font-semibold text-[#F5F3FF] mb-1">
                  Career &amp; Creative Expression
                </h3>
                <p>{sign.careerAndVocation}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Browse All 12 Signs + Prev/Next */}
        <section className="rounded-2xl border border-[#B8A5FF]/15 bg-[#101729] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a
              href={prevSign.route}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(prevSign.route);
              }}
              className="inline-flex items-center gap-2 text-sm text-[#A5ADC4] hover:text-[#D9B76E] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>
                {prevSign.glyph} {prevSign.name}
              </span>
            </a>
            <a
              href="/zodiac-signs"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/zodiac-signs');
              }}
              className="text-xs font-medium text-[#B8A5FF] hover:text-[#D9B76E] transition-colors"
            >
              View All 12 Zodiac Signs
            </a>
            <a
              href={nextSign.route}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(nextSign.route);
              }}
              className="inline-flex items-center gap-2 text-sm text-[#A5ADC4] hover:text-[#D9B76E] transition-colors"
            >
              <span>
                {nextSign.name} {nextSign.glyph}
              </span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-4 border-t border-[#B8A5FF]/12">
            {ZODIAC_DETAIL_PAGES.map((item) => (
              <a
                key={item.slug}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route);
                }}
                className={`px-2.5 py-2 rounded-lg text-xs text-center border transition-colors ${
                  item.slug === sign.slug
                    ? 'border-[#D9B76E] bg-[#171F35] text-[#D9B76E] font-semibold'
                    : 'border-[#B8A5FF]/12 text-[#A5ADC4] hover:text-[#F5F3FF] hover:border-[#B8A5FF]/35'
                }`}
              >
                {item.glyph} {item.name}
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

interface AstrologyGuideDetailPageProps {
  route: GuideRoute;
  onNavigate: (path: AppRoute) => void;
}

export function AstrologyGuideDetailPage({ route, onNavigate }: AstrologyGuideDetailPageProps) {
  const guide = GUIDE_PAGES.find((g) => g.route === route) ?? GUIDE_PAGES[0];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.heroTitle,
    description: guide.seoDescription,
    mainEntityOfPage: `${window.location.origin}${guide.route}`,
    publisher: {
      '@type': 'Organization',
      name: 'AstroBirthChart',
    },
  };

  return (
    <>
      <SeoHead
        title={guide.seoTitle}
        description={guide.seoDescription}
        path={guide.route}
        schema={schema}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-9">
        <nav aria-label="Breadcrumb" className="text-xs text-[#A5ADC4] flex items-center gap-2">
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
          <span className="text-[#F5F3FF]">{guide.shortTitle}</span>
        </nav>

        <header className="space-y-3">
          <p className="text-xs font-medium text-[#D9B76E]">
            {guide.category} · {guide.readingTime}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#F5F3FF]">
            {guide.heroTitle}
          </h1>
          <p className="text-sm sm:text-base text-[#A5ADC4] leading-relaxed max-w-2xl">
            {guide.heroSubtitle}
          </p>
        </header>

        <div className="space-y-6">
          {guide.sections.map((section) => (
            <section
              key={section.heading}
              className="rounded-2xl border border-[#B8A5FF]/15 bg-[#171F35] p-6 sm:p-7 space-y-4"
            >
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F3FF]">
                {section.heading}
              </h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="text-sm sm:text-base text-[#A5ADC4] leading-relaxed">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc pl-5 space-y-2 text-sm text-[#F5F3FF]/90">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {section.table && (
                <div className="overflow-x-auto pt-1">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-[#B8A5FF]/20 text-[#D9B76E]">
                        {section.table.headers.map((h) => (
                          <th key={h} className="py-2.5 pr-4 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#B8A5FF]/12 text-[#A5ADC4]">
                      {section.table.rows.map((row, idx) => (
                        <tr key={idx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-2.5 pr-4 ${cIdx === 0 ? 'font-semibold text-[#F5F3FF]' : ''}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Key Takeaways + CTA */}
        <section className="rounded-2xl border border-[#D9B76E]/30 bg-[#101729] p-6 sm:p-7 space-y-5">
          <div className="space-y-2.5">
            <h2 className="font-display text-2xl font-semibold text-[#D9B76E]">Key Takeaways</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#F5F3FF]/90">
              {guide.keyTakeaways.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#B8A5FF]/15 flex flex-wrap items-center justify-between gap-4">
            <a
              href="/birth-chart-calculator"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/birth-chart-calculator');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D9B76E] text-[#0B1020] font-semibold text-sm hover:bg-[#e5c784] transition-colors whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{guide.ctaLabel}</span>
            </a>

            <div className="flex flex-wrap gap-3 text-xs">
              {guide.relatedRoutes.map((rel) => (
                <a
                  key={rel.route}
                  href={rel.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(rel.route as AppRoute);
                  }}
                  className="text-[#B8A5FF] hover:text-[#D9B76E] transition-colors"
                >
                  {rel.label} →
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* All Deep-Dive Guides Directory */}
        <section className="space-y-3 pt-2">
          <h2 className="font-display text-2xl font-semibold text-[#F5F3FF]">
            More Astrology Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {GUIDE_PAGES.map((g) => (
              <a
                key={g.route}
                href={g.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(g.route);
                }}
                className={`rounded-xl border p-3.5 text-xs transition-colors ${
                  g.route === guide.route
                    ? 'border-[#D9B76E] bg-[#171F35] text-[#D9B76E] font-semibold'
                    : 'border-[#B8A5FF]/15 bg-[#171F35]/60 text-[#A5ADC4] hover:text-[#F5F3FF] hover:border-[#B8A5FF]/40'
                }`}
              >
                <span className="block text-[11px] text-[#B8A5FF] mb-0.5">{g.category}</span>
                <span className="font-medium text-sm">{g.shortTitle}</span>
              </a>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
