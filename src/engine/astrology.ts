import * as Astronomy from 'astronomy-engine';

export type ZodiacSystem = 'tropical' | 'sidereal';
export type HouseSystem = 'placidus' | 'whole-sign' | 'equal';

export type ZodiacSignName =
  | 'Aries'
  | 'Taurus'
  | 'Gemini'
  | 'Cancer'
  | 'Leo'
  | 'Virgo'
  | 'Libra'
  | 'Scorpio'
  | 'Sagittarius'
  | 'Capricorn'
  | 'Aquarius'
  | 'Pisces';

export type PlanetName =
  | 'Sun'
  | 'Moon'
  | 'Mercury'
  | 'Venus'
  | 'Mars'
  | 'Jupiter'
  | 'Saturn'
  | 'Uranus'
  | 'Neptune'
  | 'Pluto';

export type EssentialDignity = 'Domicile' | 'Exaltation' | 'Detriment' | 'Fall' | 'Peregrine';

export type AspectTypeName = 'Conjunction' | 'Sextile' | 'Square' | 'Trine' | 'Opposition';

export interface BirthInput {
  name?: string;
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:MM (24h)
  unknownTime: boolean;
  city: string;
  country: string;
  lat: number;
  lng: number;
  timezone: string;
  zodiacSystem: ZodiacSystem;
  houseSystem: HouseSystem;
}

export interface PlanetPosition {
  planet: PlanetName;
  glyph: string;
  longitude: number; // 0..360
  sign: ZodiacSignName;
  signIndex: number; // 0..11
  signGlyph: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  modality: 'Cardinal' | 'Fixed' | 'Mutable';
  polarity: 'Yang' | 'Yin';
  degreeInSign: number; // 0..30
  formattedDegree: string; // e.g. 14° 28' 12"
  shortDegree: string; // e.g. 14° 28'
  decan: 1 | 2 | 3;
  decanRuler: PlanetName;
  dignity: EssentialDignity;
  house: number | null; // 1..12 or null when unknownTime
  isRetrograde: boolean;
  speedDegPerDay: number;
}

export interface ChartPoint {
  name: string;
  glyph: string;
  longitude: number;
  sign: ZodiacSignName;
  signGlyph: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  degreeInSign: number;
  formattedDegree: string;
  shortDegree: string;
  house: number | null;
}

export interface HouseCusp {
  house: number; // 1..12
  longitude: number;
  sign: ZodiacSignName;
  signGlyph: string;
  degreeInSign: number;
  formattedDegree: string;
  ruler: PlanetName;
  rulerSign: ZodiacSignName;
  rulerHouse: number | null;
  planets: PlanetName[];
}

export interface ChartAspect {
  planetA: PlanetName;
  planetB: PlanetName;
  type: AspectTypeName;
  glyph: string;
  targetAngle: number;
  exactAngle: number;
  orb: number;
  formattedOrb: string;
  nature: 'Harmonious' | 'Dynamic' | 'Neutral';
  applying: boolean;
}

export interface AngleAspect {
  planet: PlanetName;
  angleName: 'Ascendant' | 'Midheaven';
  type: AspectTypeName;
  glyph: string;
  targetAngle: number;
  orb: number;
  formattedOrb: string;
  nature: 'Harmonious' | 'Dynamic' | 'Neutral';
}

export interface NatalChartResult {
  input: BirthInput;
  utcDateIso: string;
  julianDay: number;
  ayanamsaDeg: number;
  effectiveHouseSystem: string;
  moonBoundaryWarning: string | null;
  planets: PlanetPosition[];
  houses: HouseCusp[];
  ascendant: {
    longitude: number;
    sign: ZodiacSignName;
    signGlyph: string;
    degreeInSign: number;
    formattedDegree: string;
  } | null;
  descendant: {
    longitude: number;
    sign: ZodiacSignName;
    signGlyph: string;
    degreeInSign: number;
    formattedDegree: string;
  } | null;
  midheaven: {
    longitude: number;
    sign: ZodiacSignName;
    signGlyph: string;
    degreeInSign: number;
    formattedDegree: string;
  } | null;
  imumCoeli: {
    longitude: number;
    sign: ZodiacSignName;
    signGlyph: string;
    degreeInSign: number;
    formattedDegree: string;
  } | null;
  northNode: ChartPoint;
  southNode: ChartPoint;
  partOfFortune: ChartPoint | null;
  isDayChart: boolean | null;
  chartRuler: {
    planet: PlanetName;
    glyph: string;
    sign: ZodiacSignName;
    signGlyph: string;
    house: number | null;
    shortDegree: string;
  } | null;
  lunarPhase: {
    name: string;
    angleDeg: number;
    illuminationPct: number;
  };
  aspects: ChartAspect[];
  angleAspects: AngleAspect[];
  elementsCount: Record<'Fire' | 'Earth' | 'Air' | 'Water', number>;
  modalitiesCount: Record<'Cardinal' | 'Fixed' | 'Mutable', number>;
  polaritiesCount: Record<'Yang' | 'Yin', number>;
  houseTypesCount: Record<'Angular' | 'Succedent' | 'Cadent', number> | null;
  hemispheresCount: {
    Eastern: number;
    Western: number;
    Northern: number;
    Southern: number;
  } | null;
  chartShape: {
    name: 'Bowl' | 'Bucket' | 'Locomotive' | 'Bundle' | 'Seesaw' | 'Splash' | 'Splay';
    headline: string;
    description: string;
    focusPlanet: PlanetName | null;
    spanDeg: number;
    maxGapDeg: number;
  };
  dominantPlanets: Array<{
    planet: PlanetName;
    glyph: string;
    score: number;
    pct: number;
    reasons: string[];
  }>;
  chartSignature: {
    sign: ZodiacSignName;
    glyph: string;
    element: 'Fire' | 'Earth' | 'Air' | 'Water';
    modality: 'Cardinal' | 'Fixed' | 'Mutable';
  };
  stelliums: Array<{
    kind: 'Sign' | 'House';
    label: string;
    planets: PlanetName[];
    summary: string;
  }>;
}

