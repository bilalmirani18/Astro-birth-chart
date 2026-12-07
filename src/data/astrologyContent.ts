import { AspectTypeName, PlanetName, ZodiacSignName } from '../engine/astrology';

export interface ZodiacGuideEntry {
  name: ZodiacSignName;
  glyph: string;
  dates: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  modality: 'Cardinal' | 'Fixed' | 'Mutable';
  ruler: string;
  archetype: string;
  overview: string;
  traits: string[];
  strengths: string[];
  challenges: string[];
  compatibility: string;
}

export const ZODIAC_GUIDE: ZodiacGuideEntry[] = [
  {
    name: 'Aries',
    glyph: '♈',
    dates: 'March 21 – April 19',
    element: 'Fire',
    modality: 'Cardinal',
    ruler: 'Mars',
    archetype: 'The Pioneer & Initiator',
    overview:
      'As the first sign of the zodiac, Aries carries the raw spark of spring and new beginnings. Direct, courageous, and action-oriented, Aries meets life head-on and prefers learning through bold experience rather than prolonged hesitation.',
    traits: ['Courageous', 'Direct', 'Spontaneous', 'Competitive', 'Independent'],
    strengths: [
      'Decisive leadership in uncertain moments',
      'Infectious enthusiasm that rallies others to begin',
      'Honesty without hidden agendas',
    ],
    challenges: [
      'Impatience with slow, methodical processes',
      'Acting before weighing long-term consequences',
      'Restlessness once the initial excitement fades',
    ],
    compatibility:
      'Harmonizes naturally with fellow Fire signs (Leo, Sagittarius) and thrives on lively mental stimulation with Air signs (Gemini, Aquarius).',
  },
  {
    name: 'Taurus',
    glyph: '♉',
    dates: 'April 20 – May 20',
    element: 'Earth',
    modality: 'Fixed',
    ruler: 'Venus',
    archetype: 'The Builder & Steward',
    overview:
      'Taurus grounds the zodiac in sensory reality, patience, and enduring craft. Governed by Venus, Taurus appreciates beauty, tangible quality, and unhurried rhythms, turning promising ideas into reliable foundations.',
    traits: ['Steadfast', 'Sensory', 'Patient', 'Loyal', 'Resourceful'],
    strengths: [
      'Remarkable consistency and follow-through',
      'Calm presence under external pressure',
      'Deep appreciation for craft, nature, and comfort',
    ],
    challenges: [
      'Resistance to sudden or unplanned change',
      'Holding onto habits or commitments past their season',
      'Stubbornness during philosophical disagreements',
    ],
    compatibility:
      'Builds lasting trust with Earth signs (Virgo, Capricorn) and shares gentle emotional depth with Water signs (Cancer, Pisces).',
  },
  {
    name: 'Gemini',
    glyph: '♊',
    dates: 'May 21 – June 20',
    element: 'Air',
    modality: 'Mutable',
    ruler: 'Mercury',
    archetype: 'The Messenger & Connector',
    overview:
      'Gemini is the curious mind of the zodiac, endlessly collecting perspectives, stories, and patterns. Ruled by Mercury, this Air sign bridges different people and disciplines through nimble wit and adaptable dialogue.',
    traits: ['Curious', 'Articulate', 'Adaptable', 'Playful', 'Observant'],
    strengths: [
      'Rapid synthesis of complex ideas and news',
      'Social ease across wildly different circles',
      'Mental agility that finds creative workarounds',
    ],
    challenges: [
      'Scattered attention across too many parallel projects',
      'Over-intellectualizing feelings instead of sitting with them',
      'Nervous restlessness when routines feel repetitive',
    ],
    compatibility:
      'Connects effortlessly with Air signs (Libra, Aquarius) and sparks playful adventure alongside Fire signs (Aries, Leo).',
  },
  {
    name: 'Cancer',
    glyph: '♋',
    dates: 'June 21 – July 22',
    element: 'Water',
    modality: 'Cardinal',
    ruler: 'Moon',
    archetype: 'The Nurturer & Protector',
    overview:
      'Ruled by the ever-changing Moon, Cancer understands the invisible currents of memory, belonging, and emotional safety. Beneath a protective shell lies fierce devotion to home, chosen family, and meaningful heritage.',
    traits: ['Intuitive', 'Protective', 'Empathetic', 'Tenacious', 'Sentimental'],
    strengths: [
      'Uncanny emotional intelligence and attunement',
      'Creating warm, restorative spaces for others',
      'Quiet persistence toward long-term personal goals',
    ],
    challenges: [
      'Retreating inward rather than voicing hurt directly',
      'Absorbing the moods of everyone in the room',
      'Difficulty letting go of past slights',
    ],
    compatibility:
      'Resonates deeply with Water signs (Scorpio, Pisces) and finds grounding reassurance with Earth signs (Taurus, Virgo).',
  },
  {
    name: 'Leo',
    glyph: '♌',
    dates: 'July 23 – August 22',
    element: 'Fire',
    modality: 'Fixed',
    ruler: 'Sun',
    archetype: 'The Creator & Sovereign',
    overview:
      'Guided by the radiant Sun, Leo brings warmth, generosity, and creative self-expression into every room. Leo thrives when living wholeheartedly, inspiring others by daring to be seen with sincerity and pride.',
    traits: ['Warmhearted', 'Creative', 'Generous', 'Dignified', 'Expressive'],
    strengths: [
      'Natural charisma and encouraging leadership',
      'Fierce loyalty and protective warmth toward loved ones',
      'Courageous creative vision and theatrical flair',
    ],
    challenges: [
      'Sensitivity to feeling overlooked or unappreciated',
      'Pride that resists admitting missteps early',
      'Dramatizing ordinary interpersonal friction',
    ],
    compatibility:
      'Matches vibrancy with Fire signs (Aries, Sagittarius) and enjoys magnetic partnership with Air signs (Gemini, Libra).',
  },
  {
    name: 'Virgo',
    glyph: '♍',
    dates: 'August 23 – September 22',
    element: 'Earth',
    modality: 'Mutable',
    ruler: 'Mercury',
    archetype: 'The Analyst & Craftsperson',
    overview:
      'Virgo refines raw potential into practical excellence. Through careful observation, discernment, and genuine acts of service, Virgo notices the subtle details others miss and quietly keeps systems healthy and coherent.',
    traits: ['Discerning', 'Helpful', 'Analytical', 'Methodical', 'Modest'],
    strengths: [
      'Sharp problem-solving and editorial precision',
      'Reliable stewardship of daily routines and health',
      'Showing love through thoughtful, practical support',
    ],
    challenges: [
      'Self-criticism disguised as high standards',
      'Over-analyzing imperfections that nobody else notices',
      'Difficulty resting while tasks remain unfinished',
    ],
    compatibility:
      'Pairs smoothly with Earth signs (Taurus, Capricorn) and appreciates gentle emotional balance from Water signs (Cancer, Scorpio).',
  },
  {
    name: 'Libra',
    glyph: '♎',
    dates: 'September 23 – October 22',
    element: 'Air',
    modality: 'Cardinal',
    ruler: 'Venus',
    archetype: 'The Diplomat & Aesthete',
    overview:
      'Libra seeks harmony, proportion, and fairness in both art and human relationships. Ruled by Venus through an Air lens, Libra weighs every angle of a story to foster mutual understanding and grace.',
    traits: ['Diplomatic', 'Charming', 'Fair-minded', 'Aesthetic', 'Collaborative'],
    strengths: [
      'Seeing nuance across opposing viewpoints',
      'Refined eye for design, symmetry, and atmosphere',
      'Building bridges where conflict once stalled progress',
    ],
    challenges: [
      'Indecision when every option carries trade-offs',
      'Smoothing over tension at the expense of personal needs',
      'Dependence on external validation for peace of mind',
    ],
    compatibility:
      'Flourishes with Air signs (Gemini, Aquarius) and balances Fire signs (Leo, Sagittarius) with social poise.',
  },
  {
    name: 'Scorpio',
    glyph: '♏',
    dates: 'October 23 – November 21',
    element: 'Water',
    modality: 'Fixed',
    ruler: 'Pluto & Mars',
    archetype: 'The Alchemist & Investigator',
    overview:
      'Scorpio looks past surface pleasantries to uncover what is authentic, hidden, and transformative. Deeply perceptive and emotionally resilient, Scorpio is unafraid of life’s thresholds, endings, and renewals.',
    traits: ['Perceptive', 'Intense', 'Magnetic', 'Resilient', 'Private'],
    strengths: [
      'Unwavering focus and investigative depth',
      'Courage in crisis and emotional honesty',
      'Transformative loyalty once genuine trust is earned',
    ],
    challenges: [
      'Guardedness that tests others before opening up',
      'All-or-nothing attachment to outcomes or grudges',
      'Suspicion when intentions feel ambiguous',
    ],
    compatibility:
      'Shares profound unspoken chemistry with Water signs (Cancer, Pisces) and builds steady power with Earth signs (Virgo, Capricorn).',
  },
  {
    name: 'Sagittarius',
    glyph: '♐',
    dates: 'November 22 – December 21',
    element: 'Fire',
    modality: 'Mutable',
    ruler: 'Jupiter',
    archetype: 'The Explorer & Philosopher',
    overview:
      'Guided by expansive Jupiter, Sagittarius searches for meaning across horizons—through travel, scholarship, humor, and big-picture inquiry. Optimistic and candid, this Fire sign refuses to live inside narrow boxes.',
    traits: ['Philosophical', 'Adventurous', 'Candid', 'Optimistic', 'Independent'],
    strengths: [
      'Broad perspective that lifts spirits in tough times',
      'Hunger for wisdom, culture, and firsthand discovery',
      'Refreshing candor and contagious humor',
    ],
    challenges: [
      'Blunt delivery that overlooks delicate timing',
      'Overcommitting to grand visions while neglecting logistics',
      'Chafing against micromanagement or rigid routines',
    ],
    compatibility:
      'Travels far with Fire signs (Aries, Leo) and exchanges lively ideas with Air signs (Libra, Aquarius).',
  },
  {
    name: 'Capricorn',
    glyph: '♑',
    dates: 'December 22 – January 19',
    element: 'Earth',
    modality: 'Cardinal',
    ruler: 'Saturn',
    archetype: 'The Architect & Strategist',
    overview:
      'Capricorn respects time, craft, and earned mastery. Ruled by Saturn, Capricorn climbs steadily toward enduring goals, balancing quiet dry humor with a strong sense of responsibility and structural integrity.',
    traits: ['Disciplined', 'Strategic', 'Composed', 'Ambitious', 'Dependable'],
    strengths: [
      'Long-range planning and steady execution',
      'Self-reliance and calm authority under pressure',
      'Turning obstacles into durable stepping stones',
    ],
    challenges: [
      'Equating personal worth strictly with productivity',
      'Guarding vulnerability behind stoic composure',
      'Pessimism when progress moves slower than expected',
    ],
    compatibility:
      'Forms pragmatic alliances with Earth signs (Taurus, Virgo) and deepens quietly alongside Water signs (Scorpio, Pisces).',
  },
  {
    name: 'Aquarius',
    glyph: '♒',
    dates: 'January 20 – February 18',
    element: 'Air',
    modality: 'Fixed',
    ruler: 'Uranus & Saturn',
    archetype: 'The Innovator & Humanitarian',
    overview:
      'Aquarius observes society from a wide-angle vantage point, questioning outdated conventions in favor of future-minded ideals. Independent yet community-oriented, Aquarius prizes originality, friendship, and intellectual integrity.',
    traits: ['Original', 'Independent', 'Humanitarian', 'Inventive', 'Objective'],
    strengths: [
      'Visionary pattern recognition ahead of the curve',
      'Unprejudiced openness to unconventional people and ideas',
      'Steadfast fidelity to personal ethics and causes',
    ],
    challenges: [
      'Emotional detachment when intimacy gets messy',
      'Contrarian stubbornness simply to resist conformity',
      'Living more in future theories than present feelings',
    ],
    compatibility:
      'Clicks intellectually with Air signs (Gemini, Libra) and fuels bold reform alongside Fire signs (Aries, Sagittarius).',
  },
  {
    name: 'Pisces',
    glyph: '♓',
    dates: 'February 19 – March 20',
    element: 'Water',
    modality: 'Mutable',
    ruler: 'Neptune & Jupiter',
    archetype: 'The Mystic & Poet',
    overview:
      'As the final sign of the zodiac, Pisces dissolves rigid boundaries to tap into empathy, imagination, and symbolic resonance. Sensitive to nuance and unspoken beauty, Pisces translates subtle feelings into art, compassion, and intuition.',
    traits: ['Compassionate', 'Imaginative', 'Intuitive', 'Gentle', 'Receptive'],
    strengths: [
      'Boundless empathy and non-judgmental warmth',
      'Poetic, musical, and visual creativity',
      'Fluid adaptability when rigid plans dissolve',
    ],
    challenges: [
      'Porous boundaries that lead to emotional exhaustion',
      'Escapism or postponing hard practical decisions',
      'Idealizing people before seeing them clearly',
    ],
    compatibility:
      'Flows intuitively with Water signs (Cancer, Scorpio) and finds gentle anchoring with Earth signs (Taurus, Capricorn).',
  },
];

