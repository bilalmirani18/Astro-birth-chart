<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/functions.php';

$pageTitle = 'Planetary Aspects Guide — Conjunction, Sextile, Square, Trine, Opposition | AstroBirthChart';
$pageDescription = 'Explore major planetary aspects and orbs in natal astrology: conjunction (0°), sextile (60°), square (90°), trine (120°), and opposition (180°).';
$pageCanonicalPath = '/planetary-aspects';
$activeNav = '';
$pageJsonLd = make_breadcrumb_jsonld('Planetary Aspects', '/planetary-aspects');

$aspects = [
    ['☌', 'Conjunction (0°)', 'Up to 8° orb', 'Blends two planetary drives into a single concentrated focal point.'],
    ['⚹', 'Sextile (60°)', 'Up to 6° orb', 'Opens collaborative opportunities across compatible elements when actively engaged.'],
    ['□', 'Square (90°)', 'Up to 7° orb', 'Generates creative friction and action that builds resilience and real-world competence.'],
    ['△', 'Trine (120°)', 'Up to 7° orb', 'Creates smooth, effortless flow between planets sharing the same element.'],
    ['☍', 'Opposition (180°)', 'Up to 8° orb', 'Highlights polarity and relationship mirrors calling for balanced integration.'],
];

require __DIR__ . '/../includes/header.php';
?>
<div class="container" style="padding:3rem 1.25rem;max-width:920px;">
  <nav aria-label="Breadcrumb" class="muted" style="font-size:0.75rem;margin-bottom:1.5rem;">
    <a href="/">Home</a> / <span style="color:#F5F3FF;">Aspects Guide</span>
  </nav>
  <h1 style="font-size:2.75rem;margin-bottom:0.75rem;">Planetary Aspects Guide</h1>
  <p class="muted" style="margin-bottom:2rem;">Aspects describe the geometric angles formed between planets along the zodiac wheel and reveal how your planetary drives interact.</p>
  <div style="display:flex;flex-direction:column;gap:1rem;">
    <?php foreach ($aspects as $a): ?>
      <article class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;">
          <h2 style="font-size:1.65rem;"><span class="text-gold"><?= e($a[0]) ?></span> <?= e($a[1]) ?></h2>
          <span class="font-mono-tabular text-lavender" style="font-size:0.8rem;"><?= e($a[2]) ?></span>
        </div>
        <p class="muted" style="font-size:0.9rem;margin-top:0.5rem;"><?= e($a[3]) ?></p>
      </article>
    <?php endforeach; ?>
  </div>
</div>
<?php require __DIR__ . '/../includes/footer.php'; ?>
