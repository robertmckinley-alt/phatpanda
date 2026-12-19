(function () {
  'use strict';

  // Flip SHOW_AGE_GATE_ON_LOAD to true before merging to production main.
  const SHOW_AGE_GATE_ON_LOAD = false;
  const AGE_STORAGE_KEY = 'pp_age_verified';
  const PAGE_SIZE = 12;

  function initYear() {
    const yrEl = document.getElementById('yr');
    if (yrEl) {
      yrEl.textContent = String(new Date().getFullYear());
    }
  }

  function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('primary-nav');
    if (!toggle || !nav) return;

    function closeNav() {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function () {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeNav();
        toggle.focus();
      }
    });
  }

  function initBrandFilter() {
    const chips = Array.from(document.querySelectorAll('.filter-chip'));
    const cards = Array.from(document.querySelectorAll('#brand-index-grid .brand-entry'));
    const status = document.getElementById('brand-filter-status');
    if (!chips.length || !cards.length) return;

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        const filter = chip.getAttribute('data-filter') || 'all';
        let visibleCount = 0;

        chips.forEach(function (btn) {
          const active = btn === chip;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        cards.forEach(function (card) {
          const cats = (card.getAttribute('data-categories') || '').split(/\s+/);
          const show = filter === 'all' || cats.indexOf(filter) !== -1;
          card.hidden = !show;
          if (show) visibleCount += 1;
        });

        if (status) {
          status.textContent = filter === 'all'
            ? 'Showing all ' + visibleCount + ' brands'
            : 'Showing ' + visibleCount + ' brand' + (visibleCount === 1 ? '' : 's') + ' in ' + chip.textContent.trim();
        }
      });
    });
  }

  function initBambooTabs() {
    const tabs = Array.from(document.querySelectorAll('.bamboo-tab'));
    const panels = Array.from(document.querySelectorAll('.bamboo-panel'));
    if (!tabs.length || !panels.length) return;

    function activateTab(tab, moveFocus) {
      const targetId = tab.getAttribute('aria-controls');
      tabs.forEach(function (btn) {
        const isCurrent = btn === tab;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
        btn.setAttribute('tabindex', isCurrent ? '0' : '-1');
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.id !== targetId;
      });
      if (moveFocus) {
        tab.focus();
      }
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activateTab(tab, false);
      });

      tab.addEventListener('keydown', function (event) {
        let nextIndex = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = tabs.length - 1;
        }
        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(tabs[nextIndex], true);
        }
      });
    });
  }

  function safeExternalUrl(url) {
    if (!url || typeof url !== 'string') return '';
    const trimmed = url.trim();
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return '';
  }

  function buildMapsUrl(store) {
    if (typeof store.lat === 'number' && typeof store.lng === 'number') {
      return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(store.lat + ',' + store.lng);
    }
    const parts = [store.name, store.address, store.city, store.state || 'WA', store.zip].filter(Boolean);
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(parts.join(' '));
  }

  function buildStoreCard(store) {
    const card = document.createElement('article');
    card.className = 'store-card';

    const body = document.createElement('div');
    const top = document.createElement('div');
    top.className = 'store-card-top';

    const title = document.createElement('h3');
    title.textContent = store.name || 'Licensed Washington Retailer';
    top.appendChild(title);

    const cityLabel = [store.city, store.zip].filter(Boolean).join(' ');
    if (cityLabel) {
      const badge = document.createElement('span');
      badge.className = 'store-city-badge mono-meta';
      badge.textContent = cityLabel;
      top.appendChild(badge);
    }
    body.appendChild(top);

    const meta = document.createElement('div');
    meta.className = 'store-meta';

    const streetLine = store.address
      ? store.address + (store.city ? ', ' + store.city + ', ' + (store.state || 'WA') + (store.zip ? ' ' + store.zip : '') : '')
      : (store.city ? store.city + ', ' + (store.state || 'WA') : 'Washington State Partner');
    const addrEl = document.createElement('span');
    addrEl.textContent = streetLine;
    meta.appendChild(addrEl);

    if (store.hours) {
      const hoursEl = document.createElement('span');
      hoursEl.textContent = 'Hours: ' + store.hours;
      meta.appendChild(hoursEl);
    }

    if (store.phone) {
      const phoneWrap = document.createElement('span');
      const phoneLink = document.createElement('a');
      phoneLink.href = 'tel:' + store.phone.replace(/[^+\d]/g, '');
      phoneLink.textContent = store.phone;
      phoneWrap.appendChild(phoneLink);
      meta.appendChild(phoneWrap);
    }

    body.appendChild(meta);
    card.appendChild(body);

    const actions = document.createElement('div');
    actions.className = 'store-actions';

    const mapsLink = document.createElement('a');
    mapsLink.href = buildMapsUrl(store);
    mapsLink.target = '_blank';
    mapsLink.rel = 'noopener';
    mapsLink.textContent = 'Directions';
    actions.appendChild(mapsLink);

    const webUrl = safeExternalUrl(store.website);
    if (webUrl) {
      const webLink = document.createElement('a');
      webLink.href = webUrl;
      webLink.target = '_blank';
      webLink.rel = 'noopener';
      webLink.textContent = 'Store Website';
      actions.appendChild(webLink);
    }

    card.appendChild(actions);
    return card;
  }

  function initRetailerAtlas() {
    const searchInput = document.getElementById('retailer-search');
    const citySelect = document.getElementById('retailer-city');
    const sortSelect = document.getElementById('retailer-sort');
    const quickPills = Array.from(document.querySelectorAll('.city-pill'));
    const resultsEl = document.getElementById('retailer-results');
    const countEl = document.getElementById('retailer-count');
    const moreWrap = document.getElementById('retailer-more-wrap');
    const moreBtn = document.getElementById('retailer-show-more');

    if (!resultsEl || !countEl) return;

    let allStores = [];
    let visibleLimit = PAGE_SIZE;

    function syncQuickPills(selectedCity) {
      quickPills.forEach(function (pill) {
        const pillCity = pill.getAttribute('data-city') || '';
        pill.classList.toggle('is-active', pillCity.toLowerCase() === selectedCity.toLowerCase());
      });
    }

    function render() {
      const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const selectedCity = citySelect ? citySelect.value : '';
      const sortBy = sortSelect ? sortSelect.value : 'name';

      const filtered = allStores.filter(function (store) {
        const city = (store.city || '').toLowerCase();
        if (selectedCity && city !== selectedCity.toLowerCase()) {
          return false;
        }
        if (!query) return true;
        const haystack = [
          store.name || '',
          store.city || '',
          store.address || '',
          store.zip || ''
        ].join(' ').toLowerCase();
        return haystack.indexOf(query) !== -1;
      });

      filtered.sort(function (a, b) {
        if (sortBy === 'city') {
          const cityCmp = (a.city || 'zzz').localeCompare(b.city || 'zzz');
          if (cityCmp !== 0) return cityCmp;
        }
        return (a.name || '').localeCompare(b.name || '');
      });

      resultsEl.innerHTML = '';

      if (!filtered.length) {
        countEl.textContent = '0 of ' + allStores.length + ' retailers matched';
        if (moreWrap) moreWrap.hidden = true;

        const empty = document.createElement('div');
        empty.className = 'atlas-empty';
        const msg = document.createElement('p');
        msg.textContent = 'No Washington retailers matched your current search.';
        empty.appendChild(msg);

        const resetBtn = document.createElement('button');
        resetBtn.type = 'button';
        resetBtn.className = 'btn btn-secondary';
        resetBtn.textContent = 'Reset search filters';
        resetBtn.addEventListener('click', function () {
          if (searchInput) searchInput.value = '';
          if (citySelect) citySelect.value = '';
          syncQuickPills('');
          visibleLimit = PAGE_SIZE;
          render();
        });
        empty.appendChild(resetBtn);
        resultsEl.appendChild(empty);
        return;
      }

      const slice = filtered.slice(0, visibleLimit);
      const fragment = document.createDocumentFragment();
      slice.forEach(function (store) {
        fragment.appendChild(buildStoreCard(store));
      });
      resultsEl.appendChild(fragment);

      countEl.textContent = 'Showing ' + slice.length + ' of ' + filtered.length + ' matching retailers (' + allStores.length + ' total in WA)';

      if (moreWrap && moreBtn) {
        const remaining = filtered.length - slice.length;
        moreWrap.hidden = remaining <= 0;
        if (remaining > 0) {
          moreBtn.textContent = 'Show ' + Math.min(24, remaining) + ' more retailers (' + remaining + ' remaining)';
        }
      }
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        visibleLimit = PAGE_SIZE;
        render();
      });
    }

    if (citySelect) {
      citySelect.addEventListener('change', function () {
        syncQuickPills(citySelect.value);
        visibleLimit = PAGE_SIZE;
        render();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        render();
      });
    }

    quickPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        const city = pill.getAttribute('data-city') || '';
        if (citySelect) citySelect.value = city;
        syncQuickPills(city);
        visibleLimit = PAGE_SIZE;
        render();
      });
    });

    if (moreBtn) {
      moreBtn.addEventListener('click', function () {
        visibleLimit += 24;
        render();
      });
    }

    fetch('/assets/data/retailers.json')
      .then(function (response) {
        if (!response.ok) {
          throw new Error('HTTP ' + response.status);
        }
        return response.json();
      })
      .then(function (data) {
        allStores = Array.isArray(data) ? data : [];
        if (citySelect) {
          const cities = Array.from(new Set(
            allStores.map(function (s) { return (s.city || '').trim(); }).filter(Boolean)
          )).sort(function (a, b) {
            return a.localeCompare(b);
          });
          cities.forEach(function (city) {
            const opt = document.createElement('option');
            opt.value = city;
            opt.textContent = city;
            citySelect.appendChild(opt);
          });
        }
        render();
      })
      .catch(function () {
        countEl.textContent = '388 Washington retail partners';
        resultsEl.innerHTML = '';
        const fallback = document.createElement('div');
        fallback.className = 'atlas-empty';
        const p = document.createElement('p');
        p.textContent = 'Live directory search requires serving over HTTP. Open the full retailer directory to browse all 388 Washington stores.';
        fallback.appendChild(p);
        resultsEl.appendChild(fallback);
      });
  }

  function initAgeGate() {
    const gate = document.getElementById('gate');
    const yesBtn = document.getElementById('g-yes');
    const noBtn = document.getElementById('g-no');
    const previewBtn = document.getElementById('preview-gate-btn');
    if (!gate || !yesBtn || !noBtn) return;

    let lastFocused = null;
    let openedInPreview = false;

    function openGate(isPreview) {
      lastFocused = document.activeElement;
      openedInPreview = Boolean(isPreview);
      gate.hidden = false;
      yesBtn.focus();
    }

    function closeGate() {
      gate.hidden = true;
      openedInPreview = false;
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    yesBtn.addEventListener('click', function () {
      try {
        window.localStorage.setItem(AGE_STORAGE_KEY, '1');
      } catch (_err) {
        // Ignore storage restrictions in private browsing
      }
      closeGate();
    });

    noBtn.addEventListener('click', function () {
      window.location.href = 'https://www.google.com';
    });

    if (previewBtn) {
      previewBtn.addEventListener('click', function () {
        openGate(true);
      });
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !gate.hidden && (!SHOW_AGE_GATE_ON_LOAD || openedInPreview)) {
        closeGate();
      }
    });

    const params = new URLSearchParams(window.location.search);
    const forceGate = params.get('gate') === '1';

    let alreadyVerified = false;
    try {
      alreadyVerified = window.localStorage.getItem(AGE_STORAGE_KEY) === '1';
    } catch (_err) {
      alreadyVerified = false;
    }

    if (forceGate || (SHOW_AGE_GATE_ON_LOAD && !alreadyVerified)) {
      openGate(forceGate || !SHOW_AGE_GATE_ON_LOAD);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initYear();
    initMobileNav();
    initBrandFilter();
    initBambooTabs();
    initRetailerAtlas();
    initAgeGate();
  });
})();
