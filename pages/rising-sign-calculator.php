<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/functions.php';
require_once __DIR__ . '/../includes/astrology-engine.php';
require_once __DIR__ . '/../includes/interpretations.php';
require_once __DIR__ . '/../includes/tool-ui.php';

$pageTitle = 'Rising Sign (Ascendant) Calculator | AstroBirthChart';
$pageDescription = 'Calculate your exact Rising Sign (Ascendant), Midheaven, Descendant, and Chart Ruler from your birth date, time, and city coordinates.';
$pageCanonicalPath = '/rising-sign-calculator';
$activeNav = 'tools';
$pageJsonLd = [
    [
        '@context' => 'https://schema.org',
        '@type' => 'WebApplication',
        'name' => 'Rising Sign (Ascendant) Calculator',
        'applicationCategory' => 'LifestyleApplication',
        'operatingSystem' => 'All',
        'offers' => ['@type' => 'Offer', 'price' => '0', 'priceCurrency' => 'USD'],
    ],
    make_breadcrumb_jsonld('Rising Sign Calculator', '/rising-sign-calculator'),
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
    <a href="/">Home</a> / <a href="/birth-chart-calculator">Astro Tools</a> / <span style="color:var(--text-white);">Rising Sign Calculator</span>
  </nav>

  <div class="grid-2" style="align-items:start;">
    <section class="card" style="padding:2rem;">
      <p class="text-gold" style="font-size:0.78rem;font-weight:600;margin-bottom:0.35rem;">Horizon &amp; Ascendant Calculator</p>
      <h1 style="font-size:2.35rem;margin-bottom:0.65rem;">Rising Sign (Ascendant) Calculator</h1>
      <p class="muted" style="font-size:0.9rem;margin-bottom:1.5rem;">
        Calculate the zodiac sign rising on the eastern horizon at your birth—plus your Midheaven (Career Peak), Descendant, and Chart Ruler planet.
      </p>

      <?php if (!empty($errors)): ?>
        <div class="card" style="background:rgba(127,29,29,0.28);border-color:rgba(248,113,113,0.4);margin-bottom:1.25rem;padding:1rem;">
          <ul style="margin:0;padding-left:1.25rem;font-size:0.85rem;color:#fecaca;">
            <?php foreach ($errors as $err): ?><li><?= e($err) ?></li><?php endforeach; ?>
          </ul>
        </div>
      <?php endif; ?>

      <form method="POST" action="/rising-sign-calculator">
        <?php astro_render_tool_form_fields($countries, '', $_POST, 'rising'); ?>
        <button type="submit" class="btn-primary">Calculate My Rising Sign</button>
      </form>
    </section>

    <section class="card" style="padding:2rem;">
      <?php if ($chart !== null): ?>
        <?php if (!empty($chart['ascendant'])): ?>
          <?php $lagna = astro_vedic_tamil_rasi($chart['ascendant']['sign']); ?>
          <p class="text-gold" style="font-size:0.78rem;font-weight:600;">Your Ascendant &amp; Angles</p>
          <h2 style="font-size:2.1rem;margin:0.25rem 0 0.5rem;">
            <span class="text-gold"><?= e($chart['ascendant']['signGlyph']) ?></span> <?= e($chart['ascendant']['sign']) ?> Rising
          </h2>
          <p class="font-mono-tabular muted" style="font-size:0.82rem;margin-bottom:0.4rem;">
            Ascendant <?= e($chart['ascendant']['formattedDegree']) ?>
          </p>
          <p class="text-lavender" style="font-size:0.82rem;margin-bottom:1rem;">
            Vedic / Tamil Lagna: <?= e($lagna['sanskrit']) ?> &middot; <?= e($lagna['tamil']) ?>
          </p>

          <div class="grid-2" style="margin-bottom:1rem;">
            <?php if (!empty($chart['midheaven'])): ?>
              <div class="card" style="background:var(--bg-surface);padding:0.85rem;">
                <span class="muted" style="font-size:0.75rem;">Midheaven (MC)</span>
                <strong style="display:block;font-size:0.95rem;margin-top:0.2rem;"><?= e($chart['midheaven']['signGlyph'] . ' ' . $chart['midheaven']['sign']) ?></strong>
              </div>
            <?php endif; ?>
            <?php if (!empty($chart['descendant'])): ?>
              <div class="card" style="background:var(--bg-surface);padding:0.85rem;">
                <span class="muted" style="font-size:0.75rem;">Descendant (7th)</span>
                <strong style="display:block;font-size:0.95rem;margin-top:0.2rem;"><?= e($chart['descendant']['signGlyph'] . ' ' . $chart['descendant']['sign']) ?></strong>
              </div>
            <?php endif; ?>
          </div>

          <p style="font-size:0.9rem;line-height:1.65;margin-bottom:1rem;"><?= e(interpret_rising_sign($chart['ascendant']['sign'])) ?></p>

          <?php if (!empty($chart['chartRuler'])): ?>
            <div class="card" style="background:var(--bg-surface);padding:1rem;">
              <p style="font-size:0.85rem;font-weight:600;color:var(--accent-gold);margin:0 0 0.25rem;">
                Chart Ruler: <?= e($chart['chartRuler']['glyph'] . ' ' . $chart['chartRuler']['planet'] . ' in ' . $chart['chartRuler']['sign']) ?>
              </p>
              <p class="muted" style="font-size:0.83rem;margin:0;"><?= e((string)interpret_chart_ruler($chart)) ?></p>
            </div>
          <?php endif; ?>
        <?php else: ?>
          <h2 style="font-size:1.75rem;color:var(--accent-gold);margin-bottom:0.65rem;">Exact Birth Time Needed</h2>
          <p class="muted" style="font-size:0.9rem;line-height:1.65;">
            Because Earth completes one rotation every 24 hours, your Rising Sign changes roughly every two hours. Enter your exact birth time and uncheck &ldquo;I don’t know my birth time&rdquo; to compute your Ascendant and Chart Ruler.
          </p>
        <?php endif; ?>
      <?php else: ?>
        <h2 style="font-size:1.75rem;color:var(--accent-gold);margin-bottom:0.65rem;">How Rising Sign Works</h2>
        <p class="muted" style="font-size:0.9rem;line-height:1.65;margin-bottom:1rem;">
          Your Rising Sign (Ascendant) is computed from Greenwich Sidereal Time, your birth city’s geographic coordinates, and Earth’s obliquity. It anchors the First House cusp and reveals your Chart Ruler planet.
        </p>
        <a href="/rising-sign-guide" class="text-lavender" style="font-size:0.85rem;font-weight:600;">Read the Rising Sign Guide &rarr;</a>
      <?php endif; ?>
    </section>
  </div>

  <?php astro_render_related_tools('/rising-sign-calculator'); ?>
</div>
<?php require __DIR__ . '/../includes/footer.php'; ?>
