import { ZodiacSignName } from '../engine/astrology';

export type ZodiacSlug =
  | 'aries'
  | 'taurus'
  | 'gemini'
  | 'cancer'
  | 'leo'
  | 'virgo'
  | 'libra'
  | 'scorpio'
  | 'sagittarius'
  | 'capricorn'
  | 'aquarius'
  | 'pisces';

export type ZodiacRoute = `/zodiac-signs/${ZodiacSlug}`;

export type GuideRoute =
  | '/sun-moon-rising-signs'
  | '/rising-sign-guide'
  | '/moon-sign-guide'
  | '/tropical-vs-sidereal-astrology'
  | '/house-systems-guide'
  | '/retrograde-planets'
  | '/elements-and-modalities'
  | '/how-to-read-a-birth-chart';

export interface ZodiacDetailPageData {
  slug: ZodiacSlug;
  route: ZodiacRoute;
  name: ZodiacSignName;
  glyph: string;
  dates: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  modality: 'Cardinal' | 'Fixed' | 'Mutable';
  polarity: 'Yang (Active)' | 'Yin (Receptive)';
  ruler: string;
  naturalHouse: string;
  seoTitle: string;
  seoDescription: string;
  archetype: string;
  summary: string;
  sunInSign: string;
  moonInSign: string;
  risingInSign: string;
  loveAndRelationships: string;
  careerAndVocation: string;
  strengths: string[];
  challenges: string[];
  keywords: string[];
}

