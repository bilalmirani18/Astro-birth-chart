<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/functions.php';
require_once __DIR__ . '/../includes/astrology-engine.php';
require_once __DIR__ . '/../includes/tool-ui.php';

$pageTitle = 'Birth Chart Compatibility & Synastry Calculator | AstroBirthChart';
$pageDescription = 'Compare two birth charts side by side with our free synastry compatibility calculator. Compute real planetary aspects, orbs, and element chemistry.';
$pageCanonicalPath = '/synastry-compatibility';
$activeNav = 'tools';
$pageJsonLd = [
    [
        '@context' => 'https://schema.org',
        '@type' => 'WebApplication',
        'name' => 'Birth Chart Compatibility & Synastry Calculator',
        'applicationCategory' => 'LifestyleApplication',
        'operatingSystem' => 'All',
        'offers' => ['@type' => 'Offer', 'price' => '0', 'priceCurrency' => 'USD'],
    ],
    make_breadcrumb_jsonld('Synastry Compatibility', '/synastry-compatibility'),
];

$cities = load_cities_gazetteer();
$countries = array_values(array_unique(array_map(fn($c) => $c['country'], $cities)));
sort($countries);

$valsA = $_POST['a'] ?? [
    'name' => 'Maya',
    'birth_date' => '1994-05-11',
    'birth_time' => '08:15',
    'birth_city' => 'London',
    'birth_country' => 'United Kingdom',
    'birth_timezone' => 'Europe/London',
    'birth_lat' => '51.5074',
    'birth_lng' => '-0.1278',
];
$valsB = $_POST['b'] ?? [
    'name' => 'Rohan',
    'birth_date' => '1993-09-18',
    'birth_time' => '19:40',
    'birth_city' => 'Karachi',
    'birth_country' => 'Pakistan',
    'birth_timezone' => 'Asia/Karachi',
    'birth_lat' => '24.8607',
    'birth_lng' => '67.0011',
];

$synastry = null;
$errors = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $resA = validate_birth_input((array)($_POST['a'] ?? []));
    $resB = validate_birth_input((array)($_POST['b'] ?? []));
    foreach ($resA['errors'] as $e) $errors[] = 'Person A: ' . $e;
    foreach ($resB['errors'] as $e) $errors[] = 'Person B: ' . $e;

    if (empty($errors)) {
        $chartA = astro_calculate_chart($resA['data']);
        $chartB = astro_calculate_chart($resB['data']);
        $synastry = astro_calculate_synastry($chartA, $chartB);
    }
}

require __DIR__ . '/../includes/header.php';
?>
<div class="container" style="padding:3rem 1.25rem;">
  <nav aria-label="Breadcrumb" class="muted" style="font-size:0.75rem;margin-bottom:1.5rem;">
    <a href="/">Home</a> / <a href="/birth-chart-calculator">Astro Tools</a> / <span style="color:var(--text-white);">Synastry Compatibility</span>
  </nav>

  <p class="text-gold" style="font-size:0.78rem;font-weight:600;margin-bottom:0.35rem;">Two-Chart Synastry Engine</p>
  <h1 style="font-size:2.5rem;margin-bottom:0.65rem;">Birth Chart Compatibility &amp; Synastry Calculator</h1>
  <p class="muted" style="max-width:740px;font-size:0.95rem;margin-bottom:2rem;">
    Compare two birth charts side by side to calculate inter-chart planetary aspects, orbs, harmony score, and element chemistry. Pre-filled with a sample pair you can edit right away.
  </p>

  <?php if (!empty($errors)): ?>
    <div class="card" style="background:rgba(127,29,29,0.28);border-color:rgba(248,113,113,0.4);margin-bottom:1.5rem;padding:1rem;">
      <ul style="margin:0;padding-left:1.25rem;font-size:0.85rem;color:#fecaca;">
        <?php foreach ($errors as $err): ?><li><?= e($err) ?></li><?php endforeach; ?>
      </ul>
    </div>
  <?php endif; ?>

  <form method="POST" action="/synastry-compatibility">
    <div class="grid-2" style="margin-bottom:1.5rem;">
      <section class="card" style="padding:1.75rem;">
        <h2 style="font-size:1.6rem;color:var(--accent-gold);margin-bottom:1rem;">Person A Birth Details</h2>
        <?php astro_render_tool_form_fields($countries, 'a', $valsA, 'syn_a'); ?>
      </section>
      <section class="card" style="padding:1.75rem;">
        <h2 style="font-size:1.6rem;color:var(--accent-lavender);margin-bottom:1rem;">Person B Birth Details</h2>
        <?php astro_render_tool_form_fields($countries, 'b', $valsB, 'syn_b'); ?>
      </section>
    </div>
    <button type="submit" class="btn-primary">Calculate Synastry Compatibility</button>
  </form>

  <?php if ($synastry !== null): ?>
    <section class="card" style="margin-top:2rem;padding:2rem;border-color:rgba(217,183,110,0.45);">
      <div class="grid-2" style="align-items:center;margin-bottom:1.5rem;">
        <div>
          <p class="text-gold" style="font-size:0.8rem;font-weight:600;">Synastry Compatibility Score</p>
          <p class="font-display" style="font-size:3.5rem;font-weight:600;margin:0.25rem 0;"><?= (int)$synastry['overallScore'] ?>%</p>
          <p class="muted" style="font-size:0.85rem;"><?= (int)$synastry['harmonyPct'] ?>% supportive / harmonious planetary links</p>
        </div>
        <div>
          <p class="text-lavender" style="font-size:0.85rem;font-weight:600;margin-bottom:0.35rem;"><?= e($synastry['elementChemistry']) ?></p>
          <p style="font-size:0.95rem;line-height:1.65;margin:0;"><?= e($synastry['summary']) ?></p>
        </div>
      </div>

      <div style="overflow-x:auto;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Person A</th>
              <th>Aspect</th>
              <th>Person B</th>
              <th>Orb</th>
              <th>Relationship Dynamic</th>
            </tr>
          </thead>
          <tbody>
            <?php foreach (array_slice($synastry['aspects'], 0, 16) as $asp): ?>
              <tr>
                <td><?= e($asp['personAGlyph'] . ' ' . $asp['personAPlanet'] . ' (' . $asp['personASign'] . ')') ?></td>
                <td class="text-gold" style="font-weight:600;"><?= e($asp['glyph'] . ' ' . $asp['type']) ?></td>
                <td><?= e($asp['personBGlyph'] . ' ' . $asp['personBPlanet'] . ' (' . $asp['personBSign'] . ')') ?></td>
                <td class="font-mono-tabular muted"><?= e($asp['formattedOrb']) ?></td>
                <td class="muted"><?= e($asp['insight']) ?></td>
              </tr>
            <?php endforeach; ?>
          </tbody>
        </table>
      </div>
    </section>
  <?php endif; ?>

  <?php astro_render_related_tools('/synastry-compatibility'); ?>
</div>
<?php require __DIR__ . '/../includes/footer.php'; ?>
