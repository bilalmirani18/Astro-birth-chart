<?php
declare(strict_types=1);

function astro_render_tool_form_fields(array $countries, string $prefix = '', array $values = [], string $idPrefix = 'tool'): void
{
    $nameAttr = fn(string $key): string => $prefix !== '' ? "{$prefix}[{$key}]" : $key;
    $idAttr = fn(string $key): string => "{$idPrefix}_{$key}";

    $valName = (string)($values['name'] ?? '');
    $valDate = (string)($values['birth_date'] ?? '');
    $valTime = (string)($values['birth_time'] ?? '');
    $valUnknown = !empty($values['unknown_time']);
    $valCity = (string)($values['birth_city'] ?? ($values['city'] ?? ''));
    $valCountry = (string)($values['birth_country'] ?? ($values['country'] ?? ''));
    $valTz = (string)($values['birth_timezone'] ?? ($values['timezone'] ?? ''));
    $valLat = (string)($values['birth_lat'] ?? ($values['lat'] ?? ''));
    $valLng = (string)($values['birth_lng'] ?? ($values['lng'] ?? ''));
    $valZodiac = (string)($values['zodiac_system'] ?? 'tropical');
    ?>
    <div class="js-city-form">
      <div class="grid-2" style="margin-bottom:0.9rem;">
        <div>
          <label for="<?= e($idAttr('name')) ?>" class="form-label">Name (optional)</label>
          <input id="<?= e($idAttr('name')) ?>" name="<?= e($nameAttr('name')) ?>" type="text" value="<?= e($valName) ?>" class="form-input" placeholder="e.g. Maya" />
        </div>
        <div>
          <label for="<?= e($idAttr('birth_date')) ?>" class="form-label">Date of Birth *</label>
          <input id="<?= e($idAttr('birth_date')) ?>" name="<?= e($nameAttr('birth_date')) ?>" type="date" required min="1800-01-01" max="<?= date('Y-m-d') ?>" value="<?= e($valDate) ?>" class="form-input" />
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:0.9rem;">
        <div>
          <label for="<?= e($idAttr('birth_time')) ?>" class="form-label">Birth Time (Local Time)</label>
          <input id="<?= e($idAttr('birth_time')) ?>" name="<?= e($nameAttr('birth_time')) ?>" type="time" value="<?= e($valTime) ?>" class="form-input js-birth-time" />
          <label style="display:inline-flex;align-items:center;gap:0.45rem;margin-top:0.45rem;font-size:0.8rem;cursor:pointer;">
            <input name="<?= e($nameAttr('unknown_time')) ?>" type="checkbox" value="1" class="js-unknown-time" <?= $valUnknown ? 'checked' : '' ?> />
            <span>I don’t know my birth time</span>
          </label>
        </div>
        <div class="autocomplete-wrap">
          <label for="<?= e($idAttr('birth_city')) ?>" class="form-label">Birth City *</label>
          <input id="<?= e($idAttr('birth_city')) ?>" name="<?= e($nameAttr('birth_city')) ?>" type="text" required autocomplete="off" value="<?= e($valCity) ?>" class="form-input js-city-input" placeholder="e.g. London, Karachi, New York" />
          <ul class="autocomplete-list js-city-list" style="display:none;"></ul>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:0.9rem;">
        <div>
          <label for="<?= e($idAttr('birth_country')) ?>" class="form-label">Country *</label>
          <select id="<?= e($idAttr('birth_country')) ?>" name="<?= e($nameAttr('birth_country')) ?>" required class="form-select js-country-select">
            <option value="">Select country…</option>
            <?php foreach ($countries as $country): ?>
              <option value="<?= e($country) ?>" <?= $valCountry === $country ? 'selected' : '' ?>><?= e($country) ?></option>
            <?php endforeach; ?>
          </select>
        </div>
        <div>
          <label for="<?= e($idAttr('birth_timezone')) ?>" class="form-label">Birth Time Zone *</label>
          <select id="<?= e($idAttr('birth_timezone')) ?>" name="<?= e($nameAttr('birth_timezone')) ?>" required class="form-select js-tz-select">
            <option value="">Auto-filled or select timezone…</option>
            <?php foreach (DateTimeZone::listIdentifiers() as $tz): ?>
              <option value="<?= e($tz) ?>" <?= $valTz === $tz ? 'selected' : '' ?>><?= e($tz) ?></option>
            <?php endforeach; ?>
          </select>
        </div>
      </div>

      <input type="hidden" name="<?= e($nameAttr('birth_lat')) ?>" value="<?= e($valLat) ?>" class="js-lat-input" />
      <input type="hidden" name="<?= e($nameAttr('birth_lng')) ?>" value="<?= e($valLng) ?>" class="js-lng-input" />
      <input type="hidden" name="<?= e($nameAttr('house_system')) ?>" value="placidus" />

      <?php if ($prefix === ''): ?>
        <div style="margin-bottom:1rem;">
          <label for="<?= e($idAttr('zodiac_system')) ?>" class="form-label">Zodiac System</label>
          <select id="<?= e($idAttr('zodiac_system')) ?>" name="<?= e($nameAttr('zodiac_system')) ?>" class="form-select">
            <option value="tropical" <?= $valZodiac === 'tropical' ? 'selected' : '' ?>>Tropical (Western Astrology)</option>
            <option value="sidereal" <?= $valZodiac === 'sidereal' ? 'selected' : '' ?>>Sidereal (Lahiri / Vedic / Tamil Rasi)</option>
          </select>
        </div>
      <?php else: ?>
        <input type="hidden" name="<?= e($nameAttr('zodiac_system')) ?>" value="<?= e($valZodiac) ?>" />
      <?php endif; ?>
    </div>
    <?php
}

function astro_render_related_tools(string $currentPath): void
{
    $tools = [
        ['/birth-chart-calculator', 'Full Birth Chart Calculator', 'Complete 10-planet wheel, 12 houses & aspects'],
        ['/moon-sign-calculator', 'Moon Sign Calculator', 'Lunar sign, Janma Rasi & Moon phase'],
        ['/rising-sign-calculator', 'Rising Sign Calculator', 'Ascendant, Midheaven & Chart Ruler'],
        ['/synastry-compatibility', 'Synastry Compatibility', 'Compare two birth charts side by side'],
        ['/stellium-calculator', 'Stellium Finder', 'Detect 3+ planet sign & house clusters'],
        ['/planetary-transits', 'Live Planetary Transits', 'Current sky degrees & retrogrades'],
    ];
    ?>
    <section class="card" style="margin-top:2.5rem;">
      <h2 style="font-size:1.65rem;margin-bottom:1rem;">Explore More Free Astrology Tools</h2>
      <div class="grid-3">
        <?php foreach ($tools as $t): if ($t[0] === $currentPath) continue; ?>
          <a href="<?= e($t[0]) ?>" class="card" style="display:block;padding:1rem;background:var(--bg-surface);">
            <strong style="display:block;font-size:0.95rem;color:var(--accent-gold);margin-bottom:0.25rem;"><?= e($t[1]) ?></strong>
            <span class="muted" style="font-size:0.8rem;"><?= e($t[2]) ?></span>
          </a>
        <?php endforeach; ?>
      </div>
    </section>
    <?php
}