export const VEDIC_TAMIL_RASI: Record<ZodiacSignName, { sanskrit: string; tamil: string }> = {
  Aries: { sanskrit: 'Mesha', tamil: 'மேஷம் (Mesham)' },
  Taurus: { sanskrit: 'Vrishabha', tamil: 'ரிஷபம் (Rishabam)' },
  Gemini: { sanskrit: 'Mithuna', tamil: 'மிதுனம் (Mithunam)' },
  Cancer: { sanskrit: 'Karka', tamil: 'கடகம் (Kadagam)' },
  Leo: { sanskrit: 'Simha', tamil: 'சிம்மம் (Simmam)' },
  Virgo: { sanskrit: 'Kanya', tamil: 'கன்னி (Kanni)' },
  Libra: { sanskrit: 'Tula', tamil: 'துலாம் (Thulam)' },
  Scorpio: { sanskrit: 'Vrishchika', tamil: 'விருச்சிகம் (Viruchigam)' },
  Sagittarius: { sanskrit: 'Dhanu', tamil: 'தனுசு (Dhanusu)' },
  Capricorn: { sanskrit: 'Makara', tamil: 'மகரம் (Magaram)' },
  Aquarius: { sanskrit: 'Kumbha', tamil: 'கும்பம் (Kumbam)' },
  Pisces: { sanskrit: 'Meena', tamil: 'மீனம் (Meenam)' },
};

export const ZODIAC_SIGNS: Array<{
  name: ZodiacSignName;
  glyph: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  modality: 'Cardinal' | 'Fixed' | 'Mutable';
  polarity: 'Yang' | 'Yin';
  ruler: PlanetName;
}> = [
  { name: 'Aries', glyph: '♈', element: 'Fire', modality: 'Cardinal', polarity: 'Yang', ruler: 'Mars' },
  { name: 'Taurus', glyph: '♉', element: 'Earth', modality: 'Fixed', polarity: 'Yin', ruler: 'Venus' },
  { name: 'Gemini', glyph: '♊', element: 'Air', modality: 'Mutable', polarity: 'Yang', ruler: 'Mercury' },
  { name: 'Cancer', glyph: '♋', element: 'Water', modality: 'Cardinal', polarity: 'Yin', ruler: 'Moon' },
  { name: 'Leo', glyph: '♌', element: 'Fire', modality: 'Fixed', polarity: 'Yang', ruler: 'Sun' },
  { name: 'Virgo', glyph: '♍', element: 'Earth', modality: 'Mutable', polarity: 'Yin', ruler: 'Mercury' },
  { name: 'Libra', glyph: '♎', element: 'Air', modality: 'Cardinal', polarity: 'Yang', ruler: 'Venus' },
  { name: 'Scorpio', glyph: '♏', element: 'Water', modality: 'Fixed', polarity: 'Yin', ruler: 'Pluto' },
  { name: 'Sagittarius', glyph: '♐', element: 'Fire', modality: 'Mutable', polarity: 'Yang', ruler: 'Jupiter' },
  { name: 'Capricorn', glyph: '♑', element: 'Earth', modality: 'Cardinal', polarity: 'Yin', ruler: 'Saturn' },
  { name: 'Aquarius', glyph: '♒', element: 'Air', modality: 'Fixed', polarity: 'Yang', ruler: 'Uranus' },
  { name: 'Pisces', glyph: '♓', element: 'Water', modality: 'Mutable', polarity: 'Yin', ruler: 'Neptune' },
];

export const PLANET_GLYPHS: Record<PlanetName, string> = {
  Sun: '☉',
  Moon: '☽',
  Mercury: '☿',
  Venus: '♀',
  Mars: '♂',
  Jupiter: '♃',
  Saturn: '♄',
  Uranus: '♅',
  Neptune: '♆',
  Pluto: '♇',
};

const TRADITIONAL_SIGN_RULERS: Record<ZodiacSignName, PlanetName> = {
  Aries: 'Mars',
  Taurus: 'Venus',
  Gemini: 'Mercury',
  Cancer: 'Moon',
  Leo: 'Sun',
  Virgo: 'Mercury',
  Libra: 'Venus',
  Scorpio: 'Mars',
  Sagittarius: 'Jupiter',
  Capricorn: 'Saturn',
  Aquarius: 'Saturn',
  Pisces: 'Jupiter',
};

const DIGNITIES: Record<
  PlanetName,
  { domicile: ZodiacSignName[]; exaltation?: ZodiacSignName; detriment: ZodiacSignName[]; fall?: ZodiacSignName }
> = {
  Sun: { domicile: ['Leo'], exaltation: 'Aries', detriment: ['Aquarius'], fall: 'Libra' },
  Moon: { domicile: ['Cancer'], exaltation: 'Taurus', detriment: ['Capricorn'], fall: 'Scorpio' },
  Mercury: { domicile: ['Gemini', 'Virgo'], exaltation: 'Virgo', detriment: ['Sagittarius', 'Pisces'], fall: 'Pisces' },
  Venus: { domicile: ['Taurus', 'Libra'], exaltation: 'Pisces', detriment: ['Aries', 'Scorpio'], fall: 'Virgo' },
  Mars: { domicile: ['Aries', 'Scorpio'], exaltation: 'Capricorn', detriment: ['Taurus', 'Libra'], fall: 'Cancer' },
  Jupiter: { domicile: ['Sagittarius', 'Pisces'], exaltation: 'Cancer', detriment: ['Gemini', 'Virgo'], fall: 'Capricorn' },
  Saturn: { domicile: ['Capricorn', 'Aquarius'], exaltation: 'Libra', detriment: ['Cancer', 'Leo'], fall: 'Aries' },
  Uranus: { domicile: ['Aquarius'], exaltation: 'Scorpio', detriment: ['Leo'], fall: 'Taurus' },
  Neptune: { domicile: ['Pisces'], exaltation: 'Cancer', detriment: ['Virgo'], fall: 'Capricorn' },
  Pluto: { domicile: ['Scorpio'], exaltation: 'Leo', detriment: ['Taurus'], fall: 'Aquarius' },
};

const CHALDEAN_DECAN_ORDER: PlanetName[] = [
  'Mars',
  'Sun',
  'Venus',
  'Mercury',
  'Moon',
  'Saturn',
  'Jupiter',
];

function getEssentialDignity(planet: PlanetName, sign: ZodiacSignName): EssentialDignity {
  const rules = DIGNITIES[planet];
  if (rules.domicile.includes(sign)) return 'Domicile';
  if (rules.exaltation === sign) return 'Exaltation';
  if (rules.detriment.includes(sign)) return 'Detriment';
  if (rules.fall === sign) return 'Fall';
  return 'Peregrine';
}

function getDecanInfo(signIndex: number, degreeInSign: number): { decan: 1 | 2 | 3; decanRuler: PlanetName } {
  const decan: 1 | 2 | 3 = degreeInSign < 10 ? 1 : degreeInSign < 20 ? 2 : 3;
  // Classic Chaldean decans begin with Mars on 0° Aries
  const totalDecanIdx = signIndex * 3 + (decan - 1);
  const decanRuler = CHALDEAN_DECAN_ORDER[totalDecanIdx % 7];
  return { decan, decanRuler };
}

