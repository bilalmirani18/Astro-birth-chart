import {
  AngleAspect,
  AspectTypeName,
  ChartAspect,
  ChartPoint,
  EssentialDignity,
  HouseCusp,
  NatalChartResult,
  PlanetName,
  PlanetPosition,
  ZodiacSignName,
} from '../engine/astrology';
import { HOUSES_GUIDE } from './astrologyContent';

interface SignTone {
  style: string;
  motivation: string;
  expression: string;
  gift: string;
  shadow: string;
  elementalTone: string;
  careerNote: string;
  loveNote: string;
  everydayExample: string;
  helpfulTip: string;
}

const SIGN_PROFILES: Record<ZodiacSignName, SignTone> = {
  Aries: {
    style: 'direct, pioneering, and unfiltered',
    motivation: 'initiating bold action and proving self-reliance',
    expression: 'with immediate candor, instinct, and fearless momentum',
    gift: 'decisive courage and an unshakeable willingness to begin',
    shadow: 'impatience when results unfold slowly or require negotiation',
    elementalTone: 'Cardinal Fire',
    careerNote: 'entrepreneurial initiative, rapid problem-solving, and independent leadership',
    loveNote: 'direct passion, mutual respect, and lively honesty without mixed signals',
    everydayExample: 'You prefer jumping straight into a challenge rather than waiting weeks for consensus, and people rely on your honesty.',
    helpfulTip: 'Give yourself a ten-second pause before reacting in heated moments so your boldness builds trust instead of friction.',
  },
  Taurus: {
    style: 'grounded, sensory, and steadfast',
    motivation: 'building lasting stability and tangible beauty',
    expression: 'through calm consistency, patience, and tactile appreciation',
    gift: 'unwavering loyalty and quiet endurance under pressure',
    shadow: 'stubborn attachment to familiar routines even after they outlive their purpose',
    elementalTone: 'Fixed Earth',
    careerNote: 'long-term craftsmanship, finance, design, and steady resource stewardship',
    loveNote: 'devotion expressed through consistent presence, touch, and shared daily comfort',
    everydayExample: 'You take pride in finishing what you start, notice the quality of food, music, and surroundings, and dislike unnecessary drama.',
    helpfulTip: 'Stay open to small gradual changes before life forces a sudden shift out of your comfort zone.',
  },
  Gemini: {
    style: 'curious, articulate, and multifaceted',
    motivation: 'connecting ideas, perspectives, and people',
    expression: 'with agile wit, keen observation, and lively dialogue',
    gift: 'intellectual versatility and the knack for translating complex thoughts clearly',
    shadow: 'mental restlessness or scattering energy across too many parallel paths',
    elementalTone: 'Mutable Air',
    careerNote: 'communication, research, media, technology, and agile cross-disciplinary roles',
    loveNote: 'witty conversation, shared curiosity, and room for intellectual variety',
    everydayExample: 'You often juggle multiple interests at once, enjoy spirited banter, and quickly spot connections other people miss.',
    helpfulTip: 'Pick one or two priorities to bring across the finish line before starting the next fascinating project.',
  },
  Cancer: {
    style: 'intuitive, protective, and deeply feeling',
    motivation: 'cultivating emotional sanctuary and enduring belonging',
    expression: 'through empathy, memory, and quiet devotion to loved ones',
    gift: 'emotional attunement and fierce care for what matters most',
    shadow: 'retreating behind protective walls when vulnerability feels risky',
    elementalTone: 'Cardinal Water',
    careerNote: 'mentoring, hospitality, human-centered design, architecture, and protective care',
    loveNote: 'attentive nurturing, emotional security, and deep loyalty to chosen family',
    everydayExample: 'You read the emotional temperature of a room right away and remember thoughtful details about the people you care for.',
    helpfulTip: 'Say what you need clearly out loud instead of hoping loved ones will guess how you feel.',
  },
  Leo: {
    style: 'radiant, generous, and expressive',
    motivation: 'creating wholeheartedly and inspiring warmth in others',
    expression: 'with dignified presence, humor, and unmistakable personal flair',
    gift: 'wholehearted loyalty and the courage to stand in authentic visibility',
    shadow: 'sensitivity to feeling unappreciated or clinging to pride',
    elementalTone: 'Fixed Fire',
    careerNote: 'creative direction, public leadership, teaching, and inspiring visibility',
    loveNote: 'warmhearted romance, pride in a partner, and generous emotional devotion',
    everydayExample: 'Your enthusiasm lifts a whole room, and you give generously when people show genuine warmth and respect.',
    helpfulTip: 'Remember that quiet appreciation is as real as applause—never let wounded pride stop you from sharing your heart.',
  },
  Virgo: {
    style: 'discerning, methodical, and quietly devoted',
    motivation: 'refining raw potential into useful, coherent order',
    expression: 'through thoughtful observation, precision, and practical care',
    gift: 'editorial clarity and dependable stewardship of daily craft',
    shadow: 'harsh self-criticism or worrying over minor imperfections',
    elementalTone: 'Mutable Earth',
    careerNote: 'analysis, healthcare, editing, engineering, and detail-critical craft',
    loveNote: 'attentive acts of service, thoughtful listening, and steady everyday reliability',
    everydayExample: 'Friends come to you when they need an honest, well-organized plan or practical help fixing a messy situation.',
    helpfulTip: 'Treat yourself with the same patience and kindness you automatically extend to everyone else.',
  },
  Libra: {
    style: 'diplomatic, aesthetic, and relationship-minded',
    motivation: 'creating balance, fairness, and graceful connection',
    expression: 'with poise, curiosity about others, and an eye for proportion',
    gift: 'the ability to bridge opposing views with tact and charm',
    shadow: 'hesitation when every path involves displeasing someone',
    elementalTone: 'Cardinal Air',
    careerNote: 'mediation, law, art direction, diplomacy, aesthetics, and client strategy',
    loveNote: 'harmonious partnership, mutual consideration, and refined shared culture',
    everydayExample: 'You naturally see both sides of an argument, value good taste, and feel unsettled when tension hangs unresolved.',
    helpfulTip: 'Make the honest choice you believe is right rather than delaying just to keep everybody temporarily pleased.',
  },
  Scorpio: {
    style: 'perceptive, intense, and psychologically honest',
    motivation: 'uncovering hidden truth and experiencing deep transformation',
    expression: 'with quiet magnetism, focus, and zero tolerance for superficiality',
    gift: 'unflinching resilience and transformative emotional depth',
    shadow: 'guarded suspicion or holding tightly to unspoken grievances',
    elementalTone: 'Fixed Water',
    careerNote: 'psychology, investigative work, crisis strategy, finance, and deep research',
    loveNote: 'unspoken loyalty, emotional candor, and deeply transformative intimacy',
    everydayExample: 'Small talk drains you quickly, while real, honest one-on-one conversations and meaningful challenges bring you to life.',
    helpfulTip: 'Practice letting trusted people see your softer side without assuming vulnerability will be used against you.',
  },
  Sagittarius: {
    style: 'expansive, philosophical, and candid',
    motivation: 'pursuing wisdom, freedom, and wider horizons',
    expression: 'with buoyant optimism, humor, and big-picture honesty',
    gift: 'an infectious sense of meaning that lifts people above petty concerns',
    shadow: 'overpromising or speaking bluntly before checking timing',
    elementalTone: 'Mutable Fire',
    careerNote: 'higher learning, publishing, international work, strategy, and mentorship',
    loveNote: 'friendship-first romance, shared exploration, and freedom to grow together',
    everydayExample: 'You thrive when learning something new, planning adventures, or seeing how everyday choices fit a bigger life purpose.',
    helpfulTip: 'Double-check practical details and follow through on small promises so your grand vision turns into real results.',
  },
  Capricorn: {
    style: 'strategic, composed, and enduring',
    motivation: 'achieving mastery and building structures that outlast trends',
    expression: 'through quiet competence, dry wit, and measured determination',
    gift: 'self-discipline and calm authority when stakes are high',
    shadow: 'measuring personal worth strictly through external achievement',
    elementalTone: 'Cardinal Earth',
    careerNote: 'executive strategy, architecture, engineering, law, and lasting institutions',
    loveNote: 'steady commitment, long-range partnership planning, and dependable tenderness',
    everydayExample: 'While others panic under pressure, you quietly break big goals into sensible steps and deliver reliably.',
    helpfulTip: 'Schedule real rest and play without feeling you must earn every relaxing hour through hard work.',
  },
  Aquarius: {
    style: 'original, independent, and future-oriented',
    motivation: 'reimagining systems and honoring authentic individuality',
    expression: 'with objective clarity, inventiveness, and principled curiosity',
    gift: 'visionary insight that spots patterns years ahead of consensus',
    shadow: 'emotional detachment or resisting helpful structure just to stay contrarian',
    elementalTone: 'Fixed Air',
    careerNote: 'technology, systems design, scientific inquiry, civic advocacy, and innovation',
    loveNote: 'intellectual companionship, mutual autonomy, and unprejudiced honesty',
    everydayExample: 'You question rules that do not make sense, connect naturally with diverse groups, and value personal freedom.',
    helpfulTip: 'Stay connected to your feelings and close relationships even when your mind is absorbed in big ideas.',
  },
  Pisces: {
    style: 'imaginative, empathetic, and boundary-softening',
    motivation: 'sensing underlying unity, beauty, and compassion',
    expression: 'through poetic intuition, gentleness, and creative receptivity',
    gift: 'profound empathy and artistic sensitivity to unseen currents',
    shadow: 'absorbing surrounding stress or postponing firm practical boundaries',
    elementalTone: 'Mutable Water',
    careerNote: 'music, visual arts, counseling, healing professions, and imaginative writing',
    loveNote: 'tender compassion, poetic devotion, and gentle emotional attunement',
    everydayExample: 'You pick up unspoken moods instantly, recharge near art, music, or quiet nature, and forgive easily.',
    helpfulTip: 'Protect your time and energy with simple daily routines so other people’s stress does not overwhelm you.',
  },
};

