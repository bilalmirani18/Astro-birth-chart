document.addEventListener('DOMContentLoaded', function () {
  // Mobile Navigation Toggle
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileNavDrawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      const isOpen = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // Desktop Astro Tools Dropdown
  const toolsDropBtn = document.getElementById('phpToolsDropdownBtn');
  const toolsDropMenu = document.getElementById('phpToolsDropdownMenu');
  if (toolsDropBtn && toolsDropMenu) {
    toolsDropBtn.addEventListener('click', function () {
      const open = toolsDropMenu.style.display === 'block';
      toolsDropMenu.style.display = open ? 'none' : 'block';
      toolsDropBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
    });
    document.addEventListener('click', function (e) {
      if (!toolsDropBtn.contains(e.target) && !toolsDropMenu.contains(e.target)) {
        toolsDropMenu.style.display = 'none';
        toolsDropBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Unknown Birth Time Checkboxes (single form #unknown_time + multi-form .js-unknown-time)
  const bindUnknownTime = function (checkEl, timeEl, noticeEl) {
    if (!checkEl || !timeEl) return;
    const syncTimeState = function () {
      timeEl.disabled = checkEl.checked;
      if (noticeEl) {
        noticeEl.style.display = checkEl.checked ? 'block' : 'none';
      }
    };
    checkEl.addEventListener('change', syncTimeState);
    syncTimeState();
  };

  bindUnknownTime(
    document.getElementById('unknown_time'),
    document.getElementById('birth_time'),
    document.getElementById('unknown_time_notice')
  );

  document.querySelectorAll('.js-unknown-time').forEach(function (chk) {
    const scope = chk.closest('form') || document;
    const timeEl = scope.querySelector('.js-birth-time');
    const noticeEl = scope.querySelector('.js-unknown-notice');
    bindUnknownTime(chk, timeEl, noticeEl);
  });

  // Results Tabs
  const tabBtns = document.querySelectorAll('[data-tab-target]');
  const tabPanels = document.querySelectorAll('[data-tab-panel]');
  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.getAttribute('data-tab-target');
      tabBtns.forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach(function (p) {
        p.classList.toggle('active', p.getAttribute('data-tab-panel') === target);
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
    });
  });

  // FAQ Accordions
  document.querySelectorAll('[data-faq-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const panel = btn.nextElementSibling;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      if (panel) {
        panel.style.display = expanded ? 'none' : 'block';
      }
    });
  });

  // City Autocomplete from /data/cities.json (supports both single #birth_city and multi-form .js-city-autocomplete)
  let citiesCache = [];
  let citiesLoaded = false;
  const ensureCitiesLoaded = function (cb) {
    if (citiesLoaded) {
      cb();
      return;
    }
    fetch('/data/cities.json')
      .then(function (r) { return r.json(); })
      .then(function (data) {
        citiesCache = Array.isArray(data) ? data : [];
        citiesLoaded = true;
        cb();
      })
      .catch(function () {
        citiesCache = [];
        citiesLoaded = true;
      });
  };

  const bindCityAutocomplete = function (cityInput, cityList, countrySelect, tzSelect, latInput, lngInput) {
    if (!cityInput || !cityList) return;
    cityInput.addEventListener('input', function () {
      ensureCitiesLoaded(function () {
        const q = cityInput.value.trim().toLowerCase();
        cityList.innerHTML = '';
        if (!q || citiesCache.length === 0) {
          cityList.style.display = 'none';
          return;
        }
        const matches = citiesCache.filter(function (item) {
          return (
            item.city.toLowerCase().includes(q) ||
            item.country.toLowerCase().includes(q)
          );
        }).slice(0, 8);

        if (matches.length === 0) {
          cityList.style.display = 'none';
          return;
        }

        matches.forEach(function (item) {
          const li = document.createElement('li');
          li.className = 'autocomplete-item';
          li.innerHTML = '<span>' + item.city + ', ' + item.country + '</span><span class="muted">' + item.timezone + '</span>';
          li.addEventListener('mousedown', function (e) {
            e.preventDefault();
            cityInput.value = item.city;
            if (countrySelect) countrySelect.value = item.country;
            if (tzSelect) tzSelect.value = item.timezone;
            if (latInput) latInput.value = String(item.lat);
            if (lngInput) lngInput.value = String(item.lng);
            cityList.style.display = 'none';
          });
          cityList.appendChild(li);
        });
        cityList.style.display = 'block';
      });
    });

    document.addEventListener('click', function (e) {
      if (!cityInput.contains(e.target) && !cityList.contains(e.target)) {
        cityList.style.display = 'none';
      }
    });
  };

  bindCityAutocomplete(
    document.getElementById('birth_city'),
    document.getElementById('city_autocomplete_list'),
    document.getElementById('birth_country'),
    document.getElementById('birth_timezone'),
    document.getElementById('birth_lat'),
    document.getElementById('birth_lng')
  );

  document.querySelectorAll('.js-city-form').forEach(function (scope) {
    bindCityAutocomplete(
      scope.querySelector('.js-city-input'),
      scope.querySelector('.js-city-list'),
      scope.querySelector('.js-country-select'),
      scope.querySelector('.js-tz-select'),
      scope.querySelector('.js-lat-input'),
      scope.querySelector('.js-lng-input')
    );
  });

  // Share Big Three Popover & Copy (PHP results page)
  const shareBtn = document.getElementById('btn-share-chart');
  const sharePopover = document.getElementById('php-share-popover');
  const copyBtn = document.getElementById('btn-copy-bigthree');
  const summaryEl = document.getElementById('share-summary-text');

  if (shareBtn && sharePopover) {
    shareBtn.addEventListener('click', function () {
      const open = sharePopover.style.display === 'block';
      sharePopover.style.display = open ? 'none' : 'block';
      shareBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
    });

    document.addEventListener('click', function (e) {
      if (!shareBtn.contains(e.target) && !sharePopover.contains(e.target)) {
        sharePopover.style.display = 'none';
        shareBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (copyBtn && summaryEl) {
    copyBtn.addEventListener('click', function () {
      const text = (summaryEl.textContent || '') + '\n' + window.location.origin + '/birth-chart-calculator';
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).catch(function () {});
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      copyBtn.textContent = 'Copied Big Three!';
      setTimeout(function () {
        copyBtn.textContent = 'Copy Big Three Summary';
      }, 2500);
    });
  }

  // Plain-English Summary Text Box Toggle & Copy (PHP results page)
  const plainBox = document.getElementById('php-plain-summary-box');
  const btnSimple = document.getElementById('btn-plain-simple');
  const btnDetailed = document.getElementById('btn-plain-detailed');
  const btnCopyPlain = document.getElementById('btn-copy-plain');
  const elSimpleJson = document.getElementById('plain-summary-simple');
  const elDetailedJson = document.getElementById('plain-summary-detailed');

  if (plainBox && elSimpleJson && elDetailedJson) {
    let simpleText = '';
    let detailedText = '';
    try {
      simpleText = JSON.parse(elSimpleJson.textContent || '""');
      detailedText = JSON.parse(elDetailedJson.textContent || '""');
    } catch (e) {
      simpleText = plainBox.value;
      detailedText = plainBox.value;
    }

    if (btnSimple && btnDetailed) {
      btnSimple.addEventListener('click', function () {
        plainBox.value = simpleText;
        plainBox.rows = 12;
        btnSimple.style.borderColor = '#B8A5FF';
        btnSimple.style.color = '#B8A5FF';
        btnDetailed.style.borderColor = 'rgba(184,165,255,0.25)';
        btnDetailed.style.color = '#F5F3FF';
      });
      btnDetailed.addEventListener('click', function () {
        plainBox.value = detailedText;
        plainBox.rows = 16;
        btnDetailed.style.borderColor = '#D9B76E';
        btnDetailed.style.color = '#D9B76E';
        btnSimple.style.borderColor = 'rgba(184,165,255,0.25)';
        btnSimple.style.color = '#F5F3FF';
      });
    }

    if (btnCopyPlain) {
      btnCopyPlain.addEventListener('click', function () {
        const text = plainBox.value || '';
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).catch(function () {});
        } else {
          plainBox.select();
          document.execCommand('copy');
        }
        btnCopyPlain.textContent = 'Copied Summary!';
        setTimeout(function () {
          btnCopyPlain.textContent = 'Copy Text';
        }, 2500);
      });
    }
  }

  // Website Theme Switcher (PHP Hostinger pages)
  const themeSelect = document.getElementById('php-theme-select');
  if (themeSelect) {
    try {
      const savedTheme = localStorage.getItem('astrobirthchart_theme') || 'midnight';
      themeSelect.value = savedTheme;
      document.documentElement.setAttribute('data-theme', savedTheme);
    } catch (e) {}

    themeSelect.addEventListener('change', function () {
      const val = themeSelect.value || 'midnight';
      document.documentElement.setAttribute('data-theme', val);
      try {
        localStorage.setItem('astrobirthchart_theme', val);
      } catch (e) {}
    });
  }
});
