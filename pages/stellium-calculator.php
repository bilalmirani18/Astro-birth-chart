<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/functions.php';
require_once __DIR__ . '/../includes/astrology-engine.php';
require_once __DIR__ . '/../includes/tool-ui.php';

$pageTitle = 'Stellium & Dominant Planet Calculator | AstroBirthChart';
$pageDescription = 'Check if you have a stellium in your birth chart. Automatically detect 3+ planet sign or house stelliums alongside your dominant planets and chart shape.';
$pageCanonicalPath = '/stellium-calculator';
$activeNav = 'tools';
$pageJsonLd = [
    [
        '@context' => 'https://schema.org',
        '@type' => 'WebApplication',
        'name' => 'Stellium & Dominant Planet Calculator',
        'applicationCategory' => 'LifestyleApplication',
        'operatingSystem' => 'All',
        'offers' => ['@type' => 'Offer', 'price' => '0', 'priceCurrency' => 'USD'],
    ],
    make_breadcrumb_jsonld('Stellium Finder', '/stellium-calculator'),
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

require __DIR__ . '/../includes/header.php';
?>
<div class="container" style="padding:3rem 1.25rem;">
  <nav aria-label="Breadcrumb" class="muted" style="font-size:0.75rem;margin-bottom:1.5rem;">
    <a href="/">Home</a> / <a href="/birth-chart-calculator">Astro Tools</a> / <span style="color:var(--text-white);">Stellium Finder</span>
  </nav>

  <div class="grid-2" style="align-items:start;">
    <section class="card" style="padding:2rem;">
      <p class="text-gold" style="font-size:0.78rem;font-weight:600;margin-bottom:0.35rem;">Planetary Concentration Scanner</p>
      <h1 style="font-size:2.35rem;margin-bottom:0.65rem;">Do I Have a Stellium in My Birth Chart?</h1>
      <p class="muted" style="font-size:0.9rem;margin-bottom:1.5rem;">
        A stellium occurs when three or more planets gather inside a single zodiac sign or astrological house. Run an instant stellium check and inspect your dominant planets below.
      </p>

      <?php if (!empty($errors)): ?>
        <div class="card" style="background:rgba(127,29,29,0.28);border-color:rgba(248,113,113,0.4);margin-bottom:1.25rem;padding:1rem;">
          <ul style="margin:0;padding-left:1.25rem;font-size:0.85rem;color:#fecaca;">
            <?php foreach ($errors as $err): ?><li><?= e($err) ?></li><?php endforeach; ?>
          </ul>
        </div>
      <?php endif; ?>

      <form method="POST" action="/stellium-calculator">
        <?php astro_render_tool_form_fields($countries, '', $_POST, 'stellium'); ?>
        <button type="submit" class="btn-primary">Check My Chart for Stelliums</button>
      </form>
    </section>

    <section class="card" style="padding:2rem;">
      <?php if ($chart !== null): ?>
        <p class="text-gold" style="font-size:0.78rem;font-weight:600;">Stellium Analysis Result</p>
        <h2 style="font-size:2rem;margin:0.25rem 0 0.85rem;">
          <?= count($chart['stelliums']) > 0
              ? count($chart['stelliums']) . ' Stellium' . (count($chart['stelliums']) > 1 ? 's' : '') . ' Found'
              : 'No 3+ Planet Stellium Detected' ?>
        </h2>

        <?php if (!empty($chart['stelliums'])): ?>
          <div style="display:flex;flex-direction:column;gap:0.75rem;margin-bottom:1.25rem;">
            <?php foreach ($chart['stelliums'] as $st): ?>
              <div class="card" style="background:var(--bg-surface);padding:1rem;border-color:rgba(217,183,110,0.35);">
                <strong style="display:block;font-size:0.95rem;margin-bottom:0.25rem;"><?= e($st['label']) ?></strong>
                <p class="muted" style="font-size:0.83rem;margin:0;"><?= e($st['summary']) ?></p>
              </div>
            <?php endforeach; ?>
          </div>
        <?php else: ?>
          <p class="muted" style="font-size:0.9rem;margin-bottom:1.25rem;">
            Your 10 planets are distributed across multiple signs and houses (<?= e($chart['chartShape']['name']) ?> chart pattern).
          </p>
        <?php endif; ?>

        <h3 style="font-size:1.25rem;margin:1rem 0 0.6rem;color:var(--accent-lavender);">Top Dominant Planets</h3>
        <div style="display:flex;flex-direction:column;gap:0.5rem;">
          <?php foreach (array_slice($chart['dominantPlanets'], 0, 4) as $dom): ?>
            <div style="display:flex;justify-content:space-between;font-size:0.85rem;padding:0.45rem 0;border-bottom:1px solid var(--border-hairline);">
              <span><?= e($dom['glyph'] . ' ' . $dom['planet']) ?></span>
              <span class="font-mono-tabular text-gold"><?= (int)$dom['pct'] ?>%</span>
            </div>
          <?php endforeach; ?>
        </div>
      <?php else: ?>
        <h2 style="font-size:1.75rem;color:var(--accent-gold);margin-bottom:0.65rem;">What Makes a True Stellium?</h2>
        <p class="muted" style="font-size:0.9rem;line-height:1.65;">
          Astrologers look for 3+ planets (Sun through Pluto) gathered in one sign or house. Because planets in a stellium occupy the same psychological arena, they amplify that zodiac archetype across your life.
        </p>
      <?php endif; ?>
    </section>
  </div>

  <?php astro_render_related_tools('/stellium-calculator'); ?>
</div>
<?php require __DIR__ . '/../includes/footer.php'; ?>