export const DIGNITY_PLAIN_LABELS: Record<EssentialDignity, string> = {
  Domicile: 'Domicile (Home Sign — Very Strong)',
  Exaltation: 'Exaltation (Honored Guest — Amplified)',
  Detriment: 'Detriment (Unconventional — Works Harder)',
  Fall: 'Fall (Sensitive — Learns Through Growth)',
  Peregrine: 'Neutral (Balanced Expression)',
};

const DIGNITY_NOTES: Record<EssentialDignity, string | null> = {
  Domicile:
    'Strong & Natural Fit (Domicile): Because this planet rules this sign, its traits flow easily and confidently without second-guessing.',
  Exaltation:
    'Elevated Strength (Exaltation): Like an honored guest, this planet operates at high clarity, bringing out the noblest qualities of the sign.',
  Detriment:
    'Unconventional Blend (Detriment): This planet works outside its usual comfort zone, often giving you original, creative workarounds rather than textbook reactions.',
  Fall: 'Growth-Focused Blend (Fall): Expressing this planet takes a little extra conscious practice, which builds remarkable empathy and wisdom over time.',
  Peregrine: null,
};

const PLANET_LENS: Record<
  PlanetName,
  {
    coreRole: string;
    plainSubtitle: string;
    houseVerb: string;
    howItOperates: (sign: ZodiacSignName, t: SignTone) => string;
  }
