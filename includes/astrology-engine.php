<?php
declare(strict_types=1);

/**
 * AstroBirthChart Pure-PHP 8+ Astronomical Calculation Engine
 * Implements Julian Day ephemeris, Meeus / Paul Schlyter orbital elements & perturbations,
 * geocentric ecliptic conversion, finite-difference retrograde velocity, Sidereal Time,
 * Ascendant, Descendant, Midheaven, Imum Coeli, Placidus / Whole Sign / Equal houses,
 * Mean Lunar Nodes, Part of Fortune, Chaldean Decans, Essential Dignities,
 * Lahiri Ayanamsa, and Planet-to-Planet + Angle Aspects.
 */

const ASTRO_SIGNS = [
    ['name' => 'Aries',       'glyph' => '♈', 'element' => 'Fire',  'modality' => 'Cardinal', 'polarity' => 'Yang', 'ruler' => 'Mars'],
    ['name' => 'Taurus',      'glyph' => '♉', 'element' => 'Earth', 'modality' => 'Fixed',    'polarity' => 'Yin',  'ruler' => 'Venus'],
    ['name' => 'Gemini',      'glyph' => '♊', 'element' => 'Air',   'modality' => 'Mutable',  'polarity' => 'Yang', 'ruler' => 'Mercury'],
    ['name' => 'Cancer',      'glyph' => '♋', 'element' => 'Water', 'modality' => 'Cardinal', 'polarity' => 'Yin',  'ruler' => 'Moon'],
    ['name' => 'Leo',         'glyph' => '♌', 'element' => 'Fire',  'modality' => 'Fixed',    'polarity' => 'Yang', 'ruler' => 'Sun'],
    ['name' => 'Virgo',       'glyph' => '♍', 'element' => 'Earth', 'modality' => 'Mutable',  'polarity' => 'Yin',  'ruler' => 'Mercury'],
    ['name' => 'Libra',       'glyph' => '♎', 'element' => 'Air',   'modality' => 'Cardinal', 'polarity' => 'Yang', 'ruler' => 'Venus'],
    ['name' => 'Scorpio',     'glyph' => '♏', 'element' => 'Water', 'modality' => 'Fixed',    'polarity' => 'Yin',  'ruler' => 'Pluto'],
    ['name' => 'Sagittarius', 'glyph' => '♐', 'element' => 'Fire',  'modality' => 'Mutable',  'polarity' => 'Yang', 'ruler' => 'Jupiter'],
    ['name' => 'Capricorn',   'glyph' => '♑', 'element' => 'Earth', 'modality' => 'Cardinal', 'polarity' => 'Yin',  'ruler' => 'Saturn'],
    ['name' => 'Aquarius',    'glyph' => '♒', 'element' => 'Air',   'modality' => 'Fixed',    'polarity' => 'Yang', 'ruler' => 'Uranus'],
    ['name' => 'Pisces',      'glyph' => '♓', 'element' => 'Water', 'modality' => 'Mutable',  'polarity' => 'Yin',  'ruler' => 'Neptune'],
];

const PLANET_GLYPHS = [
    'Sun'     => '☉',
    'Moon'    => '☽',
    'Mercury' => '☿',
    'Venus'   => '♀',
    'Mars'    => '♂',
    'Jupiter' => '♃',
    'Saturn'  => '♄',
    'Uranus'  => '♅',
    'Neptune' => '♆',
    'Pluto'   => '♇',
];

const TRADITIONAL_SIGN_RULERS = [
    'Aries'       => 'Mars',
    'Taurus'      => 'Venus',
    'Gemini'      => 'Mercury',
    'Cancer'      => 'Moon',
    'Leo'         => 'Sun',
    'Virgo'       => 'Mercury',
    'Libra'       => 'Venus',
    'Scorpio'     => 'Mars',
    'Sagittarius' => 'Jupiter',
    'Capricorn'   => 'Saturn',
    'Aquarius'    => 'Saturn',
    'Pisces'      => 'Jupiter',
];

const ASTRO_DIGNITIES = [
    'Sun'     => ['domicile' => ['Leo'],                'exaltation' => 'Aries',    'detriment' => ['Aquarius'],           'fall' => 'Libra'],
    'Moon'    => ['domicile' => ['Cancer'],             'exaltation' => 'Taurus',   'detriment' => ['Capricorn'],          'fall' => 'Scorpio'],
    'Mercury' => ['domicile' => ['Gemini', 'Virgo'],    'exaltation' => 'Virgo',    'detriment' => ['Sagittarius', 'Pisces'], 'fall' => 'Pisces'],
    'Venus'   => ['domicile' => ['Taurus', 'Libra'],    'exaltation' => 'Pisces',   'detriment' => ['Aries', 'Scorpio'],   'fall' => 'Virgo'],
    'Mars'    => ['domicile' => ['Aries', 'Scorpio'],   'exaltation' => 'Capricorn','detriment' => ['Taurus', 'Libra'],    'fall' => 'Cancer'],
    'Jupiter' => ['domicile' => ['Sagittarius', 'Pisces'], 'exaltation' => 'Cancer', 'detriment' => ['Gemini', 'Virgo'],   'fall' => 'Capricorn'],
    'Saturn'  => ['domicile' => ['Capricorn', 'Aquarius'], 'exaltation' => 'Libra', 'detriment' => ['Cancer', 'Leo'],      'fall' => 'Aries'],
    'Uranus'  => ['domicile' => ['Aquarius'],           'exaltation' => 'Scorpio',  'detriment' => ['Leo'],                'fall' => 'Taurus'],
    'Neptune' => ['domicile' => ['Pisces'],             'exaltation' => 'Cancer',   'detriment' => ['Virgo'],              'fall' => 'Capricorn'],
    'Pluto'   => ['domicile' => ['Scorpio'],            'exaltation' => 'Leo',      'detriment' => ['Taurus'],             'fall' => 'Aquarius'],
];

const CHALDEAN_DECAN_ORDER = ['Mars', 'Sun', 'Venus', 'Mercury', 'Moon', 'Saturn', 'Jupiter'];

function astro_norm_deg(float $deg): float
{
    $m = fmod($deg, 360.0);
    return $m < 0.0 ? $m + 360.0 : $m;
}

function astro_signed_delta(float $a, float $b): float
{
    $diff = fmod($b - $a, 360.0);
    if ($diff > 180.0) $diff -= 360.0;
    if ($diff < -180.0) $diff += 360.0;
    return $diff;
}

function astro_format_dms(float $degInSign): string
{
    $clamped = max(0.0, min(29.999999, $degInSign));
    $d = (int)floor($clamped);
    $minF = ($clamped - $d) * 60.0;
    $m = (int)floor($minF);
    $s = (int)round(($minF - $m) * 60.0);
    if ($s === 60) { $s = 0; $m++; }
    if ($m === 60) { $m = 0; $d++; }
    return sprintf('%02d° %02d\' %02d"', $d, $m, $s);
}