const ASPECT_DEFINITIONS: Array<{
  type: AspectTypeName;
  angle: number;
  maxOrb: number;
  glyph: string;
  nature: 'Harmonious' | 'Dynamic' | 'Neutral';
}> = [
  { type: 'Conjunction', angle: 0, maxOrb: 8, glyph: '☌', nature: 'Neutral' },
  { type: 'Sextile', angle: 60, maxOrb: 6, glyph: '⚹', nature: 'Harmonious' },
  { type: 'Square', angle: 90, maxOrb: 7, glyph: '□', nature: 'Dynamic' },
  { type: 'Trine', angle: 120, maxOrb: 7, glyph: '△', nature: 'Harmonious' },
  { type: 'Opposition', angle: 180, maxOrb: 8, glyph: '☍', nature: 'Dynamic' },
];

const BODY_MAP: Array<{ name: PlanetName; body?: Astronomy.Body }> = [
  { name: 'Sun' },
  { name: 'Moon' },
  { name: 'Mercury', body: Astronomy.Body.Mercury },
  { name: 'Venus', body: Astronomy.Body.Venus },
  { name: 'Mars', body: Astronomy.Body.Mars },
  { name: 'Jupiter', body: Astronomy.Body.Jupiter },
  { name: 'Saturn', body: Astronomy.Body.Saturn },
  { name: 'Uranus', body: Astronomy.Body.Uranus },
  { name: 'Neptune', body: Astronomy.Body.Neptune },
  { name: 'Pluto', body: Astronomy.Body.Pluto },
];

export function normDeg(deg: number): number {
  const m = deg % 360;
  return m < 0 ? m + 360 : m;
}

export function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function radToDeg(rad: number): number {
  return (rad * 180) / Math.PI;
}

export function formatDegreeDMS(degInSign: number): string {
  const clamped = Math.max(0, Math.min(29.999999, degInSign));
  let d = Math.floor(clamped);
  const minFloat = (clamped - d) * 60;
  let m = Math.floor(minFloat);
  let s = Math.round((minFloat - m) * 60);
  if (s === 60) {
    s = 0;
    m += 1;
  }
  if (m === 60) {
    m = 0;
    d += 1;
  }
  return `${String(d).padStart(2, '0')}° ${String(m).padStart(2, '0')}' ${String(s).padStart(2, '0')}"`;
}

export function formatShortDM(degInSign: number): string {
  const clamped = Math.max(0, Math.min(29.999999, degInSign));
  let d = Math.floor(clamped);
  let m = Math.round((clamped - d) * 60);
  if (m === 60) {
    m = 0;
    d += 1;
  }
  return `${String(d).padStart(2, '0')}° ${String(m).padStart(2, '0')}'`;
}

export function localDateTimeToUtc(dateStr: string, timeStr: string, timeZone: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  const [hour, minute] = timeStr.split(':').map(Number);

  let utcMs = Date.UTC(year, month - 1, day, hour, minute, 0);

  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  });

  for (let pass = 0; pass < 3; pass++) {
    const parts = formatter.formatToParts(new Date(utcMs));
    const map: Record<string, number> = {};
    for (const p of parts) {
      if (p.type !== 'literal') {
        map[p.type] = Number(p.value);
      }
    }
    const tzAsUtc = Date.UTC(
      map.year,
      map.month - 1,
      map.day,
      map.hour === 24 ? 0 : map.hour,
      map.minute,
      map.second
    );
    const targetAsUtc = Date.UTC(year, month - 1, day, hour, minute, 0);
    const diff = targetAsUtc - tzAsUtc;
    if (diff === 0) break;
    utcMs += diff;
  }

  return new Date(utcMs);
}

function getLahiriAyanamsa(jd: number): number {
  const T = (jd - 2451545.0) / 36525.0;
  return 23.85305556 + (5029.0966 / 3600.0) * T + (1.11 / 3600.0) * T * T;
}

/**
 * Mean Lunar Ascending Node (Meeus Astronomical Algorithms, Ch. 22 / 47)
 */
function getMeanNorthNodeTropical(jd: number): number {
  const T = (jd - 2451545.0) / 36525.0;
  const omega =
    125.04452 -
    1934.136261 * T +
    0.0020708 * T * T +
    (T * T * T) / 450000.0;
  return normDeg(omega);
}

function getLunarPhaseName(angleDeg: number): string {
  if (angleDeg < 22.5 || angleDeg >= 337.5) return 'New Moon';
  if (angleDeg < 67.5) return 'Waxing Crescent';
  if (angleDeg < 112.5) return 'First Quarter';
  if (angleDeg < 157.5) return 'Waxing Gibbous';
  if (angleDeg < 202.5) return 'Full Moon';
  if (angleDeg < 247.5) return 'Waning Gibbous';
  if (angleDeg < 292.5) return 'Last Quarter';
  return 'Waning Crescent';
}

function getTropicalLongitude(planet: PlanetName, time: Astronomy.AstroTime): number {
  if (planet === 'Sun') {
    return normDeg(Astronomy.SunPosition(time).elon);
  }
  if (planet === 'Moon') {
    return normDeg(Astronomy.EclipticGeoMoon(time).lon);
  }
  const entry = BODY_MAP.find((b) => b.name === planet);
  if (!entry?.body) {
    throw new Error(`Unsupported planet: ${planet}`);
  }
  const vec = Astronomy.GeoVector(entry.body, time, true);
  return normDeg(Astronomy.Ecliptic(vec).elon);
}

function signedDeltaDeg(a: number, b: number): number {
  let diff = (b - a) % 360;
  if (diff > 180) diff -= 360;
  if (diff < -180) diff += 360;
  return diff;
}

function getObliquityRad(jd: number): number {
  const T = (jd - 2451545.0) / 36525.0;
  const epsDeg = 23.43929111 - 0.013004167 * T - 0.0000001639 * T * T;
  return degToRad(epsDeg);
}

function computeAscendantAndMC(
  time: Astronomy.AstroTime,
  latDeg: number,
  lngDeg: number,
  jd: number
): { ascDeg: number; mcDeg: number; lstDeg: number; epsRad: number } {
  const gastHours = Astronomy.SiderealTime(time);
  const lstDeg = normDeg(gastHours * 15.0 + lngDeg);
  const theta = degToRad(lstDeg);
  const epsRad = getObliquityRad(jd);
  const phi = degToRad(latDeg);

  const mcDeg = normDeg(radToDeg(Math.atan2(Math.sin(theta), Math.cos(theta) * Math.cos(epsRad))));
  const ascDeg = normDeg(
    radToDeg(
      Math.atan2(
        Math.cos(theta),
        -(Math.sin(theta) * Math.cos(epsRad) + Math.tan(phi) * Math.sin(epsRad))
      )
    )
  );

  return { ascDeg, mcDeg, lstDeg, epsRad };
}