> = {
  Sun: {
    coreRole: 'Core Identity & Life Purpose',
    plainSubtitle: 'Your main personality, willpower, and what makes you feel truly alive',
    houseVerb: 'conscious vitality, confidence, and central life purpose shine brightest',
    howItOperates: (sign, t) =>
      `With your Sun in ${sign} (${t.elementalTone}), your conscious identity is anchored in being ${t.style}. You feel most energized when ${t.motivation}, expressing yourself ${t.expression}. Your natural superpower is ${t.gift}, while your biggest growth edge is handling ${t.shadow}.`,
  },
  Moon: {
    coreRole: 'Emotional Instincts & Inner Comfort',
    plainSubtitle: 'Your private feelings, gut instincts, and what you need to feel safe',
    houseVerb: 'emotional nourishment, instinctive security, and private memory center',
    howItOperates: (sign, t) =>
      `A Moon in ${sign} shapes an emotional world that is ${t.style}. Deep down, your instincts crave ${t.motivation}, and you process feelings ${t.expression}. In close relationships, your emotional strength is ${t.gift}; under stress, watch out for ${t.shadow}.`,
  },
  Mercury: {
    coreRole: 'Thought Process & Communication',
    plainSubtitle: 'How you think, learn, make decisions, and talk with others',
    houseVerb: 'analytical focus, curiosity, writing, and daily exchanges concentrate',
    howItOperates: (sign, t) =>
      `Mercury in ${sign} shapes how you gather information, solve problems, and speak. Your thinking style is ${t.style}, drawn toward ${t.motivation}. In conversation and writing, you communicate ${t.expression}, bringing ${t.gift} while guarding against ${t.shadow}.`,
  },
  Venus: {
    coreRole: 'Affection, Harmony & Personal Values',
    plainSubtitle: 'How you love, what attracts you, and what brings you joy and beauty',
    houseVerb: 'pleasure, social grace, artistic sensibility, and relational harmony flourish',
    howItOperates: (sign, t) =>
      `Venus in ${sign} guides how you show affection, build friendships, and enjoy life. Your heart leans ${t.style}, valuing ${t.motivation}. You express care ${t.expression}, offering loved ones ${t.gift} while learning to balance ${t.shadow}.`,
  },
  Mars: {
    coreRole: 'Drive, Courage & Initiative',
    plainSubtitle: 'How you take action, pursue goals, and handle frustration',
    houseVerb: 'ambition, decisive action, courage, and boundary-setting mobilize',
    howItOperates: (sign, t) =>
      `Mars in ${sign} fuels your motivation, energy levels, and courage. When chasing a goal or standing up for yourself, your approach is ${t.style}, energized by ${t.motivation}. You take action ${t.expression}, backed by ${t.gift}, though frustration can look like ${t.shadow}.`,
  },
  Jupiter: {
    coreRole: 'Growth, Wisdom & Opportunity',
    plainSubtitle: 'Where luck, optimism, learning, and big opportunities open up',
    houseVerb: 'expansion, generosity, good fortune, and philosophical optimism open up',
    howItOperates: (sign, t) =>
      `Jupiter in ${sign} highlights where confidence and good opportunities expand naturally. Your approach to growth is ${t.style}, finding meaning through ${t.motivation}. Doors open most easily when you act ${t.expression}, sharing ${t.gift} without drifting into ${t.shadow}.`,
  },
  Saturn: {
    coreRole: 'Discipline, Mastery & Long-Term Craft',
    plainSubtitle: 'Where you build patience, responsibility, and lasting achievement',
    houseVerb: 'accountability, patient structure, resilience, and earned authority build over time',
    howItOperates: (sign, t) =>
      `Saturn in ${sign} shows where life asks for steady effort, patience, and maturity. Your relationship with responsibility is ${t.style}, growing stronger through ${t.motivation}. Over the years, you earn deep respect ${t.expression}, turning ${t.shadow} into ${t.gift}.`,
  },
  Uranus: {
    coreRole: 'Originality & Independence',
    plainSubtitle: 'How you innovate, break old routines, and express your unique streak',
    houseVerb: 'unconventional breakthroughs, autonomy, and sudden insight spark change',
    howItOperates: (sign, t) =>
      `Uranus in ${sign} blends generational change with your personal need for freedom. Where routines feel outdated, your instinct is ${t.style}, sparked by ${t.motivation}. Through its house and aspects, you innovate ${t.expression}, contributing ${t.gift}.`,
  },
  Neptune: {
    coreRole: 'Imagination, Idealism & Intuition',
    plainSubtitle: 'Your dreams, creativity, empathy, and spiritual sensitivity',
    houseVerb: 'creative dreaming, empathy, idealism, and subtle intuition dissolve rigid limits',
    howItOperates: (sign, t) =>
      `Neptune in ${sign} colors your imagination and intuition with a tone that is ${t.style}. Your creative ideals gravitate toward ${t.motivation}, sensing subtle feelings ${t.expression}. Pairing ${t.gift} with common-sense boundaries keeps you grounded.`,
  },
  Pluto: {
    coreRole: 'Deep Renewal & Resilience',
    plainSubtitle: 'How you transform after major life chapters and tap inner strength',
    houseVerb: 'profound transformation, emotional intensity, and quiet regeneration unfold',
    howItOperates: (sign, t) =>
      `Pluto in ${sign} reflects a deep, generational theme of renewal that turns personal through its house and aspects. During major life transitions, your resilience is ${t.style}, driven by ${t.motivation}. You rebuild ${t.expression}, drawing on ${t.gift}.`,
  },
};

const HOUSE_ARENA_DETAIL: Record<number, { plainTitle: string; arena: string; expression: string }> = {
  1: {
    plainTitle: 'Self, Appearance & First Impressions',
    arena: 'personal identity, physical energy, and first impressions',
    expression:
      'making this planet immediately noticeable in your posture, tone, and how you greet new situations',
  },
  2: {
    plainTitle: 'Money, Values & Self-Worth',
    arena: 'earned income, material security, self-worth, and practical talents',
    expression:
      'tying your confidence and stability directly to what you build, earn, and value consistently',
  },
  3: {
    plainTitle: 'Communication, Learning & Daily Life',
    arena: 'everyday conversations, writing, siblings, neighbors, and short trips',
    expression:
      'keeping your mind busy with reading, sharing ideas, and connecting with people around you',
  },
  4: {
    plainTitle: 'Home, Family & Private Roots',
    arena: 'home life, family background, heritage, and private peace of mind',
    expression:
      'shaping how you recharge behind closed doors and build a warm emotional foundation',
  },
  5: {
    plainTitle: 'Creativity, Romance & Fun',
    arena: 'creative hobbies, dating, playfulness, children, and joy',
    expression:
      'inviting you to take heartfelt creative risks and enjoy life without overthinking',
  },
  6: {
    plainTitle: 'Work Habits, Health & Daily Routine',
    arena: 'daily schedules, wellness, practical service, and day-to-day craft',
    expression:
      'helping you feel your best when your everyday routines, health habits, and work flow smoothly',
  },
  7: {
    plainTitle: 'Marriage, Partnerships & Close Allies',
    arena: 'committed love, business partnerships, marriage, and one-on-one agreements',
    expression:
      'showing traits you admire in close partners and lessons you learn through teamwork',
  },
  8: {
    plainTitle: 'Deep Trust, Shared Resources & Renewal',
    arena: 'deep emotional intimacy, shared finances, healing, and major life changes',
    expression:
      'pulling you past small talk into fearless honesty, trust, and meaningful personal growth',
  },
  9: {
    plainTitle: 'Travel, Higher Learning & Life Philosophy',
    arena: 'higher education, travel, beliefs, publishing, and big-picture meaning',
    expression:
      'expanding your mind through new cultures, study, and searching for deeper truth',
  },
  10: {
    plainTitle: 'Career, Reputation & Public Impact',
    arena: 'career direction, public reputation, leadership, and lifelong achievements',
    expression:
      'putting this planet front and center in your professional path and how the wider world knows you',
  },
  11: {
    plainTitle: 'Friendships, Communities & Future Dreams',
    arena: 'friend circles, teamwork, social causes, and long-term hopes',
    expression:
      'connecting your personal talents to supportive groups, allies, and shared goals',
  },
  12: {
    plainTitle: 'Rest, Dreams & Inner Reflection',
    arena: 'quiet solitude, dreams, subconscious habits, and private compassion',
    expression:
      'working quietly behind the scenes, where rest, journaling, and intuition recharge your spirit',
  },
};