function astro_format_short_dm(float $degInSign): string
{
    $clamped = max(0.0, min(29.999999, $degInSign));
    $d = (int)floor($clamped);
    $m = (int)round(($clamped - $d) * 60.0);
    if ($m === 60) { $m = 0; $d++; }
    return sprintf('%02d° %02d\'', $d, $m);
}

function astro_get_dignity(string $planet, string $sign): string
{
    $rules = ASTRO_DIGNITIES[$planet] ?? null;
    if ($rules === null) return 'Peregrine';
    if (in_array($sign, $rules['domicile'], true)) return 'Domicile';
    if ($rules['exaltation'] === $sign) return 'Exaltation';
    if (in_array($sign, $rules['detriment'], true)) return 'Detriment';
    if ($rules['fall'] === $sign) return 'Fall';
    return 'Peregrine';
}

function astro_get_decan(int $signIndex, float $degreeInSign): array
{
    $decan = $degreeInSign < 10.0 ? 1 : ($degreeInSign < 20.0 ? 2 : 3);
    $totalIdx = ($signIndex * 3) + ($decan - 1);
    return [
        'decan' => $decan,
        'decanRuler' => CHALDEAN_DECAN_ORDER[$totalIdx % 7],
    ];
}

function astro_julian_day(DateTimeImmutable $utc): float
{
    $y = (int)$utc->format('Y');
    $m = (int)$utc->format('m');
    $d = (int)$utc->format('d');
    $h = (int)$utc->format('H') + ((int)$utc->format('i') / 60.0) + ((int)$utc->format('s') / 3600.0);

    if ($m <= 2) {
        $y -= 1;
        $m += 12;
    }
    $A = (int)floor($y / 100);
    $B = 2 - $A + (int)floor($A / 4);
    return floor(365.25 * ($y + 4716)) + floor(30.6001 * ($m + 1)) + $d + ($h / 24.0) + $B - 1524.5;
}

function astro_lahiri_ayanamsa(float $jd): float
{
    $T = ($jd - 2451545.0) / 36525.0;
    return 23.85305556 + (5029.0966 / 3600.0) * $T + (1.11 / 3600.0) * $T * $T;
}

function astro_mean_north_node(float $jd): float
{
    $T = ($jd - 2451545.0) / 36525.0;
    $omega = 125.04452 - 1934.136261 * $T + 0.0020708 * $T * $T + ($T * $T * $T) / 450000.0;
    return astro_norm_deg($omega);
}

function astro_lunar_phase_name(float $angleDeg): string
{
    if ($angleDeg < 22.5 || $angleDeg >= 337.5) return 'New Moon';
    if ($angleDeg < 67.5) return 'Waxing Crescent';
    if ($angleDeg < 112.5) return 'First Quarter';
    if ($angleDeg < 157.5) return 'Waxing Gibbous';
    if ($angleDeg < 202.5) return 'Full Moon';
    if ($angleDeg < 247.5) return 'Waning Gibbous';
    if ($angleDeg < 292.5) return 'Last Quarter';
    return 'Waning Crescent';
}

function astro_solve_kepler(float $Mdeg, float $e): float
{
    $M = deg2rad(astro_norm_deg($Mdeg));
    $E = $M + $e * sin($M) * (1.0 + $e * cos($M));
    for ($i = 0; $i < 6; $i++) {
        $dE = ($E - $e * sin($E) - $M) / (1.0 - $e * cos($E));
        $E -= $dE;
        if (abs($dE) < 1e-8) break;
    }
    return $E;
}

function astro_sun_geocentric(float $d): array
{
    $w = 282.9404 + 4.70935E-5 * $d;
    $e = 0.016709 - 1.151E-9 * $d;
    $M = astro_norm_deg(356.0470 + 0.9856002585 * $d);
    $E = astro_solve_kepler($M, $e);

    $xv = cos($E) - $e;
    $yv = sqrt(1.0 - $e * $e) * sin($E);
    $v = rad2deg(atan2($yv, $xv));
    $r = sqrt($xv * $xv + $yv * $yv);
    $lonsun = astro_norm_deg($v + $w);

    $xs = $r * cos(deg2rad($lonsun));
    $ys = $r * sin(deg2rad($lonsun));
    return ['lon' => $lonsun, 'r' => $r, 'xs' => $xs, 'ys' => $ys];
}

function astro_planet_helio(string $planet, float $d): array
{
    $elements = [
        'Mercury' => [48.3313, 3.24587E-5, 7.0047, 5.00E-8, 29.1241, 1.01444E-5, 0.387098, 0.205635, 5.59E-10, 168.6562, 4.0923344368],
        'Venus'   => [76.6799, 2.46590E-5, 3.3946, 2.75E-8, 54.8910, 1.38374E-5, 0.723330, 0.006773, -1.302E-9, 48.0052, 1.6021302244],
        'Mars'    => [49.5574, 2.11081E-5, 1.8497, -1.78E-8, 286.5016, 2.92961E-5, 1.523688, 0.093405, 2.516E-9, 18.6021, 0.5240207766],
        'Jupiter' => [100.4542, 2.76854E-5, 1.3030, -1.557E-7, 273.8777, 1.64505E-5, 5.20256, 0.048498, 4.469E-9, 19.8950, 0.0830853001],
        'Saturn'  => [113.6634, 2.38980E-5, 2.4886, -1.081E-7, 339.3939, 2.97661E-5, 9.55475, 0.055546, -9.499E-9, 316.9670, 0.0334442282],
        'Uranus'  => [74.0005, 1.3978E-5, 0.7733, 1.9E-8, 96.6612, 3.0565E-5, 19.18171, 0.047318, 7.45E-9, 142.5905, 0.011725806],
        'Neptune' => [131.7806, 3.0173E-5, 1.7700, -2.55E-7, 272.8461, -6.027E-6, 30.05826, 0.008606, 2.15E-9, 260.2471, 0.005995147],
    ];

    if ($planet === 'Pluto') {
        $P = deg2rad(238.95 + 0.003968789 * $d);
        $lon = 238.9508 + 0.00400703 * $d
            - 19.799 * sin($P) + 19.848 * cos($P)
            + 0.897 * sin(2 * $P) - 4.956 * cos(2 * $P)
            + 0.610 * sin(3 * $P) + 1.211 * cos(3 * $P)
            - 0.341 * sin(4 * $P) - 0.190 * cos(4 * $P);
        $lat = -3.9082 - 5.453 * sin($P) - 14.975 * cos($P) + 3.527 * sin(2 * $P) + 1.673 * cos(2 * $P);
        $r = 40.72 + 6.68 * sin($P) + 6.90 * cos($P) - 1.18 * sin(2 * $P) - 0.03 * cos(2 * $P);
        $lonR = deg2rad($lon);
        $latR = deg2rad($lat);
        return [
            'xh' => $r * cos($lonR) * cos($latR),
            'yh' => $r * sin($lonR) * cos($latR),
            'zh' => $r * sin($latR),
        ];
    }

    [$N0, $Nd, $i0, $id, $w0, $wd, $a, $e0, $ed, $M0, $Md] = $elements[$planet];
    $N = deg2rad(astro_norm_deg($N0 + $Nd * $d));
    $i = deg2rad($i0 + $id * $d);
    $w = deg2rad(astro_norm_deg($w0 + $wd * $d));
    $e = $e0 + $ed * $d;
    $M = astro_norm_deg($M0 + $Md * $d);

    $E = astro_solve_kepler($M, $e);
    $xv = $a * (cos($E) - $e);
    $yv = $a * sqrt(1.0 - $e * $e) * sin($E);
    $v = atan2($yv, $xv);
    $r = sqrt($xv * $xv + $yv * $yv);

    $xh = $r * (cos($N) * cos($v + $w) - sin($N) * sin($v + $w) * cos($i));
    $yh = $r * (sin($N) * cos($v + $w) + cos($N) * sin($v + $w) * cos($i));
    $zh = $r * (sin($v + $w) * sin($i));

    return ['xh' => $xh, 'yh' => $yh, 'zh' => $zh];
}

