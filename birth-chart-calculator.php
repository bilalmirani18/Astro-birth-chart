<?php
declare(strict_types=1);
session_start();
require_once __DIR__ . '/includes/functions.php';

$pageTitle = 'Birth Chart Calculator — Accurate Natal Wheel & Report';
$pageDescription = 'Free astrolabe birth chart calculator with Stellium check, Tropical & Vedic Sidereal (Tamil Rasi) modes, Lunar Nodes, Placidus houses, and plain-English readings.';
$pageCanonicalPath = '/birth-chart-calculator';
$activeNav = 'calculator';
$pageJsonLd = [
    [
        '@context' => 'https://schema.org',
        '@type' => 'WebApplication',
        'name' => 'AstroBirthChart Natal Chart Calculator',
        'applicationCategory' => 'LifestyleApplication',
        'operatingSystem' => 'All',
        'offers' => ['@type' => 'Offer', 'price' => '0', 'priceCurrency' => 'USD'],
    ],
    [
        '@context' => 'https://schema.org',
        '@type' => 'HowTo',
        'name' => 'How to Use the AstroBirthChart Birth Chart Calculator',
        'step' => [
            ['@type' => 'HowToStep', 'name' => 'Enter birth date and time', 'text' => 'Enter your birth date and local time, or check Unknown Time for a noon chart.'],
            ['@type' => 'HowToStep', 'name' => 'Select birth city and timezone', 'text' => 'Pick your birthplace from the gazetteer to resolve latitude, longitude, and timezone.'],
            ['@type' => 'HowToStep', 'name' => 'Choose zodiac and house system', 'text' => 'Select Tropical or Sidereal (Lahiri) and Placidus, Whole Sign, or Equal houses.'],
        ],
    ],
    make_breadcrumb_jsonld('Birth Chart Calculator', '/birth-chart-calculator'),
];

$cities = load_cities_gazetteer();
$countries = array_values(array_unique(array_map(fn($c) => $c['country'], $cities)));
sort($countries);

$saved = $_SESSION['astro_last_input'] ?? [];
$errors = $_SESSION['astro_errors'] ?? [];
unset($_SESSION['astro_errors']);

