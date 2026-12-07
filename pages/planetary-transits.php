<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/functions.php';
require_once __DIR__ . '/../includes/astrology-engine.php';
require_once __DIR__ . '/../includes/tool-ui.php';

$pageTitle = 'Live Planetary Positions & Retrograde Tracker | AstroBirthChart';
$pageDescription = 'Track today’s live planetary positions, zodiac degrees, retrograde planets, lunar phase, and major sky aspects for any date in Tropical or Sidereal time.';
$pageCanonicalPath = '/planetary-transits';
$activeNav = 'tools';
$pageJsonLd = [
    [
        '@context' => 'https://schema.org',
        '@type' => 'WebApplication',
        'name' => 'Live Planetary Positions & Retrograde Tracker',
        'applicationCategory' => 'LifestyleApplication',
        'operatingSystem' => 'All',
        'offers' => ['@type' => 'Offer', 'price' => '0', 'priceCurrency' => 'USD'],
    ],
    make_breadcrumb_jsonld('Live Planetary Transits', '/planetary-transits'),
];

$targetDate = $_GET['date'] ?? date('Y-m-d');
if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', (string)$targetDate)) {
    $targetDate = date('Y-m-d');
}
$zodiacSystem = ($_GET['zodiac'] ?? 'tropical') === 'sidereal' ? 'sidereal' : 'tropical';

$transitChart = astro_calculate_chart([
    'name' => 'Sky Ephemeris',
    'birth_date' => $targetDate,
    'birth_time' => '12:00',
    'unknown_time' => true,
    'city' => 'London',
    'country' => 'United Kingdom',
    'timezone' => 'UTC',
    'lat' => 51.5074,
    'lng' => -0.1278,
    'zodiac_system' => $zodiacSystem,
    'house_system' => 'whole-sign',
]);

$retroCount = count(array_filter($transitChart['planets'], fn($p) => !empty($p['isRetrograde'])));

require __DIR__ . '/../includes/header.php';
?>
<div class="container" style="padding:3rem 1.25rem;">
  <nav aria-label="Breadcrumb" class="muted" style="font-size:0.75rem;margin-bottom:1.5rem;">
    <a href="/">Home</a> / <a href="/birth-chart-calculator">Astro Tools</a> / <span style="color:var(--text-white);">Live Planetary Transits</span>
  </nav>

  <section class="card" style="padding:2rem;">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:1.5rem;margin-bottom:1.5rem;">
      <div>
        <p class="text-gold" style="font-size:0.78rem;font-weight:600;margin-bottom:0.35rem;">Real-Time Ephemeris Sky Snapshot (12:00 UTC)</p>
        <h1 style="font-size:2.35rem;margin-bottom:0.5rem;">Live Planetary Positions &amp; Retrograde Tracker</h1>
        <p class="muted" style="max-width:650px;font-size:0.9rem;margin:0;">
          Inspect exact planetary degrees, retrograde motion (℞), lunar illumination, and Lunar North Node placement for today or any calendar date.
        </p>
      </div>

      <form method="GET" action="/planetary-transits" style="display:flex;flex-wrap:wrap;gap:0.75rem;align-items:flex-end;">
        <div>
          <label for="transit_date" class="form-label">Target Date (UTC)</label>
          <input id="transit_date" name="date" type="date" min="1800-01-01" max="2100-12-31" value="<?= e($targetDate) ?>" class="form-input" style="width:auto;" />
        </div>
        <div>
          <label for="transit_zodiac" class="form-label">Zodiac Frame</label>
          <select id="transit_zodiac" name="zodiac" class="form-select" style="width:auto;">
            <option value="tropical" <?= $zodiacSystem === 'tropical' ? 'selected' : '' ?>>Tropical (Western)</option>
            <option value="sidereal" <?= $zodiacSystem === 'sidereal' ? 'selected' : '' ?>>Sidereal (Lahiri / Vedic)</option>
          </select>
        </div>
        <button type="submit" class="btn-primary">Update Sky</button>
      </form>
    </div>

    <div class="grid-3" style="margin-bottom:1.5rem;">
      <div class="card" style="background:var(--bg-surface);padding:1rem;">
        <span class="muted" style="font-size:0.75rem;">Lunar Phase</span>
        <strong style="display:block;font-size:1.05rem;margin-top:0.2rem;"><?= e($transitChart['lunarPhase']['name']) ?> (<?= (int)$transitChart['lunarPhase']['illuminationPct'] ?>%)</strong>
      </div>
      <div class="card" style="background:var(--bg-surface);padding:1rem;">
        <span class="muted" style="font-size:0.75rem;">Retrograde Planets</span>
        <strong class="text-gold" style="display:block;font-size:1.05rem;margin-top:0.2rem;"><?= $retroCount ?> <?= $retroCount === 1 ? 'Planet' : 'Planets' ?> Retrograde (℞)</strong>
      </div>
      <div class="card" style="background:var(--bg-surface);padding:1rem;">
        <span class="muted" style="font-size:0.75rem;">North Node Position</span>
        <strong class="text-lavender" style="display:block;font-size:1.05rem;margin-top:0.2rem;">☊ <?= e($transitChart['northNode']['sign'] . ' (' . $transitChart['northNode']['shortDegree'] . ')') ?></strong>
      </div>
    </div>

    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead>
          <tr>
            <th>Planet</th>
            <th>Zodiac Sign</th>
            <th>Degree</th>
            <th>Motion</th>
            <th>Element &amp; Modality</th>
          </tr>
        </thead>
        <tbody>
          <?php foreach ($transitChart['planets'] as $p): ?>
            <tr>
              <td><span class="text-gold"><?= e($p['glyph']) ?></span> <strong><?= e($p['planet']) ?></strong></td>
              <td><?= e($p['signGlyph'] . ' ' . $p['sign']) ?></td>
              <td class="font-mono-tabular muted"><?= e($p['formattedDegree']) ?></td>
              <td><?= !empty($p['isRetrograde']) ? '<span style="color:#fcd34d;font-weight:600;">℞ Retrograde</span>' : '<span style="color:#6ee7b7;">Direct</span>' ?></td>
              <td class="muted"><?= e($p['element'] . ' · ' . $p['modality']) ?></td>
            </tr>
          <?php endforeach; ?>
        </tbody>
      </table>
    </div>
  </section>

  <?php astro_render_related_tools('/planetary-transits'); ?>
</div>
<?php require __DIR__ . '/../includes/footer.php'; ?>
