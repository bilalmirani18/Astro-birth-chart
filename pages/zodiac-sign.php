<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/functions.php';
require_once __DIR__ . '/../includes/extended-content.php';

$slug = strtolower(trim((string)($_GET['sign'] ?? '')));
$allSigns = get_zodiac_detail_pages();

if (!isset($allSigns[$slug])) {
    require __DIR__ . '/../404.php';
    exit;
}

$sign = $allSigns[$slug];
$keys = array_keys($allSigns);
$idx = array_search($slug, $keys, true);
$prevKey = $keys[($idx - 1 + count($keys)) % count($keys)];
$nextKey = $keys[($idx + 1) % count($keys)];
$prevSign = $allSigns[$prevKey];
$nextSign = $allSigns[$nextKey];

$pageTitle = $sign['seo_title'];
$pageDescription = $sign['seo_description'];
$pageCanonicalPath = '/zodiac-signs/' . $sign['slug'];
$activeNav = 'signs';

$base = rtrim(get_site_base_url(), '/');
$pageJsonLd = [
    '@context' => 'https://schema.org',
    '@type' => 'BreadcrumbList',
    'itemListElement' => [
        ['@type' => 'ListItem', 'position' => 1, 'name' => 'Home', 'item' => $base . '/'],
        ['@type' => 'ListItem', 'position' => 2, 'name' => 'Zodiac Signs', 'item' => $base . '/zodiac-signs'],
        ['@type' => 'ListItem', 'position' => 3, 'name' => $sign['name'], 'item' => $base . $pageCanonicalPath],
    ],
];

require __DIR__ . '/../includes/header.php';
?>
<div class="container" style="padding:3rem 1.25rem;max-width:960px;">
  <nav aria-label="Breadcrumb" class="muted" style="font-size:0.75rem;margin-bottom:1.5rem;">
    <a href="/">Home</a> / <a href="/zodiac-signs">Zodiac Signs</a> / <span style="color:#F5F3FF;"><?= e($sign['name']) ?></span>
  </nav>

  <header class="card" style="margin-bottom:2rem;">
    <p class="text-gold" style="font-size:0.8rem;"><?= e($sign['dates'] . ' · ' . $sign['archetype']) ?></p>
    <h1 style="font-size:2.75rem;margin:0.35rem 0 0.75rem;"><?= e($sign['glyph'] . ' ' . $sign['name'] . ' Zodiac Sign') ?></h1>
    <p class="muted" style="margin-bottom:1.25rem;"><?= e($sign['summary']) ?></p>
    <div style="display:flex;flex-wrap:wrap;gap:1.5rem;padding-top:1rem;border-top:1px solid rgba(184,165,255,0.14);font-size:0.82rem;margin-bottom:1.25rem;">
      <span><strong>Element:</strong> <span class="muted"><?= e($sign['element']) ?></span></span>
      <span><strong>Modality:</strong> <span class="muted"><?= e($sign['modality']) ?></span></span>
      <span><strong>Ruler:</strong> <span class="text-gold"><?= e($sign['ruler']) ?></span></span>
      <span><strong>House:</strong> <span class="text-lavender"><?= e($sign['natural_house']) ?></span></span>
    </div>
    <a href="/birth-chart-calculator" class="btn-primary">Check <?= e($sign['name']) ?> in Your Chart</a>
  </header>

  <h2 style="font-size:1.9rem;margin-bottom:1rem;"><?= e($sign['name']) ?> Across Your Big Three</h2>
  <div class="grid-3" style="margin-bottom:2rem;">
    <article class="card">
      <h3 style="font-size:1.35rem;margin-bottom:0.5rem;" class="text-gold">Sun in <?= e($sign['name']) ?></h3>
      <p class="muted" style="font-size:0.9rem;"><?= e($sign['sun']) ?></p>
    </article>
    <article class="card">
      <h3 style="font-size:1.35rem;margin-bottom:0.5rem;" class="text-lavender">Moon in <?= e($sign['name']) ?></h3>
      <p class="muted" style="font-size:0.9rem;"><?= e($sign['moon']) ?></p>
    </article>
    <article class="card">
      <h3 style="font-size:1.35rem;margin-bottom:0.5rem;" class="text-gold"><?= e($sign['name']) ?> Rising</h3>
      <p class="muted" style="font-size:0.9rem;"><?= e($sign['rising']) ?></p>
    </article>
  </div>

  <div class="grid-2" style="margin-bottom:2rem;">
    <section class="card">
      <h2 style="font-size:1.5rem;margin-bottom:0.75rem;" class="text-gold">Strengths &amp; Growth Edges</h2>
      <p style="font-size:0.85rem;font-weight:600;margin-bottom:0.4rem;">Strengths</p>
      <ul class="muted" style="font-size:0.88rem;padding-left:1.1rem;margin-bottom:1rem;">
        <?php foreach ($sign['strengths'] as $s): ?>
          <li><?= e($s) ?></li>
        <?php endforeach; ?>
      </ul>
      <p style="font-size:0.85rem;font-weight:600;margin-bottom:0.4rem;">Challenges</p>
      <ul class="muted" style="font-size:0.88rem;padding-left:1.1rem;">
        <?php foreach ($sign['challenges'] as $c): ?>
          <li><?= e($c) ?></li>
        <?php endforeach; ?>
      </ul>
    </section>

    <section class="card">
      <h2 style="font-size:1.5rem;margin-bottom:0.75rem;" class="text-lavender">Love &amp; Vocation</h2>
      <p style="font-size:0.85rem;font-weight:600;margin-bottom:0.3rem;">Relationships &amp; Compatibility</p>
      <p class="muted" style="font-size:0.88rem;margin-bottom:1rem;"><?= e($sign['love']) ?></p>
      <p style="font-size:0.85rem;font-weight:600;margin-bottom:0.3rem;">Career &amp; Creative Expression</p>
      <p class="muted" style="font-size:0.88rem;"><?= e($sign['career']) ?></p>
    </section>
  </div>

  <nav class="card" aria-label="Sign Navigation" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
    <a href="/zodiac-signs/<?= e($prevSign['slug']) ?>" class="muted">&larr; <?= e($prevSign['glyph'] . ' ' . $prevSign['name']) ?></a>
    <a href="/zodiac-signs" class="text-lavender" style="font-size:0.85rem;">View All 12 Zodiac Signs</a>
    <a href="/zodiac-signs/<?= e($nextSign['slug']) ?>" class="muted"><?= e($nextSign['name'] . ' ' . $nextSign['glyph']) ?> &rarr;</a>
  </nav>
</div>
<?php require __DIR__ . '/../includes/footer.php'; ?>