export function getHousePlainTitle(houseNum: number): string {
  return HOUSE_ARENA_DETAIL[houseNum]?.plainTitle ?? `House ${houseNum}`;
}

export function getAspectPlainBadge(type: AspectTypeName): string {
  switch (type) {
    case 'Conjunction':
      return 'Blended Energy (Strong Focus)';
    case 'Trine':
      return 'Natural Flow (Easy Talent)';
    case 'Sextile':
      return 'Helpful Link (Opportunity)';
    case 'Square':
      return 'Creative Friction (Motivates Action)';
    case 'Opposition':
      return 'Balancing Mirror (Needs Harmony)';
  }
}

export function getPlanetSignInterpretation(position: PlanetPosition): {
  role: string;
  plainSubtitle: string;
  text: string;
  everydayExample: string;
  helpfulTip: string;
  decanNote: string;
  dignityNote: string | null;
  houseContext: string | null;
  retrogradeNote: string | null;
} {
  const tone = SIGN_PROFILES[position.sign];
  const lens = PLANET_LENS[position.planet];
  const decanNote = `Sub-tone (Decan ${position.decan} of ${position.sign}): Adds a gentle ${position.decanRuler} flavor, blending extra ${PLANET_LENS[position.decanRuler].coreRole.toLowerCase()} into how you express ${position.sign}.`;
  const dignityNote = DIGNITY_NOTES[position.dignity];

  let houseContext: string | null = null;
  if (position.house !== null) {
    const houseMeta = HOUSES_GUIDE.find((h) => h.number === position.house);
    const arenaInfo = HOUSE_ARENA_DETAIL[position.house];
    if (houseMeta && arenaInfo) {
      houseContext = `Life Area — House ${position.house} (${arenaInfo.plainTitle}): Here, your ${lens.houseVerb}. In plain terms, this shows up around ${arenaInfo.arena}—${arenaInfo.expression}.`;
    }
  }

  let retrogradeNote: string | null = null;
  if (position.isRetrograde) {
    retrogradeNote = `Retrograde (℞): Moving backward in the sky (${Math.abs(position.speedDegPerDay).toFixed(2)}°/day) from Earth’s view. This doesn’t mean anything is “broken”—it simply means your ${position.planet} energy works more privately and thoughtfully first before you share it outwardly.`;
  }

  return {
    role: lens.coreRole,
    plainSubtitle: lens.plainSubtitle,
    text: lens.howItOperates(position.sign, tone),
    everydayExample: tone.everydayExample,
    helpfulTip: tone.helpfulTip,
    decanNote,
    dignityNote,
    houseContext,
    retrogradeNote,
  };
}

export function getRisingSignInterpretation(sign: ZodiacSignName): string {
  const t = SIGN_PROFILES[sign];
  return `With ${sign} rising on the eastern horizon when you were born, people immediately sense a tone that is ${t.style}. Before anyone learns your Sun or Moon sign, they see you act ${t.expression}. Think of your Rising Sign as the front door of your chart—it sets the style for how you approach new experiences using ${t.gift}, while reminding you to watch for ${t.shadow}.`;
}

export function getLunarPhaseInterpretation(phaseName: string, angleDeg: number): string {
  const map: Record<string, string> = {
    'New Moon': `Born near a New Moon (${angleDeg.toFixed(0)}° Sun–Moon angle), you carry fresh-start energy—thriving when launching new ideas and trusting your gut instinct.`,
    'Waxing Crescent': `Born under a Waxing Crescent Moon (${angleDeg.toFixed(0)}° angle), you combine fresh enthusiasm with quiet determination to push past early obstacles.`,
    'First Quarter': `Born at the First Quarter Moon (${angleDeg.toFixed(0)}° angle), you are built for turning challenges into concrete action and measurable progress.`,
    'Waxing Gibbous': `Born under a Waxing Gibbous Moon (${angleDeg.toFixed(0)}° angle), you naturally love refining skills, improving systems, and making things work better.`,
    'Full Moon': `Born near a Full Moon (${angleDeg.toFixed(0)}° angle), relationships act like a vivid mirror—helping you balance your own goals with other people’s perspectives.`,
    'Waning Gibbous': `Born under a Waning Gibbous Moon (${angleDeg.toFixed(0)}° angle), you naturally gather life lessons and enjoy sharing practical wisdom as a mentor or friend.`,
    'Last Quarter': `Born at the Last Quarter Moon (${angleDeg.toFixed(0)}° angle), you question outdated habits thoughtfully and reshape traditions into what truly fits you.`,
    'Waning Crescent': `Born under a Waning Crescent Moon (${angleDeg.toFixed(0)}° angle), you possess deep reflection, strong intuition, and a gift for bringing chapters to peaceful closure.`,
  };
  return map[phaseName] ?? `Your birth Moon phase (${phaseName}) shapes how your conscious goals and emotional instincts work together.`;
}

export function getLunarNodeInterpretation(northNode: ChartPoint, southNode: ChartPoint): string {
  const nnTone = SIGN_PROFILES[northNode.sign];
  const snTone = SIGN_PROFILES[southNode.sign];
  const houseClause = northNode.house
    ? ` In House ${northNode.house} (${HOUSE_ARENA_DETAIL[northNode.house].plainTitle}), you grow fastest whenever you lean bravely into ${HOUSE_ARENA_DETAIL[northNode.house].arena}.`
    : '';
  return `In plain English, your North Node (${northNode.sign}) shows the direction where life invites you to grow—learning to be more ${nnTone.style} and centered on ${nnTone.motivation}. Your South Node (${southNode.sign}) represents habits that already feel easy (${snTone.gift}), which serve you best when you don’t let ${snTone.shadow} keep you stuck on autopilot.${houseClause}`;
}