function astro_moon_longitude(float $d): float
{
    $N = deg2rad(astro_norm_deg(125.1228 - 0.0529538083 * $d));
    $i = deg2rad(5.1454);
    $w = deg2rad(astro_norm_deg(318.0634 + 0.1643573223 * $d));
    $a = 60.2666;
    $e = 0.054900;
    $M = astro_norm_deg(115.3654 + 13.0649929509 * $d);

    $E = astro_solve_kepler($M, $e);
    $xv = $a * (cos($E) - $e);
    $yv = $a * sqrt(1.0 - $e * $e) * sin($E);
    $v = atan2($yv, $xv);
    $r = sqrt($xv * $xv + $yv * $yv);

    $xh = $r * (cos($N) * cos($v + $w) - sin($N) * sin($v + $w) * cos($i));
    $yh = $r * (sin($N) * cos($v + $w) + cos($N) * sin($v + $w) * cos($i));
    $lon = rad2deg(atan2($yh, $xh));

    $Ls = astro_norm_deg(282.9404 + 4.70935E-5 * $d + 356.0470 + 0.9856002585 * $d);
    $Lm = astro_norm_deg(rad2deg($N + $w) + $M);
    $Ms = deg2rad(astro_norm_deg(356.0470 + 0.9856002585 * $d));
    $Mm = deg2rad($M);
    $D = deg2rad(astro_norm_deg($Lm - $Ls));
    $F = deg2rad(astro_norm_deg($Lm - rad2deg($N)));

    $lon += -1.274 * sin($Mm - 2 * $D)
        + 0.658 * sin(2 * $D)
        - 0.186 * sin($Ms)
        - 0.059 * sin(2 * $Mm - 2 * $D)
        - 0.057 * sin($Mm - 2 * $D + $Ms)
        + 0.053 * sin($Mm + 2 * $D)
        + 0.046 * sin(2 * $D - $Ms)
        + 0.041 * sin($Mm - $Ms)
        - 0.035 * sin($D)
        - 0.031 * sin($Mm + $Ms)
        - 0.015 * sin(2 * $F - 2 * $D)
        + 0.011 * sin($Mm - 4 * $D);

    return astro_norm_deg($lon);
}

function astro_tropical_longitude(string $planet, float $jd): float
{
    $d = $jd - 2451543.5;
    $sun = astro_sun_geocentric($d);

    if ($planet === 'Sun') {
        return $sun['lon'];
    }
    if ($planet === 'Moon') {
        return astro_moon_longitude($d);
    }

    $p = astro_planet_helio($planet, $d);
    $xg = $p['xh'] + $sun['xs'];
    $yg = $p['yh'] + $sun['ys'];
    $lon = rad2deg(atan2($yg, $xg));

    if ($planet === 'Jupiter' || $planet === 'Saturn') {
        $Mj = deg2rad(astro_norm_deg(19.8950 + 0.0830853001 * $d));
        $Ms = deg2rad(astro_norm_deg(316.9670 + 0.0334442282 * $d));
        if ($planet === 'Jupiter') {
            $lon += -0.332 * sin(2 * $Mj - 5 * $Ms - deg2rad(67.6))
                - 0.056 * sin(2 * $Mj - 2 * $Ms + deg2rad(21))
                + 0.042 * sin(3 * $Mj - 5 * $Ms + deg2rad(21));
        } else {
            $lon += 0.812 * sin(2 * $Mj - 5 * $Ms - deg2rad(67.6))
                - 0.229 * cos(2 * $Mj - 4 * $Ms - deg2rad(2))
                + 0.119 * sin($Mj - 2 * $Ms - deg2rad(3));
        }
    }

    return astro_norm_deg($lon);
}

function astro_compute_placidus_cusp(
    float $ramcDeg,
    float $epsRad,
    float $phiRad,
    float $houseOffset,
    float $fraction,
    bool $isNocturnal
): ?float {
    $ra = astro_norm_deg($ramcDeg + $houseOffset);

    for ($i = 0; $i < 20; $i++) {
        $lonApprox = atan2(sin(deg2rad($ra)), cos(deg2rad($ra)) * cos($epsRad));
        $sinDecl = sin($epsRad) * sin($lonApprox);
        $decl = asin(max(-0.9999, min(0.9999, $sinDecl)));
        $adArg = -tan($phiRad) * tan($decl);

        if (abs($adArg) >= 0.999) {
            return null;
        }

        $semiDiurnalArc = rad2deg(acos($adArg));
        $semiNocturnalArc = 180.0 - $semiDiurnalArc;

        $targetRa = $isNocturnal
            ? astro_norm_deg($ramcDeg + 180.0 - $fraction * $semiNocturnalArc)
            : astro_norm_deg($ramcDeg + $fraction * $semiDiurnalArc);

        if (abs(astro_signed_delta($ra, $targetRa)) < 1e-4 && $i > 0) {
            $ra = $targetRa;
            break;
        }
        $ra = $targetRa;
    }

    $raRad = deg2rad($ra);
    return astro_norm_deg(rad2deg(atan2(sin($raRad), cos($raRad) * cos($epsRad))));
}

function astro_find_house(float $lon, array $cusps): ?int
{
    if (count($cusps) !== 12) return null;
    for ($h = 0; $h < 12; $h++) {
        $start = $cusps[$h];
        $end = $cusps[($h + 1) % 12];
        $span = astro_norm_deg($end - $start);
        $offset = astro_norm_deg($lon - $start);
        if ($offset < $span) {
            return $h + 1;
        }
    }
    return 1;
}

function astro_build_angle(float $lon): array
{
    $normLon = astro_norm_deg($lon);
    $signInfo = ASTRO_SIGNS[(int)floor($normLon / 30.0)];
    $degInSign = fmod($normLon, 30.0);
    return [
        'longitude' => $normLon,
        'sign' => $signInfo['name'],
        'signGlyph' => $signInfo['glyph'],
        'degreeInSign' => $degInSign,
        'formattedDegree' => astro_format_dms($degInSign),
    ];
}

