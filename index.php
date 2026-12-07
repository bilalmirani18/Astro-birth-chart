<?php
declare(strict_types=1);
require_once __DIR__ . '/includes/functions.php';

$pageTitle = 'Free Birth Chart Calculator Online | AstroBirthChart';
$pageDescription = 'Free online birth chart calculator using real astronomical positions. Find your Sun, Moon, and Rising signs, natal wheel, houses, and aspects instantly.';
$pageCanonicalPath = '/';
$activeNav = 'home';

$faqs = [
    ['What is a birth chart?', 'A birth chart (natal chart) is an astronomical map of the sky taken from your exact birthplace at the moment you were born, showing planetary signs, houses, and aspects.'],
    ['What information do I need to generate my birth chart?', 'You need your date of birth, birth time (if known), and birth city/country so local time can be converted accurately to UTC.'],
    ['Does birth time matter?', 'Yes. Your Rising Sign (Ascendant) and house cusps shift continuously as Earth rotates. Knowing your birth time unlocks full house placements.'],
    ['What is a rising sign?', 'Your Rising Sign (Ascendant) is the zodiac sign rising on the eastern horizon at the minute and location of your birth.'],
    ['Are birth charts accurate?', 'AstroBirthChart computes planetary positions using astronomical orbital algorithms and IANA historical timezone rules.'],
    ['What is the difference between a Sun sign and a Moon sign?', 'Your Sun sign reflects conscious core identity and purpose, while your Moon sign reflects inner emotions, instincts, and comfort needs.'],
    ['Can I generate a chart without knowing my birth time?', 'Yes. Check "I don’t know my birth time" to calculate planetary signs at 12:00 PM local time while clearly omitting house cusps and Rising Sign.'],
    ['Do I have a stellium in my birth chart, and does this calculator check it?', 'Yes. A stellium occurs when three or more planets gather in the same zodiac sign or house. AstroBirthChart automatically scans your 10 placements and highlights any sign or house stellium in your results.'],
    ['Does this birth chart calculator support Vedic astrology and Tamil Rasi (Jathagam)?', 'Yes. Select Sidereal (Lahiri Ayanamsa) and Whole Sign houses to compute Vedic Jyotish positions alongside traditional Sanskrit and Tamil Rasi sign names (Mesha/Mesham through Meena/Meenam).'],
    ['How do past life, starseed, asteroid, and Mayan birth charts compare?', 'Our astronomical astrolabe wheel maps the 10 main planets, Lunar North & South Nodes, and 12 houses. Karmic and past life readings focus on the South Node and 12th House, starseed charts inspect outer-planet aspects and exact degrees, asteroid charts track minor bodies like Chiron and Juno, and Mayan birth charts follow the 260-day Tzolkin calendar.'],
    ['Is this birth chart calculator free?', 'Yes. AstroBirthChart is 100% free with no account registration or paywall.'],
];

$pageJsonLd = [
    [
        '@context' => 'https://schema.org',
        '@type' => 'WebApplication',
        'name' => 'AstroBirthChart',
        'applicationCategory' => 'LifestyleApplication',
        'operatingSystem' => 'All',
        'offers' => ['@type' => 'Offer', 'price' => '0', 'priceCurrency' => 'USD'],
    ],
    [
        '@context' => 'https://schema.org',
        '@type' => 'HowTo',
        'name' => 'How to Calculate Your Free Birth Chart Online',
        'step' => [
            ['@type' => 'HowToStep', 'name' => 'Enter your birth date, time, and city', 'text' => 'Provide your birth date, local birth time (or mark unknown time), and birthplace coordinates.'],
            ['@type' => 'HowToStep', 'name' => 'Calculate planetary positions and houses', 'text' => 'Compute planetary longitudes, retrograde status, houses, and major aspects in Tropical or Sidereal coordinates.'],
            ['@type' => 'HowToStep', 'name' => 'Read your natal wheel and interpretations', 'text' => 'Inspect your interactive SVG natal wheel, planetary table, and plain-English summary guide.'],
        ],
    ],
    [
        '@context' => 'https://schema.org',
        '@type' => 'FAQPage',
        'mainEntity' => array_map(fn($f) => [
            '@type' => 'Question',
            'name' => $f[0],
            'acceptedAnswer' => ['@type' => 'Answer', 'text' => $f[1]],
        ], $faqs),
    ],
];

require __DIR__ . '/includes/header.php';
$cities = load_cities_gazetteer();
$countries = array_values(array_unique(array_map(fn($c) => $c['country'], $cities)));
sort($countries);
?>