function computePlacidusCusp(
  ramcDeg: number,
  epsRad: number,
  phiRad: number,
  houseOffset: number,
  fraction: number,
  isNocturnal: boolean
): number {
  let ra = normDeg(ramcDeg + houseOffset);

  for (let i = 0; i < 20; i++) {
    const lonApprox = Math.atan2(Math.sin(degToRad(ra)), Math.cos(degToRad(ra)) * Math.cos(epsRad));
    const sinDecl = Math.sin(epsRad) * Math.sin(lonApprox);
    const decl = Math.asin(Math.max(-0.9999, Math.min(0.9999, sinDecl)));
    const adArg = -Math.tan(phiRad) * Math.tan(decl);

    if (Math.abs(adArg) >= 0.999) {
      return NaN;
    }

    const semiDiurnalArc = radToDeg(Math.acos(adArg));
    const semiNocturnalArc = 180.0 - semiDiurnalArc;

    const targetRa = isNocturnal
      ? normDeg(ramcDeg + 180.0 - fraction * semiNocturnalArc)
      : normDeg(ramcDeg + fraction * semiDiurnalArc);

    if (Math.abs(signedDeltaDeg(ra, targetRa)) < 1e-4 && i > 0) {
      ra = targetRa;
      break;
    }
    ra = targetRa;
  }

  const raRad = degToRad(ra);
  return normDeg(radToDeg(Math.atan2(Math.sin(raRad), Math.cos(raRad) * Math.cos(epsRad))));
}

function computeHouseCusps(
  ascDeg: number,
  mcDeg: number,
  lstDeg: number,
  epsRad: number,
  latDeg: number,
  houseSystem: HouseSystem
): { cusps: number[]; usedSystem: string } {
  if (houseSystem === 'whole-sign') {
    const firstSignStart = Math.floor(ascDeg / 30) * 30;
    const cusps = Array.from({ length: 12 }, (_, i) => normDeg(firstSignStart + i * 30));
    return { cusps, usedSystem: 'Whole Sign' };
  }

  if (houseSystem === 'equal') {
    const cusps = Array.from({ length: 12 }, (_, i) => normDeg(ascDeg + i * 30));
    return { cusps, usedSystem: 'Equal House' };
  }

  const phiRad = degToRad(latDeg);
  if (Math.abs(latDeg) < 66.0) {
    const c11 = computePlacidusCusp(lstDeg, epsRad, phiRad, 30, 1 / 3, false);
    const c12 = computePlacidusCusp(lstDeg, epsRad, phiRad, 60, 2 / 3, false);
    const c2 = computePlacidusCusp(lstDeg, epsRad, phiRad, 120, 2 / 3, true);
    const c3 = computePlacidusCusp(lstDeg, epsRad, phiRad, 150, 1 / 3, true);

    if (![c11, c12, c2, c3].some(Number.isNaN)) {
      const cusps = [
        ascDeg,
        c2,
        c3,
        normDeg(mcDeg + 180),
        normDeg(c11 + 180),
        normDeg(c12 + 180),
        normDeg(ascDeg + 180),
        normDeg(c2 + 180),
        normDeg(c3 + 180),
        mcDeg,
        c11,
        c12,
      ];
      return { cusps, usedSystem: 'Placidus' };
    }
  }

  const q1 = normDeg(normDeg(mcDeg + 180) - ascDeg) / 3;
  const q4 = normDeg(ascDeg - mcDeg) / 3;
  const c2 = normDeg(ascDeg + q1);
  const c3 = normDeg(ascDeg + 2 * q1);
  const c11 = normDeg(mcDeg + q4);
  const c12 = normDeg(mcDeg + 2 * q4);
  const cusps = [
    ascDeg,
    c2,
    c3,
    normDeg(mcDeg + 180),
    normDeg(c11 + 180),
    normDeg(c12 + 180),
    normDeg(ascDeg + 180),
    normDeg(c2 + 180),
    normDeg(c3 + 180),
    mcDeg,
    c11,
    c12,
  ];
  return { cusps, usedSystem: 'Porphyry (Polar Fallback)' };
}

function findHouseForLongitude(lon: number, cusps: number[]): number {
  for (let i = 0; i < 12; i++) {
    const start = cusps[i];
    const end = cusps[(i + 1) % 12];
    const span = normDeg(end - start);
    const offset = normDeg(lon - start);
    if (offset < span) {
      return i + 1;
    }
  }
  return 1;
}

function buildChartPoint(name: string, glyph: string, lon: number, rawCusps: number[]): ChartPoint {
  const normLon = normDeg(lon);
  const signIdx = Math.floor(normLon / 30);
  const signInfo = ZODIAC_SIGNS[signIdx];
  const degreeInSign = normLon % 30;
  return {
    name,
    glyph,
    longitude: normLon,
    sign: signInfo.name,
    signGlyph: signInfo.glyph,
    element: signInfo.element,
    degreeInSign,
    formattedDegree: formatDegreeDMS(degreeInSign),
    shortDegree: formatShortDM(degreeInSign),
    house: rawCusps.length === 12 ? findHouseForLongitude(normLon, rawCusps) : null,
  };
}

function buildAnglePoint(lon: number) {
  const normLon = normDeg(lon);
  const signIdx = Math.floor(normLon / 30);
  return {
    longitude: normLon,
    sign: ZODIAC_SIGNS[signIdx].name,
    signGlyph: ZODIAC_SIGNS[signIdx].glyph,
    degreeInSign: normLon % 30,
    formattedDegree: formatDegreeDMS(normLon % 30),
  };
}

