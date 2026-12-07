<?php
declare(strict_types=1);
require_once __DIR__ . '/includes/functions.php';

header('Content-Type: application/xml; charset=UTF-8');
$base = rtrim(get_site_base_url(), '/');
$lastmod = date('Y-m-d');

$urls = [
    ['loc' => $base . '/', 'priority' => '1.0', 'changefreq' => 'weekly'],
    ['loc' => $base . '/birth-chart-calculator', 'priority' => '0.95', 'changefreq' => 'weekly'],
    ['loc' => $base . '/moon-sign-calculator', 'priority' => '0.90', 'changefreq' => 'weekly'],
    ['loc' => $base . '/rising-sign-calculator', 'priority' => '0.90', 'changefreq' => 'weekly'],
    ['loc' => $base . '/synastry-compatibility', 'priority' => '0.90', 'changefreq' => 'weekly'],
    ['loc' => $base . '/stellium-calculator', 'priority' => '0.88', 'changefreq' => 'weekly'],
    ['loc' => $base . '/planetary-transits', 'priority' => '0.88', 'changefreq' => 'daily'],
    ['loc' => $base . '/zodiac-signs', 'priority' => '0.85', 'changefreq' => 'monthly'],
    ['loc' => $base . '/planetary-placements', 'priority' => '0.85', 'changefreq' => 'monthly'],
    ['loc' => $base . '/astrology-houses', 'priority' => '0.85', 'changefreq' => 'monthly'],
    ['loc' => $base . '/planetary-aspects', 'priority' => '0.80', 'changefreq' => 'monthly'],
    ['loc' => $base . '/about', 'priority' => '0.60', 'changefreq' => 'monthly'],
    ['loc' => $base . '/contact', 'priority' => '0.50', 'changefreq' => 'yearly'],
    ['loc' => $base . '/privacy-policy', 'priority' => '0.40', 'changefreq' => 'yearly'],
    ['loc' => $base . '/terms', 'priority' => '0.40', 'changefreq' => 'yearly'],
];

$signs = [
    'aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
    'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces',
];
foreach ($signs as $sign) {
    $urls[] = ['loc' => $base . '/zodiac-signs/' . $sign, 'priority' => '0.80', 'changefreq' => 'monthly'];
}

$guides = [
    'sun-moon-rising-signs',
    'rising-sign-guide',
    'moon-sign-guide',
    'tropical-vs-sidereal-astrology',
    'house-systems-guide',
    'retrograde-planets',
    'elements-and-modalities',
    'how-to-read-a-birth-chart',
];
foreach ($guides as $guide) {
    $urls[] = ['loc' => $base . '/' . $guide, 'priority' => '0.80', 'changefreq' => 'monthly'];
}

echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<?php foreach ($urls as $u): ?>
  <url>
    <loc><?= e($u['loc']) ?></loc>
    <lastmod><?= $lastmod ?></lastmod>
    <changefreq><?= $u['changefreq'] ?></changefreq>
    <priority><?= $u['priority'] ?></priority>
  </url>
<?php endforeach; ?>
</urlset>