export function getPartOfFortuneInterpretation(pof: ChartPoint, isDayChart: boolean | null): string {
  const tone = SIGN_PROFILES[pof.sign];
  const sectLabel =
    isDayChart === null
      ? ''
      : isDayChart
      ? ' (using the daytime birth formula)'
      : ' (using the nighttime birth formula)';
  const houseNote = pof.house
    ? ` Placed in House ${pof.house} (${HOUSE_ARENA_DETAIL[pof.house].plainTitle}), natural luck and satisfaction flow around ${HOUSE_ARENA_DETAIL[pof.house].arena}.`
    : '';
  return `Your Part of Fortune in ${pof.sign}${sectLabel} points to your natural "sweet spot" in life—things click smoothly when you embrace ${tone.motivation}.${houseNote}`;
}

export function getChartRulerInterpretation(chart: NatalChartResult): string | null {
  if (!chart.chartRuler || !chart.ascendant) return null;
  const r = chart.chartRuler;
  const rTone = SIGN_PROFILES[r.sign];
  const houseText = r.house
    ? ` in House ${r.house} (${HOUSE_ARENA_DETAIL[r.house].plainTitle})`
    : '';
  return `Because ${chart.ascendant.sign} is your Rising Sign, ${r.planet} acts as your Chart Ruler—essentially the “captain” steering your birth chart. Sitting in ${r.sign}${houseText}, it focuses your life energy on ${rTone.motivation}, expressed ${rTone.expression}.`;
}

export function getHemisphereInterpretation(chart: NatalChartResult): string | null {
  if (!chart.hemispheresCount || !chart.houseTypesCount) return null;
  const h = chart.hemispheresCount;
  const ew =
    h.Eastern > h.Western
      ? `Self-Driven Focus (${h.Eastern} East vs. ${h.Western} West): You prefer taking charge and shaping outcomes directly rather than waiting on others.`
      : h.Western > h.Eastern
      ? `Relationship & Teamwork Focus (${h.Western} West vs. ${h.Eastern} East): Many of your biggest milestones arrive through partnerships, clients, and collaboration.`
      : `Balanced Independence & Teamwork (${h.Eastern} East / ${h.Western} West): You switch comfortably between working solo and teaming up.`;

  const ns =
    h.Southern > h.Northern
      ? `Public & Career Visibility (${h.Southern} Top vs. ${h.Northern} Bottom): Your energy leans outward toward community, goals, and career achievement.`
      : h.Northern > h.Southern
      ? `Private Roots & Inner Life (${h.Northern} Bottom vs. ${h.Southern} Top): Your deepest fulfillment comes from home, family, inner peace, and quiet mastery.`
      : `Balanced Private & Public Life (${h.Northern} Bottom / ${h.Southern} Top): You invest evenly in home foundations and outward career goals.`;

  return `${ew} ${ns}`;
}

export function getHouseDetailedReading(cusp: HouseCusp): string {
  const guide = HOUSES_GUIDE.find((h) => h.number === cusp.house)!;
  const plainTitle = getHousePlainTitle(cusp.house);
  const signTone = SIGN_PROFILES[cusp.sign];
  const rulerPlacement = cusp.rulerHouse
    ? ` Its “manager” planet (${cusp.ruler}) sits in ${cusp.rulerSign} inside House ${cusp.rulerHouse}, tying ${plainTitle.toLowerCase()} directly to ${getHousePlainTitle(cusp.rulerHouse).toLowerCase()}.`
    : ` Its “manager” planet is ${cusp.ruler} in ${cusp.rulerSign}.`;
  const occupantNote =
    cusp.planets.length > 0
      ? ` Because ${cusp.planets.join(', ')} sit right inside this house, this area is an active priority throughout your life.`
      : ` Even with no planets inside this house, you naturally handle it in a ${signTone.style} way.`;

  return `${guide.meaning} With ${cusp.sign} leading this house, you approach ${guide.lifeAreas.slice(0, 2).join(' and ').toLowerCase()} ${signTone.expression}.${rulerPlacement}${occupantNote}`;
}

const SPECIFIC_PAIR_ASPECTS: Record<
  string,
  { fused: string; harmonious: string; dynamic: string }
> = {
  'Moon-Sun': {
    fused:
      'Your goals (Sun) and your feelings (Moon) pull in the exact same direction—giving clear intuition about what you want and how you feel.',
    harmonious:
      'What you want to achieve in life and what makes you feel emotionally happy support each other smoothly.',
    dynamic:
      'Sometimes your head/ambition (Sun) wants one thing while your heart/mood (Moon) needs another—learning to honor both brings deep self-awareness.',
  },
  'Mercury-Sun': {
    fused:
      'Your voice and ideas sit front and center in your personality; thinking, writing, and speaking are core to who you are.',
    harmonious: 'Clear thinking reinforces your confidence effortlessly.',
    dynamic: 'Lively debate keeps your ideas sharp and well-tested.',
  },
  'Sun-Venus': {
    fused:
      'Warmth, charm, and an appreciation for beauty blend straight into your personality, making people feel welcome around you.',
    harmonious:
      'Social grace, kindness, and creative taste come naturally, helping you build warm friendships and romance.',
    dynamic:
      'Learning to balance keeping the peace with standing up for your true desires deepens both your love life and creativity.',
  },
  'Mars-Sun': {
    fused:
      'Confidence and drive team up strongly—when you set your sights on something, people immediately notice your stamina and determination.',
    harmonious:
      'Your willpower turns smoothly into practical, confident action without unnecessary burnout.',
    dynamic:
      'Strong drive meets bold independence; channeling passion into focused goals keeps impatience from getting in your way.',
  },
  'Jupiter-Sun': {
    fused:
      'Natural optimism, generosity, and big-picture confidence expand your presence and attract helpful people.',
    harmonious:
      'Positive outlook and steady faith in growth bring mentors, travel, and broad opportunities.',
    dynamic:
      'Big dreams push you beyond comfort zones—reminding you to pair bold leaps with realistic daily planning.',
  },
  'Saturn-Sun': {
    fused:
      'Quiet integrity, reliability, and high personal standards grow stronger every decade—turning early self-pressure into lasting respect.',
    harmonious:
      'Steady self-discipline helps you transform ambitious goals into real, durable achievements.',
    dynamic:
      'You may feel extra pressure to prove yourself early in life; patient consistency turns self-doubt into rock-solid confidence.',
  },
  'Moon-Venus': {
    fused:
      'Gentle emotional warmth pairs with natural charm, creating affectionate, comforting relationships and a love of beauty at home.',
    harmonious:
      'Caring instincts and easy diplomacy help you nurture peaceful homes and sincere bonds.',
    dynamic:
      'Balancing deep emotional sensitivity with relationship harmony teaches healthy boundaries alongside genuine kindness.',
  },
  'Mars-Moon': {
    fused:
      'Your feelings turn quickly into protective action—when you care, your passion and gut courage leave zero doubt.',
    harmonious:
      'Emotional instincts and courageous follow-through cooperate smoothly when defending what matters.',
    dynamic:
      'Quick emotional reactions can spark impatient responses; taking a brief breath turns fiery feelings into steady courage.',
  },
  'Moon-Saturn': {
    fused:
      'Deep emotional loyalty and protective self-control run strong—allowing loved ones in gently softens inner pressure.',
    harmonious:
      'Calm emotional steadiness makes you a dependable rock that friends and family trust in tough times.',
    dynamic:
      'Keeping feelings guarded can feel safer at first; trusting close allies with vulnerability unlocks lasting emotional peace.',
  },
  'Mercury-Venus': {
    fused:
      'Tactful words and artistic taste color your speech and writing with natural warmth and diplomacy.',
    harmonious:
      'Warm phrasing and genuine curiosity help soothe conflicts and put feelings into clear words.',
    dynamic: 'Honest clarity and diplomatic grace keep each other lively.',
  },
  'Mars-Mercury': {
    fused:
      'Quick thinking, sharp wit, and direct honesty—especially strong when paired with patient listening.',
    harmonious:
      'Clear thinking and fast follow-through work together briskly to turn ideas into finished plans.',
    dynamic:
      'Fast, assertive thoughts make you a sharp problem-solver; mindful pacing keeps blunt words from hurting feelings unintentionally.',
  },
  'Mars-Venus': {
    fused:
      'Vivid romantic spark blending passionate drive with heartfelt charm and creative energy.',
    harmonious:
      'Passion and affection stay balanced, supporting healthy attraction, creativity, and playful romance.',
    dynamic:
      'Lively pull between independence and closeness keeps relationships exciting while teaching give-and-take.',
  },
  'Jupiter-Saturn': {
    fused:
      'Big vision and grounded realism sit side by side—able to build ambitious projects on solid foundations.',
    harmonious:
      'Measured optimism balances bold growth with practical timing across work and personal goals.',
    dynamic:
      'Pushing between dreaming big and playing it safe teaches smart timing across major life milestones.',
  },
};

