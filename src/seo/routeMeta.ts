export interface RouteSeoEntry {
  path: string;
  title: string;
  description: string;
  priority: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  noindex?: boolean;
}

export const STATIC_ROUTE_SEO: RouteSeoEntry[] = [
  {
    path: '/',
    title: 'Free Birth Chart Calculator Online | AstroBirthChart',
    description:
      'Free online birth chart calculator using real astronomical positions. Find your Sun, Moon, and Rising signs, natal wheel, houses, and aspects instantly.',
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/birth-chart-calculator',
    title: 'Birth Chart Calculator — Accurate Natal Wheel & Report',
    description:
      'Free astrolabe birth chart calculator with Stellium check, Tropical & Vedic Sidereal (Tamil Rasi) modes, Lunar Nodes, Placidus houses, and plain-English readings.',
    priority: '0.95',
    changefreq: 'weekly',
  },
  {
    path: '/zodiac-signs',
    title: '12 Zodiac Signs Guide — Elements & Traits | AstroBirthChart',
    description:
      'Explore all 12 zodiac signs from Aries to Pisces, including symbols, elements, modalities, ruling planets, strengths, challenges, and compatibility.',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/planetary-placements',
    title: 'Planets in Astrology — Natal Placements | AstroBirthChart',
    description:
      'Understand all 10 major planets in your birth chart from Sun to Pluto, including retrograde cycles, core themes, and zodiac rulerships.',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/astrology-houses',
    title: 'The 12 Astrology Houses Explained | AstroBirthChart',
    description:
      'Learn what each of the 12 houses represents in your birth chart, including Angular, Succedent, and Cadent houses plus Placidus vs. Whole Sign.',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    path: '/planetary-aspects',
    title: 'Astrology Aspects Guide — Trine & Square | AstroBirthChart',
    description:
      'Learn major natal chart aspects including conjunctions, sextiles, squares, trines, and oppositions, plus orb tolerances and aspect grid tips.',
    priority: '0.80',
    changefreq: 'monthly',
  },
  {
    path: '/about',
    title: 'About AstroBirthChart — Ephemeris & Calculation Method',
    description:
      'Learn how AstroBirthChart calculates planetary longitudes, Tropical and Sidereal zodiacs, Placidus houses, and birth chart aspects accurately.',
    priority: '0.60',
    changefreq: 'monthly',
  },
  {
    path: '/contact',
    title: 'Contact AstroBirthChart — Questions & Feedback',
    description:
      'Contact AstroBirthChart with feedback, birth city coordinate requests, or questions about our free online birth chart calculator.',
    priority: '0.50',
    changefreq: 'yearly',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | AstroBirthChart',
    description:
      'Read how AstroBirthChart processes birth chart inputs securely in-session without account registration or permanent personal data storage.',
    priority: '0.40',
    changefreq: 'yearly',
  },
  {
    path: '/terms',
    title: 'Terms of Use & Disclaimer | AstroBirthChart',
    description:
      'Terms of Use and educational disclaimer for the AstroBirthChart free online natal birth chart calculator and astrology reference library.',
    priority: '0.40',
    changefreq: 'yearly',
  },
];