function astro_build_point(string $name, string $glyph, float $lon, array $cusps): array
{
    $normLon = astro_norm_deg($lon);
    $signInfo = ASTRO_SIGNS[(int)floor($normLon / 30.0)];
    $degInSign = fmod($normLon, 30.0);
    return [
        'name' => $name,
        'glyph' => $glyph,
        'longitude' => $normLon,
        'sign' => $signInfo['name'],
        'signGlyph' => $signInfo['glyph'],
        'element' => $signInfo['element'],
        'degreeInSign' => $degInSign,
        'formattedDegree' => astro_format_dms($degInSign),
        'shortDegree' => astro_format_short_dm($degInSign),
        'house' => astro_find_house($normLon, $cusps),
    ];
}

function astro_calculate_chart(array $input): array
{
    $tz = new DateTimeZone($input['timezone']);
    $effectiveTime = !empty($input['unknown_time']) ? '12:00' : $input['birth_time'];
    $localDt = new DateTimeImmutable($input['birth_date'] . ' ' . $effectiveTime . ':00', $tz);
    $utcDt = $localDt->setTimezone(new DateTimeZone('UTC'));

    $jd = astro_julian_day($utcDt);
    $ayanamsa = ($input['zodiac_system'] === 'sidereal') ? astro_lahiri_ayanamsa($jd) : 0.0;

    $moonBoundaryWarning = null;
    if (!empty($input['unknown_time'])) {
        $startUtc = (new DateTimeImmutable($input['birth_date'] . ' 00:00:00', $tz))->setTimezone(new DateTimeZone('UTC'));
        $endUtc = (new DateTimeImmutable($input['birth_date'] . ' 23:59:00', $tz))->setTimezone(new DateTimeZone('UTC'));
        $mStart = astro_norm_deg(astro_tropical_longitude('Moon', astro_julian_day($startUtc)) - $ayanamsa);
        $mEnd = astro_norm_deg(astro_tropical_longitude('Moon', astro_julian_day($endUtc)) - $ayanamsa);
        $signStart = ASTRO_SIGNS[(int)floor($mStart / 30.0)]['name'];
        $signEnd = ASTRO_SIGNS[(int)floor($mEnd / 30.0)]['name'];
        if ($signStart !== $signEnd) {
            $moonBoundaryWarning = "Because the Moon moves roughly 13° per day, it transitioned from {$signStart} into {$signEnd} on {$input['birth_date']}. Without an exact birth time, either Moon sign is possible.";
        }
    }

    $T = ($jd - 2451545.0) / 36525.0;
    $gmstDeg = astro_norm_deg(280.46061837 + 360.98564736629 * ($jd - 2451545.0) + 0.000387933 * $T * $T - ($T * $T * $T) / 38710000.0);
    $epsRad = deg2rad(23.43929111 - 0.013004167 * $T);

    $ascendant = null;
    $descendant = null;
    $midheaven = null;
    $imumCoeli = null;
    $rawCusps = [];
    $usedHouseSystem = 'Unavailable (Birth time unknown)';

    if (empty($input['unknown_time'])) {
        $lstDeg = astro_norm_deg($gmstDeg + (float)$input['lng']);
        $theta = deg2rad($lstDeg);
        $latDeg = (float)$input['lat'];
        $phi = deg2rad($latDeg);

        $mcDeg = astro_norm_deg(rad2deg(atan2(sin($theta), cos($theta) * cos($epsRad))));
        $ascDeg = astro_norm_deg(rad2deg(atan2(cos($theta), -(sin($theta) * cos($epsRad) + tan($phi) * sin($epsRad)))));

        $finalAsc = astro_norm_deg($ascDeg - $ayanamsa);
        $finalMc = astro_norm_deg($mcDeg - $ayanamsa);

        $ascendant = astro_build_angle($finalAsc);
        $descendant = astro_build_angle($finalAsc + 180.0);
        $midheaven = astro_build_angle($finalMc);
        $imumCoeli = astro_build_angle($finalMc + 180.0);

        if ($input['house_system'] === 'whole-sign') {
            $start = floor($finalAsc / 30.0) * 30.0;
            for ($i = 0; $i < 12; $i++) {
                $rawCusps[] = astro_norm_deg($start + $i * 30.0);
            }
            $usedHouseSystem = 'Whole Sign';
        } elseif ($input['house_system'] === 'equal') {
            for ($i = 0; $i < 12; $i++) {
                $rawCusps[] = astro_norm_deg($finalAsc + $i * 30.0);
            }
            $usedHouseSystem = 'Equal House';
        } else {
            $placidusOk = false;
            if (abs($latDeg) < 66.0) {
                $c11 = astro_compute_placidus_cusp($lstDeg, $epsRad, $phi, 30.0, 1.0 / 3.0, false);
                $c12 = astro_compute_placidus_cusp($lstDeg, $epsRad, $phi, 60.0, 2.0 / 3.0, false);
                $c2  = astro_compute_placidus_cusp($lstDeg, $epsRad, $phi, 120.0, 2.0 / 3.0, true);
                $c3  = astro_compute_placidus_cusp($lstDeg, $epsRad, $phi, 150.0, 1.0 / 3.0, true);

                if ($c11 !== null && $c12 !== null && $c2 !== null && $c3 !== null) {
                    $c11 = astro_norm_deg($c11 - $ayanamsa);
                    $c12 = astro_norm_deg($c12 - $ayanamsa);
                    $c2  = astro_norm_deg($c2 - $ayanamsa);
                    $c3  = astro_norm_deg($c3 - $ayanamsa);
                    $rawCusps = [
                        $finalAsc,
                        $c2,
                        $c3,
                        astro_norm_deg($finalMc + 180.0),
                        astro_norm_deg($c11 + 180.0),
                        astro_norm_deg($c12 + 180.0),
                        astro_norm_deg($finalAsc + 180.0),
                        astro_norm_deg($c2 + 180.0),
                        astro_norm_deg($c3 + 180.0),
                        $finalMc,
                        $c11,
                        $c12,
                    ];
                    $usedHouseSystem = 'Placidus';
                    $placidusOk = true;
                }
            }
            if (!$placidusOk) {
                $q1 = astro_norm_deg(astro_norm_deg($finalMc + 180.0) - $finalAsc) / 3.0;
                $q4 = astro_norm_deg($finalAsc - $finalMc) / 3.0;
                $rawCusps = [
                    $finalAsc,
                    astro_norm_deg($finalAsc + $q1),
                    astro_norm_deg($finalAsc + 2.0 * $q1),
                    astro_norm_deg($finalMc + 180.0),
                    astro_norm_deg($finalMc + $q4 + 180.0),
                    astro_norm_deg($finalMc + 2.0 * $q4 + 180.0),
                    astro_norm_deg($finalAsc + 180.0),
                    astro_norm_deg($finalAsc + $q1 + 180.0),
                    astro_norm_deg($finalAsc + 2.0 * $q1 + 180.0),
                    $finalMc,
                    astro_norm_deg($finalMc + $q4),
                    astro_norm_deg($finalMc + 2.0 * $q4),
                ];
                $usedHouseSystem = 'Porphyry (Polar Fallback)';
            }
        }
    }

    $planetNames = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
    $planets = [];
    $dtStep = 1.0 / 24.0;

    $elementsCount = ['Fire' => 0, 'Earth' => 0, 'Air' => 0, 'Water' => 0];
    $modalitiesCount = ['Cardinal' => 0, 'Fixed' => 0, 'Mutable' => 0];
    $polaritiesCount = ['Yang' => 0, 'Yin' => 0];

    foreach ($planetNames as $name) {
        $lon = astro_norm_deg(astro_tropical_longitude($name, $jd) - $ayanamsa);
        $lonMinus = astro_norm_deg(astro_tropical_longitude($name, $jd - $dtStep) - $ayanamsa);
        $lonPlus = astro_norm_deg(astro_tropical_longitude($name, $jd + $dtStep) - $ayanamsa);
        $speed = astro_signed_delta($lonMinus, $lonPlus) * 12.0;
        $isRetro = ($name !== 'Sun' && $name !== 'Moon' && $speed < 0.0);

        $signIdx = (int)floor($lon / 30.0);
        $signInfo = ASTRO_SIGNS[$signIdx];
        $degInSign = fmod($lon, 30.0);
        $house = !empty($input['unknown_time']) ? null : astro_find_house($lon, $rawCusps);

        $decanInfo = astro_get_decan($signIdx, $degInSign);
        $dignity = astro_get_dignity($name, $signInfo['name']);

        $elementsCount[$signInfo['element']]++;
        $modalitiesCount[$signInfo['modality']]++;
        $polaritiesCount[$signInfo['polarity']]++;

        $planets[] = [
            'planet' => $name,
            'glyph' => PLANET_GLYPHS[$name],
            'longitude' => $lon,
            'sign' => $signInfo['name'],
            'signIndex' => $signIdx,
            'signGlyph' => $signInfo['glyph'],
            'element' => $signInfo['element'],
            'modality' => $signInfo['modality'],
            'polarity' => $signInfo['polarity'],
            'degreeInSign' => $degInSign,
            'formattedDegree' => astro_format_dms($degInSign),
            'shortDegree' => astro_format_short_dm($degInSign),
            'decan' => $decanInfo['decan'],
            'decanRuler' => $decanInfo['decanRuler'],
            'dignity' => $dignity,
            'house' => $house,
            'isRetrograde' => $isRetro,
            'speedDegPerDay' => $speed,
        ];
    }

    $planetByName = [];
    foreach ($planets as $p) {
        $planetByName[$p['planet']] = $p;
    }

    $sunPos = $planetByName['Sun'];
    $moonPos = $planetByName['Moon'];

    $isDayChart = $sunPos['house'] !== null ? ($sunPos['house'] >= 7 && $sunPos['house'] <= 12) : null;

    $moonPhaseAngle = astro_norm_deg($moonPos['longitude'] - $sunPos['longitude']);
    $lunarPhase = [
        'name' => astro_lunar_phase_name($moonPhaseAngle),
        'angleDeg' => round($moonPhaseAngle, 1),
        'illuminationPct' => (int)round(((1.0 - cos(deg2rad($moonPhaseAngle))) / 2.0) * 100.0),
    ];

    $nnLon = astro_norm_deg(astro_mean_north_node($jd) - $ayanamsa);
    $northNode = astro_build_point('North Node', '☊', $nnLon, $rawCusps);
    $southNode = astro_build_point('South Node', '☋', $nnLon + 180.0, $rawCusps);

    $partOfFortune = null;
    if ($ascendant !== null && $isDayChart !== null) {
        $pofLon = $isDayChart
            ? astro_norm_deg($ascendant['longitude'] + $moonPos['longitude'] - $sunPos['longitude'])
            : astro_norm_deg($ascendant['longitude'] + $sunPos['longitude'] - $moonPos['longitude']);
        $partOfFortune = astro_build_point('Part of Fortune', '⊕', $pofLon, $rawCusps);
    }

    $chartRuler = null;
    if ($ascendant !== null) {
        $rulerName = TRADITIONAL_SIGN_RULERS[$ascendant['sign']];
        $rulerPos = $planetByName[$rulerName];
        $chartRuler = [
            'planet' => $rulerName,
            'glyph' => $rulerPos['glyph'],
            'sign' => $rulerPos['sign'],
            'signGlyph' => $rulerPos['signGlyph'],
            'house' => $rulerPos['house'],
            'shortDegree' => $rulerPos['shortDegree'],
        ];
    }

    $houseTypesCount = null;
    $hemispheresCount = null;
    if (empty($input['unknown_time'])) {
        $houseTypesCount = ['Angular' => 0, 'Succedent' => 0, 'Cadent' => 0];
        $hemispheresCount = ['Eastern' => 0, 'Western' => 0, 'Northern' => 0, 'Southern' => 0];
        foreach ($planets as $p) {
            $hNum = $p['house'];
            if ($hNum === null) continue;
            if (in_array($hNum, [1, 4, 7, 10], true)) $houseTypesCount['Angular']++;
            elseif (in_array($hNum, [2, 5, 8, 11], true)) $houseTypesCount['Succedent']++;
            else $houseTypesCount['Cadent']++;

            if (in_array($hNum, [10, 11, 12, 1, 2, 3], true)) $hemispheresCount['Eastern']++;
            else $hemispheresCount['Western']++;

            if ($hNum >= 1 && $hNum <= 6) $hemispheresCount['Northern']++;
            else $hemispheresCount['Southern']++;
        }
    }

    $houses = [];
    foreach ($rawCusps as $idx => $cuspLon) {
        $signInfo = ASTRO_SIGNS[(int)floor($cuspLon / 30.0)];
        $hNum = $idx + 1;
        $ruler = TRADITIONAL_SIGN_RULERS[$signInfo['name']];
        $rulerPos = $planetByName[$ruler];
        $inHouse = array_values(array_map(
            fn($p) => $p['planet'],
            array_filter($planets, fn($p) => $p['house'] === $hNum)
        ));
        $houses[] = [
            'house' => $hNum,
            'longitude' => $cuspLon,
            'sign' => $signInfo['name'],
            'signGlyph' => $signInfo['glyph'],
            'formattedDegree' => astro_format_short_dm(fmod($cuspLon, 30.0)),
            'ruler' => $ruler,
            'rulerSign' => $rulerPos['sign'],
            'rulerHouse' => $rulerPos['house'],
            'planets' => $inHouse,
        ];
    }

    $aspectDefs = [
        ['type' => 'Conjunction', 'angle' => 0.0,   'orb' => 8.0, 'glyph' => '☌', 'nature' => 'Neutral'],
        ['type' => 'Sextile',     'angle' => 60.0,  'orb' => 6.0, 'glyph' => '⚹', 'nature' => 'Harmonious'],
        ['type' => 'Square',      'angle' => 90.0,  'orb' => 7.0, 'glyph' => '□', 'nature' => 'Dynamic'],
        ['type' => 'Trine',       'angle' => 120.0, 'orb' => 7.0, 'glyph' => '△', 'nature' => 'Harmonious'],
        ['type' => 'Opposition',  'angle' => 180.0, 'orb' => 8.0, 'glyph' => '☍', 'nature' => 'Dynamic'],
    ];

    $aspects = [];
    for ($i = 0; $i < count($planets); $i++) {
        for ($j = $i + 1; $j < count($planets); $j++) {
            $pA = $planets[$i];
            $pB = $planets[$j];
            $diff = abs(astro_signed_delta($pA['longitude'], $pB['longitude']));
            foreach ($aspectDefs as $def) {
                $orb = abs($diff - $def['angle']);
                if ($orb <= $def['orb']) {
                    $futureA = astro_norm_deg($pA['longitude'] + $pA['speedDegPerDay'] / 24.0);
                    $futureB = astro_norm_deg($pB['longitude'] + $pB['speedDegPerDay'] / 24.0);
                    $futureDiff = abs(astro_signed_delta($futureA, $futureB));
                    $futureOrb = abs($futureDiff - $def['angle']);

                    $oDeg = (int)floor($orb);
                    $oMin = (int)round(($orb - $oDeg) * 60.0);
                    $aspects[] = [
                        'planetA' => $pA['planet'],
                        'planetB' => $pB['planet'],
                        'type' => $def['type'],
                        'glyph' => $def['glyph'],
                        'targetAngle' => $def['angle'],
                        'exactAngle' => round($diff, 2),
                        'orb' => round($orb, 2),
                        'formattedOrb' => sprintf('%d° %02d\'', $oDeg, min(59, $oMin)),
                        'nature' => $def['nature'],
                        'applying' => ($futureOrb < $orb),
                    ];
                    break;
                }
            }
        }
    }
    usort($aspects, fn($a, $b) => $a['orb'] <=> $b['orb']);

    $angleAspects = [];
    if ($ascendant !== null && $midheaven !== null) {
        $targetAngles = [
            ['name' => 'Ascendant', 'lon' => $ascendant['longitude']],
            ['name' => 'Midheaven', 'lon' => $midheaven['longitude']],
        ];
        foreach ($planets as $p) {
            foreach ($targetAngles as $ang) {
                $diff = abs(astro_signed_delta($p['longitude'], $ang['lon']));
                foreach ($aspectDefs as $def) {
                    $maxAngleOrb = min($def['orb'], 6.0);
                    $orb = abs($diff - $def['angle']);
                    if ($orb <= $maxAngleOrb) {
                        $oDeg = (int)floor($orb);
                        $oMin = (int)round(($orb - $oDeg) * 60.0);
                        $angleAspects[] = [
                            'planet' => $p['planet'],
                            'angleName' => $ang['name'],
                            'type' => $def['type'],
                            'glyph' => $def['glyph'],
                            'targetAngle' => $def['angle'],
                            'orb' => round($orb, 2),
                            'formattedOrb' => sprintf('%d° %02d\'', $oDeg, min(59, $oMin)),
                            'nature' => $def['nature'],
                        ];
                        break;
                    }
                }
            }
        }
        usort($angleAspects, fn($a, $b) => $a['orb'] <=> $b['orb']);
    }

    // ── Chart Shape (Marc Edmund Jones Pattern) ──
    $sortedByLon = $planets;
    usort($sortedByLon, fn($a, $b) => $a['longitude'] <=> $b['longitude']);
    $pCount = count($sortedByLon);
    $gaps = [];
    for ($i = 0; $i < $pCount; $i++) {
        $next = $sortedByLon[($i + 1) % $pCount];
        $g = ($i === $pCount - 1)
            ? (360.0 - $sortedByLon[$i]['longitude'] + $next['longitude'])
            : ($next['longitude'] - $sortedByLon[$i]['longitude']);
        $gaps[] = ['gap' => $g, 'afterIdx' => $i];
    }
    $sortedGaps = $gaps;
    usort($sortedGaps, fn($a, $b) => $b['gap'] <=> $a['gap']);
    $maxGapObj = $sortedGaps[0];
    $secondGapObj = $sortedGaps[1];
    $maxGapDeg = (int)round($maxGapObj['gap']);
    $spanDeg = (int)round(360.0 - $maxGapObj['gap']);

    $shapeName = 'Splash';
    $shapeHeadline = '';
    $shapeDesc = '';
    $focusPlanet = null;

    $bucketCandidateIdx = -1;
    for ($i = 0; $i < $pCount; $i++) {
        $prevGap = $gaps[($i - 1 + $pCount) % $pCount]['gap'];
        $nextGap = $gaps[$i]['gap'];
        if ($prevGap >= 58.0 && $nextGap >= 58.0 && ($prevGap + $nextGap) >= 150.0) {
            $bucketCandidateIdx = $i;
            break;
        }
    }

    if ($spanDeg <= 130) {
        $shapeName = 'Bundle';
        $shapeHeadline = 'Tightly Focused Specialist';
        $shapeDesc = "All ten planets cluster within {$spanDeg}° of the sky, concentrating deep energy and skill into a focused area of life.";
        $focusPlanet = $sortedByLon[($maxGapObj['afterIdx'] + 1) % $pCount]['planet'];
    } elseif ($bucketCandidateIdx !== -1) {
        $handleP = $sortedByLon[$bucketCandidateIdx];
        $shapeName = 'Bucket';
        $focusPlanet = $handleP['planet'];
        $shapeHeadline = 'Funnelled Focus Led by ' . $handleP['planet'];
        $shapeDesc = "Nine planets gather on one side of the wheel while {$handleP['glyph']} {$handleP['planet']} in {$handleP['sign']} stands opposite as the handle directing your drive.";
    } elseif ($maxGapDeg >= 165 && $spanDeg <= 195) {
        $leadP = $sortedByLon[($maxGapObj['afterIdx'] + 1) % $pCount];
        $shapeName = 'Bowl';
        $focusPlanet = $leadP['planet'];
        $shapeHeadline = 'Self-Contained Half-Wheel Hemisphere';
        $shapeDesc = "Your planets occupy roughly half the sky ({$spanDeg}°), fostering independence while drawing curiosity toward the open half.";
    } elseif ($maxGapObj['gap'] >= 65.0 && $secondGapObj['gap'] >= 65.0 && ($maxGapObj['gap'] + $secondGapObj['gap']) >= 155.0) {
        $shapeName = 'Seesaw';
        $shapeHeadline = 'Balanced Two-Sided Perspective';
        $shapeDesc = 'Your planets divide into two opposing camps across the sky, helping you weigh both sides of relationships and major decisions.';
    } elseif ($maxGapDeg >= 100 && $maxGapDeg < 165) {
        $leadP = $sortedByLon[($maxGapObj['afterIdx'] + 1) % $pCount];
        $shapeName = 'Locomotive';
        $focusPlanet = $leadP['planet'];
        $shapeHeadline = 'Goal-Driven Momentum Led by ' . $leadP['planet'];
        $shapeDesc = "Spanning roughly two-thirds of the zodiac ({$spanDeg}°), {$leadP['glyph']} {$leadP['planet']} acts as the leading engine driving momentum.";
    } else {
        $allSmall = true;
        foreach ($gaps as $g) {
            if ($g['gap'] >= 58.0) {
                $allSmall = false;
                break;
            }
        }
        if ($allSmall) {
            $shapeName = 'Splash';
            $shapeHeadline = 'Wide-Ranging Versatile Explorer';
            $shapeDesc = "Planets spread widely around all 360° (largest gap {$maxGapDeg}°), gifting broad curiosity and versatility.";
        } else {
            $shapeName = 'Splay';
            $shapeHeadline = 'Independent Multi-Focal Pattern';
            $shapeDesc = 'Three or more distinct clusters sit spaced around the wheel, reflecting an independent style with diverse talents.';
        }
    }

    // ── Dominant Planets Weighted Scoring ──
    $baseWeight = [
        'Sun' => 4.0, 'Moon' => 4.0, 'Mercury' => 2.2, 'Venus' => 2.2, 'Mars' => 2.2,
        'Jupiter' => 1.6, 'Saturn' => 1.6, 'Uranus' => 1.0, 'Neptune' => 1.0, 'Pluto' => 1.0,
    ];
    $sunRuler = TRADITIONAL_SIGN_RULERS[$sunPos['sign']];
    $moonRuler = TRADITIONAL_SIGN_RULERS[$moonPos['sign']];
    $ascRuler = $ascendant ? TRADITIONAL_SIGN_RULERS[$ascendant['sign']] : null;
    $mcRuler = $midheaven ? TRADITIONAL_SIGN_RULERS[$midheaven['sign']] : null;

    $rawDominants = [];
    $totalDomScore = 0.0;
    foreach ($planets as $p) {
        $pName = $p['planet'];
        $score = $baseWeight[$pName];
        $reasons = [];
        if ($pName === 'Sun' || $pName === 'Moon') $reasons[] = 'Core Luminary';
        if ($p['house'] === 1 || $p['house'] === 10) {
            $score += 3.0;
            $reasons[] = 'House ' . $p['house'] . ' Angle';
        } elseif ($p['house'] === 4 || $p['house'] === 7) {
            $score += 2.2;
            $reasons[] = 'House ' . $p['house'] . ' Angle';
        }
        if ($p['dignity'] === 'Domicile') {
            $score += 2.2;
            $reasons[] = 'Home Sign';
        } elseif ($p['dignity'] === 'Exaltation') {
            $score += 1.6;
            $reasons[] = 'Exalted';
        }
        if ($ascRuler === $pName) {
            $score += 3.0;
            $reasons[] = 'Chart Ruler';
        }
        if ($mcRuler === $pName) {
            $score += 1.8;
            $reasons[] = 'MC Ruler';
        }
        if ($sunRuler === $pName) {
            $score += 1.8;
            $reasons[] = 'Sun Ruler';
        }
        if ($moonRuler === $pName) {
            $score += 1.2;
            $reasons[] = 'Moon Ruler';
        }
        $tightCnt = 0;
        foreach ($aspects as $asp) {
            if (($asp['planetA'] === $pName || $asp['planetB'] === $pName) && $asp['orb'] <= 3.0) {
                $tightCnt++;
            }
        }
        if ($tightCnt > 0) {
            $score += $tightCnt * 0.7;
            $reasons[] = $tightCnt . ' tight aspect' . ($tightCnt > 1 ? 's' : '');
        }
        $score = round($score, 1);
        $totalDomScore += $score;
        $rawDominants[] = [
            'planet' => $pName,
            'glyph' => $p['glyph'],
            'score' => $score,
            'reasons' => array_slice($reasons, 0, 3),
        ];
    }
    if ($totalDomScore <= 0) $totalDomScore = 1.0;
    $dominantPlanets = array_map(
        fn($r) => $r + ['pct' => (int)round(($r['score'] / $totalDomScore) * 100)],
        $rawDominants
    );
    usort($dominantPlanets, fn($a, $b) => $b['score'] <=> $a['score']);

    // ── Chart Signature Sign ──
    $elCopy = $elementsCount;
    arsort($elCopy);
    $topElement = (string)array_key_first($elCopy);
    $modCopy = $modalitiesCount;
    arsort($modCopy);
    $topModality = (string)array_key_first($modCopy);
    $chartSig = ['sign' => $sunPos['sign'], 'glyph' => $sunPos['signGlyph'], 'element' => $topElement, 'modality' => $topModality];
    foreach (ASTRO_SIGNS as $zs) {
        if ($zs['element'] === $topElement && $zs['modality'] === $topModality) {
            $chartSig = ['sign' => $zs['name'], 'glyph' => $zs['glyph'], 'element' => $topElement, 'modality' => $topModality];
            break;
        }
    }

    // ── Stellium Detection (3+ planets in one sign or house) ──
    $stelliums = [];
    $bySign = [];
    $byHouse = [];
    foreach ($planets as $p) {
        $bySign[$p['sign']][] = $p['planet'];
        if ($p['house'] !== null) {
            $byHouse[$p['house']][] = $p['planet'];
        }
    }
    foreach ($bySign as $sName => $pList) {
        if (count($pList) >= 3) {
            $stelliums[] = [
                'kind' => 'Sign',
                'label' => $sName . ' Stellium (' . count($pList) . ' planets)',
                'planets' => $pList,
                'summary' => 'A concentrated cluster of ' . count($pList) . ' planets (' . implode(', ', $pList) . ') in ' . $sName . ', strongly amplifying its archetype.',
            ];
        }
    }
    foreach ($byHouse as $hNum => $pList) {
        if (count($pList) >= 3) {
            $stelliums[] = [
                'kind' => 'House',
                'label' => 'House ' . $hNum . ' Stellium (' . count($pList) . ' planets)',
                'planets' => $pList,
                'summary' => count($pList) . ' planets (' . implode(', ', $pList) . ') gather in House ' . $hNum . ', making its life themes central.',
            ];
        }
    }

    return [
        'input' => $input,
        'utcIso' => $utcDt->format('Y-m-d H:i') . ' UTC',
        'julianDay' => $jd,
        'ayanamsaDeg' => round($ayanamsa, 4),
        'effectiveHouseSystem' => $usedHouseSystem,
        'moonBoundaryWarning' => $moonBoundaryWarning,
        'ascendant' => $ascendant,
        'descendant' => $descendant,
        'midheaven' => $midheaven,
        'imumCoeli' => $imumCoeli,
        'northNode' => $northNode,
        'southNode' => $southNode,
        'partOfFortune' => $partOfFortune,
        'isDayChart' => $isDayChart,
        'chartRuler' => $chartRuler,
        'lunarPhase' => $lunarPhase,
        'planets' => $planets,
        'houses' => $houses,
        'aspects' => $aspects,
        'angleAspects' => $angleAspects,
        'elementsCount' => $elementsCount,
        'modalitiesCount' => $modalitiesCount,
        'polaritiesCount' => $polaritiesCount,
        'houseTypesCount' => $houseTypesCount,
        'hemispheresCount' => $hemispheresCount,
        'chartShape' => [
            'name' => $shapeName,
            'headline' => $shapeHeadline,
            'description' => $shapeDesc,
            'focusPlanet' => $focusPlanet,
            'spanDeg' => $spanDeg,
            'maxGapDeg' => $maxGapDeg,
        ],
        'dominantPlanets' => $dominantPlanets,
        'chartSignature' => $chartSig,
        'stelliums' => $stelliums,
    ];
}