export function describeAspectPair(aspect: ChartAspect): string {
  const key = [aspect.planetA, aspect.planetB].sort().join('-');
  const pairEntry = SPECIFIC_PAIR_ASPECTS[key];

  if (pairEntry) {
    const specific =
      aspect.type === 'Conjunction'
        ? pairEntry.fused
        : aspect.nature === 'Harmonious'
        ? pairEntry.harmonious
        : pairEntry.dynamic;
    return `${specific} (Strength: ${aspect.formattedOrb} off exact · ${getAspectPlainBadge(aspect.type)})`;
  }

  const relationPhrase: Record<ChartAspect['type'], string> = {
    Conjunction: 'blends directly together with',
    Sextile: 'creates a helpful teamwork link with',
    Square: 'pushes growth through friction with',
    Trine: 'flows easily alongside',
    Opposition: 'acts as a balancing mirror with',
  };

  return `${aspect.planetA} ${relationPhrase[aspect.type]} ${aspect.planetB} (${aspect.formattedOrb} off exact), connecting ${PLANET_LENS[aspect.planetA].coreRole.toLowerCase()} with ${PLANET_LENS[aspect.planetB].coreRole.toLowerCase()}.`;
}

export function describeAngleAspect(aspect: AngleAspect): string {
  const targetDesc =
    aspect.angleName === 'Ascendant'
      ? 'your outer personality, energy, and first impressions'
      : 'your career path, reputation, and public goals';
  const verb =
    aspect.type === 'Conjunction'
      ? 'sits right on'
      : aspect.nature === 'Harmonious'
      ? 'supports and boosts'
      : 'challenges and sharpens';
  return `${aspect.planet} ${verb} ${targetDesc} (${aspect.formattedOrb} off exact), making ${aspect.planet}’s style very noticeable in how people experience you.`;
}

export interface NatalSynthesis {
  cosmicOverview: string;
  corePersonality: string;
  emotionalPatterns: string;
  communicationStyle: string;
  loveAndRelationships: string;
  careerAndAmbitions: string;
  karmicAndNodes: string;
  strengths: string[];
  challenges: string[];
  personalGrowthThemes: string;
}