<section class="container" style="padding-top:4rem;padding-bottom:4rem;">
  <div class="grid-2" style="align-items:center;gap:3rem;">
    <div>
      <p class="text-gold" style="font-size:0.75rem;font-weight:600;margin-bottom:0.75rem;">Astronomical Ephemeris &middot; Tropical &amp; Sidereal</p>
      <h1 style="font-size:clamp(2.5rem,4.5vw,3.75rem);margin-bottom:1.25rem;">Free Birth Chart Calculator — Discover Your Cosmic Blueprint</h1>
      <p class="muted" style="font-size:1.05rem;margin-bottom:2rem;">
        Calculate your complete natal chart online for free. Uncover your Sun, Moon, and Rising signs, exact planetary placements, astrological houses, and aspects in seconds.
      </p>
      <div style="display:flex;flex-wrap:wrap;gap:1rem;">
        <a href="/birth-chart-calculator" class="btn-primary">Open Full Birth Chart Calculator</a>
        <a href="#explore-astrology" class="btn-secondary">Explore Astrology</a>
      </div>
    </div>

    <div style="display:flex;justify-content:center;">
      <svg viewBox="0 0 400 400" width="380" height="380" role="img" aria-label="Celestial Zodiac Wheel">
        <circle cx="200" cy="200" r="185" fill="#101729" stroke="#B8A5FF" stroke-opacity="0.3" stroke-width="1.2"/>
        <circle cx="200" cy="200" r="140" fill="none" stroke="#D9B76E" stroke-opacity="0.4"/>
        <circle cx="200" cy="200" r="95" fill="#0B1020" stroke="#B8A5FF" stroke-opacity="0.25"/>
        <?php
        $glyphs = ['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
        foreach ($glyphs as $idx => $g):
            $ang = deg2rad($idx * 30 - 75);
            $gx = 200 + 162 * cos($ang);
            $gy = 200 + 162 * sin($ang);
            $lAng = deg2rad($idx * 30 - 90);
            $x1 = 200 + 140 * cos($lAng);
            $y1 = 200 + 140 * sin($lAng);
            $x2 = 200 + 185 * cos($lAng);
            $y2 = 200 + 185 * sin($lAng);
        ?>
          <line x1="<?= round($x1, 2) ?>" y1="<?= round($y1, 2) ?>" x2="<?= round($x2, 2) ?>" y2="<?= round($y2, 2) ?>" stroke="#B8A5FF" stroke-opacity="0.22"/>
          <text x="<?= round($gx, 2) ?>" y="<?= round($gy, 2) ?>" text-anchor="middle" dominant-baseline="central" font-size="18" fill="#F5F3FF"><?= $g ?></text>
        <?php endforeach; ?>
        <path d="M200 132 L208 192 L268 200 L208 208 L200 268 L192 208 L132 200 L192 192 Z" fill="#D9B76E" fill-opacity="0.85"/>
        <circle cx="200" cy="200" r="8" fill="#0B1020" stroke="#F5F3FF" stroke-width="1.5"/>
      </svg>
    </div>
  </div>
</section>

<section class="container" style="padding-bottom:4.5rem;">
  <div class="card" style="padding:2rem;">
    <h2 style="font-size:2rem;margin-bottom:0.5rem;">Birth Chart Calculator Preview</h2>
    <p class="muted" style="font-size:0.9rem;margin-bottom:1.5rem;">Enter your birth details below to compute planetary longitudes, houses, and interpretations.</p>
    <form action="/results.php" method="POST">
      <div class="grid-2" style="margin-bottom:1rem;">
        <div>
          <label for="home_name" class="form-label">Full Name (optional)</label>
          <input id="home_name" name="name" type="text" class="form-input" placeholder="e.g. Nadia Rahman" />
        </div>
        <div>
          <label for="home_dob" class="form-label">Date of Birth *</label>
          <input id="home_dob" name="birth_date" type="date" required min="1800-01-01" max="<?= date('Y-m-d') ?>" class="form-input" />
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:1rem;">
        <div>
          <label for="birth_time" class="form-label">Birth Time (Local Time)</label>
          <input id="birth_time" name="birth_time" type="time" class="form-input" />
          <label style="display:inline-flex;align-items:center;gap:0.5rem;margin-top:0.5rem;font-size:0.85rem;cursor:pointer;">
            <input id="unknown_time" name="unknown_time" type="checkbox" value="1" />
            <span>I don’t know my birth time</span>
          </label>
        </div>
        <div class="autocomplete-wrap">
          <label for="birth_city" class="form-label">Birth City *</label>
          <input id="birth_city" name="birth_city" type="text" required autocomplete="off" class="form-input" placeholder="e.g. Karachi, Lahore, London, New York" />
          <ul id="city_autocomplete_list" class="autocomplete-list" style="display:none;"></ul>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:1.25rem;">
        <div>
          <label for="birth_country" class="form-label">Country *</label>
          <select id="birth_country" name="birth_country" required class="form-select">
            <option value="">Select country…</option>
            <?php foreach ($countries as $country): ?>
              <option value="<?= e($country) ?>"><?= e($country) ?></option>
            <?php endforeach; ?>
          </select>
        </div>
        <div>
          <label for="birth_timezone" class="form-label">Birth Time Zone *</label>
          <select id="birth_timezone" name="birth_timezone" required class="form-select">
            <option value="">Auto-filled or select timezone…</option>
            <?php foreach (DateTimeZone::listIdentifiers() as $tz): ?>
              <option value="<?= e($tz) ?>"><?= e($tz) ?></option>
            <?php endforeach; ?>
          </select>
        </div>
      </div>
      <input id="birth_lat" name="birth_lat" type="hidden" value="" />
      <input id="birth_lng" name="birth_lng" type="hidden" value="" />
      <button type="submit" class="btn-primary">Calculate My Birth Chart</button>
    </form>
  </div>
</section>

<section style="background:rgba(16,23,41,0.75);border-top:1px solid rgba(184,165,255,0.12);border-bottom:1px solid rgba(184,165,255,0.12);padding:4rem 0;">
  <div class="container grid-2" style="align-items:center;">
    <div>
      <p class="text-lavender" style="font-size:0.75rem;font-weight:600;">Celestial Foundations</p>
      <h2 style="font-size:2.25rem;">What Is a Birth Chart?</h2>
    </div>
    <div class="muted" style="font-size:0.95rem;">
      <p>A birth chart is an astronomical snapshot of the sky taken from your birthplace at the minute of your birth. It maps ten celestial bodies across twelve zodiac signs and twelve life houses, showing how your inner drives interact.</p>
    </div>
  </div>
</section>

<section class="container" style="padding:4.5rem 1.25rem;">
  <h2 style="font-size:2.25rem;margin-bottom:1.5rem;">The Big Three</h2>
  <div class="grid-3">
    <div class="card">
      <p class="text-gold" style="font-size:0.75rem;">Core Identity</p>
      <h3 style="font-size:1.6rem;margin:0.35rem 0 0.75rem;">Sun Sign</h3>
      <p class="muted" style="font-size:0.9rem;">Your Sun sign represents conscious purpose, vitality, and how you express your core individuality.</p>
    </div>
    <div class="card">
      <p class="text-lavender" style="font-size:0.75rem;">Emotional World</p>
      <h3 style="font-size:1.6rem;margin:0.35rem 0 0.75rem;">Moon Sign</h3>
      <p class="muted" style="font-size:0.9rem;">Your Moon sign reflects instincts, emotional needs, memory, and what creates true inner safety.</p>
    </div>
    <div class="card">
      <p class="text-gold" style="font-size:0.75rem;">Outer Approach</p>
      <h3 style="font-size:1.6rem;margin:0.35rem 0 0.75rem;">Rising Sign</h3>
      <p class="muted" style="font-size:0.9rem;">Your Ascendant is the sign rising on the eastern horizon at birth, shaping first impressions and house cusps.</p>
    </div>
  </div>
</section>

<section class="container" style="padding-bottom:4.5rem;">
  <h2 style="font-size:2.25rem;margin-bottom:1.5rem;">Free Astrology Calculators &amp; Tools</h2>
  <div class="grid-3">
    <a href="/moon-sign-calculator" class="card">
      <h3 style="font-size:1.45rem;margin-bottom:0.45rem;color:var(--accent-gold);">Moon Sign Calculator</h3>
      <p class="muted" style="font-size:0.875rem;">Find your Moon sign, lunar phase, illumination %, and Vedic/Tamil Janma Rasi.</p>
    </a>
    <a href="/rising-sign-calculator" class="card">
      <h3 style="font-size:1.45rem;margin-bottom:0.45rem;color:var(--accent-gold);">Rising Sign Calculator</h3>
      <p class="muted" style="font-size:0.875rem;">Compute your Ascendant, Midheaven, Descendant, and Chart Ruler planet.</p>
    </a>
    <a href="/synastry-compatibility" class="card">
      <h3 style="font-size:1.45rem;margin-bottom:0.45rem;color:var(--accent-gold);">Synastry Compatibility</h3>
      <p class="muted" style="font-size:0.875rem;">Compare two birth charts side by side for planetary relationship aspects.</p>
    </a>
    <a href="/stellium-calculator" class="card">
      <h3 style="font-size:1.45rem;margin-bottom:0.45rem;color:var(--accent-gold);">Stellium Finder</h3>
      <p class="muted" style="font-size:0.875rem;">Detect 3+ planet sign or house clusters and rank your dominant planets.</p>
    </a>
    <a href="/planetary-transits" class="card">
      <h3 style="font-size:1.45rem;margin-bottom:0.45rem;color:var(--accent-gold);">Live Sky Transits</h3>
      <p class="muted" style="font-size:0.875rem;">Check today’s planetary degrees, retrograde planets (℞), and North Node.</p>
    </a>
    <a href="/birth-chart-calculator" class="card">
      <h3 style="font-size:1.45rem;margin-bottom:0.45rem;color:var(--accent-lavender);">Full Natal Chart</h3>
      <p class="muted" style="font-size:0.875rem;">Generate the complete 10-planet wheel, 12 houses, and detailed report.</p>
    </a>
  </div>
</section>

<section id="explore-astrology" class="container" style="padding-bottom:4.5rem;">
  <h2 style="font-size:2.25rem;margin-bottom:1.5rem;">Explore Your Chart</h2>
  <div class="grid-4">
    <a href="/planetary-placements" class="card">
      <h3 style="font-size:1.5rem;margin-bottom:0.5rem;">Planets</h3>
      <p class="muted" style="font-size:0.875rem;">Sun through Pluto meanings and retrograde themes.</p>
    </a>
    <a href="/zodiac-signs" class="card">
      <h3 style="font-size:1.5rem;margin-bottom:0.5rem;">Zodiac Signs</h3>
      <p class="muted" style="font-size:0.875rem;">All 12 signs, elements, modalities, and rulers.</p>
    </a>
    <a href="/astrology-houses" class="card">
      <h3 style="font-size:1.5rem;margin-bottom:0.5rem;">Houses</h3>
      <p class="muted" style="font-size:0.875rem;">The 12 life arenas anchored by your Rising Sign.</p>
    </a>
    <a href="/planetary-aspects" class="card">
      <h3 style="font-size:1.5rem;margin-bottom:0.5rem;">Aspects</h3>
      <p class="muted" style="font-size:0.875rem;">Conjunctions, sextiles, squares, trines, and oppositions.</p>
    </a>
  </div>
</section>

<section class="container" style="padding-bottom:4.5rem;">
  <h2 style="font-size:2.25rem;margin-bottom:1.5rem;">How Our Free Birth Chart Calculator Works</h2>
  <div class="grid-3">
    <div class="card"><h3 style="font-size:1.4rem;">1. Enter your birth details</h3><p class="muted" style="font-size:0.9rem;">Provide birth date, time (or unknown time), and birthplace.</p></div>
    <div class="card"><h3 style="font-size:1.4rem;">2. Calculate planetary positions</h3><p class="muted" style="font-size:0.9rem;">Real orbital math converts local time to UTC and computes ecliptic longitudes.</p></div>
    <div class="card"><h3 style="font-size:1.4rem;">3. Explore your chart</h3><p class="muted" style="font-size:0.9rem;">View your interactive SVG natal wheel, placements, houses, aspects, and reading.</p></div>
  </div>
</section>

<section class="container" style="padding-bottom:4.5rem;max-width:850px;">
  <h2 style="font-size:2.25rem;margin-bottom:1.5rem;">Frequently Asked Questions</h2>
  <div style="display:flex;flex-direction:column;gap:0.75rem;">
    <?php foreach ($faqs as $idx => $faq): ?>
      <div class="card" style="padding:1rem 1.25rem;">
        <button type="button" data-faq-btn aria-expanded="<?= $idx === 0 ? 'true' : 'false' ?>" style="width:100%;text-align:left;background:none;border:none;color:#F5F3FF;font-weight:600;font-size:0.95rem;cursor:pointer;display:flex;justify-content:space-between;">
          <span><?= e($faq[0]) ?></span>
          <span class="text-gold">+</span>
        </button>
        <div class="muted" style="font-size:0.875rem;margin-top:0.75rem;display:<?= $idx === 0 ? 'block' : 'none' ?>;">
          <?= e($faq[1]) ?>
        </div>
      </div>
    <?php endforeach; ?>
  </div>
</section>

<?php require __DIR__ . '/includes/footer.php'; ?>
