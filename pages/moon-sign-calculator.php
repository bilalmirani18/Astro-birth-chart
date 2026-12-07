<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/functions.php';
require_once __DIR__ . '/../includes/astrology-engine.php';
require_once __DIR__ . '/../includes/interpretations.php';
require_once __DIR__ . '/../includes/tool-ui.php';

$pageTitle = 'Moon Sign & Lunar Phase Calculator | AstroBirthChart';
$pageDescription = 'Find your exact Moon sign, natal lunar phase, illumination percentage, and Vedic/Tamil Janma Rasi using astronomical calculations—even without birth time.';
$pageCanonicalPath = '/moon-sign-calculator';
$activeNav = 'tools';
$pageJsonLd = [
    [
        '@context' => 'https://schema.org',
        '@type' => 'WebApplication',
        'name' => 'Moon Sign & Lunar Phase Calculator',
        'applicationCategory' => 'LifestyleApplication',
        'operatingSystem' => 'All',
        'offers' => ['@type' => 'Offer', 'price' => '0', 'priceCurrency' => 'USD'],
    ],
    make_breadcrumb_jsonld('Moon Sign Calculator', '/moon-sign-calculator'),
];

$cities = load_cities_gazetteer();
$countries = array_values(array_unique(array_map(fn($c) => $c['country'], $cities)));
sort($countries);

$chart = null;
$errors = [];
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $validated = validate_birth_input($_POST);
    $errors = $validated['errors'];
    if (empty($errors)) {
        $chart = astro_calculate_chart($validated['data']);
    }
}

$moon = null;
if ($chart !== null) {
    foreach ($chart['planets'] as $p) {
        if ($p['planet'] === 'Moon') $moon = $p;
    }
}

require __DIR__ . '/../includes/header.php';
?>
<div class="container" style="padding:3rem 1.25rem;">
  <nav aria-label="Breadcrumb" class="muted" style="font-size:0.75rem;margin-bottom:1.5rem;">
    <a href="/">Home</a> / <a href="/birth-chart-calculator">Astro Tools</a> / <span style="color:var(--text-white);">Moon Sign Calculator</span>
  </nav>

  <div class="grid-2" style="align-items:start;">
    <section class="card" style="padding:2rem;">
      <p class="text-lavender" style="font-size:0.78rem;font-weight:600;margin-bottom:0.35rem;">Lunar Ephemeris Tool</p>
      <h1 style="font-size:2.35rem;margin-bottom:0.65rem;">Moon Sign &amp; Lunar Phase Calculator</h1>
      <p class="muted" style="font-size:0.9rem;margin-bottom:1.5rem;">
        Discover the zodiac sign your Moon occupied at birth, your exact Moon Phase, and your Vedic/Tamil Janma Rasi. Boundary alerts warn if the Moon changed signs on your birth date.
      </p>

      <?php if (!empty($errors)): ?>
        <div class="card" style="background:rgba(127,29,29,0.28);border-color:rgba(248,113,113,0.4);margin-bottom:1.25rem;padding:1rem;">
          <ul style="margin:0;padding-left:1.25rem;font-size:0.85rem;color:#fecaca;">
            <?php foreach ($errors as $err): ?><li><?= e($err) ?></li><?php endforeach; ?>
          </ul>
        </div>
      <?php endif; ?>

      <form method="POST" action="/moon-sign-calculator">
        <?php astro_render_tool_form_fields($countries, '', $_POST, 'moon'); ?>
        <button type="submit" class="btn-primary">Find My Moon Sign</button>
      </form>
    </section>

    <section class="card" style="padding:2rem;">
      <?php if ($chart !== null && $moon !== null): ?>
        <?php $rasi = astro_vedic_tamil_rasi($moon['sign']); ?>
        <p class="text-gold" style="font-size:0.78rem;font-weight:600;">Your Natal Moon Result</p>
        <h2 style="font-size:2.1rem;margin:0.25rem 0 0.5rem;">
          <span class="text-lavender"><?= e($moon['signGlyph']) ?></span> Moon in <?= e($moon['sign']) ?>
        </h2>
        <p class="font-mono-tabular muted" style="font-size:0.82rem;margin-bottom:0.4rem;">
          <?= e($moon['formattedDegree']) ?> &middot; <?= e($moon['element']) ?> &middot; <?= e($moon['modality']) ?>
          <?= $moon['house'] !== null ? ' &middot; House ' . (int)$moon['house'] : '' ?>
        </p>
        <p class="text-lavender" style="font-size:0.82rem;margin-bottom:1rem;">
          Vedic / Tamil Janma Rasi: <?= e($rasi['sanskrit']) ?> &middot; <?= e($rasi['tamil']) ?>
        </p>

        <?php if (!empty($chart['moonBoundaryWarning'])): ?>
          <p class="card" style="padding:0.75rem 1rem;background:rgba(120,53,15,0.3);border-color:rgba(251,191,36,0.4);font-size:0.82rem;margin-bottom:1rem;">
            <?= e($chart['moonBoundaryWarning']) ?>
          </p>
        <?php endif; ?>

        <div class="card" style="background:var(--bg-surface);padding:1rem;margin-bottom:1rem;">
          <p style="font-size:0.85rem;font-weight:600;color:var(--accent-gold);margin:0 0 0.25rem;">
            Lunar Phase: <?= e($chart['lunarPhase']['name']) ?> (<?= (int)$chart['lunarPhase']['illuminationPct'] ?>% lit)
          </p>
          <p class="muted" style="font-size:0.83rem;margin:0;">
            <?= e(interpret_lunar_phase($chart['lunarPhase']['name'], (float)$chart['lunarPhase']['angleDeg'])) ?>
          </p>
        </div>

        <p style="font-size:0.9rem;line-height:1.65;"><?= e(interpret_planet_in_sign($moon)) ?></p>
      <?php else: ?>
        <h2 style="font-size:1.75rem;color:var(--accent-gold);margin-bottom:0.65rem;">Why Calculate Your Moon Sign?</h2>
        <p class="muted" style="font-size:0.9rem;line-height:1.65;margin-bottom:1rem;">
          The Moon completes a full zodiac orbit every ~27.3 days, changing signs roughly every 2.3 days. While your Sun sign shows outward purpose, your Moon sign reveals inner emotional needs, instincts, and comfort patterns.
        </p>
        <a href="/moon-sign-guide" class="text-lavender" style="font-size:0.85rem;font-weight:600;">Read the complete Moon Sign Guide &rarr;</a>
      <?php endif; ?>
    </section>
  </div>

  <?php astro_render_related_tools('/moon-sign-calculator'); ?>
</div>
<?php require __DIR__ . '/../includes/footer.php'; ?>
