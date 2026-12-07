<?php
declare(strict_types=1);
session_start();
require_once __DIR__ . '/includes/functions.php';
require_once __DIR__ . '/includes/astrology-engine.php';
require_once __DIR__ . '/includes/interpretations.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $validated = validate_birth_input($_POST);
    $_SESSION['astro_last_input'] = $validated['data'];
    if (!empty($validated['errors'])) {
        $_SESSION['astro_errors'] = $validated['errors'];
        header('Location: /birth-chart-calculator');
        exit;
    }
    $chart = astro_calculate_chart($validated['data']);
    $_SESSION['astro_last_chart'] = $chart;
} elseif (!empty($_SESSION['astro_last_chart'])) {
    $chart = $_SESSION['astro_last_chart'];
} else {
    header('Location: /birth-chart-calculator');
    exit;
}

$pageTitle = 'Detailed Natal Birth Chart Report | AstroBirthChart';
$pageDescription = 'Comprehensive natal birth chart report featuring a plain-English summary guide, Sun, Moon, Rising, planetary dignities, lunar nodes, houses, and aspect analysis.';
$pageCanonicalPath = '/birth-chart-calculator';
$activeNav = 'calculator';
$robotsMeta = 'noindex, follow';
header('X-Robots-Tag: noindex, follow');

$sun = $chart['planets'][0];
$moon = $chart['planets'][1];
$synthesis = synthesize_natal_reading($chart);
$plainSimple = generate_plain_english_summary($chart, 'simple');
$plainDetailed = generate_plain_english_summary($chart, 'detailed');
$chartRulerText = interpret_chart_ruler($chart);
$hemisphereText = interpret_hemispheres($chart);
$lunarPhaseText = interpret_lunar_phase($chart['lunarPhase']['name'], (float)$chart['lunarPhase']['angleDeg']);
$nodesText = interpret_lunar_nodes($chart['northNode'], $chart['southNode']);
$pofText = !empty($chart['partOfFortune']) ? interpret_part_of_fortune($chart['partOfFortune'], $chart['isDayChart']) : null;

$lookupAspect = [];
foreach ($chart['aspects'] as $asp) {
    $lookupAspect[$asp['planetA'] . '|' . $asp['planetB']] = $asp;
    $lookupAspect[$asp['planetB'] . '|' . $asp['planetA']] = $asp;
}