export function generateNatalSynthesis(chart: NatalChartResult): NatalSynthesis {
  const byName = (name: PlanetName) => chart.planets.find((p) => p.planet === name)!;
  const sun = byName('Sun');
  const moon = byName('Moon');
  const mercury = byName('Mercury');
  const venus = byName('Venus');
  const mars = byName('Mars');
  const jupiter = byName('Jupiter');
  const saturn = byName('Saturn');

  const sunTone = SIGN_PROFILES[sun.sign];
  const moonTone = SIGN_PROFILES[moon.sign];
  const mercTone = SIGN_PROFILES[mercury.sign];
  const venusTone = SIGN_PROFILES[venus.sign];
  const marsTone = SIGN_PROFILES[mars.sign];
  const saturnTone = SIGN_PROFILES[saturn.sign];

  const sortedElements = Object.entries(chart.elementsCount).sort((a, b) => b[1] - a[1]);
  const dominantElement = sortedElements[0][0];
  const leastElement = sortedElements[sortedElements.length - 1][0];

  const sortedModalities = Object.entries(chart.modalitiesCount).sort((a, b) => b[1] - a[1]);
  const dominantModality = sortedModalities[0][0];

  const retroPlanets = chart.planets.filter((p) => p.isRetrograde).map((p) => p.planet);
  const tightestAspect = chart.aspects[0];
  const harmoniousCount = chart.aspects.filter((a) => a.nature === 'Harmonious').length;
  const dynamicCount = chart.aspects.filter((a) => a.nature === 'Dynamic').length;

  const elementPlain: Record<string, string> = {
    Fire: 'Fire (passionate, enthusiastic, and action-ready)',
    Earth: 'Earth (practical, steady, and grounded)',
    Air: 'Air (curious, social, and idea-driven)',
    Water: 'Water (empathetic, intuitive, and deeply feeling)',
  };

  const modalityPlain: Record<string, string> = {
    Cardinal: 'Cardinal (self-starter energy that loves initiating new chapters)',
    Fixed: 'Fixed (loyal, determined energy that finishes what it starts)',
    Mutable: 'Mutable (flexible, adaptable energy that adjusts smoothly to change)',
  };

  const sectText =
    chart.isDayChart === null
      ? ''
      : chart.isDayChart
      ? 'You were born during daylight hours (a Day Chart), which tends to bring your outward goals and leadership qualities into clearer public view.'
      : 'You were born at night (a Night Chart), which deepens your intuition, inner emotional awareness, and thoughtful reflection.';

  const cosmicOverview = `${sectText} Born during a ${chart.lunarPhase.name} (${chart.lunarPhase.illuminationPct}% lunar brightness), your chart leans most strongly toward ${elementPlain[dominantElement]} (${sortedElements[0][1]} out of 10 placements) and ${modalityPlain[dominantModality]} (${sortedModalities[0][1]}/10). Overall, your balance is ${
    chart.polaritiesCount.Yang >= chart.polaritiesCount.Yin
      ? `outward & action-oriented (${chart.polaritiesCount.Yang} Active vs ${chart.polaritiesCount.Yin} Reflective placements)`
      : `reflective & receptive (${chart.polaritiesCount.Yin} Reflective vs ${chart.polaritiesCount.Yang} Active placements)`
  }.`;

  const risingText = chart.ascendant
    ? `and come across outwardly through a ${chart.ascendant.sign} Rising sign (${SIGN_PROFILES[chart.ascendant.sign].style})`
    : `while your Rising Sign requires an exact birth time`;

  const corePersonality = `Your core identity pairs a ${sun.sign} Sun with a ${moon.sign} Moon, ${risingText}. In everyday life, you are energized by ${sunTone.motivation}, moving ${sunTone.expression}. ${
    tightestAspect
      ? `Your strongest planetary connection is ${tightestAspect.planetA} ${tightestAspect.type.toLowerCase()} ${tightestAspect.planetB} (${tightestAspect.formattedOrb} orb), making that blend a signature part of your personality.`
      : ''
  }`;

  const emotionalPatterns = `Emotionally, your ${moon.sign} Moon needs ${moonTone.motivation} to feel truly calm and settled.${
    moon.house
      ? ` Because it sits in House ${moon.house} (${HOUSE_ARENA_DETAIL[moon.house].plainTitle}), your moods connect closely with ${HOUSE_ARENA_DETAIL[moon.house].arena}.`
      : ''
  } While your Sun pursues ${sunTone.style} goals, your inner self recharges ${moonTone.expression}.${
    sun.element !== moon.element
      ? ` Having your Sun in ${sun.element} and Moon in ${moon.element} means your public drive and private feelings have slightly different styles—honoring both brings deep balance.`
      : ` Having both Sun and Moon in ${sun.element} means your outer choices and gut feelings naturally agree.`
  }`;

  const communicationStyle = `Mercury in ${mercury.sign}${mercury.isRetrograde ? ' (Retrograde)' : ''} gives you a mind that is ${mercTone.style}. You organize thoughts ${mercTone.expression}, excelling at ${mercTone.gift}.${
    mercury.isRetrograde
      ? ' Because Mercury was retrograde at birth, you think things through carefully before speaking and often do your sharpest thinking in writing or quiet review.'
      : ' Direct Mercury energy supports quick, clear everyday conversation.'
  }`;

  const loveAndRelationships = `In love and close friendships, Venus in ${venus.sign} looks for ${venusTone.loveNote}. Paired with Mars in ${mars.sign}, affection and drive show ${marsTone.expression}. Relationships flourish when partners appreciate ${venusTone.gift} while giving both closeness and space to grow.`;

  const mcContext = chart.midheaven
    ? `Your Midheaven (career peak) in ${chart.midheaven.sign} points your public path toward ${SIGN_PROFILES[chart.midheaven.sign].careerNote}, while `
    : '';
  const careerAndAmbitions = `${mcContext}Mars in ${mars.sign} energizes ${marsTone.careerNote}. Saturn in ${saturn.sign} rewards patience around ${saturnTone.motivation}, and Jupiter in ${jupiter.sign} opens doors whenever you share ${SIGN_PROFILES[jupiter.sign].gift}.`;

  const karmicAndNodes = `${getLunarNodeInterpretation(chart.northNode, chart.southNode)}${
    chart.partOfFortune ? ' ' + getPartOfFortuneInterpretation(chart.partOfFortune, chart.isDayChart) : ''
  }`;

  const strengths = [
    `${sun.sign} Sun strength: ${capitalize(sunTone.gift)}.`,
    `${moon.sign} Moon empathy: ${capitalize(moonTone.gift)}.`,
    `Strong ${dominantElement} balance (${sortedElements[0][1]}/10 placements) giving natural confidence in ${dominantElement.toLowerCase()} qualities.`,
    harmoniousCount >= dynamicCount
      ? `${harmoniousCount} harmonious aspects giving smooth natural teamwork between different parts of your personality.`
      : `${dynamicCount} dynamic aspects fueling strong ambition, grit, and creative problem-solving.`,
  ];

  const challenges = [
    `${sun.sign} Sun blind spot: Watch out for ${sunTone.shadow}.`,
    `${moon.sign} Moon habit: Notice when stress pulls you toward ${moonTone.shadow}.`,
    `Quieter ${leastElement} energy (${sortedElements[sortedElements.length - 1][1]}/10 placements) that improves with deliberate practice.`,
    retroPlanets.length > 0
      ? `Being patient with ${retroPlanets.length} reflective retrograde planet${retroPlanets.length > 1 ? 's' : ''} (${retroPlanets.join(', ')}) instead of overthinking.`
      : `Remembering to slow down and check in emotionally instead of rushing ahead nonstop.`,
  ];

  const personalGrowthThemes = `Over time, your growth comes from pairing your ${sun.sign} desire for ${sunTone.motivation} with Saturn in ${saturn.sign}’s patience around ${saturnTone.gift}. Practicing your quieter ${leastElement} side—and working consciously with ${
    tightestAspect ? `${tightestAspect.planetA} and ${tightestAspect.planetB}` : `your ${moon.sign} Moon`
  }—turns natural talent into lasting wisdom.`;

  return {
    cosmicOverview,
    corePersonality,
    emotionalPatterns,
    communicationStyle,
    loveAndRelationships,
    careerAndAmbitions,
    karmicAndNodes,
    strengths,
    challenges,
    personalGrowthThemes,
  };
}