function astro_vedic_tamil_rasi(string $signName): array
{
    $map = [
        'Aries' => ['sanskrit' => 'Mesha', 'tamil' => 'மேஷம் (Mesham)'],
        'Taurus' => ['sanskrit' => 'Vrishabha', 'tamil' => 'ரிஷபம் (Rishabam)'],
        'Gemini' => ['sanskrit' => 'Mithuna', 'tamil' => 'மிதுனம் (Mithunam)'],
        'Cancer' => ['sanskrit' => 'Karka', 'tamil' => 'கடகம் (Kadagam)'],
        'Leo' => ['sanskrit' => 'Simha', 'tamil' => 'சிம்மம் (Simmam)'],
        'Virgo' => ['sanskrit' => 'Kanya', 'tamil' => 'கன்னி (Kanni)'],
        'Libra' => ['sanskrit' => 'Tula', 'tamil' => 'துலாம் (Thulam)'],
        'Scorpio' => ['sanskrit' => 'Vrishchika', 'tamil' => 'விருச்சிகம் (Viruchigam)'],
        'Sagittarius' => ['sanskrit' => 'Dhanu', 'tamil' => 'தனுசு (Dhanusu)'],
        'Capricorn' => ['sanskrit' => 'Makara', 'tamil' => 'மகரம் (Magaram)'],
        'Aquarius' => ['sanskrit' => 'Kumbha', 'tamil' => 'கும்பம் (Kumbam)'],
        'Pisces' => ['sanskrit' => 'Meena', 'tamil' => 'மீனம் (Meenam)'],
    ];
    return $map[$signName] ?? ['sanskrit' => $signName, 'tamil' => $signName];
}