export interface PlanetGuideEntry {
  name: PlanetName;
  glyph: string;
  title: string;
  cycle: string;
  rules: string;
  domain: string;
  meaning: string;
  retrogradeMeaning: string;
}

export const PLANETS_GUIDE: PlanetGuideEntry[] = [
  {
    name: 'Sun',
    glyph: '☉',
    title: 'Core Identity & Vitality',
    cycle: '~365.25 days (1 sign/month)',
    rules: 'Leo',
    domain: 'Purpose, ego, creative life force, conscious direction',
    meaning:
      'The Sun sits at the center of your natal chart as the organizing principle of vitality and selfhood. Its zodiac sign and house describe how you express your core essence, what fuels your confidence, and the central life story you are growing into.',
    retrogradeMeaning: 'The Sun is never retrograde from Earth’s geocentric perspective.',
  },
  {
    name: 'Moon',
    glyph: '☽',
    title: 'Emotional World & Instincts',
    cycle: '~27.3 days (~2.3 days/sign)',
    rules: 'Cancer',
    domain: 'Feelings, memory, comfort needs, subconscious habits',
    meaning:
      'The Moon reflects your private inner life—how you process feelings, soothe stress, remember childhood atmospheres, and respond instinctively before thinking. While the Sun shines outward, the Moon reveals what you genuinely need to feel safe.',
    retrogradeMeaning: 'The Moon is never retrograde from Earth’s geocentric perspective.',
  },
  {
    name: 'Mercury',
    glyph: '☿',
    title: 'Mind, Speech & Perception',
    cycle: '~88 days (within 28° of Sun)',
    rules: 'Gemini & Virgo',
    domain: 'Communication, learning style, logic, daily exchanges',
    meaning:
      'Mercury governs how information enters and leaves your mind: the cadence of your speech, your curiosity, how you solve problems, and the mental habits you rely on every day.',
    retrogradeMeaning:
      'Natal Mercury retrograde points to a reflective, nonlinear thinker who edits internally before speaking and often spots details others rush past.',
  },
  {
    name: 'Venus',
    glyph: '♀',
    title: 'Love, Aesthetics & Values',
    cycle: '~225 days (within 48° of Sun)',
    rules: 'Taurus & Libra',
    domain: 'Affection, harmony, pleasure, art, personal values',
    meaning:
      'Venus describes what draws you in and what you cherish. It shapes your romantic language, artistic sensibility, approach to money and comfort, and how you create grace in relationships.',
    retrogradeMeaning:
      'Natal Venus retrograde often marks an unconventional, deeply private approach to affection and an independent aesthetic compass.',
  },
  {
    name: 'Mars',
    glyph: '♂',
    title: 'Drive, Courage & Desire',
    cycle: '~687 days (~6–8 weeks/sign)',
    rules: 'Aries (traditionally Scorpio)',
    domain: 'Action, ambition, boundaries, anger, physical energy',
    meaning:
      'Mars is your engine of initiative. Its placement reveals how you pursue goals, assert boundaries, channel frustration, and mobilize energy when something matters enough to fight for.',
    retrogradeMeaning:
      'Natal Mars retrograde tends to channel drive inward first—favoring strategic patience, endurance, and deliberate timing over impulsive confrontation.',
  },
  {
    name: 'Jupiter',
    glyph: '♃',
    title: 'Growth, Wisdom & Horizon',
    cycle: '~11.86 years (~1 year/sign)',
    rules: 'Sagittarius (traditionally Pisces)',
    domain: 'Expansion, philosophy, generosity, opportunity, faith',
    meaning:
      'Jupiter magnifies whatever it touches in a chart. It indicates where you naturally seek meaning, cultivate optimism, teach or travel, and experience good fortune through generosity of spirit.',
    retrogradeMeaning:
      'Natal Jupiter retrograde turns growth inward, cultivating self-authored philosophy and quiet inner conviction rather than chasing external applause.',
  },
  {
    name: 'Saturn',
    glyph: '♄',
    title: 'Structure, Mastery & Time',
    cycle: '~29.46 years (~2.5 years/sign)',
    rules: 'Capricorn (traditionally Aquarius)',
    domain: 'Discipline, responsibility, limits, resilience, legacy',
    meaning:
      'Saturn marks where life asks for patience, accountability, and durable craft. Though Saturn’s lessons feel demanding early on, its placement becomes a pillar of earned authority and wisdom over time.',
    retrogradeMeaning:
      'Natal Saturn retrograde suggests strong internal standards and self-discipline that mature through personal trial rather than external authority.',
  },
  {
    name: 'Uranus',
    glyph: '♅',
    title: 'Originality & Awakening',
    cycle: '~84 years (~7 years/sign)',
    rules: 'Aquarius',
    domain: 'Innovation, freedom, sudden insight, breaking patterns',
    meaning:
      'As an outer generational planet, Uranus colors an entire era’s appetite for reform, while its house and aspects pinpoint where you insist on autonomy, inventiveness, and fresh breakthroughs.',
    retrogradeMeaning:
      'Natal Uranus retrograde internalizes nonconformity, sparking quiet revolutions in private thought and personal lifestyle.',
  },
  {
    name: 'Neptune',
    glyph: '♆',
    title: 'Imagination & Transcendence',
    cycle: '~164.8 years (~14 years/sign)',
    rules: 'Pisces',
    domain: 'Dreams, mysticism, compassion, illusion, artistry',
    meaning:
      'Neptune softens sharp edges and opens the doorway to poetry, empathy, and spiritual longing. Its house and aspects show where you dream vividly—and where clear boundaries help keep idealism grounded.',
    retrogradeMeaning:
      'Natal Neptune retrograde heightens vivid inner imagery, intuition, and private spiritual sensitivity.',
  },
  {
    name: 'Pluto',
    glyph: '♇',
    title: 'Transformation & Depth',
    cycle: '~248 years (12–30 years/sign)',
    rules: 'Scorpio',
    domain: 'Renewal, psychological truth, power, metamorphosis',
    meaning:
      'Pluto governs deep structural transformation—shedding outgrown skins and uncovering buried resilience. By house and aspect, Pluto shows where life invites fearless honesty and regeneration.',
    retrogradeMeaning:
      'Natal Pluto retrograde deepens psychological introspection and quiet personal metamorphosis away from public view.',
  },
];