export const ZODIAC_DETAIL_PAGES: ZodiacDetailPageData[] = [
  {
    slug: 'aries',
    route: '/zodiac-signs/aries',
    name: 'Aries',
    glyph: '♈',
    dates: 'March 21 – April 19',
    element: 'Fire',
    modality: 'Cardinal',
    polarity: 'Yang (Active)',
    ruler: 'Mars',
    naturalHouse: '1st House (Self & Initiative)',
    seoTitle: 'Aries Zodiac Sign Guide — Sun, Moon & Rising | AstroBirthChart',
    seoDescription:
      'Explore Aries in your birth chart: Sun, Moon, and Rising sign meanings, ruling planet Mars, traits, strengths, love style, and career instincts.',
    archetype: 'The Pioneer & Initiator',
    summary:
      'Aries opens the zodiac wheel at the vernal equinox, embodying pure kinetic momentum, courage, and direct self-expression. Governed by Mars, Aries learns through action, favors candor over subtle maneuvering, and thrives when blazing an uncharted trail.',
    sunInSign:
      'With your Sun in Aries, vitality flows from autonomy, fresh challenges, and honest self-assertion. You recharge when initiating projects, speaking plainly, and testing your courage against real-world obstacles rather than waiting passively for permission.',
    moonInSign:
      'An Aries Moon processes feelings rapidly, instinctively, and transparently. Emotions flare bright and clear just as quickly—you need physical movement, direct dialogue, and emotional independence rather than simmering ambiguity.',
    risingInSign:
      'Aries Rising puts Mars in charge of your entire natal chart. You greet life with alert, brisk energy, direct eye contact, and an unmistakable readiness to act first and refine details along the way.',
    loveAndRelationships:
      'In relationships, Aries seeks genuine spark, mutual respect, and playful honesty. You prefer direct affection over mixed signals and stay deeply engaged with partners who hold their own ground and share your appetite for adventure.',
    careerAndVocation:
      'Aries excels in roles rewarding decisive initiative—entrepreneurship, emergency response, athletics, creative direction, product launches, and independent consulting where momentum matters more than bureaucracy.',
    strengths: [
      'Fearless willingness to take the first step when others hesitate',
      'Direct honesty that clears stagnant tension quickly',
      'Resilient bounce-back energy after setbacks',
    ],
    challenges: [
      'Impatience during slow, multi-stage maintenance phases',
      'Speaking or committing before weighing long-term fallout',
      'Restlessness once the thrill of starting wears off',
    ],
    keywords: ['Courageous', 'Direct', 'Spontaneous', 'Pioneering', 'Independent'],
  },
  {
    slug: 'taurus',
    route: '/zodiac-signs/taurus',
    name: 'Taurus',
    glyph: '♉',
    dates: 'April 20 – May 20',
    element: 'Earth',
    modality: 'Fixed',
    polarity: 'Yin (Receptive)',
    ruler: 'Venus',
    naturalHouse: '2nd House (Resources & Value)',
    seoTitle: 'Taurus Zodiac Sign Guide — Sun, Moon & Rising | AstroBirthChart',
    seoDescription:
      'Explore Taurus in your birth chart: Sun, Moon, and Rising sign meanings, Venus rulership, personality traits, love, career, and grounded strengths.',
    archetype: 'The Builder & Steward',
    summary:
      'Taurus anchors the vitality sparked in Aries into form, craft, and sensory permanence. Ruled by Venus in Earth, Taurus trusts what can be touched, tasted, built, and sustained over seasons—prizing patience, loyalty, and unhurried quality.',
    sunInSign:
      'With a Taurus Sun, fulfillment grows from steady mastery, tactile craftsmanship, and reliable foundations. You rarely rush major commitments; once invested, your follow-through turns ambitious sketches into enduring reality.',
    moonInSign:
      'A Taurus Moon craves calm predictability, nourishing routines, physical comfort, and emotional steadiness. Sudden upheaval drains you—quiet nature, good food, music, and trustworthy company quickly restore equilibrium.',
    risingInSign:
      'Taurus Rising projects composure, warmth, and quiet self-possession. People often sense steadiness around you before you even speak, and Venus rules how you curate both personal style and daily pace.',
    loveAndRelationships:
      'In love, Taurus values devotion shown through consistent presence, sensory affection, and shared everyday comfort. You take time opening up, yet once trust settles, your loyalty is remarkably steady.',
    careerAndVocation:
      'Taurus thrives in architecture, finance, culinary arts, design, horticulture, music, operations, and long-term stewardship—any field where patience, taste, and durable execution compound value.',
    strengths: [
      'Calm, grounding poise during turbulent circumstances',
      'Extraordinary persistence and attention to tangible quality',
      'Steadfast loyalty to loved ones and core values',
    ],
    challenges: [
      'Digging in heels when timely adaptation would help',
      'Holding onto habits or comforts long past their season',
      'Delaying action out of preference for familiar predictability',
    ],
    keywords: ['Steadfast', 'Sensory', 'Patient', 'Resourceful', 'Loyal'],
  },
  {
    slug: 'gemini',
    route: '/zodiac-signs/gemini',
    name: 'Gemini',
    glyph: '♊',
    dates: 'May 21 – June 20',
    element: 'Air',
    modality: 'Mutable',
    polarity: 'Yang (Active)',
    ruler: 'Mercury',
    naturalHouse: '3rd House (Mind & Exchange)',
    seoTitle: 'Gemini Zodiac Sign Guide — Sun, Moon & Rising | AstroBirthChart',
    seoDescription:
      'Discover Gemini in your natal birth chart: Sun, Moon, and Rising sign meanings, Mercury rulership, communication style, love, and career strengths.',
    archetype: 'The Messenger & Connector',
    summary:
      'Gemini translates raw experience into language, questions, and lively exchange. Ruled by Mercury in Mutable Air, Gemini gathers patterns across varied circles, spots unexpected connections, and keeps curiosity wide awake.',
    sunInSign:
      'A Gemini Sun thrives on learning, dialogue, variety, and mental agility. You feel most alive when comparing perspectives, writing, teaching, or juggling complementary projects that keep routine from growing stale.',
    moonInSign:
      'With a Gemini Moon, naming an emotion helps you understand and release it. Talking things through with a trusted friend or journaling brings clarity, though over-analyzing feelings can sometimes replace simply sitting with them.',
    risingInSign:
      'Gemini Rising greets the world with quick wit, expressive hands, and wide-ranging curiosity. Ruled by Mercury, your chart prioritizes learning, adaptability, and nimble communication.',
    loveAndRelationships:
      'Mental chemistry sits at the center of Gemini romance. You bond deeply with partners who share your humor, welcome curious late-night conversations, and leave room for social variety alongside intimacy.',
    careerAndVocation:
      'Gemini shines in journalism, software, translation, marketing, research, teaching, sales, podcasting, and multi-disciplinary roles connecting people and information rapidly.',
    strengths: [
      'Rapid synthesis of complex ideas into clear language',
      'Social versatility across diverse backgrounds and viewpoints',
      'Inventive problem-solving under shifting conditions',
    ],
    challenges: [
      'Spreading focus thin across too many simultaneous threads',
      'Intellectualizing vulnerability rather than feeling it directly',
      'Mental restlessness during monotonous stretches',
    ],
    keywords: ['Curious', 'Articulate', 'Adaptable', 'Witty', 'Observant'],
  },
  {
    slug: 'cancer',
    route: '/zodiac-signs/cancer',
    name: 'Cancer',
    glyph: '♋',
    dates: 'June 21 – July 22',
    element: 'Water',
    modality: 'Cardinal',
    polarity: 'Yin (Receptive)',
    ruler: 'Moon',
    naturalHouse: '4th House (Home & Roots)',
    seoTitle: 'Cancer Zodiac Sign Guide — Sun, Moon & Rising | AstroBirthChart',
    seoDescription:
      'Explore Cancer in your birth chart: Sun, Moon, and Rising meanings, lunar rulership, emotional instincts, strengths, relationships, and career.',
    archetype: 'The Nurturer & Protector',
    summary:
      'Opening the summer solstice, Cancer initiates through emotional attunement, memory, and protective care. Ruled by the Moon, Cancer senses subtle undercurrents in every room and safeguards what matters most.',
    sunInSign:
      'A Cancer Sun finds deep meaning in belonging, creative care, and building spaces—homes, teams, or traditions—where people feel genuinely seen. Quiet tenacity underlies your gentle warmth.',
    moonInSign:
      'In its home sign of Cancer, the Moon expresses profound intuition, vivid memory, and protective empathy. Tending your inner sanctuary and setting healthy emotional boundaries keeps you from absorbing everyone else’s moods.',
    risingInSign:
      'Cancer Rising approaches new situations thoughtfully, testing emotional temperature before fully opening up. Your chart is steered by the Moon, tying your daily vitality closely to home life and lunar rhythms.',
    loveAndRelationships:
      'Cancer loves through attentiveness, shared memory, and protective devotion. Once you feel emotionally safe with a partner, you build a deeply supportive, soulful bond.',
    careerAndVocation:
      'Cancer thrives in counseling, hospitality, architecture, family medicine, education, archival work, culinary craft, and leadership focused on nurturing resilient communities.',
    strengths: [
      'Remarkable emotional intelligence and intuitive timing',
      'Creating welcoming, restorative environments for others',
      'Quiet Cardinal persistence toward deeply felt goals',
    ],
    challenges: [
      'Retreating behind a protective shell instead of voicing needs',
      'Carrying old emotional slights longer than helpful',
      'Absorbing ambient stress in crowded or tense spaces',
    ],
    keywords: ['Intuitive', 'Protective', 'Empathetic', 'Tenacious', 'Sentimental'],
  },
  {
    slug: 'leo',
    route: '/zodiac-signs/leo',
    name: 'Leo',
    glyph: '♌',
    dates: 'July 23 – August 22',
    element: 'Fire',
    modality: 'Fixed',
    polarity: 'Yang (Active)',
    ruler: 'Sun',
    naturalHouse: '5th House (Creativity & Joy)',
    seoTitle: 'Leo Zodiac Sign Guide — Sun, Moon & Rising | AstroBirthChart',
    seoDescription:
      'Discover Leo in your birth chart: Sun, Moon, and Rising sign interpretations, solar rulership, creative gifts, relationships, and career strengths.',
    archetype: 'The Creator & Sovereign',
    summary:
      'Ruled by the radiant Sun in Fixed Fire, Leo embodies heartfelt creativity, generosity, and courageous self-expression. Leo shines brightest not out of vanity, but out of sincere warmth that invites others to step into their own light.',
    sunInSign:
      'With the Sun in Leo, life feels richest when you create whole-heartedly, champion the people you love, and stand behind work that carries your authentic signature.',
    moonInSign:
      'A Leo Moon feels deeply loyal, expressive, and proud in the best sense—needing genuine appreciation and creative play to stay emotionally vibrant. Hurt pride stings, yet sincere warmth heals quickly.',
    risingInSign:
      'Leo Rising carries natural presence, expressive warmth, and dignified posture. Guided by the Sun in your chart, creative confidence and personal integrity shape how people first recognize you.',
    loveAndRelationships:
      'Leo brings romance, devotion, and unmistakable generosity to partnership. You celebrate your partner proudly and thrive alongside someone who reciprocates warmth and respects mutual loyalty.',
    careerAndVocation:
      'Leo flourishes in leadership, performing arts, creative direction, teaching, entrepreneurship, event design, and mentoring roles where inspiring others is central.',
    strengths: [
      'Generous encouragement that brings out the best in peers',
      'Creative courage and unmistakable personal voice',
      'Fierce loyalty toward friends, family, and commitments',
    ],
    challenges: [
      'Guarding pride when constructive feedback arrives abruptly',
      'Feeling deflated if heartfelt effort goes unacknowledged',
      'Dramatizing minor friction when feeling unseen',
    ],
    keywords: ['Warmhearted', 'Creative', 'Generous', 'Dignified', 'Expressive'],
  },
  {
    slug: 'virgo',
    route: '/zodiac-signs/virgo',
    name: 'Virgo',
    glyph: '♍',
    dates: 'August 23 – September 22',
    element: 'Earth',
    modality: 'Mutable',
    polarity: 'Yin (Receptive)',
    ruler: 'Mercury',
    naturalHouse: '6th House (Craft & Wellness)',
    seoTitle: 'Virgo Zodiac Sign Guide — Sun, Moon & Rising | AstroBirthChart',
    seoDescription:
      'Explore Virgo in your natal birth chart: Sun, Moon, and Rising meanings, Mercury rulership, analytical strengths, love language, and career paths.',
    archetype: 'The Analyst & Craftsperson',
    summary:
      'Virgo refines raw potential into clear, workable form. Governed by Mercury in Mutable Earth, Virgo notices subtle patterns, honors thoughtful preparation, and expresses care through practical, reliable usefulness.',
    sunInSign:
      'A Virgo Sun takes quiet pride in doing things thoughtfully and well. You notice details others overlook and feel most purposeful when solving tangible problems and refining daily systems.',
    moonInSign:
      'With a Virgo Moon, emotional calm comes from order, helpful routines, and quiet competence. Stress often shows up as over-criticism or worry—grounding physical movement and self-compassion restore balance.',
    risingInSign:
      'Virgo Rising presents an observant, poised, and attentive demeanor. With Mercury as chart ruler, precision, clarity, and practical curiosity shape how you navigate new environments.',
    loveAndRelationships:
      'Virgo expresses devotion through attentive acts of service—remembering small preferences, showing up reliably, and steadily improving shared daily life. Partners who appreciate subtle care unlock your warmest side.',
    careerAndVocation:
      'Virgo excels in medicine, editing, data science, engineering, nutrition, research, craft trades, quality assurance, and operations where precision and integrity matter.',
    strengths: [
      'Sharp editorial eye and practical problem-solving clarity',
      'Steady dependability through everyday challenges',
      'Thoughtful care demonstrated through real action',
    ],
    challenges: [
      'Turning perfectionist critique inward into self-doubt',
      'Struggling to rest while small loose ends remain',
      'Over-analyzing situations that simply need trust',
    ],
    keywords: ['Discerning', 'Methodical', 'Helpful', 'Analytical', 'Modest'],
  },
  {
    slug: 'libra',
    route: '/zodiac-signs/libra',
    name: 'Libra',
    glyph: '♎',
    dates: 'September 23 – October 22',
    element: 'Air',
    modality: 'Cardinal',
    polarity: 'Yang (Active)',
    ruler: 'Venus',
    naturalHouse: '7th House (Partnership)',
    seoTitle: 'Libra Zodiac Sign Guide — Sun, Moon & Rising | AstroBirthChart',
    seoDescription:
      'Explore Libra in your birth chart: Sun, Moon, and Rising sign meanings, Venus rulership, diplomacy, aesthetics, relationships, and career strengths.',
    archetype: 'The Diplomat & Aesthete',
    summary:
      'Arriving at the autumn equinox, Libra seeks symmetry, fairness, and genuine dialogue between differing worlds. Ruled by Venus in Cardinal Air, Libra initiates connection through grace, proportion, and thoughtful listening.',
    sunInSign:
      'With a Libra Sun, identity sharpens in collaboration, aesthetic harmony, and ethical balance. You instinctively weigh multiple perspectives before deciding, aiming for solutions that honor everyone involved.',
    moonInSign:
      'A Libra Moon feels unsettled by harsh discord and flourishes in gracious, balanced surroundings. Practicing clear personal boundaries ensures peace-keeping never silences your own genuine feelings.',
    risingInSign:
      'Libra Rising radiates social ease, refined taste, and diplomatic warmth. Ruled by Venus, beauty, fairness, and collaborative partnership remain recurring life themes.',
    loveAndRelationships:
      'Libra approaches partnership as a true art form—valuing mutual consideration, shared aesthetics, conversation, and equal footing.',
    careerAndVocation:
      'Libra thrives in law, mediation, architecture, visual design, diplomacy, curation, branding, counseling, and client strategy.',
    strengths: [
      'Seeing nuance fairly across competing viewpoints',
      'Refined sensibility for design, tone, and social atmosphere',
      'Graceful bridge-building in tense collaborations',
    ],
    challenges: [
      'Indecision when every path involves uncomfortable trade-offs',
      'Postponing honest disagreement just to preserve surface peace',
      'Leaning too heavily on external consensus',
    ],
    keywords: ['Diplomatic', 'Aesthetic', 'Fair-minded', 'Charming', 'Collaborative'],
  },
  {
    slug: 'scorpio',
    route: '/zodiac-signs/scorpio',
    name: 'Scorpio',
    glyph: '♏',
    dates: 'October 23 – November 21',
    element: 'Water',
    modality: 'Fixed',
    polarity: 'Yin (Receptive)',
    ruler: 'Pluto & Mars',
    naturalHouse: '8th House (Depth & Transformation)',
    seoTitle: 'Scorpio Zodiac Sign Guide — Sun, Moon & Rising | AstroBirthChart',
    seoDescription:
      'Discover Scorpio in your natal birth chart: Sun, Moon, and Rising meanings, Pluto & Mars rulership, emotional depth, trust, and transformation.',
    archetype: 'The Alchemist & Investigator',
    summary:
      'Scorpio looks directly beneath polite surfaces into emotional truth, resilience, and profound renewal. Governed by Mars and Pluto in Fixed Water, Scorpio meets life’s deepest thresholds with focus and composure.',
    sunInSign:
      'A Scorpio Sun seeks authenticity over superficial small talk. You invest completely in whatever earns your loyalty—whether a craft, a question, or a relationship—and emerge stronger from every reinvention.',
    moonInSign:
      'A Scorpio Moon experiences feelings with quiet, unforgettable intensity. Emotional safety requires privacy, loyalty, and honesty—superficial reassurance never satisfies like real psychological candor.',
    risingInSign:
      'Scorpio Rising carries magnetic composure and penetrating observation. You notice unspoken motives effortlessly and reveal your private world only after careful trust is established.',
    loveAndRelationships:
      'In love, Scorpio desires depth, fidelity, and transformative intimacy rather than casual half-measures. With mutual honesty, your devotion is fiercely protective and enduring.',
    careerAndVocation:
      'Scorpio excels in psychology, investigative research, surgery, crisis management, finance, forensic analysis, filmmaking, and transformative coaching.',
    strengths: [
      'Unflinching composure in high-stakes or emotional crises',
      'Laser focus that uncovers hidden patterns and truths',
      'Steadfast loyalty once genuine trust is forged',
    ],
    challenges: [
      'Guardedness that keeps potential allies at arm’s length',
      'All-or-nothing attachment to past hurts or outcomes',
      'Testing trust silently rather than stating fears directly',
    ],
    keywords: ['Perceptive', 'Resilient', 'Magnetic', 'Intense', 'Private'],
  },
  {
    slug: 'sagittarius',
    route: '/zodiac-signs/sagittarius',
    name: 'Sagittarius',
    glyph: '♐',
    dates: 'November 22 – December 21',
    element: 'Fire',
    modality: 'Mutable',
    polarity: 'Yang (Active)',
    ruler: 'Jupiter',
    naturalHouse: '9th House (Philosophy & Horizon)',
    seoTitle: 'Sagittarius Zodiac Sign Guide — Sun, Moon & Rising | AstroBirthChart',
    seoDescription:
      'Explore Sagittarius in your birth chart: Sun, Moon, and Rising meanings, Jupiter rulership, traits, relationships, and lifelong search for wisdom.',
    archetype: 'The Explorer & Philosopher',
    summary:
      'Ruled by Jupiter in Mutable Fire, Sagittarius points outward toward distant horizons, big questions, and candid humor. Sagittarius connects scattered facts into lived philosophy through travel, study, and firsthand discovery.',
    sunInSign:
      'With a Sagittarius Sun, optimism and vitality come from growth—learning new cultures, debating ideas, exploring outdoors, and chasing horizons bigger than yesterday’s routine.',
    moonInSign:
      'A Sagittarius Moon needs breathing room, perspective, and honest humor when navigating heavy moods. Feeling trapped in rigid routines triggers restlessness; movement and fresh ideas lift your spirit fast.',
    risingInSign:
      'Sagittarius Rising enters rooms with openness, lively storytelling, and contagious enthusiasm. Ruled by Jupiter, curiosity, generosity, and philosophical expansion shape your trajectory.',
    loveAndRelationships:
      'Sagittarius thrives in relationships built on friendship, shared exploration, candor, and mutual freedom to keep growing.',
    careerAndVocation:
      'Sagittarius flourishes in higher education, publishing, international travel, law, ethics, journalism, coaching, and visionary strategy.',
    strengths: [
      'Buoyant perspective that spots possibility inside setbacks',
      'Refreshingly candid humor and broad cultural curiosity',
      'Gift for distilling complex lessons into inspiring wisdom',
    ],
    challenges: [
      'Blunt honesty landing without gentle timing',
      'Promising grand visions while underestimating daily logistics',
      'Restlessness inside repetitive, micromanaged settings',
    ],
    keywords: ['Philosophical', 'Adventurous', 'Candid', 'Optimistic', 'Independent'],
  },
  {
    slug: 'capricorn',
    route: '/zodiac-signs/capricorn',
    name: 'Capricorn',
    glyph: '♑',
    dates: 'December 22 – January 19',
    element: 'Earth',
    modality: 'Cardinal',
    polarity: 'Yin (Receptive)',
    ruler: 'Saturn',
    naturalHouse: '10th House (Vocation & Standing)',
    seoTitle: 'Capricorn Zodiac Sign Guide — Sun, Moon & Rising | AstroBirthChart',
    seoDescription:
      'Discover Capricorn in your birth chart: Sun, Moon, and Rising sign meanings, Saturn rulership, ambition, resilience, love, and career mastery.',
    archetype: 'The Architect & Strategist',
    summary:
      'Opening the winter solstice, Capricorn respects time, structure, and earned mastery. Ruled by Saturn in Cardinal Earth, Capricorn climbs steadily toward worthwhile peaks with dry wit, quiet integrity, and long-range vision.',
    sunInSign:
      'A Capricorn Sun measures satisfaction in lasting craft and real accountability. You rarely chase fleeting applause—building something durable and standing behind your word matters far more.',
    moonInSign:
      'With a Capricorn Moon, composure and self-reliance run deep. You often feel safest when handling responsibilities capably, yet allowing trusted loved ones to support you deepens emotional nourishment.',
    risingInSign:
      'Capricorn Rising projects calm authority, maturity, and thoughtful focus from a young age. With Saturn steering your chart, life often feels steadier and freer with each passing decade.',
    loveAndRelationships:
      'Capricorn loves through reliability, shared long-term goals, and steady loyalty—showing deep tenderness behind a composed exterior once trust is built.',
    careerAndVocation:
      'Capricorn excels in executive leadership, architecture, engineering, law, finance, institutional strategy, civic planning, and master craftsmanship.',
    strengths: [
      'Disciplined long-range strategy and calm follow-through',
      'Steady self-possession during demanding conditions',
      'Turning constraints into durable stepping stones',
    ],
    challenges: [
      'Tying self-worth too tightly to measurable output',
      'Keeping vulnerability tucked behind stoic competence',
      'Excessive caution when progress feels slow',
    ],
    keywords: ['Disciplined', 'Strategic', 'Composed', 'Ambitious', 'Dependable'],
  },
  {
    slug: 'aquarius',
    route: '/zodiac-signs/aquarius',
    name: 'Aquarius',
    glyph: '♒',
    dates: 'January 20 – February 18',
    element: 'Air',
    modality: 'Fixed',
    polarity: 'Yang (Active)',
    ruler: 'Uranus & Saturn',
    naturalHouse: '11th House (Community & Future)',
    seoTitle: 'Aquarius Zodiac Sign Guide — Sun, Moon & Rising | AstroBirthChart',
    seoDescription:
      'Explore Aquarius in your birth chart: Sun, Moon, and Rising meanings, Uranus & Saturn rulership, originality, friendships, love, and career paths.',
    archetype: 'The Innovator & Humanitarian',
    summary:
      'Aquarius steps back to view society as a living system—questioning stale assumptions in favor of egalitarian ideals and original insight. Governed by Saturn and Uranus in Fixed Air, Aquarius pairs principled steadiness with inventive vision.',
    sunInSign:
      'With an Aquarius Sun, integrity means refusing to shrink into conformity just to blend in. You feel most fulfilled contributing fresh ideas, defending fair principles, and connecting diverse minds around shared futures.',
    moonInSign:
      'An Aquarius Moon processes emotion with clear perspective, needing personal space and intellectual respect before diving into heavy intensity. Friendship sits at the heart of emotional closeness.',
    risingInSign:
      'Aquarius Rising brings an observant, subtly unconventional presence. People sense your independence immediately—you value authentic individuality in yourself and everyone around you.',
    loveAndRelationships:
      'Aquarius seeks a partner who is simultaneously a true friend, intellectual equal, and respectful supporter of mutual autonomy.',
    careerAndVocation:
      'Aquarius thrives in technology, systems design, scientific research, civic advocacy, aviation, community organizing, and futurist strategy.',
    strengths: [
      'Far-sighted pattern recognition well ahead of convention',
      'Unprejudiced openness to unusual people and bold ideas',
      'Steadfast loyalty to personal ethics and collective causes',
    ],
    challenges: [
      'Stepping into cool detachment when intimacy feels messy',
      'Digging into contrarian stances just to resist consensus',
      'Spending more time in abstract futures than present feelings',
    ],
    keywords: ['Original', 'Independent', 'Humanitarian', 'Inventive', 'Objective'],
  },
  {
    slug: 'pisces',
    route: '/zodiac-signs/pisces',
    name: 'Pisces',
    glyph: '♓',
    dates: 'February 19 – March 20',
    element: 'Water',
    modality: 'Mutable',
    polarity: 'Yin (Receptive)',
    ruler: 'Neptune & Jupiter',
    naturalHouse: '12th House (Imagination & Solitude)',
    seoTitle: 'Pisces Zodiac Sign Guide — Sun, Moon & Rising | AstroBirthChart',
    seoDescription:
      'Discover Pisces in your birth chart: Sun, Moon, and Rising sign meanings, Neptune & Jupiter rulership, empathy, intuition, love, and creative gifts.',
    archetype: 'The Mystic & Poet',
    summary:
      'Completing the zodiac wheel, Pisces dissolves rigid walls to attune to empathy, imagination, symbolism, and unspoken human longing. Guided by Jupiter and Neptune in Mutable Water, Pisces transforms subtle feeling into music, art, and compassion.',
    sunInSign:
      'A Pisces Sun navigates life through intuition, empathy, and creative resonance. You perceive emotional subtleties long before words arrive and thrive when given quiet time to replenish your imaginative well.',
    moonInSign:
      'With a Pisces Moon, emotional boundaries are porous and deeply compassionate. Music, sleep, ocean or quiet nature walks, and creative expression help separate your own feelings from everyone else’s.',
    risingInSign:
      'Pisces Rising meets the world with gentle receptivity, expressive eyes, and chameleon-like sensitivity to atmosphere. Grounding habits protect your intuitive gifts from overwhelm.',
    loveAndRelationships:
      'Pisces offers tender devotion, poetic romance, and non-judgmental acceptance. Clear communication and gentle realism keep ideals rooted in genuine partnership.',
    careerAndVocation:
      'Pisces shines in music, filmmaking, visual art, therapy, hospice or healing arts, photography, creative writing, and compassionate service.',
    strengths: [
      'Deep, non-judgmental empathy across human differences',
      'Effortless access to symbol, music, and poetic imagination',
      'Fluid grace when rigid plans unexpectedly dissolve',
    ],
    challenges: [
      'Absorbing surrounding stress without firm emotional boundaries',
      'Postponing practical decisions inside hopeful ambiguity',
      'Seeing people’s highest potential instead of present reality',
    ],
    keywords: ['Compassionate', 'Imaginative', 'Intuitive', 'Gentle', 'Receptive'],
  },
];

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface AstrologyGuidePageData {
  route: GuideRoute;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  readingTime: string;
  heroTitle: string;
  heroSubtitle: string;
  sections: GuideSection[];
  keyTakeaways: string[];
  relatedRoutes: Array<{ label: string; route: string }>;
  ctaLabel: string;
}

