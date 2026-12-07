<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/functions.php';

$pageTitle = '12 Zodiac Signs Guide — Elements, Modalities & Traits | AstroBirthChart';
$pageDescription = 'Complete guide to all 12 zodiac signs: symbols, elements, modalities, ruling planets, personality traits, strengths, challenges, and compatibility.';
$pageCanonicalPath = '/zodiac-signs';
$activeNav = 'signs';
$pageJsonLd = make_breadcrumb_jsonld('Zodiac Signs', '/zodiac-signs');

$signs = [
    ['♈', 'Aries', 'Mar 21 – Apr 19', 'Fire', 'Cardinal', 'Mars', 'Direct, pioneering, and courageous. Thrives on bold action and fresh starts.', 'Decisive leadership, honesty', 'Impatience, acting hastily', 'Harmonizes with Fire and Air signs.'],
    ['♉', 'Taurus', 'Apr 20 – May 20', 'Earth', 'Fixed', 'Venus', 'Grounded, sensory, and steadfast. Turns ideas into durable reality.', 'Consistency, calm loyalty', 'Resistance to sudden change', 'Builds trust with Earth and Water signs.'],
    ['♊', 'Gemini', 'May 21 – Jun 20', 'Air', 'Mutable', 'Mercury', 'Curious, articulate, and nimble. Bridges people and perspectives.', 'Mental agility, wit', 'Scattered focus', 'Connects effortlessly with Air and Fire signs.'],
    ['♋', 'Cancer', 'Jun 21 – Jul 22', 'Water', 'Cardinal', 'Moon', 'Intuitive, protective, and devoted to emotional sanctuary and family.', 'Emotional intelligence, care', 'Guarded withdrawal', 'Resonates with Water and Earth signs.'],
    ['♌', 'Leo', 'Jul 23 – Aug 22', 'Fire', 'Fixed', 'Sun', 'Warmhearted, creative, and expressive with natural leadership.', 'Generosity, charisma', 'Sensitivity to feeling overlooked', 'Thrives with Fire and Air signs.'],
    ['♍', 'Virgo', 'Aug 23 – Sep 22', 'Earth', 'Mutable', 'Mercury', 'Discerning, methodical, and helpful—refining details into clarity.', 'Editorial precision, reliability', 'Self-criticism', 'Pairs smoothly with Earth and Water signs.'],
    ['♎', 'Libra', 'Sep 23 – Oct 22', 'Air', 'Cardinal', 'Venus', 'Diplomatic, aesthetic, and fair-minded in partnership and art.', 'Tact, seeing every angle', 'Indecision', 'Flourishes with Air and Fire signs.'],
    ['♏', 'Scorpio', 'Oct 23 – Nov 21', 'Water', 'Fixed', 'Pluto & Mars', 'Perceptive, intense, and resilient through deep transformation.', 'Focus, emotional honesty', 'Guardedness', 'Bonds deeply with Water and Earth signs.'],
    ['♐', 'Sagittarius', 'Nov 22 – Dec 21', 'Fire', 'Mutable', 'Jupiter', 'Expansive, philosophical, and candid—driven by horizon and truth.', 'Optimism, candor', 'Overcommitting', 'Travels far with Fire and Air signs.'],
    ['♑', 'Capricorn', 'Dec 22 – Jan 19', 'Earth', 'Cardinal', 'Saturn', 'Strategic, composed, and disciplined toward lasting mastery.', 'Long-range planning, grit', 'Overworking', 'Forms steady alliances with Earth and Water signs.'],
    ['♒', 'Aquarius', 'Jan 20 – Feb 18', 'Air', 'Fixed', 'Uranus & Saturn', 'Original, independent, and future-oriented in community and thought.', 'Visionary insight, ethics', 'Detachment', 'Clicks intellectually with Air and Fire signs.'],
    ['♓', 'Pisces', 'Feb 19 – Mar 20', 'Water', 'Mutable', 'Neptune & Jupiter', 'Compassionate, imaginative, and intuitive with poetic sensitivity.', 'Empathy, artistic flow', 'Porous boundaries', 'Flows naturally with Water and Earth signs.'],
];

require __DIR__ . '/../includes/header.php';
?>
<div class="container" style="padding:3rem 1.25rem;">
  <nav aria-label="Breadcrumb" class="muted" style="font-size:0.75rem;margin-bottom:1.5rem;">
    <a href="/">Home</a> / <span style="color:#F5F3FF;">Zodiac Signs</span>
  </nav>
  <h1 style="font-size:2.75rem;margin-bottom:0.75rem;">The 12 Zodiac Signs</h1>
  <p class="muted" style="max-width:720px;margin-bottom:2rem;">Explore every zodiac sign by element, modality, ruling planet, personality traits, strengths, challenges, and compatibility.</p>
  <div class="grid-2">
    <?php foreach ($signs as $s): ?>
      <article class="card">
        <p class="text-gold" style="font-size:0.75rem;"><?= e($s[2] . ' · ' . $s[3] . ' · ' . $s[4]) ?></p>
        <h2 style="font-size:1.85rem;margin:0.3rem 0;"><?= e($s[0] . ' ' . $s[1]) ?></h2>
        <p class="text-lavender" style="font-size:0.8rem;margin-bottom:0.75rem;">Ruling Planet: <?= e($s[5]) ?></p>
        <p class="muted" style="font-size:0.9rem;margin-bottom:0.75rem;"><?= e($s[6]) ?></p>
        <p style="font-size:0.82rem;"><strong>Strengths:</strong> <span class="muted"><?= e($s[7]) ?></span></p>
        <p style="font-size:0.82rem;"><strong>Challenges:</strong> <span class="muted"><?= e($s[8]) ?></span></p>
        <p style="font-size:0.82rem;margin-bottom:0.75rem;"><strong>Compatibility:</strong> <span class="muted"><?= e($s[9]) ?></span></p>
        <a href="/zodiac-signs/<?= e(strtolower($s[1])) ?>" class="text-gold" style="font-size:0.82rem;font-weight:600;">Read full <?= e($s[1]) ?> Sun, Moon &amp; Rising guide &rarr;</a>
      </article>
    <?php endforeach; ?>
  </div>
</div>
<?php require __DIR__ . '/../includes/footer.php'; ?>
