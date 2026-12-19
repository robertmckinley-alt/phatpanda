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

  function initEditFilter() {
    const buttons = Array.from(document.querySelectorAll('[data-edit-filter]'));
    const cards = Array.from(document.querySelectorAll('#edit-grid .edit-card'));
    const status = document.getElementById('edit-filter-status');
    if (!buttons.length || !cards.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-edit-filter') || 'all';
        let visibleCount = 0;

        buttons.forEach(function (item) {
          const active = item === btn;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        cards.forEach(function (card) {
          const cats = (card.getAttribute('data-edit-category') || '').split(/\s+/);
          const show = filter === 'all' || cats.indexOf(filter) !== -1;
          card.hidden = !show;
          if (show) visibleCount += 1;
        });

        if (status) {
          status.textContent = filter === 'all'
            ? 'Showing all ' + visibleCount + ' flagship selections'
            : 'Showing ' + visibleCount + ' selection' + (visibleCount === 1 ? '' : 's') + ' in ' + btn.textContent.trim();
        }
      });
    });
  }

  function initHouseFilter() {
    const buttons = Array.from(document.querySelectorAll('[data-house-filter]'));
    const cards = Array.from(document.querySelectorAll('#houses-grid .house-card'));
    const status = document.getElementById('house-filter-status');
    if (!buttons.length || !cards.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-house-filter') || 'all';
        let visibleCount = 0;

        buttons.forEach(function (item) {
          const active = item === btn;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        cards.forEach(function (card) {
          const cats = (card.getAttribute('data-categories') || '').split(/\s+/);
          const show = filter === 'all' || cats.indexOf(filter) !== -1;
          card.hidden = !show;
          if (show) visibleCount += 1;
        });

        if (status) {
          status.textContent = filter === 'all'
            ? 'Showing all ' + visibleCount + ' houses'
            : 'Showing ' + visibleCount + ' house' + (visibleCount === 1 ? '' : 's') + ' in ' + btn.textContent.trim();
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
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
        btn.setAttribute('tabindex', active ? '0' : '-1');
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

  function formatCityStateZip(store) {
    const base = [store.city, store.state || 'WA'].filter(Boolean).join(', ');
    return base + (store.zip ? ' ' + store.zip : '');
  }

  function buildStoreRow(store) {
    const row = document.createElement('article');
    row.className = 'store-row';

    const mainCol = document.createElement('div');
    mainCol.className = 'store-main';

    const title = document.createElement('h3');
    title.textContent = store.name || 'Licensed Washington Retailer';
    mainCol.appendChild(title);

    const cityLabel = formatCityStateZip(store);
    if (cityLabel) {
      const cityEl = document.createElement('span');
      cityEl.className = 'store-city tabular';
      cityEl.textContent = cityLabel;
      mainCol.appendChild(cityEl);
    }
    row.appendChild(mainCol);

    const detailsCol = document.createElement('div');
    detailsCol.className = 'store-details';

    const addrLine = document.createElement('span');
    addrLine.textContent = store.address
      ? [store.address, cityLabel].filter(Boolean).join(', ')
      : 'Washington State Partner';
    detailsCol.appendChild(addrLine);

    if (store.hours) {
      const hoursEl = document.createElement('span');
      hoursEl.className = 'tabular';
      hoursEl.textContent = 'Hours: ' + store.hours;
      detailsCol.appendChild(hoursEl);
    }

    if (store.phone) {
      const phoneWrap = document.createElement('span');
      const phoneLink = document.createElement('a');
      phoneLink.href = 'tel:' + store.phone.replace(/[^+\d]/g, '');
      phoneLink.className = 'tabular';
      phoneLink.textContent = store.phone;
      phoneWrap.appendChild(phoneLink);
      detailsCol.appendChild(phoneWrap);
    }
    row.appendChild(detailsCol);

    const actionsCol = document.createElement('div');
    actionsCol.className = 'store-actions';

    const mapsLink = document.createElement('a');
    mapsLink.href = buildMapsUrl(store);
    mapsLink.target = '_blank';
    mapsLink.rel = 'noopener';
    mapsLink.textContent = 'Google Maps';
    actionsCol.appendChild(mapsLink);

    const webUrl = safeExternalUrl(store.website);
    if (webUrl) {
      const webLink = document.createElement('a');
      webLink.href = webUrl;
      webLink.target = '_blank';
      webLink.rel = 'noopener';
      webLink.textContent = 'Website';
      actionsCol.appendChild(webLink);
    }

    row.appendChild(actionsCol);
    return row;
  }

  function initRetailerDirectory() {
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
        empty.className = 'directory-empty';
        const msg = document.createElement('p');
        msg.textContent = 'No Washington retailers matched your current search.';
        empty.appendChild(msg);

        const resetBtn = document.createElement('button');
        resetBtn.type = 'button';
        resetBtn.className = 'btn btn-outline';
        resetBtn.textContent = 'Reset directory filters';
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
        fragment.appendChild(buildStoreRow(store));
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
        fallback.className = 'directory-empty';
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
    initEditFilter();
    initHouseFilter();
    initBambooTabs();
    initRetailerDirectory();
    initAgeGate();
  });
})();