function astro_calculate_synastry(array $chartA, array $chartB): array
{
    $aspectDefs = [
        ['type' => 'Conjunction', 'angle' => 0.0,   'orb' => 7.0, 'glyph' => '☌', 'nature' => 'Neutral'],
        ['type' => 'Sextile',     'angle' => 60.0,  'orb' => 5.0, 'glyph' => '⚹', 'nature' => 'Harmonious'],
        ['type' => 'Square',      'angle' => 90.0,  'orb' => 6.0, 'glyph' => '□', 'nature' => 'Dynamic'],
        ['type' => 'Trine',       'angle' => 120.0, 'orb' => 6.0, 'glyph' => '△', 'nature' => 'Harmonious'],
        ['type' => 'Opposition',  'angle' => 180.0, 'orb' => 7.0, 'glyph' => '☍', 'nature' => 'Dynamic'],
    ];

    $keyPlanets = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'];
    $listA = array_values(array_filter($chartA['planets'], fn($p) => in_array($p['planet'], $keyPlanets, true)));
    $listB = array_values(array_filter($chartB['planets'], fn($p) => in_array($p['planet'], $keyPlanets, true)));

    $aspects = [];
    $harmonious = 0;
    $dynamic = 0;
    $neutral = 0;

    foreach ($listA as $pA) {
        foreach ($listB as $pB) {
            $diff = abs(astro_signed_delta((float)$pA['longitude'], (float)$pB['longitude']));
            foreach ($aspectDefs as $def) {
                $orb = abs($diff - $def['angle']);
                if ($orb <= $def['orb']) {
                    $oDeg = (int)floor($orb);
                    $oMin = (int)round(($orb - $oDeg) * 60.0);
                    if ($def['nature'] === 'Harmonious') $harmonious++;
                    elseif ($def['nature'] === 'Dynamic') $dynamic++;
                    else $neutral++;

                    $insight = $def['nature'] === 'Harmonious'
                        ? "{$pA['planet']} and {$pB['planet']} flow smoothly, supporting mutual encouragement."
                        : ($def['nature'] === 'Dynamic'
                            ? "{$pA['planet']} and {$pB['planet']} spark strong attraction and growth through honest compromise."
                            : "{$pA['planet']} blends directly with {$pB['planet']}, intensifying focus around these themes.");

                    $aspects[] = [
                        'personAPlanet' => $pA['planet'],
                        'personAGlyph' => $pA['glyph'],
                        'personASign' => $pA['sign'],
                        'personBPlanet' => $pB['planet'],
                        'personBGlyph' => $pB['glyph'],
                        'personBSign' => $pB['sign'],
                        'type' => $def['type'],
                        'glyph' => $def['glyph'],
                        'orb' => round($orb, 2),
                        'formattedOrb' => sprintf('%d° %02d\'', $oDeg, min(59, $oMin)),
                        'nature' => $def['nature'],
                        'insight' => $insight,
                    ];
                    break;
                }
            }
        }
    }

    usort($aspects, fn($a, $b) => $a['orb'] <=> $b['orb']);
    $total = max(1, count($aspects));
    $harmonyPct = (int)round((($harmonious + $neutral * 0.65) / $total) * 100.0);

    $sunA = null;
    $sunB = null;
    foreach ($chartA['planets'] as $p) {
        if ($p['planet'] === 'Sun') $sunA = $p;
    }
    foreach ($chartB['planets'] as $p) {
        if ($p['planet'] === 'Sun') $sunB = $p;
    }

    $elA = $sunA ? $sunA['element'] : 'Fire';
    $elB = $sunB ? $sunB['element'] : 'Air';
    $sameOrComp = ($elA === $elB)
        || ($elA === 'Fire' && $elB === 'Air') || ($elA === 'Air' && $elB === 'Fire')
        || ($elA === 'Earth' && $elB === 'Water') || ($elA === 'Water' && $elB === 'Earth');

    $rawScore = (int)round(58 + $harmonyPct * 0.32 + min(10, count($aspects) * 0.8) + ($sameOrComp ? 5 : 0));
    $overallScore = max(42, min(97, $rawScore));

    $nameA = !empty($chartA['input']['name']) ? $chartA['input']['name'] : 'Person A';
    $nameB = !empty($chartB['input']['name']) ? $chartB['input']['name'] : 'Person B';

    $sunASign = $sunA ? $sunA['sign'] : '';
    $sunBSign = $sunB ? $sunB['sign'] : '';

    return [
        'overallScore' => $overallScore,
        'harmonyPct' => $harmonyPct,
        'elementChemistry' => "{$elA} Sun ({$sunASign}) × {$elB} Sun ({$sunBSign})",
        'summary' => "{$nameA} and {$nameB} share " . count($aspects) . " planetary synastry connections ({$harmonious} harmonious, {$dynamic} dynamic, {$neutral} conjunctions). " . ($sameOrComp
            ? "Your {$elA} and {$elB} core temperaments naturally reinforce one another."
            : "Your {$elA} and {$elB} contrast brings intriguing curiosity alongside valuable lessons in balance."),
        'aspects' => $aspects,
    ];
}

