<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/functions.php';

$pageTitle = 'The 12 Astrology Houses Explained | AstroBirthChart';
$pageDescription = 'Understand all 12 astrological houses, their traditional meanings, life areas, and example planetary influences.';
$pageCanonicalPath = '/astrology-houses';
$activeNav = 'houses';
$pageJsonLd = make_breadcrumb_jsonld('Astrology Houses', '/astrology-houses');

$houses = [
    [1, 'House of Self (Ascendant)', 'Identity, physical presence, first impressions, outlook.'],
    [2, 'House of Resources', 'Income, material stability, talents, personal values.'],
    [3, 'House of Communication', 'Everyday learning, siblings, neighbors, short trips.'],
    [4, 'House of Home & Roots (IC)', 'Family heritage, home sanctuary, inner foundation.'],
    [5, 'House of Creativity & Joy', 'Romance, creative expression, play, children.'],
    [6, 'House of Daily Work & Health', 'Routines, physical wellness, practical service.'],
    [7, 'House of Partnership (Descendant)', 'Marriage, committed relationships, contracts, alliances.'],
    [8, 'House of Transformation', 'Shared resources, intimacy, renewal, depth psychology.'],
    [9, 'House of Philosophy & Travel', 'Higher education, foreign horizons, ethics, publishing.'],
    [10, 'House of Vocation (Midheaven)', 'Career, public reputation, leadership, legacy.'],
    [11, 'House of Community & Vision', 'Friendships, networks, collective ideals, aspirations.'],
    [12, 'House of Solitude & Dreams', 'Rest, subconscious patterns, retreat, spiritual reflection.'],
];

require __DIR__ . '/../includes/header.php';
?>
<div class="container" style="padding:3rem 1.25rem;">
  <nav aria-label="Breadcrumb" class="muted" style="font-size:0.75rem;margin-bottom:1.5rem;">
    <a href="/">Home</a> / <span style="color:#F5F3FF;">Astrology Houses</span>
  </nav>
  <h1 style="font-size:2.75rem;margin-bottom:0.75rem;">The 12 Astrological Houses</h1>
  <p class="muted" style="max-width:720px;margin-bottom:2rem;">Anchored to your birth time and coordinates, the twelve houses map where planetary energies manifest in daily life.</p>
  <div class="grid-3">
    <?php foreach ($houses as $h): ?>
      <article class="card">
        <p class="text-gold" style="font-size:0.75rem;">House <?= (int)$h[0] ?></p>
        <h2 style="font-size:1.5rem;margin:0.35rem 0;"><?= e($h[1]) ?></h2>
        <p class="muted" style="font-size:0.875rem;"><?= e($h[2]) ?></p>
      </article>
    <?php endforeach; ?>
  </div>
</div>
<?php require __DIR__ . '/../includes/footer.php'; ?>