export function calculateNatalChart(input: BirthInput): NatalChartResult {
  const effectiveTime = input.unknownTime ? '12:00' : input.birthTime;
  const utcDate = localDateTimeToUtc(input.birthDate, effectiveTime, input.timezone);
  const time = Astronomy.MakeTime(utcDate);
  const jd = time.ut + 2451545.0;
  const ayanamsa = input.zodiacSystem === 'sidereal' ? getLahiriAyanamsa(jd) : 0;

  let moonBoundaryWarning: string | null = null;
  if (input.unknownTime) {
    const startUtc = localDateTimeToUtc(input.birthDate, '00:00', input.timezone);
    const endUtc = localDateTimeToUtc(input.birthDate, '23:59', input.timezone);
    const moonStart = normDeg(getTropicalLongitude('Moon', Astronomy.MakeTime(startUtc)) - ayanamsa);
    const moonEnd = normDeg(getTropicalLongitude('Moon', Astronomy.MakeTime(endUtc)) - ayanamsa);
    const signStart = ZODIAC_SIGNS[Math.floor(moonStart / 30)].name;
    const signEnd = ZODIAC_SIGNS[Math.floor(moonEnd / 30)].name;
    if (signStart !== signEnd) {
      moonBoundaryWarning = `Because the Moon moves roughly 13° per day, it transitioned from ${signStart} into ${signEnd} on ${input.birthDate}. Without an exact birth time, either Moon sign is possible.`;
    }
  }

  let ascendant: NatalChartResult['ascendant'] = null;
  let descendant: NatalChartResult['descendant'] = null;
  let midheaven: NatalChartResult['midheaven'] = null;
  let imumCoeli: NatalChartResult['imumCoeli'] = null;
  let rawCusps: number[] = [];
  let effectiveHouseSystem = 'Unavailable (Birth time unknown)';

  if (!input.unknownTime) {
    const { ascDeg, mcDeg, lstDeg, epsRad } = computeAscendantAndMC(
      time,
      input.lat,
      input.lng,
      jd
    );
    const finalAsc = normDeg(ascDeg - ayanamsa);
    const finalMc = normDeg(mcDeg - ayanamsa);

    ascendant = buildAnglePoint(finalAsc);
    descendant = buildAnglePoint(finalAsc + 180);
    midheaven = buildAnglePoint(finalMc);
    imumCoeli = buildAnglePoint(finalMc + 180);

    const houseCalc = computeHouseCusps(
      finalAsc,
      finalMc,
      lstDeg,
      epsRad,
      input.lat,
      input.houseSystem
    );
    rawCusps = houseCalc.cusps;
    effectiveHouseSystem = houseCalc.usedSystem;
  }

  const timeMinus = Astronomy.MakeTime(new Date(utcDate.getTime() - 3600 * 1000));
  const timePlus = Astronomy.MakeTime(new Date(utcDate.getTime() + 3600 * 1000));

  const elementsCount: Record<'Fire' | 'Earth' | 'Air' | 'Water', number> = {
    Fire: 0,
    Earth: 0,
    Air: 0,
    Water: 0,
  };
  const modalitiesCount: Record<'Cardinal' | 'Fixed' | 'Mutable', number> = {
    Cardinal: 0,
    Fixed: 0,
    Mutable: 0,
  };
  const polaritiesCount: Record<'Yang' | 'Yin', number> = {
    Yang: 0,
    Yin: 0,
  };

  const planets: PlanetPosition[] = BODY_MAP.map(({ name }) => {
    const lon = normDeg(getTropicalLongitude(name, time) - ayanamsa);
    const lonMinus = normDeg(getTropicalLongitude(name, timeMinus) - ayanamsa);
    const lonPlus = normDeg(getTropicalLongitude(name, timePlus) - ayanamsa);

    const delta2h = signedDeltaDeg(lonMinus, lonPlus);
    const speedDegPerDay = delta2h * 12.0;
    const isRetrograde = name !== 'Sun' && name !== 'Moon' && speedDegPerDay < 0;

    const signIndex = Math.floor(lon / 30);
    const signInfo = ZODIAC_SIGNS[signIndex];
    const degreeInSign = lon % 30;
    const house =
      !input.unknownTime && rawCusps.length === 12 ? findHouseForLongitude(lon, rawCusps) : null;

    const { decan, decanRuler } = getDecanInfo(signIndex, degreeInSign);
    const dignity = getEssentialDignity(name, signInfo.name);

    elementsCount[signInfo.element] += 1;
    modalitiesCount[signInfo.modality] += 1;
    polaritiesCount[signInfo.polarity] += 1;

    return {
      planet: name,
      glyph: PLANET_GLYPHS[name],
      longitude: lon,
      sign: signInfo.name,
      signIndex,
      signGlyph: signInfo.glyph,
      element: signInfo.element,
      modality: signInfo.modality,
      polarity: signInfo.polarity,
      degreeInSign,
      formattedDegree: formatDegreeDMS(degreeInSign),
      shortDegree: formatShortDM(degreeInSign),
      decan,
      decanRuler,
      dignity,
      house,
      isRetrograde,
      speedDegPerDay,
    };
  });

  const sunPos = planets.find((p) => p.planet === 'Sun')!;
  const moonPos = planets.find((p) => p.planet === 'Moon')!;

  const isDayChart =
    sunPos.house !== null ? sunPos.house >= 7 && sunPos.house <= 12 : null;

  // Lunar Phase
  const moonPhaseAngle = normDeg(moonPos.longitude - sunPos.longitude);
  const lunarPhase = {
    name: getLunarPhaseName(moonPhaseAngle),
    angleDeg: Number(moonPhaseAngle.toFixed(1)),
    illuminationPct: Math.round(((1 - Math.cos(degToRad(moonPhaseAngle))) / 2) * 100),
  };

  // True/Mean Lunar Nodes & Part of Fortune
  const nnLon = normDeg(getMeanNorthNodeTropical(jd) - ayanamsa);
  const northNode = buildChartPoint('North Node', '☊', nnLon, rawCusps);
  const southNode = buildChartPoint('South Node', '☋', nnLon + 180, rawCusps);

  let partOfFortune: ChartPoint | null = null;
  if (ascendant && isDayChart !== null) {
    const pofLon = isDayChart
      ? normDeg(ascendant.longitude + moonPos.longitude - sunPos.longitude)
      : normDeg(ascendant.longitude + sunPos.longitude - moonPos.longitude);
    partOfFortune = buildChartPoint('Part of Fortune', '⊕', pofLon, rawCusps);
  }

  // Chart Ruler
  let chartRuler: NatalChartResult['chartRuler'] = null;
  if (ascendant) {
    const rulerName = TRADITIONAL_SIGN_RULERS[ascendant.sign];
    const rulerPos = planets.find((p) => p.planet === rulerName)!;
    chartRuler = {
      planet: rulerName,
      glyph: rulerPos.glyph,
      sign: rulerPos.sign,
      signGlyph: rulerPos.signGlyph,
      house: rulerPos.house,
      shortDegree: rulerPos.shortDegree,
    };
  }

  // House Types & Hemisphere Counts
  let houseTypesCount: NatalChartResult['houseTypesCount'] = null;
  let hemispheresCount: NatalChartResult['hemispheresCount'] = null;

  if (!input.unknownTime) {
    houseTypesCount = { Angular: 0, Succedent: 0, Cadent: 0 };
    hemispheresCount = { Eastern: 0, Western: 0, Northern: 0, Southern: 0 };
    for (const p of planets) {
      if (p.house === null) continue;
      if ([1, 4, 7, 10].includes(p.house)) houseTypesCount.Angular += 1;
      else if ([2, 5, 8, 11].includes(p.house)) houseTypesCount.Succedent += 1;
      else houseTypesCount.Cadent += 1;

      if ([10, 11, 12, 1, 2, 3].includes(p.house)) hemispheresCount.Eastern += 1;
      else hemispheresCount.Western += 1;

      if (p.house >= 1 && p.house <= 6) hemispheresCount.Northern += 1;
      else hemispheresCount.Southern += 1;
    }
  }

  // House Cusps with Rulers
  const houses: HouseCusp[] = rawCusps.map((cuspLon, idx) => {
    const signIdx = Math.floor(cuspLon / 30);
    const signInfo = ZODIAC_SIGNS[signIdx];
    const degInSign = cuspLon % 30;
    const houseNum = idx + 1;
    const ruler = TRADITIONAL_SIGN_RULERS[signInfo.name];
    const rulerPos = planets.find((p) => p.planet === ruler)!;

    return {
      house: houseNum,
      longitude: cuspLon,
      sign: signInfo.name,
      signGlyph: signInfo.glyph,
      degreeInSign: degInSign,
      formattedDegree: formatShortDM(degInSign),
      ruler,
      rulerSign: rulerPos.sign,
      rulerHouse: rulerPos.house,
      planets: planets.filter((p) => p.house === houseNum).map((p) => p.planet),
    };
  });

  // Major Planet-to-Planet Aspects
  const aspects: ChartAspect[] = [];
  for (let i = 0; i < planets.length; i++) {
    for (let j = i + 1; j < planets.length; j++) {
      const pA = planets[i];
      const pB = planets[j];
      const diff = Math.abs(signedDeltaDeg(pA.longitude, pB.longitude));

      for (const def of ASPECT_DEFINITIONS) {
        const orb = Math.abs(diff - def.angle);
        if (orb <= def.maxOrb) {
          const futureA = normDeg(pA.longitude + pA.speedDegPerDay / 24);
          const futureB = normDeg(pB.longitude + pB.speedDegPerDay / 24);
          const futureDiff = Math.abs(signedDeltaDeg(futureA, futureB));
          const futureOrb = Math.abs(futureDiff - def.angle);

          const orbDeg = Math.floor(orb);
          const orbMin = Math.round((orb - orbDeg) * 60);

          aspects.push({
            planetA: pA.planet,
            planetB: pB.planet,
            type: def.type,
            glyph: def.glyph,
            targetAngle: def.angle,
            exactAngle: Number(diff.toFixed(2)),
            orb: Number(orb.toFixed(2)),
            formattedOrb: `${orbDeg}° ${String(orbMin === 60 ? 59 : orbMin).padStart(2, '0')}'`,
            nature: def.nature,
            applying: futureOrb < orb,
          });
          break;
        }
      }
    }
  }
  aspects.sort((a, b) => a.orb - b.orb);

  // Major Aspects to Ascendant & Midheaven
  const angleAspects: AngleAspect[] = [];
  if (ascendant && midheaven) {
    const targetAngles: Array<{ name: 'Ascendant' | 'Midheaven'; lon: number }> = [
      { name: 'Ascendant', lon: ascendant.longitude },
      { name: 'Midheaven', lon: midheaven.longitude },
    ];
    for (const p of planets) {
      for (const ang of targetAngles) {
        const diff = Math.abs(signedDeltaDeg(p.longitude, ang.lon));
        for (const def of ASPECT_DEFINITIONS) {
          const maxAngleOrb = Math.min(def.maxOrb, 6);
          const orb = Math.abs(diff - def.angle);
          if (orb <= maxAngleOrb) {
            const orbDeg = Math.floor(orb);
            const orbMin = Math.round((orb - orbDeg) * 60);
            angleAspects.push({
              planet: p.planet,
              angleName: ang.name,
              type: def.type,
              glyph: def.glyph,
              targetAngle: def.angle,
              orb: Number(orb.toFixed(2)),
              formattedOrb: `${orbDeg}° ${String(orbMin === 60 ? 59 : orbMin).padStart(2, '0')}'`,
              nature: def.nature,
            });
            break;
          }
        }
      }
    }
    angleAspects.sort((a, b) => a.orb - b.orb);
  }

  // ── Chart Shape (Marc Edmund Jones Planetary Pattern) ──
  const sortedByLon = [...planets].sort((a, b) => a.longitude - b.longitude);
  const gaps: Array<{ gap: number; afterIdx: number }> = sortedByLon.map((p, i) => {
    const next = sortedByLon[(i + 1) % sortedByLon.length];
    const g = i === sortedByLon.length - 1 ? 360 - p.longitude + next.longitude : next.longitude - p.longitude;
    return { gap: g, afterIdx: i };
  });
  const sortedGaps = [...gaps].sort((a, b) => b.gap - a.gap);
  const maxGapObj = sortedGaps[0];
  const secondGapObj = sortedGaps[1];
  const maxGapDeg = Math.round(maxGapObj.gap);
  const spanDeg = Math.round(360 - maxGapObj.gap);

  let shapeName: NatalChartResult['chartShape']['name'] = 'Splash';
  let shapeHeadline = '';
  let shapeDesc = '';
  let focusPlanet: PlanetName | null = null;

  // Check for Bucket: two largest gaps leave a single isolated planet opposite the rest
  const bucketCandidateIdx = (() => {
    for (let i = 0; i < gaps.length; i++) {
      const prevGap = gaps[(i - 1 + gaps.length) % gaps.length].gap;
      const nextGap = gaps[i].gap;
      if (prevGap >= 58 && nextGap >= 58 && prevGap + nextGap >= 150) {
        return i;
      }
    }
    return -1;
  })();

  if (spanDeg <= 130) {
    shapeName = 'Bundle';
    shapeHeadline = 'Tightly Focused Specialist';
    shapeDesc = `All ten planets cluster within ${spanDeg}° of the sky. This concentrates immense energy, curiosity, and skill into a specialized area of life rather than spreading thin.`;
    focusPlanet = sortedByLon[(maxGapObj.afterIdx + 1) % sortedByLon.length].planet;
  } else if (bucketCandidateIdx !== -1) {
    const handlePlanet = sortedByLon[bucketCandidateIdx];
    shapeName = 'Bucket';
    focusPlanet = handlePlanet.planet;
    shapeHeadline = `Funnelled Focus Led by ${handlePlanet.planet}`;
    shapeDesc = `Nine planets gather across one side of your wheel while ${handlePlanet.glyph} ${handlePlanet.planet} in ${handlePlanet.sign} stands opposite as the "handle," acting as the main outlet for all your drive.`;
  } else if (maxGapDeg >= 165 && spanDeg <= 195) {
    shapeName = 'Bowl';
    const leadPlanet = sortedByLon[(maxGapObj.afterIdx + 1) % sortedByLon.length];
    focusPlanet = leadPlanet.planet;
    shapeHeadline = 'Self-Contained Half-Wheel Hemisphere';
    shapeDesc = `Your planets fill roughly half the sky (${spanDeg}°), giving strong self-reliance while drawing you toward experiences symbolized by the empty half of the chart.`;
  } else if (maxGapObj.gap >= 65 && secondGapObj.gap >= 65 && maxGapObj.gap + secondGapObj.gap >= 155) {
    shapeName = 'Seesaw';
    shapeHeadline = 'Balanced Two-Sided Perspective';
    shapeDesc = `Your planets divide into two opposing camps across the sky, helping you see both sides of every relationship, decision, and life situation.`;
  } else if (maxGapDeg >= 100 && maxGapDeg < 165) {
    shapeName = 'Locomotive';
    const leadPlanet = sortedByLon[(maxGapObj.afterIdx + 1) % sortedByLon.length];
    focusPlanet = leadPlanet.planet;
    shapeHeadline = `Goal-Driven Momentum Led by ${leadPlanet.planet}`;
    shapeDesc = `Spanning roughly two-thirds of the zodiac (${spanDeg}°), your chart builds steady executive drive—with ${leadPlanet.glyph} ${leadPlanet.planet} acting as the engine pulling the rest forward.`;
  } else if (gaps.every((g) => g.gap < 58)) {
    shapeName = 'Splash';
    shapeHeadline = 'Wide-Ranging Versatile Explorer';
    shapeDesc = `Planets are distributed evenly all around the 360° wheel (largest gap only ${maxGapDeg}°), gifting broad curiosity, adaptability, and interest in many subjects.`;
  } else {
    shapeName = 'Splay';
    shapeHeadline = 'Independent Multi-Focal Pattern';
    shapeDesc = `Three or more distinct planetary clusters sit separated around the wheel, signaling an original, non-conformist style that dislikes rigid single-track routines.`;
  }

  // ── Dominant Planets Weighted Scoring ──
  const baseWeight: Record<PlanetName, number> = {
    Sun: 4,
    Moon: 4,
    Mercury: 2.2,
    Venus: 2.2,
    Mars: 2.2,
    Jupiter: 1.6,
    Saturn: 1.6,
    Uranus: 1,
    Neptune: 1,
    Pluto: 1,
  };
  const sunSignRuler = TRADITIONAL_SIGN_RULERS[sunPos.sign];
  const moonSignRuler = TRADITIONAL_SIGN_RULERS[moonPos.sign];
  const ascRuler = ascendant ? TRADITIONAL_SIGN_RULERS[ascendant.sign] : null;
  const mcRuler = midheaven ? TRADITIONAL_SIGN_RULERS[midheaven.sign] : null;

  const rawScores = planets.map((p) => {
    let score = baseWeight[p.planet];
    const reasons: string[] = [];

    if (p.planet === 'Sun' || p.planet === 'Moon') reasons.push('Core Luminary');
    if (p.house === 1 || p.house === 10) {
      score += 3;
      reasons.push(`House ${p.house} Angle`);
    } else if (p.house === 4 || p.house === 7) {
      score += 2.2;
      reasons.push(`House ${p.house} Angle`);
    }
    if (p.dignity === 'Domicile') {
      score += 2.2;
      reasons.push('Home Sign (Domicile)');
    } else if (p.dignity === 'Exaltation') {
      score += 1.6;
      reasons.push('Exalted');
    }
    if (ascRuler === p.planet) {
      score += 3;
      reasons.push('Chart Ruler');
    }
    if (mcRuler === p.planet) {
      score += 1.8;
      reasons.push('Midheaven Ruler');
    }
    if (sunSignRuler === p.planet) {
      score += 1.8;
      reasons.push('Rules Sun Sign');
    }
    if (moonSignRuler === p.planet) {
      score += 1.2;
      reasons.push('Rules Moon Sign');
    }
    const tightAspects = aspects.filter(
      (a) => (a.planetA === p.planet || a.planetB === p.planet) && a.orb <= 3
    ).length;
    if (tightAspects > 0) {
      score += tightAspects * 0.7;
      reasons.push(`${tightAspects} tight aspect${tightAspects > 1 ? 's' : ''}`);
    }
    return {
      planet: p.planet,
      glyph: p.glyph,
      score: Number(score.toFixed(1)),
      reasons: reasons.slice(0, 3),
    };
  });
  const totalDomScore = rawScores.reduce((acc, r) => acc + r.score, 0) || 1;
  const dominantPlanets = rawScores
    .map((r) => ({ ...r, pct: Math.round((r.score / totalDomScore) * 100) }))
    .sort((a, b) => b.score - a.score);

  // ── Chart Signature Sign (Dominant Element + Dominant Modality) ──
  const topElement = (Object.entries(elementsCount) as Array<['Fire' | 'Earth' | 'Air' | 'Water', number]>)
    .sort((a, b) => b[1] - a[1])[0][0];
  const topModality = (Object.entries(modalitiesCount) as Array<['Cardinal' | 'Fixed' | 'Mutable', number]>)
    .sort((a, b) => b[1] - a[1])[0][0];
  const sigMatch =
    ZODIAC_SIGNS.find((z) => z.element === topElement && z.modality === topModality) ||
    ZODIAC_SIGNS[sunPos.signIndex];
  const chartSignature = {
    sign: sigMatch.name,
    glyph: sigMatch.glyph,
    element: topElement,
    modality: topModality,
  };

  // ── Stellium Detection (3+ planets in one sign or one house) ──
  const stelliums: NatalChartResult['stelliums'] = [];
  const planetsBySign = new Map<ZodiacSignName, PlanetName[]>();
  const planetsByHouse = new Map<number, PlanetName[]>();
  for (const p of planets) {
    const sList = planetsBySign.get(p.sign) ?? [];
    sList.push(p.planet);
    planetsBySign.set(p.sign, sList);
    if (p.house !== null) {
      const hList = planetsByHouse.get(p.house) ?? [];
      hList.push(p.planet);
      planetsByHouse.set(p.house, hList);
    }
  }
  for (const [signName, pList] of planetsBySign.entries()) {
    if (pList.length >= 3) {
      stelliums.push({
        kind: 'Sign',
        label: `${signName} Stellium (${pList.length} planets)`,
        planets: pList,
        summary: `A rare concentration of ${pList.length} planets (${pList.join(', ')}) in ${signName}, amplifying ${signName}'s qualities across your natal chart.`,
      });
    }
  }
  for (const [houseNum, pList] of planetsByHouse.entries()) {
    if (pList.length >= 3) {
      stelliums.push({
        kind: 'House',
        label: `House ${houseNum} Stellium (${pList.length} planets)`,
        planets: pList,
        summary: `${pList.length} planets (${pList.join(', ')}) gather in House ${houseNum}, making its life themes a major focal point.`,
      });
    }
  }

  return {
    input,
    utcDateIso: utcDate.toISOString(),
    julianDay: jd,
    ayanamsaDeg: Number(ayanamsa.toFixed(4)),
    effectiveHouseSystem,
    moonBoundaryWarning,
    planets,
    houses,
    ascendant,
    descendant,
    midheaven,
    imumCoeli,
    northNode,
    southNode,
    partOfFortune,
    isDayChart,
    chartRuler,
    lunarPhase,
    aspects,
    angleAspects,
    elementsCount,
    modalitiesCount,
    polaritiesCount,
    houseTypesCount,
    hemispheresCount,
    chartShape: {
      name: shapeName,
      headline: shapeHeadline,
      description: shapeDesc,
      focusPlanet,
      spanDeg,
      maxGapDeg,
    },
    dominantPlanets,
    chartSignature,
    stelliums,
  };
}