require __DIR__ . '/includes/header.php';
?>
<div class="container" style="padding:3rem 1.25rem;">
  <div class="card" style="margin-bottom:2rem;">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:1.25rem;">
      <div>
        <p class="text-gold" style="font-size:0.75rem;margin-bottom:0.35rem;">
          <?= $chart['input']['zodiac_system'] === 'tropical' ? 'Tropical Zodiac (Standard Western)' : 'Sidereal Zodiac (Lahiri · ' . number_format((float)$chart['ayanamsaDeg'], 2) . '°)' ?>
          &middot; <?= e($chart['effectiveHouseSystem']) ?>
          <?php if ($chart['isDayChart'] !== null): ?>
            &middot; <?= $chart['isDayChart'] ? 'Born During Day' : 'Born at Night' ?>
          <?php endif; ?>
        </p>
        <h1 style="font-size:2.4rem;margin:0.25rem 0;">
          <?= $chart['input']['name'] !== '' ? e($chart['input']['name']) . '’s Natal Birth Chart Report' : 'Detailed Natal Birth Chart Report' ?>
        </h1>
        <p class="muted font-mono-tabular" style="font-size:0.85rem;">
          <?= e($chart['input']['birth_date']) ?> &middot;
          <?= $chart['input']['unknown_time'] ? 'Time unknown (12:00 PM ref)' : e($chart['input']['birth_time'] . ' ' . $chart['input']['timezone']) ?> &middot;
          <?= e($chart['input']['city'] . ', ' . $chart['input']['country']) ?> &middot;
          <?= number_format((float)$chart['input']['lat'], 2) ?>°, <?= number_format((float)$chart['input']['lng'], 2) ?>°
        </p>
        <p class="muted font-mono-tabular" style="font-size:0.78rem;margin-top:0.35rem;">
          UTC: <?= e($chart['utcIso']) ?> &middot;
          Moon Phase: <?= e($chart['lunarPhase']['name']) ?> (<?= (int)$chart['lunarPhase']['illuminationPct'] ?>% lit)
        </p>
      </div>

      <div class="no-print" style="display:flex;gap:0.75rem;flex-wrap:wrap;align-items:center;position:relative;">
        <?php
          $risingShare = $chart['ascendant']
            ? ($chart['ascendant']['signGlyph'] . ' ' . $chart['ascendant']['sign'])
            : 'Unavailable (birth time unknown)';
          $bigThreeText = ($chart['input']['name'] !== '' ? $chart['input']['name'] . '’s Natal Big Three' : 'My Natal Big Three')
            . "\nSun: " . $sun['signGlyph'] . ' ' . $sun['sign']
            . ' · Moon: ' . $moon['signGlyph'] . ' ' . $moon['sign']
            . ' · Rising: ' . $risingShare
            . "\nCalculated with AstroBirthChart";
          $shareUrl = get_site_base_url() . '/birth-chart-calculator';
        ?>
        <div style="position:relative;">
          <button id="btn-share-chart" type="button" class="btn-secondary" aria-expanded="false" aria-controls="php-share-popover">Share</button>
          <div id="php-share-popover" class="card" style="display:none;position:absolute;right:0;top:110%;width:290px;z-index:30;padding:1rem;">
            <p class="text-gold" style="font-size:0.75rem;font-weight:600;margin-bottom:0.5rem;">Share Your Big Three</p>
            <pre id="share-summary-text" style="white-space:pre-wrap;font-family:inherit;font-size:0.75rem;background:#0B1020;padding:0.65rem;border-radius:0.5rem;margin-bottom:0.75rem;" class="muted"><?= e($bigThreeText) ?></pre>
            <button id="btn-copy-bigthree" type="button" class="btn-primary" style="width:100%;margin-bottom:0.65rem;">Copy Big Three Summary</button>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.4rem;font-size:0.75rem;">
              <a href="https://twitter.com/intent/tweet?text=<?= rawurlencode($bigThreeText) ?>&amp;url=<?= rawurlencode($shareUrl) ?>" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="padding:0.4rem;">X / Twitter</a>
              <a href="https://www.facebook.com/sharer/sharer.php?u=<?= rawurlencode($shareUrl) ?>&amp;quote=<?= rawurlencode($bigThreeText) ?>" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="padding:0.4rem;">Facebook</a>
              <a href="https://api.whatsapp.com/send?text=<?= rawurlencode($bigThreeText . "\n" . $shareUrl) ?>" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="padding:0.4rem;">WhatsApp</a>
              <a href="mailto:?subject=<?= rawurlencode('My Natal Big Three — AstroBirthChart') ?>&amp;body=<?= rawurlencode($bigThreeText . "\n" . $shareUrl) ?>" class="btn-secondary" style="padding:0.4rem;">Email</a>
            </div>
          </div>
        </div>
        <a href="/birth-chart-calculator" class="btn-secondary">Modify Details</a>
        <button id="btn-download-svg" type="button" class="btn-secondary">Download SVG</button>
        <button type="button" onclick="window.print()" class="btn-primary">Print Full Report</button>
      </div>
    </div>

    <?php if (!empty($chart['input']['unknown_time'])): ?>
      <div style="margin-top:1.25rem;padding:0.9rem 1rem;border-radius:0.75rem;border:1px solid rgba(217,183,110,0.4);background:rgba(217,183,110,0.1);font-size:0.85rem;">
        <strong>Birth time unknown:</strong> Rising Sign (Ascendant), Midheaven, Part of Fortune, and life-area houses are unavailable because they require an exact birth minute. Planetary positions are referenced at 12:00 PM local time.
      </div>
    <?php endif; ?>

    <?php if (!empty($chart['moonBoundaryWarning'])): ?>
      <div style="margin-top:0.85rem;padding:0.9rem 1rem;border-radius:0.75rem;border:1px solid rgba(184,165,255,0.4);background:rgba(184,165,255,0.09);font-size:0.85rem;">
        <strong>Moon Sign Boundary Note:</strong> <?= e($chart['moonBoundaryWarning']) ?>
      </div>
    <?php endif; ?>
  </div>

  <!-- Executive Chart Wheel & Core Signature -->
  <div class="grid-2" style="margin-bottom:2rem;align-items:start;">
    <div class="card">
      <h2 style="font-size:1.6rem;margin-bottom:0.35rem;">Interactive Natal Chart Wheel</h2>
      <p class="muted" style="font-size:0.78rem;margin-bottom:0.85rem;">Hover over any planet symbol on the wheel to inspect its exact sign, degree, and house.</p>
      <div id="natal-wheel-root"></div>
      <p id="wheel-hover-readout" class="muted" style="font-size:0.8rem;margin-top:0.75rem;text-align:center;">
        Hover over any planet symbol on the wheel to inspect its sign, degree, and house.
      </p>
      <script id="natal-chart-json" type="application/json"><?= json_encode($chart, JSON_UNESCAPED_UNICODE) ?></script>
    </div>

    <div class="card">
      <h2 style="font-size:1.6rem;margin-bottom:1rem;">Your Big Three &amp; Core Points</h2>
      <div style="display:flex;flex-direction:column;gap:0.8rem;">
        <div style="padding:0.95rem;border-radius:0.75rem;background:#101729;border:1px solid rgba(184,165,255,0.15);">
          <div class="muted" style="font-size:0.75rem;">Sun Sign · Main Personality &amp; Core Identity <?= $sun['house'] ? '· House ' . $sun['house'] : '' ?></div>
          <div style="font-size:1.25rem;font-weight:600;margin-top:0.2rem;">
            <span class="text-gold"><?= e($sun['signGlyph']) ?></span> <?= e($sun['sign']) ?>
            <span class="font-mono-tabular muted" style="font-size:0.82rem;margin-left:0.5rem;"><?= e($sun['formattedDegree']) ?></span>
          </div>
          <?php if (($chart['input']['zodiac_system'] ?? 'tropical') === 'sidereal'): $rasi = astro_vedic_tamil_rasi($sun['sign']); ?>
            <div class="text-lavender" style="font-size:0.72rem;margin-top:0.2rem;">Vedic / Tamil Rasi: <?= e($rasi['sanskrit'] . ' · ' . $rasi['tamil']) ?></div>
          <?php endif; ?>
        </div>

        <div style="padding:0.95rem;border-radius:0.75rem;background:#101729;border:1px solid rgba(184,165,255,0.15);">
          <div class="muted" style="font-size:0.75rem;">Moon Sign · Feelings &amp; Inner Needs <?= $moon['house'] ? '· House ' . $moon['house'] : '' ?></div>
          <div style="font-size:1.25rem;font-weight:600;margin-top:0.2rem;">
            <span class="text-lavender"><?= e($moon['signGlyph']) ?></span> <?= e($moon['sign']) ?>
            <span class="font-mono-tabular muted" style="font-size:0.82rem;margin-left:0.5rem;"><?= e($moon['formattedDegree']) ?></span>
          </div>
          <?php if (($chart['input']['zodiac_system'] ?? 'tropical') === 'sidereal'): $rasiM = astro_vedic_tamil_rasi($moon['sign']); ?>
            <div class="text-lavender" style="font-size:0.72rem;margin-top:0.2rem;">Vedic / Tamil Janma Rasi: <?= e($rasiM['sanskrit'] . ' · ' . $rasiM['tamil']) ?></div>
          <?php endif; ?>
        </div>

        <div style="padding:0.95rem;border-radius:0.75rem;background:#101729;border:1px solid rgba(184,165,255,0.15);">
          <div class="muted" style="font-size:0.75rem;">Rising Sign · First Impression &amp; Career Peak (MC)</div>
          <?php if ($chart['ascendant']): ?>
            <div style="font-size:1.25rem;font-weight:600;margin-top:0.2rem;">
              <span class="text-gold"><?= e($chart['ascendant']['signGlyph']) ?></span> <?= e($chart['ascendant']['sign']) ?> Rising
              <span class="font-mono-tabular muted" style="font-size:0.82rem;margin-left:0.5rem;"><?= e($chart['ascendant']['formattedDegree']) ?></span>
            </div>
            <?php if (($chart['input']['zodiac_system'] ?? 'tropical') === 'sidereal'): $rasiA = astro_vedic_tamil_rasi($chart['ascendant']['sign']); ?>
              <div class="text-lavender" style="font-size:0.72rem;margin-top:0.2rem;">Vedic / Tamil Lagna: <?= e($rasiA['sanskrit'] . ' · ' . $rasiA['tamil']) ?></div>
            <?php endif; ?>
            <?php if ($chart['midheaven']): ?>
              <div class="muted" style="font-size:0.8rem;margin-top:0.3rem;">
                Career Peak (MC): <?= e($chart['midheaven']['signGlyph'] . ' ' . $chart['midheaven']['sign'] . ' · ' . $chart['midheaven']['formattedDegree']) ?>
              </div>
            <?php endif; ?>
          <?php else: ?>
            <div class="muted" style="font-size:0.9rem;margin-top:0.2rem;">Unavailable without birth time</div>
          <?php endif; ?>
        </div>

        <div class="grid-2" style="gap:0.75rem;">
          <div style="padding:0.8rem;border-radius:0.75rem;background:#101729;border:1px solid rgba(184,165,255,0.12);">
            <div class="muted" style="font-size:0.72rem;">Chart Captain (Ruler)</div>
            <?php if ($chart['chartRuler']): ?>
              <div style="font-size:0.95rem;font-weight:600;margin-top:0.2rem;">
                <span class="text-gold"><?= e($chart['chartRuler']['glyph']) ?></span> <?= e($chart['chartRuler']['planet']) ?> in <?= e($chart['chartRuler']['sign']) ?>
              </div>
              <div class="muted" style="font-size:0.75rem;"><?= $chart['chartRuler']['house'] ? 'House ' . $chart['chartRuler']['house'] . ' · ' : '' ?><?= e($chart['chartRuler']['shortDegree']) ?></div>
            <?php else: ?>
              <div class="muted" style="font-size:0.8rem;margin-top:0.2rem;">Requires birth time</div>
            <?php endif; ?>
          </div>

          <div style="padding:0.8rem;border-radius:0.75rem;background:#101729;border:1px solid rgba(184,165,255,0.12);">
            <div class="muted" style="font-size:0.72rem;">☊ Growth Path · ☋ Past Life Node</div>
            <div style="font-size:0.95rem;font-weight:600;margin-top:0.2rem;">
              <span class="text-lavender">☊</span> <?= e($chart['northNode']['sign']) ?>
              <?= $chart['northNode']['house'] ? ' · H' . $chart['northNode']['house'] : '' ?>
            </div>
            <div class="muted" style="font-size:0.75rem;">
              ☋ Past Life Habit: <?= e($chart['southNode']['sign']) ?><?= $chart['southNode']['house'] ? ' · H' . $chart['southNode']['house'] : '' ?>
            </div>
            <?php if (!empty($chart['partOfFortune'])): ?>
              <div class="muted" style="font-size:0.72rem;margin-top:0.15rem;">⊕ Fortune: <?= e($chart['partOfFortune']['sign']) ?><?= $chart['partOfFortune']['house'] ? ' · H' . $chart['partOfFortune']['house'] : '' ?></div>
            <?php endif; ?>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Visual Chart Analytics: Chart Shape, Chart Signature & Dominant Planets -->
  <div class="grid-2" style="margin-bottom:2rem;align-items:stretch;">
    <div class="card">
      <p class="text-gold" style="font-size:0.75rem;font-weight:600;margin-bottom:0.25rem;">
        Chart Pattern: <?= e($chart['chartShape']['name']) ?> · <?= (int)$chart['chartShape']['spanDeg'] ?>° Span
      </p>
      <h2 style="font-size:1.55rem;margin-bottom:0.45rem;"><?= e($chart['chartShape']['headline']) ?></h2>
      <p class="muted" style="font-size:0.88rem;line-height:1.65;margin-bottom:1rem;"><?= e($chart['chartShape']['description']) ?></p>
      <div style="padding:0.9rem;border-radius:0.75rem;background:#101729;border:1px solid rgba(217,183,110,0.28);margin-bottom:0.85rem;">
        <div class="text-gold" style="font-size:0.72rem;font-weight:600;">Chart Signature (<?= e($chart['chartSignature']['element']) ?> + <?= e($chart['chartSignature']['modality']) ?>)</div>
        <div style="font-size:1.25rem;font-weight:600;margin-top:0.15rem;"><?= e($chart['chartSignature']['glyph'] . ' ' . $chart['chartSignature']['sign']) ?> Energy</div>
      </div>
      <div style="padding:0.9rem;border-radius:0.75rem;background:#101729;border:1px solid rgba(184,165,255,0.2);">
        <div class="text-lavender" style="font-size:0.72rem;font-weight:600;">Stellium Check (3+ Planets in One Sign or House)</div>
        <?php if (!empty($chart['stelliums'])): ?>
          <?php foreach ($chart['stelliums'] as $st): ?>
            <p style="font-size:0.84rem;margin-top:0.3rem;"><strong><?= e($st['label']) ?>:</strong> <span class="muted"><?= e($st['summary']) ?></span></p>
          <?php endforeach; ?>
        <?php else: ?>
          <p class="muted" style="font-size:0.82rem;margin-top:0.25rem;">No 3+ planet stellium appears in one sign or house; your energy spreads evenly across the wheel.</p>
        <?php endif; ?>
      </div>
    </div>

    <div class="card">
      <h2 style="font-size:1.55rem;margin-bottom:0.35rem;">Dominant Planetary Weights</h2>
      <p class="muted" style="font-size:0.78rem;margin-bottom:1rem;">Ranked by Luminaries, Angular Houses, Chart Rulership, Dignity &amp; Tight Aspects</p>
      <div style="display:flex;flex-direction:column;gap:0.65rem;">
        <?php
        $topFiveDom = array_slice($chart['dominantPlanets'], 0, 5);
        $maxDomPct = max(1, $topFiveDom[0]['pct'] ?? 25);
        foreach ($topFiveDom as $idx => $dom):
          $barW = max(12, (int)round(($dom['pct'] / $maxDomPct) * 100));
        ?>
          <div>
            <div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:0.2rem;">
              <span>
                <strong class="text-gold"><?= $idx + 1 ?>.</strong>
                <strong><?= e($dom['glyph'] . ' ' . $dom['planet']) ?></strong>
                <?php if (!empty($dom['reasons'])): ?>
                  <span class="muted" style="font-size:0.74rem;"> · <?= e(implode(', ', $dom['reasons'])) ?></span>
                <?php endif; ?>
              </span>
              <span class="font-mono-tabular text-lavender"><?= (int)$dom['pct'] ?>%</span>
            </div>
            <div style="height:6px;border-radius:99px;background:#0B1020;overflow:hidden;">
              <div style="height:100%;width:<?= $barW ?>%;background:<?= $idx === 0 ? 'var(--accent-gold, #D9B76E)' : 'var(--accent-lavender, #B8A5FF)' ?>;"></div>
            </div>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
  </div>

  <!-- PLAIN-ENGLISH TEXT BOX FOR NON-PROFESSIONALS -->
  <section class="card" style="margin-bottom:2rem;border-color:rgba(217,183,110,0.4);">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:1rem;margin-bottom:1rem;">
      <div>
        <p class="text-gold" style="font-size:0.75rem;font-weight:600;margin-bottom:0.25rem;">
          Easy-to-Read Plain-English Text Box (No Astrology Background Needed)
        </p>
        <h2 style="font-size:1.75rem;margin-bottom:0.3rem;">Your Birth Chart Explained in Everyday Language</h2>
        <p class="muted" style="font-size:0.88rem;margin:0;">
          New to astrology? Read this clear summary box or copy it to save for later—every symbol is translated into simple English.
        </p>
      </div>
      <div class="no-print" style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
        <button id="btn-plain-simple" type="button" class="btn-secondary" style="padding:0.45rem 0.85rem;font-size:0.78rem;">1-Minute Simple</button>
        <button id="btn-plain-detailed" type="button" class="btn-secondary" style="padding:0.45rem 0.85rem;font-size:0.78rem;border-color:#D9B76E;color:#D9B76E;">Detailed Walkthrough</button>
        <button id="btn-copy-plain" type="button" class="btn-primary" style="padding:0.48rem 0.95rem;font-size:0.78rem;">Copy Text</button>
      </div>
    </div>

    <label for="php-plain-summary-box" style="position:absolute;left:-9999px;">Plain-English Birth Chart Summary Text Box</label>
    <textarea id="php-plain-summary-box" class="form-textarea" rows="16" readonly style="line-height:1.7;font-size:0.9rem;resize:vertical;margin-bottom:1rem;"><?= e($plainDetailed) ?></textarea>
    <script id="plain-summary-simple" type="application/json"><?= json_encode($plainSimple, JSON_UNESCAPED_UNICODE) ?></script>
    <script id="plain-summary-detailed" type="application/json"><?= json_encode($plainDetailed, JSON_UNESCAPED_UNICODE) ?></script>

    <div class="grid-4" style="gap:0.75rem;">
      <div style="padding:0.85rem;border-radius:0.75rem;background:#101729;border:1px solid rgba(184,165,255,0.14);font-size:0.78rem;">
        <div class="text-gold" style="font-weight:600;margin-bottom:0.25rem;">Sun vs. Moon vs. Rising</div>
        <div class="muted"><strong>Sun</strong> = who you are inside. <strong>Moon</strong> = how you feel. <strong>Rising</strong> = your first impression.</div>
      </div>
      <div style="padding:0.85rem;border-radius:0.75rem;background:#101729;border:1px solid rgba(184,165,255,0.14);font-size:0.78rem;">
        <div class="text-lavender" style="font-weight:600;margin-bottom:0.25rem;">What are Houses (1–12)?</div>
        <div class="muted">Houses are 12 everyday areas of life—like home (4), love (7), and career (10)—showing where each planet shows up.</div>
      </div>
      <div style="padding:0.85rem;border-radius:0.75rem;background:#101729;border:1px solid rgba(184,165,255,0.14);font-size:0.78rem;">
        <div class="text-gold" style="font-weight:600;margin-bottom:0.25rem;">Comfort &amp; ℞ Motion</div>
        <div class="muted"><strong>Domicile/Exaltation</strong> = comfortable &amp; strong. <strong>℞ Retrograde</strong> = thoughtful, inward-focused energy.</div>
      </div>
      <div style="padding:0.85rem;border-radius:0.75rem;background:#101729;border:1px solid rgba(184,165,255,0.14);font-size:0.78rem;">
        <div class="text-lavender" style="font-weight:600;margin-bottom:0.25rem;">What are Aspects?</div>
        <div class="muted"><strong>Trine/Sextile</strong> = easy natural teamwork. <strong>Square/Opposition</strong> = healthy tension that pushes growth.</div>
      </div>
    </div>
  </section>

  <!-- Tab Navigation -->
  <div class="tabs-bar no-print" role="tablist">
    <button type="button" class="tab-btn active" data-tab-target="overview" role="tab" aria-selected="true">Overview &amp; Signature</button>
    <button type="button" class="tab-btn" data-tab-target="placements" role="tab" aria-selected="false">Placements &amp; Dignities</button>
    <button type="button" class="tab-btn" data-tab-target="interpretations" role="tab" aria-selected="false">Planets in Signs &amp; Houses</button>
    <button type="button" class="tab-btn" data-tab-target="houses" role="tab" aria-selected="false">12 Houses &amp; Rulers</button>
    <button type="button" class="tab-btn" data-tab-target="aspects" role="tab" aria-selected="false">Aspects &amp; Grid</button>
    <button type="button" class="tab-btn" data-tab-target="fullreport" role="tab" aria-selected="false">Complete Full Report</button>
  </div>

  <!-- TAB 1: Overview & Signature -->
  <section class="tab-panel active" data-tab-panel="overview">
    <div class="card" style="margin-bottom:1.5rem;">
      <p class="text-gold" style="font-size:0.75rem;margin-bottom:0.35rem;">Your Overall Temperament &amp; Chart Balance</p>
      <h2 style="font-size:1.85rem;margin-bottom:0.75rem;">Executive Chart Overview</h2>
      <p class="muted" style="font-size:0.95rem;line-height:1.75;"><?= e($synthesis['cosmicOverview']) ?></p>

      <div class="grid-4" style="margin-top:1.35rem;">
        <div style="padding:1rem;border-radius:0.75rem;background:#101729;border:1px solid rgba(184,165,255,0.14);">
          <div class="text-gold" style="font-size:0.75rem;font-weight:600;margin-bottom:0.45rem;">Elements (Mood &amp; Style)</div>
          <?php foreach ($chart['elementsCount'] as $el => $cnt): ?>
            <div style="display:flex;justify-content:space-between;font-size:0.84rem;margin-bottom:0.2rem;">
              <span class="muted"><?= e($el) ?></span>
              <span class="font-mono-tabular"><?= (int)$cnt ?>/10</span>
            </div>
          <?php endforeach; ?>
        </div>

        <div style="padding:1rem;border-radius:0.75rem;background:#101729;border:1px solid rgba(184,165,255,0.14);">
          <div class="text-lavender" style="font-size:0.75rem;font-weight:600;margin-bottom:0.45rem;">Modalities (How You Act)</div>
          <?php foreach ($chart['modalitiesCount'] as $mod => $cnt): ?>
            <div style="display:flex;justify-content:space-between;font-size:0.84rem;margin-bottom:0.2rem;">
              <span class="muted"><?= $mod === 'Cardinal' ? 'Starter (Cardinal)' : ($mod === 'Fixed' ? 'Steady (Fixed)' : 'Flexible (Mutable)') ?></span>
              <span class="font-mono-tabular"><?= (int)$cnt ?>/10</span>
            </div>
          <?php endforeach; ?>
        </div>

        <div style="padding:1rem;border-radius:0.75rem;background:#101729;border:1px solid rgba(184,165,255,0.14);">
          <div class="text-gold" style="font-size:0.75rem;font-weight:600;margin-bottom:0.45rem;">Style &amp; Life Focus</div>
          <div style="display:flex;justify-content:space-between;font-size:0.84rem;margin-bottom:0.2rem;">
            <span class="muted">Active (Fire/Air)</span>
            <span class="font-mono-tabular"><?= (int)$chart['polaritiesCount']['Yang'] ?></span>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:0.84rem;margin-bottom:0.45rem;">
            <span class="muted">Reflective (Earth/Water)</span>
            <span class="font-mono-tabular"><?= (int)$chart['polaritiesCount']['Yin'] ?></span>
          </div>
          <?php if (!empty($chart['houseTypesCount'])): ?>
            <div class="muted font-mono-tabular" style="font-size:0.75rem;border-top:1px solid rgba(184,165,255,0.12);padding-top:0.35rem;">
              Act <?= (int)$chart['houseTypesCount']['Angular'] ?> · Stab <?= (int)$chart['houseTypesCount']['Succedent'] ?> · Learn <?= (int)$chart['houseTypesCount']['Cadent'] ?>
            </div>
          <?php endif; ?>
        </div>

        <div style="padding:1rem;border-radius:0.75rem;background:#101729;border:1px solid rgba(184,165,255,0.14);">
          <div class="text-lavender" style="font-size:0.75rem;font-weight:600;margin-bottom:0.45rem;">Chart Balance</div>
          <?php if (!empty($chart['hemispheresCount'])): ?>
            <div style="display:flex;justify-content:space-between;font-size:0.84rem;margin-bottom:0.15rem;"><span class="muted">Self-Driven (East)</span><span class="font-mono-tabular"><?= (int)$chart['hemispheresCount']['Eastern'] ?></span></div>
            <div style="display:flex;justify-content:space-between;font-size:0.84rem;margin-bottom:0.15rem;"><span class="muted">Teamwork (West)</span><span class="font-mono-tabular"><?= (int)$chart['hemispheresCount']['Western'] ?></span></div>
            <div style="display:flex;justify-content:space-between;font-size:0.84rem;margin-bottom:0.15rem;"><span class="muted">Home/Private (North)</span><span class="font-mono-tabular"><?= (int)$chart['hemispheresCount']['Northern'] ?></span></div>
            <div style="display:flex;justify-content:space-between;font-size:0.84rem;"><span class="muted">Career/Public (South)</span><span class="font-mono-tabular"><?= (int)$chart['hemispheresCount']['Southern'] ?></span></div>
          <?php else: ?>
            <p class="muted" style="font-size:0.8rem;">Requires birth time to map life-area balance.</p>
          <?php endif; ?>
        </div>
      </div>

      <?php if ($hemisphereText): ?>
        <p class="muted" style="font-size:0.88rem;margin-top:1rem;"><?= e($hemisphereText) ?></p>
      <?php endif; ?>
    </div>

    <div class="grid-2" style="margin-bottom:1.5rem;">
      <article class="card">
        <h3 class="text-gold" style="font-size:1.45rem;margin-bottom:0.5rem;">Big Three: Sun, Moon &amp; Rising</h3>
        <p class="muted" style="font-size:0.9rem;margin-bottom:0.75rem;"><?= e($synthesis['corePersonality']) ?></p>
        <?php if (!empty($chart['ascendant'])): ?>
          <p class="muted" style="font-size:0.88rem;border-top:1px solid rgba(184,165,255,0.12);padding-top:0.75rem;">
            <strong style="color:#F5F3FF;">Rising Sign:</strong> <?= e(interpret_rising_sign($chart['ascendant']['sign'])) ?>
          </p>
        <?php endif; ?>
        <?php if ($chartRulerText): ?>
          <p class="muted" style="font-size:0.88rem;margin-top:0.65rem;">
            <strong style="color:#F5F3FF;">Chart Captain:</strong> <?= e($chartRulerText) ?>
          </p>
        <?php endif; ?>
      </article>

      <article class="card">
        <h3 class="text-lavender" style="font-size:1.45rem;margin-bottom:0.5rem;">Moon Phase, Growth Path &amp; Fortune</h3>
        <p class="muted" style="font-size:0.9rem;margin-bottom:0.75rem;"><?= e($lunarPhaseText) ?></p>
        <p class="muted" style="font-size:0.88rem;margin-bottom:0.65rem;">
          <strong style="color:#F5F3FF;">Growth Path (☊ <?= e($chart['northNode']['sign']) ?> / ☋ <?= e($chart['southNode']['sign']) ?>):</strong> <?= e($nodesText) ?>
        </p>
        <?php if ($pofText): ?>
          <p class="muted" style="font-size:0.88rem;">
            <strong style="color:#F5F3FF;">Natural Flow (⊕ <?= e($chart['partOfFortune']['sign']) ?>):</strong> <?= e($pofText) ?>
          </p>
        <?php endif; ?>
      </article>
    </div>

    <div class="grid-2">
      <article class="card">
        <h3 class="text-gold" style="font-size:1.4rem;margin-bottom:0.65rem;">Your Natural Strengths</h3>
        <ul class="muted" style="font-size:0.9rem;padding-left:1.2rem;margin:0;display:flex;flex-direction:column;gap:0.45rem;">
          <?php foreach ($synthesis['strengths'] as $st): ?>
            <li><?= e($st) ?></li>
          <?php endforeach; ?>
        </ul>
      </article>
      <article class="card">
        <h3 class="text-lavender" style="font-size:1.4rem;margin-bottom:0.65rem;">Key Growth Reminders</h3>
        <ul class="muted" style="font-size:0.9rem;padding-left:1.2rem;margin:0;display:flex;flex-direction:column;gap:0.45rem;">
          <?php foreach ($synthesis['challenges'] as $ch): ?>
            <li><?= e($ch) ?></li>
          <?php endforeach; ?>
        </ul>
      </article>
    </div>
  </section>

  <!-- TAB 2: Placements & Dignities -->
  <section class="tab-panel" data-tab-panel="placements">
    <div class="card" style="margin-bottom:1.5rem;">
      <h2 style="font-size:1.75rem;margin-bottom:0.25rem;">Planetary Placements &amp; Comfort Level</h2>
      <p class="muted" style="font-size:0.82rem;margin-bottom:1rem;">Exact positions translated with plain-English comfort ratings (Dignity) and motion status.</p>
      <div style="overflow-x:auto;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Planet</th>
              <th>Zodiac Sign</th>
              <th>Degree</th>
              <th>Sub-Tone (Decan)</th>
              <th>Comfort Level</th>
              <th>Life Area (House)</th>
              <th>Motion</th>
            </tr>
          </thead>
          <tbody>
            <?php foreach ($chart['planets'] as $p): ?>
              <?php $hMeta = $p['house'] ? get_house_meta((int)$p['house']) : null; ?>
              <tr>
                <td><span class="text-gold"><?= e($p['glyph']) ?></span> <?= e($p['planet']) ?></td>
                <td><?= e($p['signGlyph'] . ' ' . $p['sign']) ?></td>
                <td class="font-mono-tabular text-gold"><?= e($p['formattedDegree']) ?></td>
                <td class="muted" style="font-size:0.8rem;">Decan <?= (int)$p['decan'] ?> (<?= e($p['decanRuler']) ?>)</td>
                <td class="<?= $p['dignity'] === 'Domicile' || $p['dignity'] === 'Exaltation' ? 'text-gold' : ($p['dignity'] === 'Peregrine' ? 'muted' : 'text-lavender') ?>" style="font-size:0.8rem;">
                  <?= e(get_dignity_plain_label((string)$p['dignity'])) ?>
                </td>
                <td class="muted" style="font-size:0.8rem;"><?= $hMeta ? 'House ' . (int)$p['house'] . ' · ' . e($hMeta['plainTitle']) : '—' ?></td>
                <td class="font-mono-tabular muted" style="font-size:0.8rem;">
                  <?= $p['isRetrograde'] ? '<span class="text-lavender">℞ Retrograde</span> (' . number_format((float)$p['speedDegPerDay'], 2) . '°/d)' : 'Direct (' . number_format((float)$p['speedDegPerDay'], 2) . '°/d)' ?>
                </td>
              </tr>
            <?php endforeach; ?>
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <h3 style="font-size:1.5rem;margin-bottom:0.85rem;">Chart Angles, Growth Nodes &amp; Special Points</h3>
      <div style="overflow-x:auto;">
        <table class="data-table">
          <thead>
            <tr><th>Point</th><th>Sign</th><th>Position</th><th>House</th><th>What It Means</th></tr>
          </thead>
          <tbody>
            <?php if ($chart['ascendant']): ?>
              <tr>
                <td><span class="text-gold">ASC</span> Ascendant (Rising)</td>
                <td><?= e($chart['ascendant']['signGlyph'] . ' ' . $chart['ascendant']['sign']) ?></td>
                <td class="font-mono-tabular text-gold"><?= e($chart['ascendant']['formattedDegree']) ?></td>
                <td class="muted">1st Cusp</td>
                <td class="muted">First impressions, outer style, and demeanor</td>
              </tr>
              <tr>
                <td><span class="text-lavender">DSC</span> Descendant</td>
                <td><?= e($chart['descendant']['signGlyph'] . ' ' . $chart['descendant']['sign']) ?></td>
                <td class="font-mono-tabular text-gold"><?= e($chart['descendant']['formattedDegree']) ?></td>
                <td class="muted">7th Cusp</td>
                <td class="muted">Qualities you attract in close partners</td>
              </tr>
              <tr>
                <td><span class="text-gold">MC</span> Midheaven</td>
                <td><?= e($chart['midheaven']['signGlyph'] . ' ' . $chart['midheaven']['sign']) ?></td>
                <td class="font-mono-tabular text-gold"><?= e($chart['midheaven']['formattedDegree']) ?></td>
                <td class="muted">10th Cusp</td>
                <td class="muted">Career direction and public reputation</td>
              </tr>
              <tr>
                <td><span class="text-lavender">IC</span> Imum Coeli</td>
                <td><?= e($chart['imumCoeli']['signGlyph'] . ' ' . $chart['imumCoeli']['sign']) ?></td>
                <td class="font-mono-tabular text-gold"><?= e($chart['imumCoeli']['formattedDegree']) ?></td>
                <td class="muted">4th Cusp</td>
                <td class="muted">Home life, family roots, and private peace</td>
              </tr>
            <?php endif; ?>
            <tr>
              <td><span class="text-gold">☊</span> North Node</td>
              <td><?= e($chart['northNode']['signGlyph'] . ' ' . $chart['northNode']['sign']) ?></td>
              <td class="font-mono-tabular text-gold"><?= e($chart['northNode']['formattedDegree']) ?></td>
              <td class="muted"><?= $chart['northNode']['house'] ? 'House ' . (int)$chart['northNode']['house'] : '—' ?></td>
              <td class="muted">Life growth direction &amp; new skills to embrace</td>
            </tr>
            <tr>
              <td><span class="text-lavender">☋</span> South Node</td>
              <td><?= e($chart['southNode']['signGlyph'] . ' ' . $chart['southNode']['sign']) ?></td>
              <td class="font-mono-tabular text-gold"><?= e($chart['southNode']['formattedDegree']) ?></td>
              <td class="muted"><?= $chart['southNode']['house'] ? 'House ' . (int)$chart['southNode']['house'] : '—' ?></td>
              <td class="muted">Natural comfort habits you already know well</td>
            </tr>
            <?php if (!empty($chart['partOfFortune'])): ?>
              <tr>
                <td><span class="text-gold">⊕</span> Part of Fortune</td>
                <td><?= e($chart['partOfFortune']['signGlyph'] . ' ' . $chart['partOfFortune']['sign']) ?></td>
                <td class="font-mono-tabular text-gold"><?= e($chart['partOfFortune']['formattedDegree']) ?></td>
                <td class="muted"><?= $chart['partOfFortune']['house'] ? 'House ' . (int)$chart['partOfFortune']['house'] : '—' ?></td>
                <td class="muted">Where effort turns smoothly into good fortune</td>
              </tr>
            <?php endif; ?>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <!-- TAB 3: Planets in Signs & Houses -->
  <section class="tab-panel" data-tab-panel="interpretations">
    <div class="grid-2">
      <?php foreach ($chart['planets'] as $p): ?>
        <?php $detail = interpret_planet_detailed($p); ?>
        <article class="card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;margin-bottom:0.55rem;">
            <div>
              <p class="text-gold" style="font-size:0.73rem;margin:0 0 0.2rem;"><?= e($detail['role']) ?></p>
              <h3 style="font-size:1.48rem;margin:0;">
                <?= e($p['glyph'] . ' ' . $p['planet'] . ' in ' . $p['sign']) ?>
                <?= $p['house'] ? '<span class="text-lavender" style="font-size:1rem;"> · House ' . (int)$p['house'] . '</span>' : '' ?>
              </h3>
              <p class="muted" style="font-size:0.76rem;margin:0.2rem 0 0;"><?= e($detail['plainSubtitle']) ?></p>
            </div>
            <span class="font-mono-tabular muted" style="font-size:0.78rem;white-space:nowrap;">
              <?= e($p['shortDegree']) ?><?= $p['isRetrograde'] ? ' ℞' : '' ?>
            </span>
          </div>
          <p class="muted" style="font-size:0.9rem;line-height:1.68;"><?= e($detail['text']) ?></p>
          <div style="margin-top:0.7rem;padding:0.75rem;border-radius:0.65rem;background:#101729;border:1px solid rgba(184,165,255,0.12);font-size:0.82rem;">
            <p style="margin:0 0 0.35rem;color:#F5F3FF;"><strong class="text-gold">In Everyday Life:</strong> <?= e($detail['everydayExample']) ?></p>
            <p class="muted" style="margin:0;"><strong class="text-lavender">Practical Tip:</strong> <?= e($detail['helpfulTip']) ?></p>
          </div>
          <?php if ($detail['houseContext']): ?>
            <p class="muted" style="font-size:0.85rem;line-height:1.65;margin-top:0.65rem;padding-top:0.65rem;border-top:1px solid rgba(184,165,255,0.12);">
              <?= e($detail['houseContext']) ?>
            </p>
          <?php endif; ?>
          <p class="muted" style="font-size:0.8rem;margin-top:0.55rem;"><?= e($detail['decanNote']) ?></p>
          <?php if ($detail['dignityNote']): ?>
            <p class="text-gold" style="font-size:0.8rem;margin-top:0.4rem;"><?= e($detail['dignityNote']) ?></p>
          <?php endif; ?>
          <?php if ($detail['retrogradeNote']): ?>
            <p class="text-lavender" style="font-size:0.8rem;margin-top:0.4rem;"><?= e($detail['retrogradeNote']) ?></p>
          <?php endif; ?>
        </article>
      <?php endforeach; ?>
    </div>
  </section>

  <!-- TAB 4: 12 Houses & Rulers -->
  <section class="tab-panel" data-tab-panel="houses">
    <?php if (empty($chart['houses'])): ?>
      <div class="card"><p class="muted">Life-area houses, guiding planets, and house placements require an exact birth time.</p></div>
    <?php else: ?>
      <div class="grid-3">
        <?php foreach ($chart['houses'] as $h): ?>
          <?php $hMeta = get_house_meta((int)$h['house']); ?>
          <article class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.3rem;">
              <span class="text-gold" style="font-size:0.75rem;font-weight:600;">House <?= (int)$h['house'] ?> &middot; <?= e($h['signGlyph'] . ' ' . $h['sign']) ?></span>
              <span class="font-mono-tabular muted" style="font-size:0.76rem;"><?= e($h['formattedDegree']) ?></span>
            </div>
            <h3 style="font-size:1.35rem;margin-bottom:0.2rem;"><?= e($hMeta['plainTitle']) ?></h3>
            <p class="text-lavender" style="font-size:0.76rem;margin:0 0 0.5rem;">
              Managing Planet: <?= e($h['ruler']) ?> in <?= e($h['rulerSign']) ?><?= !empty($h['rulerHouse']) ? ' (House ' . (int)$h['rulerHouse'] . ')' : '' ?>
              &middot; Inside: <?= !empty($h['planets']) ? e(implode(', ', $h['planets'])) : 'Empty' ?>
            </p>
            <p class="muted" style="font-size:0.84rem;line-height:1.6;"><?= e(interpret_house_detailed($h)) ?></p>
          </article>
        <?php endforeach; ?>
      </div>
    <?php endif; ?>
  </section>

  <!-- TAB 5: Aspects & Aspect Grid -->
  <section class="tab-panel" data-tab-panel="aspects">
    <div class="card" style="margin-bottom:1.5rem;">
      <h2 style="font-size:1.75rem;margin-bottom:0.35rem;">How Your Planets Interact (Aspects)</h2>
      <p class="muted" style="font-size:0.82rem;margin-bottom:1rem;">
        Aspects show how different parts of your personality communicate: <strong>☌ Conjunction</strong> (blended),
        <strong>△ Trine / ⚹ Sextile</strong> (natural teamwork), and <strong>□ Square / ☍ Opposition</strong> (growth tension).
      </p>
      <div style="overflow-x:auto;">
        <table class="data-table">
          <thead>
            <tr><th>Connection</th><th>How They Interact</th><th>Orb</th><th>Plain-English Meaning</th></tr>
          </thead>
          <tbody>
            <?php foreach ($chart['aspects'] as $asp): ?>
              <tr>
                <td style="white-space:nowrap;"><?= e($asp['planetA'] . ' ' . $asp['glyph'] . ' ' . $asp['planetB']) ?></td>
                <td class="<?= ($asp['nature'] ?? '') === 'Harmonious' ? 'text-gold' : 'text-lavender' ?>" style="white-space:nowrap;font-size:0.82rem;">
                  <?= e($asp['type']) ?> &middot; <?= e(get_aspect_plain_badge($asp['type'])) ?>
                </td>
                <td class="font-mono-tabular text-gold" style="white-space:nowrap;"><?= e($asp['formattedOrb']) ?></td>
                <td class="muted" style="font-size:0.84rem;"><?= e(describe_aspect_pair($asp)) ?></td>
              </tr>
            <?php endforeach; ?>
          </tbody>
        </table>
      </div>
    </div>

    <?php if (!empty($chart['angleAspects'])): ?>
      <div class="card" style="margin-bottom:1.5rem;">
        <h3 style="font-size:1.45rem;margin-bottom:0.85rem;">Planets Shaping First Impressions &amp; Career</h3>
        <div style="overflow-x:auto;">
          <table class="data-table">
            <thead><tr><th>Planet &amp; Angle</th><th>Interaction</th><th>Orb</th><th>Plain-English Meaning</th></tr></thead>
            <tbody>
              <?php foreach ($chart['angleAspects'] as $aa): ?>
                <tr>
                  <td style="white-space:nowrap;"><?= e($aa['planet'] . ' ' . $aa['glyph'] . ' ' . $aa['angleName']) ?></td>
                  <td class="text-lavender" style="white-space:nowrap;font-size:0.82rem;"><?= e($aa['type']) ?> &middot; <?= e(get_aspect_plain_badge($aa['type'])) ?></td>
                  <td class="font-mono-tabular text-gold" style="white-space:nowrap;"><?= e($aa['formattedOrb']) ?></td>
                  <td class="muted" style="font-size:0.84rem;"><?= e(describe_angle_aspect($aa)) ?></td>
                </tr>
              <?php endforeach; ?>
            </tbody>
          </table>
        </div>
      </div>
    <?php endif; ?>

    <div class="card">
      <h3 style="font-size:1.45rem;margin-bottom:0.85rem;">Aspect Grid Matrix</h3>
      <div style="overflow-x:auto;">
        <table class="data-table font-mono-tabular" style="font-size:0.78rem;">
          <thead>
            <tr>
              <th></th>
              <?php foreach ($chart['planets'] as $colP): ?>
                <th style="text-align:center;" title="<?= e($colP['planet']) ?>"><?= e($colP['glyph']) ?></th>
              <?php endforeach; ?>
            </tr>
          </thead>
          <tbody>
            <?php foreach ($chart['planets'] as $rIdx => $rowP): ?>
              <tr>
                <th style="white-space:nowrap;"><?= e($rowP['glyph'] . ' ' . $rowP['planet']) ?></th>
                <?php foreach ($chart['planets'] as $cIdx => $colP): ?>
                  <?php if ($cIdx > $rIdx): ?>
                    <td></td>
                  <?php elseif ($cIdx === $rIdx): ?>
                    <td style="text-align:center;background:#101729;" class="muted"><?= e($rowP['glyph']) ?></td>
                  <?php else: ?>
                    <?php $cellAsp = $lookupAspect[$rowP['planet'] . '|' . $colP['planet']] ?? null; ?>
                    <td style="text-align:center;" class="<?= $cellAsp ? (($cellAsp['nature'] ?? '') === 'Harmonious' ? 'text-gold' : 'text-lavender') : 'muted' ?>">
                      <?= $cellAsp ? e($cellAsp['glyph']) : '·' ?>
                    </td>
                  <?php endif; ?>
                <?php endforeach; ?>
              </tr>
            <?php endforeach; ?>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <!-- TAB 6: Complete Full Report -->
  <section class="tab-panel" data-tab-panel="fullreport">
    <div class="card" style="margin-bottom:1.5rem;">
      <p class="text-gold" style="font-size:0.75rem;margin-bottom:0.3rem;">Complete Astrological Consultation Dossier</p>
      <h2 style="font-size:2rem;margin-bottom:1rem;">Full Natal Chart Narrative</h2>
      <div style="display:flex;flex-direction:column;gap:1.25rem;">
        <div>
          <h3 class="text-gold" style="font-size:1.35rem;margin-bottom:0.35rem;">1. Overall Temperament &amp; Balance</h3>
          <p class="muted" style="font-size:0.92rem;line-height:1.75;"><?= e($synthesis['cosmicOverview']) ?></p>
        </div>
        <div>
          <h3 class="text-gold" style="font-size:1.35rem;margin-bottom:0.35rem;">2. Core Identity &amp; Big Three</h3>
          <p class="muted" style="font-size:0.92rem;line-height:1.75;"><?= e($synthesis['corePersonality']) ?></p>
          <?php if ($chartRulerText): ?>
            <p class="muted" style="font-size:0.92rem;line-height:1.75;margin-top:0.5rem;"><?= e($chartRulerText) ?></p>
          <?php endif; ?>
        </div>
        <div>
          <h3 class="text-gold" style="font-size:1.35rem;margin-bottom:0.35rem;">3. Emotional World &amp; Inner Comfort</h3>
          <p class="muted" style="font-size:0.92rem;line-height:1.75;"><?= e($synthesis['emotionalPatterns']) ?></p>
          <p class="muted" style="font-size:0.92rem;line-height:1.75;margin-top:0.5rem;"><?= e($lunarPhaseText) ?></p>
        </div>
        <div>
          <h3 class="text-gold" style="font-size:1.35rem;margin-bottom:0.35rem;">4. Mind, Intellect &amp; Communication Style</h3>
          <p class="muted" style="font-size:0.92rem;line-height:1.75;"><?= e($synthesis['communicationStyle']) ?></p>
        </div>
        <div>
          <h3 class="text-gold" style="font-size:1.35rem;margin-bottom:0.35rem;">5. Love, Partnership &amp; Relationships</h3>
          <p class="muted" style="font-size:0.92rem;line-height:1.75;"><?= e($synthesis['loveAndRelationships']) ?></p>
        </div>
        <div>
          <h3 class="text-gold" style="font-size:1.35rem;margin-bottom:0.35rem;">6. Career, Ambition &amp; Long-Term Path</h3>
          <p class="muted" style="font-size:0.92rem;line-height:1.75;"><?= e($synthesis['careerAndAmbitions']) ?></p>
        </div>
        <div>
          <h3 class="text-gold" style="font-size:1.35rem;margin-bottom:0.35rem;">7. Growth Path, Lunar Nodes &amp; Fortune</h3>
          <p class="muted" style="font-size:0.92rem;line-height:1.75;"><?= e($synthesis['karmicAndNodes']) ?></p>
        </div>
        <div>
          <h3 class="text-gold" style="font-size:1.35rem;margin-bottom:0.35rem;">8. Long-Term Personal Growth Theme</h3>
          <p class="muted" style="font-size:0.92rem;line-height:1.75;"><?= e($synthesis['personalGrowthThemes']) ?></p>
        </div>
      </div>
    </div>

    <div class="card">
      <h3 style="font-size:1.55rem;margin-bottom:1rem;">9. Planet-by-Planet Everyday Takeaways</h3>
      <div style="display:flex;flex-direction:column;gap:0.9rem;">
        <?php foreach ($chart['planets'] as $p): ?>
          <?php $d = interpret_planet_detailed($p); ?>
          <div style="padding-bottom:0.85rem;border-bottom:1px solid rgba(184,165,255,0.1);">
            <div style="font-weight:600;margin-bottom:0.25rem;">
              <span class="text-gold"><?= e($p['glyph']) ?></span> <?= e($p['planet'] . ' in ' . $p['sign']) ?> (<?= e($p['shortDegree']) ?><?= $p['house'] ? ', House ' . (int)$p['house'] : '' ?>)
            </div>
            <p class="muted" style="font-size:0.86rem;margin:0 0 0.3rem;"><?= e($d['text']) ?><?= $d['houseContext'] ? ' ' . e($d['houseContext']) : '' ?></p>
            <p style="font-size:0.82rem;margin:0;color:#F5F3FF;"><strong class="text-gold">Everyday example:</strong> <?= e($d['everydayExample']) ?> <strong class="text-lavender">Tip:</strong> <?= e($d['helpfulTip']) ?></p>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
  </section>
</div>
<?php require __DIR__ . '/includes/footer.php'; ?>