export const ZODIAC_ROUTE_SEO: RouteSeoEntry[] = [
  {
    path: '/zodiac-signs/aries',
    title: 'Aries Zodiac Sign — Sun, Moon & Rising | AstroBirthChart',
    description:
      'Explore Aries in your birth chart: Sun, Moon, and Rising sign meanings, ruling planet Mars, traits, strengths, love style, and career instincts.',
    priority: '0.80',
    changefreq: 'monthly',
  },
  {
    path: '/zodiac-signs/taurus',
    title: 'Taurus Zodiac Sign — Sun, Moon & Rising | AstroBirthChart',
    description:
      'Explore Taurus in your birth chart: Sun, Moon, and Rising sign meanings, Venus rulership, personality traits, love, career, and grounded strengths.',
    priority: '0.80',
    changefreq: 'monthly',
  },
  {
    path: '/zodiac-signs/gemini',
    title: 'Gemini Zodiac Sign — Sun, Moon & Rising | AstroBirthChart',
    description:
      'Explore Gemini in your birth chart: Sun, Moon, and Rising sign meanings, Mercury rulership, communication style, relationships, and career strengths.',
    priority: '0.80',
    changefreq: 'monthly',
  },
  {
    path: '/zodiac-signs/cancer',
    title: 'Cancer Zodiac Sign — Sun, Moon & Rising | AstroBirthChart',
    description:
      'Explore Cancer in your birth chart: Sun, Moon, and Rising sign meanings, lunar instincts, nurturing strengths, relationships, and career calling.',
    priority: '0.80',
    changefreq: 'monthly',
  },
  {
    path: '/zodiac-signs/leo',
    title: 'Leo Zodiac Sign — Sun, Moon & Rising | AstroBirthChart',
    description:
      'Explore Leo in your birth chart: Sun, Moon, and Rising sign meanings, solar warmth, creative leadership, relationships, and career instincts.',
    priority: '0.80',
    changefreq: 'monthly',
  },
  {
    path: '/zodiac-signs/virgo',
    title: 'Virgo Zodiac Sign — Sun, Moon & Rising | AstroBirthChart',
    description:
      'Explore Virgo in your birth chart: Sun, Moon, and Rising sign meanings, Mercury craftsmanship, precision, relationships, and vocational strengths.',
    priority: '0.80',
    changefreq: 'monthly',
  },
  {
    path: '/zodiac-signs/libra',
    title: 'Libra Zodiac Sign — Sun, Moon & Rising | AstroBirthChart',
    description:
      'Explore Libra in your birth chart: Sun, Moon, and Rising sign meanings, Venus harmony, partnership instinct, diplomacy, and career balance.',
    priority: '0.80',
    changefreq: 'monthly',
  },
  {
    path: '/zodiac-signs/scorpio',
    title: 'Scorpio Zodiac Sign — Sun, Moon & Rising | AstroBirthChart',
    description:
      'Explore Scorpio in your birth chart: Sun, Moon, and Rising sign meanings, emotional depth, resilience, relationships, and investigative strengths.',
    priority: '0.80',
    changefreq: 'monthly',
  },
  {
    path: '/zodiac-signs/sagittarius',
    title: 'Sagittarius Zodiac Sign — Sun, Moon & Rising | AstroBirthChart',
    description:
      'Explore Sagittarius in your birth chart: Sun, Moon, and Rising sign meanings, Jupiter vision, optimism, travel instincts, and career horizons.',
    priority: '0.80',
    changefreq: 'monthly',
  },
  {
    path: '/zodiac-signs/capricorn',
    title: 'Capricorn Zodiac Sign — Sun, Moon & Rising | AstroBirthChart',
    description:
      'Explore Capricorn in your birth chart: Sun, Moon, and Rising sign meanings, Saturn mastery, long-range ambition, love loyalty, and leadership.',
    priority: '0.80',
    changefreq: 'monthly',
  },
  {
    path: '/zodiac-signs/aquarius',
    title: 'Aquarius Zodiac Sign — Sun, Moon & Rising | AstroBirthChart',
    description:
      'Explore Aquarius in your birth chart: Sun, Moon, and Rising sign meanings, original thinking, community vision, independence, and innovation.',
    priority: '0.80',
    changefreq: 'monthly',
  },
  {
    path: '/zodiac-signs/pisces',
    title: 'Pisces Zodiac Sign — Sun, Moon & Rising | AstroBirthChart',
    description:
      'Explore Pisces in your birth chart: Sun, Moon, and Rising sign meanings, empathy, artistic imagination, compassion, and spiritual depth.',
    priority: '0.80',
    changefreq: 'monthly',
  },
];

export const GUIDE_ROUTE_SEO: RouteSeoEntry[] = [
  {
    path: '/sun-moon-rising-signs',
    title: 'Sun, Moon & Rising Signs Explained | AstroBirthChart',
    description:
      'Learn how your Sun, Moon, and Rising signs interact in a birth chart—and how to calculate all three accurately from your birth date and time.',
    priority: '0.80',
    changefreq: 'monthly',
  },
  {
    path: '/rising-sign-guide',
    title: 'What Is a Rising Sign (Ascendant)? | AstroBirthChart',
    description:
      'Discover how your Ascendant is calculated, why exact birth time is essential, and how your Rising Sign sets your entire 12-house natal wheel.',
    priority: '0.80',
    changefreq: 'monthly',
  },
  {
    path: '/moon-sign-guide',
    title: 'Moon Sign Guide — Emotional Instincts | AstroBirthChart',
    description:
      'Understand your natal Moon sign, emotional reflexes, lunar phases, and why your Moon can feel very different from your Sun sign.',
    priority: '0.80',
    changefreq: 'monthly',
  },
  {
    path: '/tropical-vs-sidereal-astrology',
    title: 'Tropical vs. Sidereal Astrology | AstroBirthChart',
    description:
      'Compare Western Tropical astrology and Vedic Sidereal (Lahiri) astrology, including axial precession and why your zodiac signs may shift by ~24°.',
    priority: '0.80',
    changefreq: 'monthly',
  },
  {
    path: '/house-systems-guide',
    title: 'Placidus vs. Whole Sign Houses Guide | AstroBirthChart',
    description:
      'Compare Placidus, Whole Sign, and Equal House birth chart systems—and discover which house calculation best fits your astrology study.',
    priority: '0.80',
    changefreq: 'monthly',
  },
  {
    path: '/retrograde-planets',
    title: 'Retrograde Planets in Your Birth Chart | AstroBirthChart',
    description:
      'What does a natal retrograde planet (℞) mean? Explore Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune, and Pluto retrograde in a birth chart.',
    priority: '0.80',
    changefreq: 'monthly',
  },
  {
    path: '/elements-and-modalities',
    title: 'Elements & Modalities in Astrology | AstroBirthChart',
    description:
      'Decode Fire, Earth, Air, Water and Cardinal, Fixed, Mutable balances in your natal birth chart—including dominant element and missing sign traits.',
    priority: '0.80',
    changefreq: 'monthly',
  },
  {
    path: '/how-to-read-a-birth-chart',
    title: 'How to Read a Birth Chart Step by Step | AstroBirthChart',
    description:
      'A practical step-by-step guide to reading any astrology birth chart wheel: Big Three, planets in signs, 12 houses, chart ruler, and major aspects.',
    priority: '0.80',
    changefreq: 'monthly',
  },
];