/**
 * Generates an easy-to-read, jargon-free text summary written specifically for non-professionals.
 */
export function generatePlainEnglishSummary(
  chart: NatalChartResult,
  mode: 'simple' | 'detailed' = 'simple'
): string {
  const byName = (name: PlanetName) => chart.planets.find((p) => p.planet === name)!;
  const sun = byName('Sun');
  const moon = byName('Moon');
  const mercury = byName('Mercury');
  const venus = byName('Venus');
  const mars = byName('Mars');
  const jupiter = byName('Jupiter');
  const saturn = byName('Saturn');

  const sunT = SIGN_PROFILES[sun.sign];
  const moonT = SIGN_PROFILES[moon.sign];
  const mercT = SIGN_PROFILES[mercury.sign];
  const venusT = SIGN_PROFILES[venus.sign];
  const marsT = SIGN_PROFILES[mars.sign];
  const nnT = SIGN_PROFILES[chart.northNode.sign];

  const sortedElements = Object.entries(chart.elementsCount).sort((a, b) => b[1] - a[1]);
  const topEl = sortedElements[0][0];
  const elementSummary: Record<string, string> = {
    Fire: 'warm, enthusiastic, and action-oriented',
    Earth: 'grounded, practical, and dependable',
    Air: 'curious, communicative, and thoughtful',
    Water: 'empathetic, intuitive, and emotionally deep',
  };

  const label = chart.input.name ? `${chart.input.name}’s` : 'Your';
  const timeInfo = chart.input.unknownTime
    ? 'birth time unknown'
    : `${chart.input.birthTime} (${chart.input.timezone})`;

  const lines: string[] = [
    `${label.toUpperCase()} PLAIN-ENGLISH BIRTH CHART GUIDE`,
    `Born ${chart.input.birthDate} (${timeInfo}) in ${chart.input.city}, ${chart.input.country}`,
    ``,
    `1. THE BIG PICTURE`,
    `Think of your birth chart as a snapshot of the sky the moment you arrived. Overall, your chart leans heavily toward ${topEl} energy (${sortedElements[0][1]} of 10 planets), which makes your everyday personality feel naturally ${elementSummary[topEl]}.`,
    ``,
    `2. WHO YOU ARE AT YOUR CORE (Sun in ${sun.sign}${sun.house ? `, House ${sun.house}` : ''})`,
    `Your Sun Sign is the heart of who you are. With a ${sun.sign} Sun, you are ${sunT.style}, and you feel happiest when ${sunT.motivation}. ${sunT.everydayExample} Helpful reminder: ${sunT.helpfulTip}`,
    ``,
    `3. HOW YOU FEEL ON THE INSIDE (Moon in ${moon.sign}${moon.house ? `, House ${moon.house}` : ''})`,
    `Your Moon Sign describes your private emotions and gut instincts. A ${moon.sign} Moon needs ${moonT.motivation} to feel calm and secure. Around close friends and family, your gift is ${moonT.gift}.`,
    ``,
    chart.ascendant
      ? `4. YOUR FIRST IMPRESSION (Rising Sign in ${chart.ascendant.sign})\nPeople meeting you for the first time notice your ${chart.ascendant.sign} Rising energy right away: ${SIGN_PROFILES[chart.ascendant.sign].style}. It acts like the front door to your chart, shaping how you enter new spaces.`
      : `4. YOUR FIRST IMPRESSION (Rising Sign Unavailable)\nBecause your exact birth time wasn’t entered, your Rising Sign and life-area Houses couldn’t be calculated. Everything else below is still completely accurate for your birthday.`,
  ];

  if (mode === 'detailed') {
    lines.push(
      ``,
      `5. HOW YOU THINK & COMMUNICATE (Mercury in ${mercury.sign}${mercury.isRetrograde ? ' · Reflective Retrograde' : ''})`,
      `You think and learn in a way that is ${mercT.style}, naturally bringing ${mercT.gift} to everyday conversations.${mercury.isRetrograde ? ' Because Mercury was retrograde at birth, you process big ideas privately before speaking them out loud.' : ''}`,
      ``,
      `6. LOVE, FRIENDSHIP & VALUES (Venus in ${venus.sign} & Mars in ${mars.sign})`,
      `In relationships, Venus in ${venus.sign} looks for ${venusT.loveNote}. Meanwhile, Mars in ${mars.sign} shows how you chase goals and stand your ground—acting ${marsT.expression}.`,
      ``,
      `7. WORK, LUCK & LONG-TERM SUCCESS (Jupiter in ${jupiter.sign}, Saturn in ${saturn.sign}${chart.midheaven ? `, Midheaven in ${chart.midheaven.sign}` : ''})`,
      `Opportunity opens naturally when you lean into ${SIGN_PROFILES[jupiter.sign].gift}, while long-term career respect builds steadily around ${SIGN_PROFILES[saturn.sign].careerNote}.`,
      ``,
      `8. YOUR BIGGEST LIFE LESSON & GROWTH DIRECTION (North Node in ${chart.northNode.sign})`,
      `Life rewards you most when you step outside old habits and practice being ${nnT.style}, focusing on ${nnT.motivation}.${chart.aspects[0] ? ` Keep an eye on your strongest planet link (${chart.aspects[0].planetA} ${chart.aspects[0].type.toLowerCase()} ${chart.aspects[0].planetB}): ${describeAspectPair(chart.aspects[0])}` : ''}`
    );
  } else {
    lines.push(
      ``,
      `5. THINKING, LOVE & DIRECTION IN ONE MINUTE`,
      `• Thinking & Talking (Mercury in ${mercury.sign}): You communicate in a ${mercT.style} way.`,
      `• Love & Joy (Venus in ${venus.sign}): You value ${venusT.loveNote}.`,
      `• Drive & Action (Mars in ${mars.sign}): You go after goals ${marsT.expression}.`,
      `• Life Growth Edge (North Node in ${chart.northNode.sign}): You thrive most when stepping into ${nnT.motivation}.`,
      ``,
      `Tip: Switch this text box to "Detailed Breakdown" above or explore the tabs below to read every planet and life area step by step.`
    );
  }

  return lines.join('\n');
}

function ordinalSuffix(n: number): string {
  if (n % 100 >= 11 && n % 100 <= 13) return 'th';
  switch (n % 10) {
    case 1:
      return 'st';
    case 2:
      return 'nd';
    case 3:
      return 'rd';
    default:
      return 'th';
  }
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
