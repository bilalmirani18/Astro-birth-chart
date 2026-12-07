<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/functions.php';
require_once __DIR__ . '/../includes/extended-content.php';

$slug = strtolower(trim((string)($_GET['slug'] ?? '')));
$guides = get_astrology_guide_pages();

if (!isset($guides[$slug])) {
    require __DIR__ . '/../404.php';
    exit;
}

$guide = $guides[$slug];
$pageTitle = $guide['seo_title'];
$pageDescription = $guide['seo_description'];
$pageCanonicalPath = '/' . $guide['slug'];
$activeNav = '';

$base = rtrim(get_site_base_url(), '/');
$pageJsonLd = [
    '@context' => 'https://schema.org',
    '@type' => 'Article',
    'headline' => $guide['hero_title'],
    'description' => $guide['seo_description'],
    'mainEntityOfPage' => $base . $pageCanonicalPath,
    'publisher' => ['@type' => 'Organization', 'name' => 'AstroBirthChart'],
];

require __DIR__ . '/../includes/header.php';
?>
<article class="container" style="padding:3rem 1.25rem;max-width:880px;">
  <nav aria-label="Breadcrumb" class="muted" style="font-size:0.75rem;margin-bottom:1.5rem;">
    <a href="/">Home</a> / <span style="color:#F5F3FF;"><?= e($guide['short_title']) ?></span>
  </nav>

  <header style="margin-bottom:2rem;">
    <p class="text-gold" style="font-size:0.8rem;margin-bottom:0.4rem;"><?= e($guide['category'] . ' · ' . $guide['reading_time']) ?></p>
    <h1 style="font-size:2.65rem;margin-bottom:0.75rem;"><?= e($guide['hero_title']) ?></h1>
    <p class="muted" style="font-size:1rem;"><?= e($guide['hero_subtitle']) ?></p>
  </header>

  <?php foreach ($guide['sections'] as $section): ?>
    <section class="card" style="margin-bottom:1.5rem;">
      <h2 style="font-size:1.75rem;margin-bottom:0.75rem;"><?= e($section['heading']) ?></h2>
      <?php foreach ($section['paragraphs'] as $p): ?>
        <p class="muted" style="font-size:0.95rem;margin-bottom:0.75rem;"><?= e($p) ?></p>
      <?php endforeach; ?>
      <?php if (!empty($section['table'])): ?>
        <div style="overflow-x:auto;margin-top:0.75rem;">
          <table style="width:100%;border-collapse:collapse;font-size:0.875rem;text-align:left;">
            <thead>
              <tr style="border-bottom:1px solid rgba(184,165,255,0.2);color:#D9B76E;">
                <?php foreach ($section['table']['headers'] as $h): ?>
                  <th style="padding:0.6rem 0.75rem 0.6rem 0;"><?= e($h) ?></th>
                <?php endforeach; ?>
              </tr>
            </thead>
            <tbody>
              <?php foreach ($section['table']['rows'] as $row): ?>
                <tr style="border-bottom:1px solid rgba(184,165,255,0.12);">
                  <?php foreach ($row as $i => $cell): ?>
                    <td style="padding:0.6rem 0.75rem 0.6rem 0;color:<?= $i === 0 ? '#F5F3FF' : '#A5ADC4' ?>;font-weight:<?= $i === 0 ? '600' : '400' ?>;">
                      <?= e($cell) ?>
                    </td>
                  <?php endforeach; ?>
                </tr>
              <?php endforeach; ?>
            </tbody>
          </table>
        </div>
      <?php endif; ?>
    </section>
  <?php endforeach; ?>

  <section class="card" style="border-color:rgba(217,183,110,0.35);margin-bottom:2rem;">
    <h2 style="font-size:1.5rem;margin-bottom:0.65rem;" class="text-gold">Key Takeaways</h2>
    <ul class="muted" style="padding-left:1.15rem;font-size:0.92rem;margin-bottom:1.25rem;">
      <?php foreach ($guide['takeaways'] as $item): ?>
        <li><?= e($item) ?></li>
      <?php endforeach; ?>
    </ul>
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;padding-top:1rem;border-top:1px solid rgba(184,165,255,0.14);">
      <a href="/birth-chart-calculator" class="btn-primary"><?= e($guide['cta']) ?></a>
      <div style="display:flex;flex-wrap:wrap;gap:1rem;font-size:0.82rem;">
        <?php foreach ($guide['related'] as $rel): ?>
          <a href="<?= e($rel['href']) ?>" class="text-lavender"><?= e($rel['label']) ?> &rarr;</a>
        <?php endforeach; ?>
      </div>
    </div>
  </section>
</article>
<?php require __DIR__ . '/../includes/footer.php'; ?>