export interface HouseGuideEntry {
  number: number;
  title: string;
  naturalSign: ZodiacSignName;
  hemisphere: string;
  meaning: string;
  lifeAreas: string[];
  exampleInfluence: string;
}

export const HOUSES_GUIDE: HouseGuideEntry[] = [
  {
    number: 1,
    title: 'House of Self & Appearance',
    naturalSign: 'Aries',
    hemisphere: 'Lower / Eastern (Ascendant)',
    meaning:
      'Begins at the exact Ascendant (Rising Sign). Represents your physical presence, first impressions, temperament, and the lens through which you meet new experiences.',
    lifeAreas: ['Identity & demeanor', 'Vitality & body', 'First impressions', 'New beginnings'],
    exampleInfluence: 'Planets here color your immediate aura and how people experience you within moments of meeting.',
  },
  {
    number: 2,
    title: 'House of Resources & Value',
    naturalSign: 'Taurus',
    hemisphere: 'Lower / Eastern',
    meaning:
      'Governs personal finances, earned income, tangible possessions, and the deeper sense of self-worth that shapes what you build and keep.',
    lifeAreas: ['Personal income', 'Material security', 'Talents & skills', 'Self-worth'],
    exampleInfluence: 'Jupiter here expands financial optimism; Saturn encourages patient, long-term stewardship.',
  },
  {
    number: 3,
    title: 'House of Mind & Immediate Environment',
    naturalSign: 'Gemini',
    hemisphere: 'Lower / Eastern',
    meaning:
      'Describes everyday communication, early schooling, siblings, neighbors, short journeys, and how you organize daily information.',
    lifeAreas: ['Writing & speech', 'Siblings & peers', 'Short trips', 'Curiosity & study'],
    exampleInfluence: 'Mercury here thrives on lively conversation, reading, and constant mental exchange.',
  },
  {
    number: 4,
    title: 'House of Home & Roots',
    naturalSign: 'Cancer',
    hemisphere: 'Lower / Nadir (Imum Coeli)',
    meaning:
      'Anchored at the Imum Coeli (IC), the deepest point of the chart. Reflects family roots, childhood atmosphere, private sanctuary, and ancestral memory.',
    lifeAreas: ['Home & real estate', 'Family heritage', 'Inner foundation', 'Private life'],
    exampleInfluence: 'The Moon here ties emotional equilibrium closely to creating a warm, peaceful home.',
  },
  {
    number: 5,
    title: 'House of Creativity & Joy',
    naturalSign: 'Leo',
    hemisphere: 'Lower / Western',
    meaning:
      'Celebrates self-expression, romance, artistic play, hobbies, speculation, and children—everything you create for the sheer joy of being alive.',
    lifeAreas: ['Creative projects', 'Romance & courtship', 'Play & leisure', 'Children'],
    exampleInfluence: 'Venus here brings artistic charm and warmth to romantic and creative pursuits.',
  },
  {
    number: 6,
    title: 'House of Work & Daily Craft',
    naturalSign: 'Virgo',
    hemisphere: 'Lower / Western',
    meaning:
      'Covers daily routines, physical wellness, work habits, service to others, and the practical craft required to keep life running smoothly.',
    lifeAreas: ['Daily routines', 'Health & wellness', 'Coworkers & service', 'Practical skills'],
    exampleInfluence: 'Mars here brings energetic drive to daily problem-solving and physical training.',
  },
  {
    number: 7,
    title: 'House of Partnership',
    naturalSign: 'Libra',
    hemisphere: 'Upper / Western (Descendant)',
    meaning:
      'Opens at the Descendant directly opposite the Ascendant. Governs committed marriage, one-on-one alliances, business partners, and qualities sought in others.',
    lifeAreas: ['Committed relationships', 'Marriage & contracts', 'Business partners', 'Open dynamics'],
    exampleInfluence: 'Sun or Venus here places meaningful partnership near the center of life’s fulfillment.',
  },
  {
    number: 8,
    title: 'House of Shared Bonds & Transformation',
    naturalSign: 'Scorpio',
    hemisphere: 'Upper / Western',
    meaning:
      'Explores intimacy, shared resources, investments, inheritance, psychological depth, and the profound renewals that follow major life transitions.',
    lifeAreas: ['Shared finances', 'Deep intimacy', 'Psychological healing', 'Regeneration'],
    exampleInfluence: 'Pluto or Scorpio emphasis here brings fearless honesty to trust and emotional transformation.',
  },
  {
    number: 9,
    title: 'House of Philosophy & Distant Horizons',
    naturalSign: 'Sagittarius',
    hemisphere: 'Upper / Western',
    meaning:
      'Expands perspective through higher education, long-distance travel, publishing, ethics, spiritual inquiry, and the search for overarching truth.',
    lifeAreas: ['Higher learning', 'Foreign travel', 'Worldview & ethics', 'Publishing'],
    exampleInfluence: 'Jupiter here fosters lifelong curiosity across cultures, languages, and big ideas.',
  },
  {
    number: 10,
    title: 'House of Vocation & Public Standing',
    naturalSign: 'Capricorn',
    hemisphere: 'Upper / Zenith (Midheaven)',
    meaning:
      'Crowned by the Midheaven (MC) at the top of the wheel. Reflects career trajectory, public reputation, leadership, and enduring contributions to the world.',
    lifeAreas: ['Career & calling', 'Reputation', 'Public achievements', 'Authority'],
    exampleInfluence: 'Saturn here rewards patient mastery and lasting professional credibility.',
  },
  {
    number: 11,
    title: 'House of Community & Future Vision',
    naturalSign: 'Aquarius',
    hemisphere: 'Upper / Eastern',
    meaning:
      'Represents friendships, collective causes, professional networks, humanitarian ideals, and long-range hopes for the future.',
    lifeAreas: ['Friendships & groups', 'Social causes', 'Networks', 'Long-term aspirations'],
    exampleInfluence: 'Uranus here attracts original thinkers and unconventional communities.',
  },
  {
    number: 12,
    title: 'House of Solitude & the Unconscious',
    naturalSign: 'Pisces',
    hemisphere: 'Upper / Eastern',
    meaning:
      'Closes the wheel in quiet reflection. Governs dreams, rest, subconscious patterns, spiritual retreat, hidden strengths, and behind-the-scenes creativity.',
    lifeAreas: ['Solitude & rest', 'Dreams & intuition', 'Subconscious patterns', 'Compassion'],
    exampleInfluence: 'Neptune here deepens poetic imagination and restorative time away from noise.',
  },
];