export const GUIDE_PAGES: AstrologyGuidePageData[] = [
  {
    route: '/sun-moon-rising-signs',
    shortTitle: 'The Big Three',
    seoTitle: 'Sun, Moon & Rising Signs Explained — Your Big Three | AstroBirthChart',
    seoDescription:
      'Understand the astrological Big Three in your birth chart: how your Sun sign, Moon sign, and Rising sign (Ascendant) work together to shape your chart.',
    category: 'Core Foundations',
    readingTime: '6 min read',
    heroTitle: 'The Big Three: Sun, Moon & Rising Signs',
    heroSubtitle:
      'Why your birthday sun sign is only one piece of the story—and how combining your Sun, Moon, and Rising signs unlocks a remarkably accurate portrait.',
    sections: [
      {
        heading: 'Why Three Placements Tell a Fuller Story',
        paragraphs: [
          'Popular horoscopes reduce an entire birth chart to the zodiac sign the Sun occupied on your birthday. While the Sun is undeniably central, two people born under the same Sun sign can feel and behave worlds apart because their Moon and Ascendant sit in completely different signs.',
          'Together, the Sun, Moon, and Rising Sign form your astrological Big Three: your conscious direction (Sun), your inner emotional wiring (Moon), and the doorway through which you meet the outer world (Rising).',
        ],
      },
      {
        heading: 'Comparing the Sun, Moon & Rising Sign',
        paragraphs: [
          'Think of your birth chart as a theater production: the Sun is the core theme of the play, the Moon is what happens backstage in quiet honest moments, and the Rising Sign is the stage doorway and lighting the audience perceives first.',
        ],
        table: {
          headers: ['Placement', 'Astronomical Basis', 'What It Governs', 'Movement Speed'],
          rows: [
            ['Sun Sign', 'Earth’s orbital position relative to the Sun', 'Core identity, purpose, vitality', '~1° per day (~30 days/sign)'],
            ['Moon Sign', 'Moon’s geocentric ecliptic longitude', 'Instincts, feelings, comfort needs', '~13° per day (~2.3 days/sign)'],
            ['Rising Sign', 'Zodiac degree ascending on eastern horizon', 'First impressions, chart ruler, houses', '~1 sign every 2 hours'],
          ],
        },
      },
      {
        heading: 'How to Synthesize Your Big Three',
        paragraphs: [
          'Notice whether your Big Three share elements or contrast across Fire, Earth, Air, and Water. A Water Sun paired with a Fire Rising, for example, often feels gentle and reflective privately while greeting strangers with brisk confidence.',
          'When you calculate your chart on AstroBirthChart, your Big Three summary sits right at the top alongside tailored interpretations showing how each sign colors your life.',
        ],
      },
    ],
    keyTakeaways: [
      'Sun = conscious vitality, direction, and evolving identity.',
      'Moon = emotional instincts, memory, and what feels restoring.',
      'Rising (Ascendant) = outward approach and sets all 12 house cusps.',
    ],
    relatedRoutes: [
      { label: 'Calculate Your Big Three', route: '/birth-chart-calculator' },
      { label: 'Rising Sign Deep Dive', route: '/rising-sign-guide' },
      { label: 'Moon Sign Deep Dive', route: '/moon-sign-guide' },
    ],
    ctaLabel: 'Find My Sun, Moon & Rising',
  },
  {
    route: '/rising-sign-guide',
    shortTitle: 'Rising Sign Guide',
    seoTitle: 'Rising Sign (Ascendant) Guide — Why Exact Birth Time Matters | AstroBirthChart',
    seoDescription:
      'Learn what your Rising Sign (Ascendant) means in astrology, how it sets your 12 natal houses, determines your chart ruler, and why birth time matters.',
    category: 'Chart Angles',
    readingTime: '5 min read',
    heroTitle: 'The Rising Sign (Ascendant) Explained',
    heroSubtitle:
      'Your Ascendant is the degree of the zodiac crossing the eastern horizon at your exact birth minute—anchoring your entire birth chart.',
    sections: [
      {
        heading: 'What Is the Ascendant Astronomically?',
        paragraphs: [
          'As Earth spins on its axis once every 24 hours, all twelve zodiac signs appear to rise over the eastern horizon in turn—each staying on the horizon for roughly two hours, depending on latitude and season.',
          'The precise ecliptic degree ascending on the eastern horizon at your moment and place of birth is your Ascendant, whose zodiac sign is your Rising Sign.',
        ],
      },
      {
        heading: 'Why Your Rising Sign Controls House Layout & Chart Ruler',
        paragraphs: [
          'Beyond shaping first impressions and physical presence, your Rising Sign marks the cusp of the 1st House. Because Houses 1 through 12 follow sequentially around the wheel from that starting point, changing your birth time by even 15–30 minutes can shift planets between houses.',
          'In traditional and modern astrology alike, the planet ruling your Rising Sign is designated your Chart Ruler—giving that planet extra prominence across your life story.',
        ],
        bullets: [
          'Aries Rising → Mars rules the chart',
          'Taurus or Libra Rising → Venus rules the chart',
          'Gemini or Virgo Rising → Mercury rules the chart',
          'Cancer Rising → Moon rules the chart; Leo Rising → Sun rules the chart',
        ],
      },
      {
        heading: 'What If You Don’t Know Your Birth Time?',
        paragraphs: [
          'Without an accurate birth time, neither the Ascendant nor house cusps can be reliably verified. On AstroBirthChart, selecting "I don’t know my birth time" transparently computes planetary positions at noon and avoids guessing a Rising Sign.',
        ],
      },
    ],
    keyTakeaways: [
      'Rising Sign shifts roughly every two hours because of Earth’s rotation.',
      'It anchors the 1st House cusp and sets the sign order of all 12 houses.',
      'The ruler of your Rising Sign acts as your overarching Chart Ruler.',
    ],
    relatedRoutes: [
      { label: 'Calculate Your Rising Sign', route: '/birth-chart-calculator' },
      { label: 'The Big Three Guide', route: '/sun-moon-rising-signs' },
      { label: 'House Systems Comparison', route: '/house-systems-guide' },
    ],
    ctaLabel: 'Calculate My Rising Sign',
  },
  {
    route: '/moon-sign-guide',
    shortTitle: 'Moon Sign Guide',
    seoTitle: 'Moon Sign Guide in Astrology — Emotional Needs & Instincts | AstroBirthChart',
    seoDescription:
      'Understand your natal Moon sign: why the Moon moves fast, how lunar signs reveal emotional needs and habits, and what happens on Moon boundary birth dates.',
    category: 'Planetary Deep Dive',
    readingTime: '5 min read',
    heroTitle: 'Moon Signs: Your Emotional Blueprint',
    heroSubtitle:
      'While the Sun describes who you are striving to become, the Moon illuminates how you instinctively feel, remember, and self-soothe.',
    sections: [
      {
        heading: 'Why the Moon Is So Personal',
        paragraphs: [
          'The Moon orbits Earth every ~27.3 days, spending roughly two and a half days in each zodiac sign. Because it moves over half a degree per hour, two people born just a day apart can have markedly different emotional temperaments.',
          'Your natal Moon reflects spontaneous reactions before conscious thought steps in: what triggers comfort or vulnerability, how you process stress, and what kind of home atmosphere helps you exhale.',
        ],
      },
      {
        heading: 'Moon Signs by Element',
        paragraphs: [
          'Grouping lunar placements by element offers a quick window into emotional language:',
        ],
        bullets: [
          'Fire Moons (Aries, Leo, Sagittarius): Process emotion through movement, creative warmth, candor, and renewed enthusiasm.',
          'Earth Moons (Taurus, Virgo, Capricorn): Restore steadiness through tactile comfort, practical clarity, and reliable routines.',
          'Air Moons (Gemini, Libra, Aquarius): Regulate feelings through conversation, perspective, fairness, and mental breathing room.',
          'Water Moons (Cancer, Scorpio, Pisces): Feel deeply and intuitively, thriving on genuine empathy, privacy, and creative flow.',
        ],
      },
      {
        heading: 'Moon Sign Boundary Days',
        paragraphs: [
          'If you were born without an exact birth time on a day when the Moon changed signs mid-day, your Moon could sit at 29° of one sign or 0° of the next. AstroBirthChart automatically flags lunar boundary days when time is unknown so you can explore both neighboring signs.',
        ],
      },
    ],
    keyTakeaways: [
      'The Moon changes signs roughly every 2.3 days—making exact birth date and time valuable.',
      'Moon element reveals what genuinely restores your emotional energy.',
      'AstroBirthChart flags Moon sign transitions if your birth time is unknown.',
    ],
    relatedRoutes: [
      { label: 'Find Your Moon Sign', route: '/birth-chart-calculator' },
      { label: 'Elements & Modalities', route: '/elements-and-modalities' },
      { label: 'The Big Three Guide', route: '/sun-moon-rising-signs' },
    ],
    ctaLabel: 'Calculate My Moon Sign',
  },
  {
    route: '/tropical-vs-sidereal-astrology',
    shortTitle: 'Tropical vs. Sidereal',
    seoTitle: 'Tropical vs. Sidereal (Lahiri) Astrology Explained | AstroBirthChart',
    seoDescription:
      'Compare Western Tropical astrology and Vedic Sidereal (Lahiri Ayanamsa) zodiac systems, understand precession of the equinoxes, and switch modes in our calculator.',
    category: 'Calculation Systems',
    readingTime: '6 min read',
    heroTitle: 'Tropical vs. Sidereal (Lahiri) Astrology',
    heroSubtitle:
      'Why Western and Vedic astrologers sometimes assign the same birthday to neighboring signs—and how AstroBirthChart lets you compute both.',
    sections: [
      {
        heading: 'Two Reference Frames on the Same Sky',
        paragraphs: [
          'Both Tropical and Sidereal astrology measure the exact same planets at the exact same astronomical moment. The difference lies strictly in where 0° Aries begins along the ecliptic circle.',
          'Tropical astrology anchors 0° Aries to the March vernal equinox—the Earth-Sun seasonal relationship. Sidereal astrology (widely used in Jyotish / Vedic astrology) anchors 0° Aries relative to fixed background stars, adjusting for the slow wobble of Earth’s axis known as the precession of the equinoxes.',
        ],
      },
      {
        heading: 'Understanding the ~24° Ayanamsa Offset',
        paragraphs: [
          'Because Earth’s rotational axis precesses by roughly 1° every 72 years, the seasonal vernal point and fixed star backdrop have drifted apart by approximately 24° in the modern era. This angular gap is called the Ayanamsa.',
          'AstroBirthChart uses the widely respected Lahiri (Chitra Paksha) Ayanamsa formula when Sidereal mode is selected—subtracting the exact epoch-adjusted ayanamsa from every planet and angle.',
        ],
        table: {
          headers: ['Feature', 'Tropical (Western)', 'Sidereal (Vedic / Tamil Rasi)'],
          rows: [
            ['Anchor Point', 'March Vernal Equinox (0° Aries)', 'Fixed zodiac constellations (~Spica at 0° Libra)'],
            ['Modern Offset', '0° reference', '~24.1° behind Tropical in 2020s'],
            ['Traditional Names', 'Aries through Pisces', 'Sanskrit & Tamil Rasi (Mesha/Mesham to Meena/Meenam)'],
            ['Planetary Aspects', 'Identical geometric angles', 'Identical geometric angles'],
            ['Supported Here', 'Default calculator mode', 'Selectable in Chart Options (with Tamil Rasi labels)'],
          ],
        },
      },
    ],
    keyTakeaways: [
      'Both systems track identical planetary positions; only the 0° Aries starting point shifts.',
      'Aspects (Conjunction, Trine, Square, Opposition) remain mathematically unchanged.',
      'Switch between Tropical and Sidereal (Lahiri) directly inside AstroBirthChart.',
    ],
    relatedRoutes: [
      { label: 'Try Tropical & Sidereal Mode', route: '/birth-chart-calculator' },
      { label: 'House Systems Guide', route: '/house-systems-guide' },
      { label: 'Calculation Methodology', route: '/about' },
    ],
    ctaLabel: 'Compare Both Systems Live',
  },
  {
    route: '/house-systems-guide',
    shortTitle: 'House Systems',
    seoTitle: 'Placidus vs. Whole Sign vs. Equal Houses Guide | AstroBirthChart',
    seoDescription:
      'Compare Placidus, Whole Sign, and Equal house systems in natal astrology. Learn how house cusps differ at high latitudes and which to choose.',
    category: 'Calculation Systems',
    readingTime: '6 min read',
    heroTitle: 'Placidus vs. Whole Sign vs. Equal Houses',
    heroSubtitle:
      'Your choice of house division can shift planets between neighboring houses. Here is how the three major systems work mathematically.',
    sections: [
      {
        heading: 'Why Multiple House Systems Exist',
        paragraphs: [
          'While all astrologers agree on where the planets sit in the zodiac, dividing the 360° sky around your local horizon and meridian into twelve houses involves spherical geometry—and astrologers across centuries devised distinct methods.',
          'AstroBirthChart supports Placidus (modern Western default), Whole Sign (Hellenistic & Vedic standard), and Equal House division.',
        ],
      },
      {
        heading: 'Comparing the Three Supported Systems',
        paragraphs: [
          'Each house system has practical strengths depending on your latitude and interpretive tradition:',
        ],
        table: {
          headers: ['House System', 'How Cusps Are Computed', 'Key Characteristics'],
          rows: [
            ['Placidus', 'Trisects diurnal/nocturnal semi-arcs of time', 'House sizes vary; preserves Ascendant (1st) and Midheaven (10th) cusps'],
            ['Whole Sign', '1st House = entire Rising Sign (0°–30°)', 'Clean 30° sign-aligned houses; Midheaven floats freely in upper houses'],
            ['Equal House', 'Each house = 30° exactly from Ascendant degree', 'Uniform 30° slices anchored to exact Ascendant degree'],
          ],
        },
      },
      {
        heading: 'High-Latitude Interceptions & Choosing a System',
        paragraphs: [
          'Above ~66.5° latitude (Arctic and Antarctic circles), Placidus time-arc calculations encounter extreme distortion or unsolvable cusps, which is why Whole Sign or Equal Houses are traditionally preferred near polar regions.',
          'If you are new to astrology, start with Placidus (or compare Whole Sign side-by-side inside the AstroBirthChart calculator) to see which resonates clearest with lived experience.',
        ],
      },
    ],
    keyTakeaways: [
      'Placidus aligns 1st cusp with Ascendant and 10th cusp with Midheaven.',
      'Whole Sign treats each entire 30° zodiac sign as one complete house.',
      'Equal House advances exactly 30° per house starting from your Ascendant degree.',
    ],
    relatedRoutes: [
      { label: 'Explore the 12 Houses', route: '/astrology-houses' },
      { label: 'Test House Systems in Calculator', route: '/birth-chart-calculator' },
      { label: 'Rising Sign Explained', route: '/rising-sign-guide' },
    ],
    ctaLabel: 'Compare House Systems Live',
  },
  {
    route: '/retrograde-planets',
    shortTitle: 'Retrograde Planets',
    seoTitle: 'Retrograde Planets in a Birth Chart — Natal Meanings | AstroBirthChart',
    seoDescription:
      'What does it mean to be born with Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune, or Pluto retrograde? Learn astronomical causes and natal meanings.',
    category: 'Planetary Dynamics',
    readingTime: '5 min read',
    heroTitle: 'Retrograde Planets in Your Birth Chart',
    heroSubtitle:
      'Nearly everyone has at least one retrograde planet at birth. Discover the orbital optics behind retrograde motion and how it shapes natal placements.',
    sections: [
      {
        heading: 'What Retrograde Motion Actually Is',
        paragraphs: [
          'Planets do not reverse direction in space. Retrograde motion (marked with "Rx" on a natal chart) is a real apparent optical effect seen from Earth whenever Earth overtakes an outer planet—or when Mercury or Venus passes between Earth and the Sun.',
          'Because outer planets (Jupiter through Pluto) move slowly, roughly 40%–50% of people are born with one or more outer planets retrograde, while Mercury is retrograde about 19% of the time.',
        ],
      },
      {
        heading: 'How Natal Retrogrades Express',
        paragraphs: [
          'In natal interpretation, retrograde planets tend to turn their drive inward first—inviting reflection, independent questioning, and nonlinear mastery rather than immediate outward display:',
        ],
        bullets: [
          'Mercury Retrograde: Thoughtful internal editing, original synthesis, preferring reflection before speaking.',
          'Venus Retrograde: Private, self-defined sense of beauty, loyalty, and relationship values.',
          'Mars Retrograde: Strategic patience, deliberate timing, channeling drive inward before acting.',
          'Jupiter & Saturn Retrograde: Self-authored philosophy (Jupiter) and internalized discipline/standards (Saturn).',
        ],
      },
    ],
    keyTakeaways: [
      'The Sun and Moon are never retrograde from Earth.',
      'Retrograde status reflects apparent geocentric ecliptic speed becoming negative.',
      'Natal retrogrades favor depth, revision, and independent inner authority.',
    ],
    relatedRoutes: [
      { label: 'All 10 Planets Guide', route: '/planetary-placements' },
      { label: 'Check Your Natal Retrogrades', route: '/birth-chart-calculator' },
      { label: 'Planetary Aspects Guide', route: '/planetary-aspects' },
    ],
    ctaLabel: 'Check My Chart for Retrogrades',
  },
  {
    route: '/elements-and-modalities',
    shortTitle: 'Elements & Modalities',
    seoTitle: 'Zodiac Elements & Modalities Explained — Balance in Your Chart | AstroBirthChart',
    seoDescription:
      'Learn how the 4 zodiac elements (Fire, Earth, Air, Water) and 3 modalities (Cardinal, Fixed, Mutable) combine to give every sign and birth chart its signature balance.',
    category: 'Core Foundations',
    readingTime: '6 min read',
    heroTitle: 'Zodiac Elements & Modalities Explained',
    heroSubtitle:
      'Every one of the 12 zodiac signs is a unique pairing of one Element (temperament) and one Modality (timing rhythm).',
    sections: [
      {
        heading: 'The Four Elements: Temperament & Energy',
        paragraphs: [
          'In AstroBirthChart’s chart breakdown, you see the elemental tally across your ten planetary bodies. This reveals which energies come effortlessly and which may invite conscious cultivation:',
        ],
        bullets: [
          'Fire (Aries, Leo, Sagittarius): Inspiration, courage, warmth, spontaneous initiative.',
          'Earth (Taurus, Virgo, Capricorn): Craft, sensory reality, reliability, practical stewardship.',
          'Air (Gemini, Libra, Aquarius): Dialogue, perspective, ideas, social systems and connection.',
          'Water (Cancer, Scorpio, Pisces): Empathy, intuition, memory, emotional depth and healing.',
        ],
      },
      {
        heading: 'The Three Modalities: How Signs Move Through Change',
        paragraphs: [
          'Each season contains one Cardinal sign (opening the season), one Fixed sign (anchoring mid-season), and one Mutable sign (bridging toward the next):',
        ],
        table: {
          headers: ['Modality', 'Signs', 'Core Rhythm'],
          rows: [
            ['Cardinal', 'Aries, Cancer, Libra, Capricorn', 'Initiates action, starts chapters, takes the lead'],
            ['Fixed', 'Taurus, Leo, Scorpio, Aquarius', 'Sustains focus, deepens craft, resists upheaval'],
            ['Mutable', 'Gemini, Virgo, Sagittarius, Pisces', 'Adapts, refines, synthesizes, bridges transitions'],
          ],
        },
      },
    ],
    keyTakeaways: [
      '4 Elements × 3 Modalities = 12 distinct zodiac combinations with zero duplicates.',
      'Checking element balance in your natal chart highlights natural strengths and blind spots.',
      'Modality balance shows whether you lean toward starting, sustaining, or adapting.',
    ],
    relatedRoutes: [
      { label: 'Browse All 12 Signs', route: '/zodiac-signs' },
      { label: 'View Your Element Balance', route: '/birth-chart-calculator' },
      { label: 'How to Read a Birth Chart', route: '/how-to-read-a-birth-chart' },
    ],
    ctaLabel: 'See My Element & Modality Balance',
  },
  {
    route: '/how-to-read-a-birth-chart',
    shortTitle: 'How to Read a Chart',
    seoTitle: 'How to Read a Birth Chart Step by Step — Beginner Guide | AstroBirthChart',
    seoDescription:
      'A clear 5-step beginner guide to reading any natal birth chart: Big Three, chart wheel angles, planetary placements, houses, aspects, and element balance.',
    category: 'Beginner Tutorial',
    readingTime: '7 min read',
    heroTitle: 'How to Read Your Birth Chart Step by Step',
    heroSubtitle:
      'Turn an unfamiliar circle of symbols into a clear, readable story in five practical steps.',
    sections: [
      {
        heading: 'Step 1: Start With Your Big Three',
        paragraphs: [
          'Before decoding minor degrees or outer planets, locate your Sun (core direction), Moon (emotional needs), and Rising Sign (Ascendant, left horizontal line at 9 o’clock on the wheel). Together, these three anchor the overarching tone of your chart.',
        ],
      },
      {
        heading: 'Step 2: Check Element & Modality Balance',
        paragraphs: [
          'Scan the tally of Fire, Earth, Air, and Water planets. A chart heavy in Earth and Water feels grounded and reflective; heavy Air and Fire leans expressive, fast-moving, and curious.',
        ],
      },
      {
        heading: 'Step 3: Read Planets by Sign and House',
        paragraphs: [
          'Think of a simple grammar formula: the Planet is WHAT energy operates (e.g., Venus = love & aesthetics), the Sign is HOW it behaves (e.g., Venus in Capricorn = steady, thoughtful devotion), and the House is WHERE it plays out (e.g., 10th House = career and public life).',
        ],
      },
      {
        heading: 'Step 4: Spot Tight Major Aspects',
        paragraphs: [
          'Look for aspects with small orbs (under 3°). Tight Conjunctions (0°), Trines (120°), and Sextiles (60°) show natural synergy, while tight Squares (90°) and Oppositions (180°) mark dynamic tensions that drive growth.',
        ],
      },
      {
        heading: 'Step 5: Identify Your Chart Ruler',
        paragraphs: [
          'Trace the planetary ruler of your Rising Sign across the wheel to see which sign and house it occupies—this placement often ties personal identity directly to major life chapters.',
        ],
      },
      {
        heading: 'Step 6: Check for Stelliums & Karmic Nodes (Past Life Themes)',
        paragraphs: [
          'Scan whether three or more planets cluster in one sign or house—known as a Stellium—and inspect your Lunar Nodes. Your South Node (☋) highlights innate past-life habits and comfort zones, while your North Node (☊) points toward your key growth path.',
        ],
      },
    ],
    keyTakeaways: [
      'Planet = What · Sign = How · House = Where.',
      'Check automatically for 3+ planet Stelliums and North/South Node growth themes.',
      'Use AstroBirthChart’s interactive astrolabe wheel and plain-English report to explore each layer.',
    ],
    relatedRoutes: [
      { label: 'Generate Your Birth Chart', route: '/birth-chart-calculator' },
      { label: 'Explore the 12 Houses', route: '/astrology-houses' },
      { label: 'Planetary Aspects Guide', route: '/planetary-aspects' },
    ],
    ctaLabel: 'Generate & Read My Birth Chart',
  },
];

export const ALL_30_ROUTES: Array<{ path: string; label: string; category: string }> = [
  { path: '/', label: 'Home', category: 'Core' },
  { path: '/birth-chart-calculator', label: 'Birth Chart Calculator', category: 'Core' },
  { path: '/zodiac-signs', label: '12 Zodiac Signs Hub', category: 'Core' },
  { path: '/planetary-placements', label: 'Planetary Placements', category: 'Core' },
  { path: '/astrology-houses', label: 'The 12 Houses', category: 'Core' },
  { path: '/planetary-aspects', label: 'Planetary Aspects Guide', category: 'Core' },
  { path: '/about', label: 'About & Methodology', category: 'Core' },
  { path: '/contact', label: 'Contact', category: 'Core' },
  { path: '/privacy-policy', label: 'Privacy Policy', category: 'Core' },
  { path: '/terms', label: 'Terms of Use', category: 'Core' },
  ...ZODIAC_DETAIL_PAGES.map((s) => ({
    path: s.route,
    label: `${s.glyph} ${s.name}`,
    category: 'Zodiac Signs',
  })),
  ...GUIDE_PAGES.map((g) => ({
    path: g.route,
    label: g.shortTitle,
    category: 'Astrology Guides',
  })),
];
