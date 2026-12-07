(function () {
  const container = document.getElementById('natal-wheel-root');
  const dataEl = document.getElementById('natal-chart-json');
  if (!container || !dataEl) return;

  let chart;
  try {
    chart = JSON.parse(dataEl.textContent || '{}');
  } catch (e) {
    return;
  }

  const SIGNS = [
    { name: 'Aries', glyph: '♈', element: 'Fire', polarity: 'Yang' },
    { name: 'Taurus', glyph: '♉', element: 'Earth', polarity: 'Yin' },
    { name: 'Gemini', glyph: '♊', element: 'Air', polarity: 'Yang' },
    { name: 'Cancer', glyph: '♋', element: 'Water', polarity: 'Yin' },
    { name: 'Leo', glyph: '♌', element: 'Fire', polarity: 'Yang' },
    { name: 'Virgo', glyph: '♍', element: 'Earth', polarity: 'Yin' },
    { name: 'Libra', glyph: '♎', element: 'Air', polarity: 'Yang' },
    { name: 'Scorpio', glyph: '♏', element: 'Water', polarity: 'Yin' },
    { name: 'Sagittarius', glyph: '♐', element: 'Fire', polarity: 'Yang' },
    { name: 'Capricorn', glyph: '♑', element: 'Earth', polarity: 'Yin' },
    { name: 'Aquarius', glyph: '♒', element: 'Air', polarity: 'Yang' },
    { name: 'Pisces', glyph: '♓', element: 'Water', polarity: 'Yin' }
  ];

  const WHEEL_THEMES = {
    observatory: {
      name: 'Midnight Observatory', isLight: false, bg: '#0B1020', ring: '#101729',
      altA: '#171F35', altB: '#101729', inner: '#0B1020', ink: '#F5F3FF', muted: '#A5ADC4',
      gold: '#D9B76E', lav: '#B8A5FF', nodeBg: '#171F35', harm: '#B8A5FF', dyn: '#F472B6', conj: '#D9B76E', hoverInk: '#0B1020'
    },
    parchment: {
      name: 'Editorial Parchment', isLight: true, bg: '#FFFDF8', ring: '#F6F1E6',
      altA: '#F5EFE2', altB: '#EFE7D6', inner: '#FFFDF8', ink: '#182033', muted: '#4C5670',
      gold: '#9A6B1A', lav: '#58459B', nodeBg: '#FFFDF8', harm: '#4338CA', dyn: '#BE185D', conj: '#B45309', hoverInk: '#FFFDF8'
    },
    obsidian: {
      name: 'Obsidian & Brass', isLight: false, bg: '#06070B', ring: '#0E1118',
      altA: '#151924', altB: '#0D1017', inner: '#06070B', ink: '#F4F6FB', muted: '#94A3B8',
      gold: '#E5C57B', lav: '#38BDF8', nodeBg: '#111520', harm: '#38BDF8', dyn: '#FB7185', conj: '#E5C57B', hoverInk: '#06070B'
    },
    indigo: {
      name: 'Royal Indigo', isLight: false, bg: '#101228', ring: '#171A38',
      altA: '#1E2247', altB: '#141733', inner: '#0D0F23', ink: '#F5F3FF', muted: '#B4B8D8',
      gold: '#FBBF24', lav: '#C4B5FD', nodeBg: '#1C2042', harm: '#60A5FA', dyn: '#F472B6', conj: '#FBBF24', hoverInk: '#101228'
    },
    sage: {
      name: 'Astral Forest', isLight: false, bg: '#091413', ring: '#10201E',
      altA: '#162C28', altB: '#0E1C1A', inner: '#091413', ink: '#F1F8F5', muted: '#99B7AE',
      gold: '#D9B76E', lav: '#7ED4B8', nodeBg: '#132623', harm: '#7ED4B8', dyn: '#F59E0B', conj: '#D9B76E', hoverInk: '#091413'
    },
    blueprint: {
      name: 'Clean Blueprint', isLight: true, bg: '#F8FAFC', ring: '#F1F5F9',
      altA: '#E2E8F0', altB: '#F1F5F9', inner: '#FFFFFF', ink: '#0F172A', muted: '#475569',
      gold: '#1D4ED8', lav: '#0284C7', nodeBg: '#FFFFFF', harm: '#0284C7', dyn: '#DC2626', conj: '#1D4ED8', hoverInk: '#FFFFFF'
    }
  };

  const EL_FILL = { Fire: '#E07A5F', Earth: '#52B788', Air: '#8E9AAF', Water: '#56CFE1' };
  const EL_STROKE_DARK = { Fire: '#F4A261', Earth: '#6EE7B7', Air: '#B8A5FF', Water: '#67E8F9' };
  const EL_STROKE_LIGHT = { Fire: '#C2410C', Earth: '#047857', Air: '#4338CA', Water: '#0369A1' };

  let wheelTheme = 'observatory';
  let wheelMode = 'standard';
  let ringStyle = 'elements';
  let orientation = 'ascendant';
  let showExtra = true;
  let showDegrees = true;
  let aspectFilter = 'all';
  let hoveredPlanetName = null;

  try {
    const savedT = localStorage.getItem('astrobirthchart_wheel_theme');
    if (savedT && WHEEL_THEMES[savedT]) wheelTheme = savedT;
    const savedM = localStorage.getItem('astrobirthchart_wheel_mode');
    if (savedM && ['standard', 'detailed', 'minimal', 'aspects'].includes(savedM)) wheelMode = savedM;
  } catch (e) {}

  const size = 660;
  const cx = 330;
  const cy = 330;
  const outerR = 286;
  const signInnerR = 240;

  function normDeg(d) { return ((d % 360) + 360) % 360; }

  const NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, text) {
    const node = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (attrs[k] !== undefined && attrs[k] !== '') node.setAttribute(k, String(attrs[k]));
    });
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // Spread overlapping planet glyphs cleanly
  const placedPlanets = (Array.isArray(chart.planets) ? chart.planets : [])
    .slice()
    .sort((a, b) => a.longitude - b.longitude)
    .map((p) => ({ pos: p, trueLon: p.longitude, displayLon: p.longitude }));

  for (let pass = 0; pass < 7; pass++) {
    for (let i = 0; i < placedPlanets.length; i++) {
      const next = (i + 1) % placedPlanets.length;
      const diff = normDeg(placedPlanets[next].displayLon - placedPlanets[i].displayLon);
      if (diff < 9.2 && diff > 0) {
        const push = (9.2 - diff) / 2;
        placedPlanets[i].displayLon = normDeg(placedPlanets[i].displayLon - push);
        placedPlanets[next].displayLon = normDeg(placedPlanets[next].displayLon + push);
      }
    }
  }

  const toolbar = document.createElement('div');
  toolbar.className = 'no-print';
  toolbar.style.cssText = 'display:flex;flex-direction:column;gap:0.55rem;margin-bottom:0.85rem;';

  const row1 = document.createElement('div');
  row1.style.cssText = 'display:flex;flex-wrap:wrap;gap:0.5rem;justify-content:space-between;align-items:center;';

  const row2 = document.createElement('div');
  row2.style.cssText = 'display:flex;flex-wrap:wrap;gap:0.45rem;justify-content:space-between;align-items:center;';

  const btnStyle = 'padding:0.38rem 0.68rem;border-radius:0.45rem;border:1px solid rgba(184,165,255,0.25);background:#101729;color:#F5F3FF;font-size:0.74rem;cursor:pointer;white-space:nowrap;';

  // Modes Bar
  const modeWrap = document.createElement('div');
  modeWrap.style.cssText = 'display:inline-flex;flex-wrap:wrap;gap:0.25rem;padding:0.2rem;border-radius:0.5rem;background:#101729;border:1px solid rgba(184,165,255,0.18);';
  [
    ['standard', 'Standard'],
    ['detailed', 'Astrolabe Pro'],
    ['minimal', 'Minimal'],
    ['aspects', 'Aspect Web']
  ].forEach(function ([key, label]) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.dataset.mode = key;
    b.style.cssText = 'padding:0.3rem 0.62rem;border-radius:0.38rem;border:none;font-size:0.74rem;cursor:pointer;font-weight:600;';
    b.onclick = function () {
      wheelMode = key;
      try { localStorage.setItem('astrobirthchart_wheel_mode', key); } catch (e) {}
      syncModeButtons();
      renderWheel();
    };
    modeWrap.appendChild(b);
  });

  function syncModeButtons() {
    Array.from(modeWrap.children).forEach(function (btn) {
      const active = btn.dataset.mode === wheelMode;
      btn.style.background = active ? '#D9B76E' : 'transparent';
      btn.style.color = active ? '#0B1020' : '#A5ADC4';
    });
  }
  syncModeButtons();

  // Wheel Theme Dropdown
  const themeSelect = document.createElement('select');
  themeSelect.setAttribute('aria-label', 'Natal Wheel Theme');
  themeSelect.style.cssText = btnStyle + 'padding-right:1.4rem;';
  Object.keys(WHEEL_THEMES).forEach(function (k) {
    const opt = document.createElement('option');
    opt.value = k;
    opt.textContent = 'Wheel: ' + WHEEL_THEMES[k].name;
    if (k === wheelTheme) opt.selected = true;
    themeSelect.appendChild(opt);
  });
  themeSelect.onchange = function () {
    wheelTheme = themeSelect.value || 'observatory';
    try { localStorage.setItem('astrobirthchart_wheel_theme', wheelTheme); } catch (e) {}
    renderWheel();
  };

  row1.appendChild(modeWrap);
  row1.appendChild(themeSelect);

  // Layer & Orientation Toggles
  const layerWrap = document.createElement('div');
  layerWrap.style.cssText = 'display:flex;flex-wrap:wrap;gap:0.35rem;';

  const btnRing = document.createElement('button');
  btnRing.type = 'button';
  btnRing.style.cssText = btnStyle;
  btnRing.textContent = 'Ring: Elements';
  btnRing.onclick = function () {
    ringStyle = ringStyle === 'elements' ? 'polarity' : (ringStyle === 'polarity' ? 'classic' : 'elements');
    btnRing.textContent = ringStyle === 'elements' ? 'Ring: Elements' : (ringStyle === 'polarity' ? 'Ring: Yin/Yang' : 'Ring: Classic');
    renderWheel();
  };
  layerWrap.appendChild(btnRing);

  if (chart.ascendant) {
    const btnAnchor = document.createElement('button');
    btnAnchor.type = 'button';
    btnAnchor.style.cssText = btnStyle;
    btnAnchor.textContent = 'Anchor: ASC';
    btnAnchor.onclick = function () {
      orientation = orientation === 'ascendant' ? 'aries' : 'ascendant';
      btnAnchor.textContent = orientation === 'ascendant' ? 'Anchor: ASC' : 'Anchor: 0° Aries';
      renderWheel();
    };
    layerWrap.appendChild(btnAnchor);
  }

  const btnDeg = document.createElement('button');
  btnDeg.type = 'button';
  btnDeg.style.cssText = btnStyle;
  btnDeg.textContent = 'Degrees On';
  btnDeg.onclick = function () {
    showDegrees = !showDegrees;
    btnDeg.textContent = showDegrees ? 'Degrees On' : 'Degrees Off';
    renderWheel();
  };
  layerWrap.appendChild(btnDeg);

  const btnExtra = document.createElement('button');
  btnExtra.type = 'button';
  btnExtra.style.cssText = btnStyle;
  btnExtra.textContent = 'Nodes & ⊕ On';
  btnExtra.onclick = function () {
    showExtra = !showExtra;
    btnExtra.textContent = showExtra ? 'Nodes & ⊕ On' : 'Nodes & ⊕ Off';
    renderWheel();
  };
  layerWrap.appendChild(btnExtra);

  // Aspect Filter Buttons
  const filterWrap = document.createElement('div');
  filterWrap.style.cssText = 'display:flex;flex-wrap:wrap;gap:0.3rem;';
  [
    ['all', 'All Aspects'],
    ['harmonious', 'Harmonious △⚹'],
    ['dynamic', 'Dynamic □☍'],
    ['conjunction', 'Conjunctions ☌']
  ].forEach(function ([key, label]) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.style.cssText = btnStyle;
    b.dataset.filter = key;
    b.onclick = function () {
      aspectFilter = key;
      Array.from(filterWrap.children).forEach(function (child) {
        child.style.background = child.dataset.filter === aspectFilter ? '#D9B76E' : '#101729';
        child.style.color = child.dataset.filter === aspectFilter ? '#0B1020' : '#F5F3FF';
      });
      renderWheel();
    };
    if (key === 'all') {
      b.style.background = '#D9B76E';
      b.style.color = '#0B1020';
    }
    filterWrap.appendChild(b);
  });

  row2.appendChild(layerWrap);
  row2.appendChild(filterWrap);
  toolbar.appendChild(row1);
  toolbar.appendChild(row2);

  const svgHost = document.createElement('div');
  container.innerHTML = '';
  container.appendChild(toolbar);
  container.appendChild(svgHost);

  const tooltip = document.getElementById('wheel-hover-readout');
  let activeSvg = null;

  function renderWheel() {
    const pal = WHEEL_THEMES[wheelTheme] || WHEEL_THEMES.observatory;
    const elStrokeMap = pal.isLight ? EL_STROKE_LIGHT : EL_STROKE_DARK;
    const isMinimal = wheelMode === 'minimal';
    const isDetailed = wheelMode === 'detailed';
    const isAspectWeb = wheelMode === 'aspects';

    const decanInnerR = isDetailed ? 226 : 240;
    const degInnerR = isDetailed ? 210 : 222;
    const planetR = isDetailed ? 176 : 184;
    const extraPointR = 148;
    const innerR = isAspectWeb ? 132 : 124;

    const refLon = (orientation === 'ascendant' && chart.ascendant) ? chart.ascendant.longitude : 0;
    function polar(r, lon) {
      const rad = ((180 - (lon - refLon)) * Math.PI) / 180;
      return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
    }

    const svg = el('svg', { viewBox: '0 0 660 660', width: '100%', role: 'img', 'aria-label': 'Natal Birth Chart Wheel' });
    svg.appendChild(el('rect', { width: 660, height: 660, fill: pal.bg, rx: 18 }));
    if (!isMinimal) {
      svg.appendChild(el('circle', { cx: cx, cy: cy, r: outerR + 8, fill: 'none', stroke: pal.gold, 'stroke-opacity': 0.24, 'stroke-width': 0.9 }));
    }
    svg.appendChild(el('circle', { cx: cx, cy: cy, r: outerR, fill: pal.ring, stroke: pal.lav, 'stroke-opacity': 0.38, 'stroke-width': 1.2 }));
    svg.appendChild(el('circle', { cx: cx, cy: cy, r: signInnerR, fill: 'none', stroke: pal.gold, 'stroke-opacity': 0.45, 'stroke-width': 1.15 }));
    if (isDetailed) {
      svg.appendChild(el('circle', { cx: cx, cy: cy, r: decanInnerR, fill: 'none', stroke: pal.lav, 'stroke-opacity': 0.34, 'stroke-width': 0.85 }));
    }
    svg.appendChild(el('circle', { cx: cx, cy: cy, r: degInnerR, fill: 'none', stroke: pal.lav, 'stroke-opacity': isMinimal ? 0.16 : 0.28 }));
    svg.appendChild(el('circle', { cx: cx, cy: cy, r: innerR, fill: pal.inner, stroke: pal.lav, 'stroke-opacity': isAspectWeb ? 0.55 : 0.35, 'stroke-width': isAspectWeb ? 1.4 : 1.1 }));

    if (isDetailed) {
      svg.appendChild(el('line', { x1: cx - innerR + 8, y1: cy, x2: cx + innerR - 8, y2: cy, stroke: pal.lav, 'stroke-opacity': 0.24, 'stroke-width': 0.7, 'stroke-dasharray': '3 4' }));
      svg.appendChild(el('line', { x1: cx, y1: cy - innerR + 8, x2: cx, y2: cy + innerR - 8, stroke: pal.lav, 'stroke-opacity': 0.24, 'stroke-width': 0.7, 'stroke-dasharray': '3 4' }));
      svg.appendChild(el('circle', { cx: cx, cy: cy, r: 48, fill: 'none', stroke: pal.gold, 'stroke-opacity': 0.24, 'stroke-width': 0.7, 'stroke-dasharray': '2 3' }));
    }

    SIGNS.forEach(function (sign, idx) {
      const sLon = idx * 30;
      const eLon = sLon + 30;
      const p1 = polar(outerR, sLon);
      const p2 = polar(outerR, eLon);
      const p3 = polar(signInnerR, eLon);
      const p4 = polar(signInnerR, sLon);
      const d = [
        'M', p1.x.toFixed(2), p1.y.toFixed(2),
        'A', outerR, outerR, 0, 0, 0, p2.x.toFixed(2), p2.y.toFixed(2),
        'L', p3.x.toFixed(2), p3.y.toFixed(2),
        'A', signInnerR, signInnerR, 0, 0, 1, p4.x.toFixed(2), p4.y.toFixed(2),
        'Z'
      ].join(' ');

      let fill = idx % 2 === 0 ? pal.altA : pal.altB;
      let fOp = 0.72;
      let strokeColor = pal.lav;
      let gColor = pal.ink;

      if (ringStyle === 'elements') {
        fill = EL_FILL[sign.element];
        fOp = pal.isLight ? 0.14 : (isAspectWeb ? 0.10 : 0.18);
        strokeColor = elStrokeMap[sign.element];
        gColor = elStrokeMap[sign.element];
      } else if (ringStyle === 'polarity') {
        fill = sign.polarity === 'Yang' ? pal.gold : pal.lav;
        fOp = sign.polarity === 'Yang' ? 0.16 : 0.12;
        strokeColor = fill;
        gColor = fill;
      }

      svg.appendChild(el('path', { d: d, fill: fill, 'fill-opacity': fOp, stroke: strokeColor, 'stroke-opacity': 0.36 }));
      const gPos = polar((outerR + signInnerR) / 2 - (isDetailed ? 4 : 0), sLon + 15);
      svg.appendChild(el('text', { x: gPos.x, y: gPos.y, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': isDetailed ? 17 : 19, fill: gColor }, sign.glyph));
      if (isDetailed) {
        const nPos = polar(outerR - 9, sLon + 15);
        svg.appendChild(el('text', { x: nPos.x, y: nPos.y, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 7.2, 'font-weight': 600, fill: pal.muted }, sign.name.slice(0, 3).toUpperCase()));
      }
    });

    if (isDetailed) {
      for (let decIdx = 0; decIdx < 36; decIdx++) {
        const lon = decIdx * 10;
        const pOut = polar(signInnerR, lon);
        const pIn = polar(decanInnerR, lon);
        const lPos = polar((signInnerR + decanInnerR) / 2, lon + 5);
        svg.appendChild(el('line', { x1: pOut.x, y1: pOut.y, x2: pIn.x, y2: pIn.y, stroke: pal.gold, 'stroke-opacity': 0.45, 'stroke-width': 0.8 }));
        const num = (decIdx % 3) + 1;
        svg.appendChild(el('text', { x: lPos.x, y: lPos.y, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 6.8, fill: pal.muted }, num === 1 ? 'I' : (num === 2 ? 'II' : 'III')));
      }
    }

    if (!isMinimal) {
      for (let lon = 0; lon < 360; lon++) {
        const isBound = lon % 30 === 0;
        const isTen = lon % 10 === 0;
        const isFive = lon % 5 === 0;
        if (isAspectWeb && !isBound && !isFive) continue;
        const tLen = isBound ? (decanInnerR - degInnerR) : isTen ? 10.5 : isFive ? 7 : 3.2;
        const p1 = polar(decanInnerR, lon);
        const p2 = polar(decanInnerR - tLen, lon);
        svg.appendChild(el('line', {
          x1: p1.x.toFixed(1), y1: p1.y.toFixed(1), x2: p2.x.toFixed(1), y2: p2.y.toFixed(1),
          stroke: isBound ? pal.gold : pal.lav,
          'stroke-opacity': isAspectWeb ? (isBound ? 0.55 : 0.2) : (isBound ? 0.85 : isTen ? 0.45 : isFive ? 0.28 : 0.14),
          'stroke-width': isBound ? 1.3 : isTen ? 0.9 : 0.6
        }));
      }
    }

    if (Array.isArray(chart.houses)) {
      chart.houses.forEach(function (h, idx) {
        const nextH = chart.houses[(idx + 1) % 12];
        const span = normDeg(nextH.longitude - h.longitude);
        const mid = normDeg(h.longitude + span / 2);
        const pOut = polar(degInnerR, h.longitude);
        const pIn = polar(innerR, h.longitude);
        const angular = [1, 4, 7, 10].includes(h.house);
        svg.appendChild(el('line', {
          x1: pOut.x, y1: pOut.y, x2: pIn.x, y2: pIn.y,
          stroke: angular ? pal.gold : pal.lav,
          'stroke-opacity': angular ? 0.92 : (isMinimal ? 0.2 : 0.3),
          'stroke-width': angular ? 1.95 : 0.9
        }));
        const numP = polar(innerR + 16, mid);
        svg.appendChild(el('text', {
          x: numP.x, y: numP.y, 'text-anchor': 'middle', 'dominant-baseline': 'central',
          'font-size': 10.5, fill: angular ? pal.gold : pal.muted
        }, String(h.house)));
      });
    }

    if (!isMinimal && chart.ascendant && chart.midheaven) {
      [
        { label: 'ASC ' + Math.floor(chart.ascendant.degreeInSign) + '°' + chart.ascendant.signGlyph, lon: chart.ascendant.longitude },
        { label: 'DSC ' + Math.floor(chart.descendant.degreeInSign) + '°' + chart.descendant.signGlyph, lon: normDeg(chart.ascendant.longitude + 180) },
        { label: 'MC ' + Math.floor(chart.midheaven.degreeInSign) + '°' + chart.midheaven.signGlyph, lon: chart.midheaven.longitude },
        { label: 'IC ' + Math.floor(chart.imumCoeli.degreeInSign) + '°' + chart.imumCoeli.signGlyph, lon: normDeg(chart.midheaven.longitude + 180) }
      ].forEach(function (ang) {
        const pos = polar(outerR + 24, ang.lon);
        svg.appendChild(el('text', {
          x: pos.x, y: pos.y, 'text-anchor': 'middle', 'dominant-baseline': 'central',
          'font-size': 10, 'font-weight': 700, fill: pal.gold
        }, ang.label));
      });
    }

    if (Array.isArray(chart.aspects) && Array.isArray(chart.planets)) {
      chart.aspects.forEach(function (asp) {
        if (aspectFilter === 'harmonious' && asp.nature !== 'Harmonious') return;
        if (aspectFilter === 'dynamic' && asp.nature !== 'Dynamic') return;
        if (aspectFilter === 'conjunction' && asp.type !== 'Conjunction') return;
        const pA = chart.planets.find((p) => p.planet === asp.planetA);
        const pB = chart.planets.find((p) => p.planet === asp.planetB);
        if (!pA || !pB) return;
        const a = polar(innerR - 4, pA.longitude);
        const b = polar(innerR - 4, pB.longitude);
        const color = asp.type === 'Conjunction' ? pal.conj : (asp.nature === 'Harmonious' ? pal.harm : pal.dyn);
        const related = hoveredPlanetName && (asp.planetA === hoveredPlanetName || asp.planetB === hoveredPlanetName);
        const baseOp = isAspectWeb ? (asp.orb < 2.5 ? 0.95 : 0.65) : (asp.orb < 2 ? 0.85 : 0.45);
        const op = hoveredPlanetName ? (related ? 0.96 : 0.08) : baseOp;
        const sw = related ? 2.3 : (isAspectWeb ? (asp.orb < 2.5 ? 2.0 : 1.35) : 1.1);
        svg.appendChild(el('line', {
          x1: a.x, y1: a.y, x2: b.x, y2: b.y,
          stroke: color, 'stroke-opacity': op,
          'stroke-width': sw,
          'stroke-dasharray': (asp.type === 'Square' || asp.type === 'Opposition') ? '4 3' : ''
        }));

        if ((isAspectWeb && asp.orb <= 3.0 && (!hoveredPlanetName || related)) || (related && asp.orb <= 5.0)) {
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          svg.appendChild(el('circle', { cx: mx, cy: my, r: 7, fill: pal.inner, stroke: color, 'stroke-width': 0.85 }));
          svg.appendChild(el('text', { x: mx, y: my, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 8.5, fill: color }, asp.glyph));
        }
      });
    }

    if (showExtra && !isMinimal) {
      const extraPts = [];
      if (chart.northNode) extraPts.push({ glyph: '☊', lon: chart.northNode.longitude });
      if (chart.southNode) extraPts.push({ glyph: '☋', lon: chart.southNode.longitude });
      if (chart.partOfFortune) extraPts.push({ glyph: '⊕', lon: chart.partOfFortune.longitude });
      extraPts.forEach(function (pt) {
        const pos = polar(extraPointR, pt.lon);
        svg.appendChild(el('circle', { cx: pos.x, cy: pos.y, r: 9.5, fill: pal.bg, stroke: pal.lav, 'stroke-opacity': 0.55, 'stroke-dasharray': '2 1.5' }));
        svg.appendChild(el('text', { x: pos.x, y: pos.y, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 11, fill: pal.lav }, pt.glyph));
      });
    }

    placedPlanets.forEach(function (item) {
      const p = item.pos;
      const pos = polar(planetR, item.displayLon);
      const degPos = polar(planetR - 23, item.displayLon);
      const tickOut = polar(degInnerR, item.trueLon);
      const tickIn = polar(degInnerR - 12, item.trueLon);
      const isHov = hoveredPlanetName === p.planet;
      svg.appendChild(el('line', { x1: tickOut.x, y1: tickOut.y, x2: tickIn.x, y2: tickIn.y, stroke: pal.gold, 'stroke-width': 1.7 }));
      svg.appendChild(el('line', { x1: tickIn.x, y1: tickIn.y, x2: pos.x, y2: pos.y, stroke: isHov ? pal.gold : pal.lav, 'stroke-opacity': isHov ? 0.85 : 0.3, 'stroke-width': isHov ? 1.1 : 0.7 }));

      const g = el('g', { style: 'cursor:pointer' });
      g.appendChild(el('circle', {
        cx: pos.x, cy: pos.y, r: isHov ? 16.5 : 14.5,
        fill: isHov ? pal.gold : pal.nodeBg,
        stroke: isHov ? pal.ink : (ringStyle === 'classic' ? pal.gold : (elStrokeMap[p.element] || pal.lav)),
        'stroke-opacity': 0.78
      }));
      g.appendChild(el('text', {
        x: pos.x, y: pos.y, 'text-anchor': 'middle', 'dominant-baseline': 'central',
        'font-size': 15.5, fill: isHov ? pal.hoverInk : pal.ink
      }, p.glyph));
      if (showDegrees && !isMinimal) {
        const degText = isDetailed
          ? Math.floor(p.degreeInSign) + '°' + String(Math.floor((p.degreeInSign % 1) * 60)).padStart(2, '0') + "'" + (p.isRetrograde ? '℞' : '')
          : Math.floor(p.degreeInSign) + '°' + (p.isRetrograde ? '℞' : '');
        g.appendChild(el('text', {
          x: degPos.x, y: degPos.y, 'text-anchor': 'middle', 'dominant-baseline': 'central',
          'font-size': isDetailed ? 8 : 8.5, fill: pal.muted
        }, degText));
      }
      g.addEventListener('mouseenter', function () {
        hoveredPlanetName = p.planet;
        if (tooltip) {
          tooltip.textContent = p.glyph + ' ' + p.planet + ' in ' + p.sign + ' · ' + p.formattedDegree + (p.house ? ' · House ' + p.house : '') + ' · ' + p.dignity + (p.isRetrograde ? ' · Retrograde' : '');
        }
        renderWheel();
      });
      g.addEventListener('mouseleave', function () {
        hoveredPlanetName = null;
        if (tooltip) {
          tooltip.textContent = 'Hover over any planet symbol on the wheel to inspect its sign, degree, and house.';
        }
        renderWheel();
      });
      svg.appendChild(g);
    });

    svgHost.innerHTML = '';
    svgHost.appendChild(svg);
    activeSvg = svg;
  }

  renderWheel();

  const dlSvg = document.getElementById('btn-download-svg');
  if (dlSvg) {
    dlSvg.addEventListener('click', function () {
      if (!activeSvg) return;
      const xml = new XMLSerializer().serializeToString(activeSvg);
      const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'astrobirthchart-' + wheelTheme + '.svg';
      a.click();
      URL.revokeObjectURL(url);
    });
  }
})();