export interface AspectGuideEntry {
  type: AspectTypeName;
  glyph: string;
  angle: string;
  defaultOrb: string;
  nature: string;
  meaning: string;
  interpretationTip: string;
}

export const ASPECTS_GUIDE: AspectGuideEntry[] = [
  {
    type: 'Conjunction',
    glyph: '☌',
    angle: '0°',
    defaultOrb: 'Up to 8°',
    nature: 'Blending / Concentrated',
    meaning:
      'Two planets occupy the same region of the zodiac, fusing their agendas into a single powerful focal point. Whether seamless or intense depends on the planets involved.',
    interpretationTip: 'Tight conjunctions within 2° act like a fused superpower at the core of the personality.',
  },
  {
    type: 'Sextile',
    glyph: '⚹',
    angle: '60°',
    defaultOrb: 'Up to 6°',
    nature: 'Harmonious / Opportunity',
    meaning:
      'Connects compatible elements (Fire–Air or Earth–Water), creating natural openings for collaboration, skill-building, and creative flow when actively engaged.',
    interpretationTip: 'Sextiles reward initiative—they open doors effortlessly once you take the first step.',
  },
  {
    type: 'Square',
    glyph: '□',
    angle: '90°',
    defaultOrb: 'Up to 7°',
    nature: 'Dynamic / Friction & Action',
    meaning:
      'Links signs of the same modality in a tense 90° angle, generating creative friction that refuses complacency and motivates real-world change and achievement.',
    interpretationTip: 'Squares are the chart’s growth engines—initial inner tension often matures into formidable competence.',
  },
  {
    type: 'Trine',
    glyph: '△',
    angle: '120°',
    defaultOrb: 'Up to 7°',
    nature: 'Harmonious / Natural Flow',
    meaning:
      'Links two planets in the same element (Fire, Earth, Air, or Water), allowing talents and instincts to reinforce one another smoothly with minimal inner resistance.',
    interpretationTip: 'Look at trines to spot innate gifts—and remember to consciously apply them rather than coasting.',
  },
  {
    type: 'Opposition',
    glyph: '☍',
    angle: '180°',
    defaultOrb: 'Up to 8°',
    nature: 'Dynamic / Polarity & Balance',
    meaning:
      'Places two planets across the wheel from each other in complementary signs, highlighting outer mirrors, relationship tension, and the call to integrate two seemingly opposite needs.',
    interpretationTip: 'Oppositions seek synthesis rather than choosing one side at the expense of the other.',
  },
];