export interface SynastryAspect {
  personAPlanet: PlanetName;
  personAGlyph: string;
  personASign: ZodiacSignName;
  personBPlanet: PlanetName;
  personBGlyph: string;
  personBSign: ZodiacSignName;
  type: AspectTypeName;
  glyph: string;
  orb: number;
  formattedOrb: string;
  nature: 'Harmonious' | 'Dynamic' | 'Neutral';
  insight: string;
}

export interface SynastryResult {
  chartA: NatalChartResult;
  chartB: NatalChartResult;
  aspects: SynastryAspect[];
  overallScore: number;
  harmonyPct: number;
  elementChemistry: string;
  summary: string;
}

export function calculateSynastryCompatibility(
  chartA: NatalChartResult,
  chartB: NatalChartResult
): SynastryResult {
  const aspects: SynastryAspect[] = [];
  let weightedHarmony = 0;
  let totalWeight = 0;

  const isPersonal = (p: PlanetName) =>
    p === 'Sun' || p === 'Moon' || p === 'Mercury' || p === 'Venus' || p === 'Mars';

  for (const pA of chartA.planets) {
    for (const pB of chartB.planets) {
      let diff = Math.abs(pA.longitude - pB.longitude);
      if (diff > 180) diff = 360 - diff;

      for (const def of ASPECT_DEFINITIONS) {
        const orb = Math.abs(diff - def.angle);
        const allowedOrb = def.maxOrb - 1.5; // Slightly tighter synastry orb
        if (orb <= allowedOrb) {
          const weight = (isPersonal(pA.planet) ? 1.5 : 0.8) * (isPersonal(pB.planet) ? 1.5 : 0.8);
          totalWeight += weight;
          if (def.nature === 'Harmonious') weightedHarmony += weight * 1.0;
          else if (def.nature === 'Neutral') weightedHarmony += weight * 0.78;
          else weightedHarmony += weight * 0.42;

          const toneText =
            def.nature === 'Harmonious'
              ? 'flows naturally with mutual understanding and ease'
              : def.nature === 'Neutral'
                ? 'fuses intensely and amplifies shared focus'
                : 'sparks magnetic friction that asks for patience and compromise';

          aspects.push({
            personAPlanet: pA.planet,
            personAGlyph: pA.glyph,
            personASign: pA.sign,
            personBPlanet: pB.planet,
            personBGlyph: pB.glyph,
            personBSign: pB.sign,
            type: def.type,
            glyph: def.glyph,
            orb: Number(orb.toFixed(2)),
            formattedOrb: `${orb.toFixed(2)}°`,
            nature: def.nature,
            insight: `${pA.planet} (${pA.sign}) ${def.type.toLowerCase()} ${pB.planet} (${pB.sign}) ${toneText}.`,
          });
          break;
        }
      }
    }
  }

  aspects.sort((a, b) => a.orb - b.orb);

  const sunA = chartA.planets[0];
  const moonA = chartA.planets[1];
  const sunB = chartB.planets[0];
  const moonB = chartB.planets[1];

  const compatibleElements = (e1: string, e2: string) =>
    e1 === e2 ||
    (e1 === 'Fire' && e2 === 'Air') ||
    (e1 === 'Air' && e2 === 'Fire') ||
    (e1 === 'Earth' && e2 === 'Water') ||
    (e1 === 'Water' && e2 === 'Earth');

  let chemistryBonus = 0;
  if (compatibleElements(sunA.element, sunB.element)) chemistryBonus += 6;
  if (compatibleElements(moonA.element, moonB.element)) chemistryBonus += 8;
  if (compatibleElements(sunA.element, moonB.element) || compatibleElements(moonA.element, sunB.element)) {
    chemistryBonus += 6;
  }

  const baseRatio = totalWeight > 0 ? weightedHarmony / totalWeight : 0.65;
  const overallScore = Math.min(98, Math.max(48, Math.round(baseRatio * 82 + chemistryBonus)));

  const harmoniousCount = aspects.filter((a) => a.nature !== 'Dynamic').length;
  const harmonyPct = aspects.length > 0 ? Math.round((harmoniousCount / aspects.length) * 100) : 50;

  const elementChemistry = `${chartA.chartSignature.element} (${sunA.sign} Sun / ${moonA.sign} Moon) meets ${chartB.chartSignature.element} (${sunB.sign} Sun / ${moonB.sign} Moon)`;

  const nameA = chartA.input.name || 'Person A';
  const nameB = chartB.input.name || 'Person B';
  const summary =
    `${nameA} and ${nameB} share ${aspects.length} major inter-chart aspects (${harmoniousCount} supportive/conjunct, ${aspects.length - harmoniousCount} dynamic growth links). ` +
    (compatibleElements(moonA.element, moonB.element)
      ? `Your Moons in ${moonA.sign} (${moonA.element}) and ${moonB.sign} (${moonB.element}) support natural emotional comfort and instinctual rapport.`
      : `Your Moons in ${moonA.sign} (${moonA.element}) and ${moonB.sign} (${moonB.element}) bring complementary emotional styles that enrich the connection through curiosity.`);

  return {
    chartA,
    chartB,
    aspects,
    overallScore,
    harmonyPct,
    elementChemistry,
    summary,
  };
}