require __DIR__ . '/includes/header.php';
?>
<div class="container" style="padding:3rem 1.25rem;">
  <nav aria-label="Breadcrumb" class="muted" style="font-size:0.75rem;margin-bottom:1.5rem;">
    <a href="/">Home</a> / <span style="color:#F5F3FF;">Birth Chart Calculator</span>
  </nav>

  <div class="card" style="max-width:860px;">
    <h1 style="font-size:2.5rem;margin-bottom:0.5rem;">Birth Chart Calculator</h1>
    <p class="muted" style="font-size:0.95rem;margin-bottom:1.75rem;">
      Enter your birth date, time, and birthplace to compute accurate astronomical positions in Tropical or Sidereal (Lahiri) coordinates.
    </p>

    <?php if (!empty($errors)): ?>
      <div role="alert" style="border:1px solid rgba(251,113,133,0.45);background:rgba(136,19,55,0.25);padding:1rem;border-radius:0.75rem;margin-bottom:1.25rem;font-size:0.875rem;">
        <strong>Please correct the following:</strong>
        <ul style="margin:0.5rem 0 0 1.25rem;">
          <?php foreach ($errors as $err): ?>
            <li><?= e($err) ?></li>
          <?php endforeach; ?>
        </ul>
      </div>
    <?php endif; ?>

    <form action="/results.php" method="POST">
      <div class="grid-2" style="margin-bottom:1rem;">
        <div>
          <label for="calc_name" class="form-label">Full Name (optional)</label>
          <input id="calc_name" name="name" type="text" class="form-input" value="<?= e((string)($saved['name'] ?? '')) ?>" placeholder="e.g. Nadia Rahman" />
        </div>
        <div>
          <label for="calc_dob" class="form-label">Date of Birth *</label>
          <input id="calc_dob" name="birth_date" type="date" required min="1800-01-01" max="<?= date('Y-m-d') ?>" class="form-input" value="<?= e((string)($saved['birth_date'] ?? '')) ?>" />
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:1rem;">
        <div>
          <label for="birth_time" class="form-label">Birth Time (Local Time)</label>
          <input id="birth_time" name="birth_time" type="time" class="form-input" value="<?= e((string)($saved['birth_time'] ?? '')) ?>" />
          <label style="display:inline-flex;align-items:center;gap:0.5rem;margin-top:0.5rem;font-size:0.85rem;cursor:pointer;">
            <input id="unknown_time" name="unknown_time" type="checkbox" value="1" <?= !empty($saved['unknown_time']) ? 'checked' : '' ?> />
            <span>I don’t know my birth time</span>
          </label>
          <p id="unknown_time_notice" class="text-gold" style="display:none;font-size:0.78rem;margin-top:0.5rem;">
            Rising Sign, Midheaven, and house placements require an exact birth time and will be omitted.
          </p>
        </div>

        <div class="autocomplete-wrap">
          <label for="birth_city" class="form-label">Birth City *</label>
          <input id="birth_city" name="birth_city" type="text" required autocomplete="off" class="form-input" value="<?= e((string)($saved['city'] ?? '')) ?>" placeholder="Search e.g. Karachi, Lahore, London, New York" />
          <ul id="city_autocomplete_list" class="autocomplete-list" style="display:none;"></ul>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:1rem;">
        <div>
          <label for="birth_country" class="form-label">Country *</label>
          <select id="birth_country" name="birth_country" required class="form-select">
            <option value="">Select country…</option>
            <?php foreach ($countries as $country): ?>
              <option value="<?= e($country) ?>" <?= (($saved['country'] ?? '') === $country) ? 'selected' : '' ?>><?= e($country) ?></option>
            <?php endforeach; ?>
          </select>
        </div>
        <div>
          <label for="birth_timezone" class="form-label">Birth Time Zone *</label>
          <select id="birth_timezone" name="birth_timezone" required class="form-select">
            <option value="">Select timezone…</option>
            <?php foreach (DateTimeZone::listIdentifiers() as $tz): ?>
              <option value="<?= e($tz) ?>" <?= (($saved['timezone'] ?? '') === $tz) ? 'selected' : '' ?>><?= e($tz) ?></option>
            <?php endforeach; ?>
          </select>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:1rem;">
        <div>
          <label for="zodiac_system" class="form-label">Zodiac System</label>
          <select id="zodiac_system" name="zodiac_system" class="form-select">
            <option value="tropical" <?= (($saved['zodiac_system'] ?? 'tropical') === 'tropical') ? 'selected' : '' ?>>Tropical Astrology (Default)</option>
            <option value="sidereal" <?= (($saved['zodiac_system'] ?? '') === 'sidereal') ? 'selected' : '' ?>>Sidereal Astrology (Lahiri)</option>
          </select>
        </div>
        <div>
          <label for="house_system" class="form-label">House System</label>
          <select id="house_system" name="house_system" class="form-select">
            <option value="placidus" <?= (($saved['house_system'] ?? 'placidus') === 'placidus') ? 'selected' : '' ?>>Placidus / Porphyry</option>
            <option value="whole-sign" <?= (($saved['house_system'] ?? '') === 'whole-sign') ? 'selected' : '' ?>>Whole Sign</option>
            <option value="equal" <?= (($saved['house_system'] ?? '') === 'equal') ? 'selected' : '' ?>>Equal House</option>
          </select>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:1.5rem;">
        <div>
          <label for="birth_lat" class="form-label">Latitude (auto-filled or custom)</label>
          <input id="birth_lat" name="birth_lat" type="number" step="0.0001" class="form-input" value="<?= isset($saved['lat']) ? e((string)$saved['lat']) : '' ?>" placeholder="e.g. 24.8607" />
        </div>
        <div>
          <label for="birth_lng" class="form-label">Longitude (auto-filled or custom)</label>
          <input id="birth_lng" name="birth_lng" type="number" step="0.0001" class="form-input" value="<?= isset($saved['lng']) ? e((string)$saved['lng']) : '' ?>" placeholder="e.g. 67.0011" />
        </div>
      </div>

      <button type="submit" class="btn-primary">Calculate My Birth Chart</button>
    </form>
  </div>

  <section class="card" style="max-width:860px;margin-top:2rem;">
    <p class="text-gold" style="font-size:0.75rem;font-weight:600;margin-bottom:0.35rem;">Natal Chart Methodology</p>
    <h2 style="font-size:1.85rem;margin-bottom:0.75rem;">How Our Free Birth Chart Calculator Works</h2>
    <p class="muted" style="font-size:0.9rem;margin-bottom:1.5rem;">
      Every accurate natal chart calculator depends on your birth date and local minute converted to Universal Time (UTC), your birthplace latitude and longitude, and the mathematical projection of the ecliptic onto the twelve astrological houses.
    </p>
    <div class="grid-3">
      <div>
        <h3 style="font-size:1.15rem;margin-bottom:0.4rem;">Birth Chart With Rising Sign</h3>
        <p class="muted" style="font-size:0.85rem;">Entering an exact birth time computes your eastern horizon degree—your <a href="/rising-sign-guide" class="text-gold">Rising Sign (Ascendant)</a> and Midheaven—to anchor all twelve houses.</p>
      </div>
      <div>
        <h3 style="font-size:1.15rem;margin-bottom:0.4rem;">Birth Chart Without Birth Time</h3>
        <p class="muted" style="font-size:0.85rem;">Check &ldquo;I don&rsquo;t know my birth time&rdquo; to calculate planetary zodiac signs at 12:00 PM local time while flagging Moon sign transitions.</p>
      </div>
      <div>
        <h3 style="font-size:1.15rem;margin-bottom:0.4rem;">Tropical, Vedic Sidereal &amp; Tamil Rasi</h3>
        <p class="muted" style="font-size:0.85rem;">Compare <a href="/tropical-vs-sidereal-astrology" class="text-gold">Tropical vs. Sidereal (Lahiri)</a> zodiacs with Vedic &amp; Tamil Rasi names and switch between <a href="/house-systems-guide" class="text-gold">Placidus, Whole Sign, and Equal Houses</a>.</p>
      </div>
    </div>

    <div style="margin-top:1.75rem;padding-top:1.5rem;border-top:1px solid rgba(184,165,255,0.14);">
      <h2 style="font-size:1.45rem;margin-bottom:0.5rem;">Specialty Chart Checks &amp; Traditions Compared</h2>
      <p class="muted" style="font-size:0.88rem;margin-bottom:1.15rem;">
        See how our interactive astrolabe natal wheel handles stelliums, karmic past-life nodes, Vedic/Tamil charts, and specialty chart traditions.
      </p>
      <div class="grid-2" style="gap:1rem;">
        <div style="padding:1rem;border-radius:0.75rem;background:#101729;border:1px solid rgba(184,165,255,0.14);">
          <h3 class="text-gold" style="font-size:1.05rem;margin-bottom:0.3rem;">Do I Have a Stellium in My Birth Chart?</h3>
          <p class="muted" style="font-size:0.82rem;">Whenever 3+ planets occupy one sign or house, you have a stellium. AstroBirthChart checks your signs and houses automatically in every report.</p>
        </div>
        <div style="padding:1rem;border-radius:0.75rem;background:#101729;border:1px solid rgba(184,165,255,0.14);">
          <h3 class="text-gold" style="font-size:1.05rem;margin-bottom:0.3rem;">Vedic &amp; Tamil Birth Chart (Rasi / Jathagam)</h3>
          <p class="muted" style="font-size:0.82rem;">Choose <strong>Sidereal (Lahiri)</strong> and <strong>Whole Sign</strong> above to view accurate Vedic positions with Sanskrit and Tamil Rasi labels.</p>
        </div>
        <div style="padding:1rem;border-radius:0.75rem;background:#101729;border:1px solid rgba(184,165,255,0.14);">
          <h3 class="text-lavender" style="font-size:1.05rem;margin-bottom:0.3rem;">Past Life &amp; Starseed Chart Indicators</h3>
          <p class="muted" style="font-size:0.82rem;">Past-life readings center on your <strong>South Node (☋)</strong> and 12th House, while starseed charts inspect outer-planet aspects and exact ecliptic degrees.</p>
        </div>
        <div style="padding:1rem;border-radius:0.75rem;background:#101729;border:1px solid rgba(184,165,255,0.14);">
          <h3 class="text-lavender" style="font-size:1.05rem;margin-bottom:0.3rem;">Astrolabe Wheel vs. Asteroid &amp; Mayan Calendars</h3>
          <p class="muted" style="font-size:0.82rem;">Our astrolabe wheel covers the 10 main planets, Lunar Nodes, and Part of Fortune, whereas asteroid charts track Chiron/Juno and Mayan charts use the 260-day Tzolkin calendar.</p>
        </div>
      </div>
    </div>
  </section>
</div>
<?php require __DIR__ . '/includes/footer.php'; ?>