export const HOMEPAGE_FAQS: Array<{ question: string; answer: string }> = [
  {
    question: 'What is a birth chart?',
    answer:
      'A birth chart (also called a natal chart) is an astronomical snapshot of the sky taken from your exact birthplace at the moment you were born. It maps the zodiac positions of the Sun, Moon, and planets alongside twelve astrological houses and geometric aspects.',
  },
  {
    question: 'What information do I need to generate my birth chart?',
    answer:
      'To generate a complete natal chart, enter your date of birth, exact birth time (if known), and birth city and country. Your location and timezone allow the calculator to convert local birth time to UTC and compute your Rising Sign and houses accurately.',
  },
  {
    question: 'Does birth time matter?',
    answer:
      'Yes. While most planets stay in a zodiac sign for days, weeks, or years, the Earth rotates continuously—shifting the Rising Sign (Ascendant) roughly every two hours and moving house cusps every few minutes. Knowing your birth time unlocks your Rising Sign and all twelve houses.',
  },
  {
    question: 'What is a rising sign?',
    answer:
      'Your Rising Sign (Ascendant) is the zodiac sign ascending on the eastern horizon at the exact minute and location of your birth. It sets the starting cusp of your First House and shapes your outward demeanor, instincts, and first impression.',
  },
  {
    question: 'Are birth charts accurate?',
    answer:
      'AstroBirthChart computes real planetary ecliptic longitudes using documented VSOP87/ELP2000-grade astronomical algorithms and proper IANA historical timezone offsets. The accuracy of your Rising Sign and house cusps depends directly on having an accurate birth time and location.',
  },
  {
    question: 'What is the difference between a Sun sign and a Moon sign?',
    answer:
      'Your Sun sign reflects your conscious core identity, vitality, and overarching life direction. Your Moon sign reflects your inner emotional landscape, instincts, memory, and what makes you feel truly safe and nurtured.',
  },
  {
    question: 'Can I generate a chart without knowing my birth time?',
    answer:
      'Yes. Select "I don’t know my birth time" in the calculator. The engine will compute your planetary signs and major aspects anchored to 12:00 PM local time and clearly indicate that your Rising Sign and house placements are omitted.',
  },
  {
    question: 'Do I have a stellium in my birth chart, and does this calculator check it?',
    answer:
      'Yes. A stellium occurs when three or more planets gather in the same zodiac sign or the same astrological house, creating an intense concentration of talent and life focus. AstroBirthChart automatically scans your 10 planetary placements and highlights any sign or house stellium in your results.',
  },
  {
    question: 'Does this birth chart calculator support Vedic astrology and Tamil Rasi (Jathagam)?',
    answer:
      'Yes. Select Sidereal (Lahiri Ayanamsa) and Whole Sign houses in the birth chart calculator to compute standard Vedic Jyotish positions alongside traditional Sanskrit and Tamil Rasi sign names (from Mesha/Mesham through Meena/Meenam).',
  },
  {
    question: 'How do past life, starseed, asteroid, and Mayan birth charts compare?',
    answer:
      'While an astronomical astrolabe birth chart calculator maps the 10 main planets, Lunar North & South Nodes, and 12 houses along the ecliptic, karmic and past life readings focus closely on your South Node (☋) and 12th House, starseed charts inspect outer-planet aspects and exact ecliptic degrees, asteroid charts track minor bodies like Chiron and Juno, and Mayan birth charts follow the 260-day Tzolkin calendar rather than the 12-sign zodiac.',
  },
  {
    question: 'Is this birth chart calculator free?',
    answer:
      'Yes, AstroBirthChart is 100% free to use with no registration, email requirement, or paywall. You can calculate charts, explore full interpretations, and print or download your chart wheel freely.',
  },
];