export const TOOL_ROUTE_SEO: RouteSeoEntry[] = [
  {
    path: '/moon-sign-calculator',
    title: 'Moon Sign & Lunar Phase Calculator | AstroBirthChart',
    description:
      'Find your exact Moon sign, natal lunar phase, illumination percentage, and Vedic/Tamil Janma Rasi using astronomical calculations—even without birth time.',
    priority: '0.90',
    changefreq: 'weekly',
  },
  {
    path: '/rising-sign-calculator',
    title: 'Rising Sign (Ascendant) Calculator | AstroBirthChart',
    description:
      'Calculate your exact Rising Sign (Ascendant), Midheaven, Descendant, and Chart Ruler from your birth date, time, and city coordinates.',
    priority: '0.90',
    changefreq: 'weekly',
  },
  {
    path: '/synastry-compatibility',
    title: 'Birth Chart Compatibility & Synastry Calculator | AstroBirthChart',
    description:
      'Compare two birth charts side by side with our free synastry compatibility calculator. Compute real planetary aspects, orbs, and element chemistry.',
    priority: '0.90',
    changefreq: 'weekly',
  },
  {
    path: '/stellium-calculator',
    title: 'Stellium & Dominant Planet Calculator | AstroBirthChart',
    description:
      'Check if you have a stellium in your birth chart. Automatically detect 3+ planet sign or house stelliums alongside your dominant planets and chart shape.',
    priority: '0.88',
    changefreq: 'weekly',
  },
  {
    path: '/planetary-transits',
    title: 'Live Planetary Positions & Retrograde Tracker | AstroBirthChart',
    description:
      'Track today’s live planetary positions, zodiac degrees, retrograde planets, lunar phase, and major sky aspects for any date in Tropical or Sidereal time.',
    priority: '0.88',
    changefreq: 'weekly',
  },
];

export const ALL_INDEXABLE_ROUTES: RouteSeoEntry[] = [
  ...STATIC_ROUTE_SEO,
  ...TOOL_ROUTE_SEO,
  ...ZODIAC_ROUTE_SEO,
  ...GUIDE_ROUTE_SEO,
];

const ROUTE_MAP = new Map<string, RouteSeoEntry>(
  ALL_INDEXABLE_ROUTES.map((entry) => [entry.path, entry])
);

export function resolveRouteSeo(rawPathname: string): {
  statusCode: 200 | 404;
  seo: RouteSeoEntry;
  redirectTo?: string;
} {
  // Handle explicit .php -> clean URL redirect parity
  const noQuery = rawPathname.split('?')[0] || '/';
  if (noQuery === '/index.php' || noQuery === '/index') {
    return { statusCode: 200, seo: STATIC_ROUTE_SEO[0], redirectTo: '/' };
  }
  if (noQuery.endsWith('.php')) {
    const cleanPhp = noQuery.replace(/\.php$/, '');
    if (ROUTE_MAP.has(cleanPhp)) {
      return { statusCode: 200, seo: ROUTE_MAP.get(cleanPhp)!, redirectTo: cleanPhp };
    }
  }
  // Strip trailing slash on non-root paths
  if (noQuery.length > 1 && noQuery.endsWith('/')) {
    const stripped = noQuery.replace(/\/+$/, '');
    if (ROUTE_MAP.has(stripped)) {
      return { statusCode: 200, seo: ROUTE_MAP.get(stripped)!, redirectTo: stripped };
    }
  }

  const normalized = noQuery.replace(/\/+$/, '') || '/';
  if (normalized === '/results') {
    return {
      statusCode: 200,
      seo: {
        path: '/results',
        title: 'Birth Chart Calculation Results | AstroBirthChart',
        description:
          'Interactive natal birth chart calculation results with planetary positions, houses, and aspect interpretations.',
        priority: '0.0',
        changefreq: 'weekly',
        noindex: true,
      },
    };
  }

  const match = ROUTE_MAP.get(normalized);
  if (match) {
    return { statusCode: 200, seo: match };
  }

  return {
    statusCode: 404,
    seo: {
      path: '/404',
      title: 'Page Not Found (404) | AstroBirthChart',
      description: 'The requested page could not be found on AstroBirthChart.',
      priority: '0.0',
      changefreq: 'yearly',
      noindex: true,
    },
  };
}
