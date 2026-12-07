<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/functions.php';

$pageTitle = 'Planetary Placements in Astrology — Sun Through Pluto | AstroBirthChart';
$pageDescription = 'Learn what each planet represents in a natal birth chart: Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune, and Pluto.';
$pageCanonicalPath = '/planetary-placements';
$activeNav = 'planets';
$pageJsonLd = make_breadcrumb_jsonld('Planetary Placements', '/planetary-placements');

$planets = [
    ['☉', 'Sun', 'Leo', 'Core identity, conscious vitality, creative purpose.'],
    ['☽', 'Moon', 'Cancer', 'Emotional landscape, instincts, inner safety, memory.'],
    ['☿', 'Mercury', 'Gemini & Virgo', 'Thinking style, communication, logic, daily learning.'],
    ['♀', 'Venus', 'Taurus & Libra', 'Affection, values, aesthetics, romantic harmony.'],
    ['♂', 'Mars', 'Aries', 'Initiative, courage, ambition, boundaries, physical drive.'],
    ['♃', 'Jupiter', 'Sagittarius', 'Expansion, philosophy, generosity, wisdom, opportunity.'],
    ['♄', 'Saturn', 'Capricorn', 'Discipline, structure, long-term mastery, responsibility.'],
    ['♅', 'Uranus', 'Aquarius', 'Originality, freedom, sudden insight, reform.'],
    ['♆', 'Neptune', 'Pisces', 'Imagination, dreams, compassion, intuition, artistry.'],
    ['♇', 'Pluto', 'Scorpio', 'Deep transformation, psychological resilience, renewal.'],
];

require __DIR__ . '/../includes/header.php';
?>
<div class="container" style="padding:3rem 1.25rem;">
  <nav aria-label="Breadcrumb" class="muted" style="font-size:0.75rem;margin-bottom:1.5rem;">
    <a href="/">Home</a> / <span style="color:#F5F3FF;">Planetary Placements</span>
  </nav>
  <h1 style="font-size:2.75rem;margin-bottom:0.75rem;">Planets in Astrology</h1>
  <p class="muted" style="max-width:720px;margin-bottom:2rem;">Each celestial body governs a core psychological drive in your natal birth chart.</p>
  <div class="grid-2">
    <?php foreach ($planets as $p): ?>
      <article class="card">
        <p class="text-lavender" style="font-size:0.75rem;">Rules <?= e($p[2]) ?></p>
        <h2 style="font-size:1.75rem;margin:0.3rem 0;"><span class="text-gold"><?= e($p[0]) ?></span> <?= e($p[1]) ?></h2>
        <p class="muted" style="font-size:0.9rem;"><?= e($p[3]) ?></p>
      </article>
    <?php endforeach; ?>
  </div>
</div>
<?php require __DIR__ . '/../includes/footer.php'; ?>
