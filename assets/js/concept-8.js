(() => {
  'use strict';

  // Flip SHOW_AGE_GATE_ON_LOAD = true before merging to production main.
  const SHOW_AGE_GATE_ON_LOAD = false;
  const AGE_STORAGE_KEY = 'pp_age_verified';
  const DEFAULT_STORE_LIMIT = 12;

  /* ----------------------------------------
     1. Mobile Navigation Drawer
  ---------------------------------------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function closeMobileDrawer(restoreFocus) {
    if (!menuToggle || !mobileDrawer || mobileDrawer.hidden) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.hidden = true;
    if (restoreFocus) menuToggle.focus();
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      mobileDrawer.hidden = isOpen;
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeMobileDrawer(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileDrawer.hidden) {
        closeMobileDrawer(true);
      }
    });
  }

  /* ----------------------------------------
     2. Shop the Shelves Filter
  ---------------------------------------- */
  const shelfButtons = Array.from(document.querySelectorAll('.filter-pill'));
  const productCards = Array.from(document.querySelectorAll('.product-card'));
  const shelfCount = document.getElementById('shelf-count');

  function applyShelfFilter(category) {
    let visible = 0;
    productCards.forEach((card) => {
      const match = category === 'all' || card.dataset.shelfCat === category;
      card.hidden = !match;
      if (match) visible += 1;
    });

    shelfButtons.forEach((btn) => {
      const active = btn.dataset.shelf === category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (shelfCount) {
      shelfCount.textContent = `Showing ${visible} of ${productCards.length} items`;
    }
  }

  shelfButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyShelfFilter(btn.dataset.shelf || 'all'));
  });

  /* ----------------------------------------
     3. Meet All 12 Brands Filter
  ---------------------------------------- */
  const brandButtons = Array.from(document.querySelectorAll('.brand-filter'));
  const brandCards = Array.from(document.querySelectorAll('.brand-card'));
  const brandCount = document.getElementById('brand-count');

  function applyBrandFilter(category) {
    let visible = 0;
    brandCards.forEach((card) => {
      const cats = (card.dataset.brandCats || '').split(/\s+/);
      const show = category === 'all' || cats.includes(category);
      card.hidden = !show;
      if (show) visible += 1;
    });

    brandButtons.forEach((btn) => {
      const active = btn.dataset.brandCat === category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (brandCount) {
      brandCount.textContent = `Showing ${visible} of ${brandCards.length} brands`;
    }
  }

  brandButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyBrandFilter(btn.dataset.brandCat || 'all'));
  });

  /* ----------------------------------------
     4. Accessible 4-Tab Bamboo Switcher
  ---------------------------------------- */
  const bambooTabs = Array.from(document.querySelectorAll('.bamboo-tab'));
  const bambooPanels = Array.from(document.querySelectorAll('.bamboo-panel'));

  if (bambooTabs.length && bambooPanels.length) {
    const activateBambooTab = (targetTab) => {
      const targetId = targetTab.getAttribute('aria-controls');
      bambooTabs.forEach((tab) => {
        const selected = tab === targetTab;
        tab.classList.toggle('is-active', selected);
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });
      bambooPanels.forEach((panel) => {
        const match = panel.id === targetId;
        panel.classList.toggle('is-active', match);
        panel.hidden = !match;
      });
    };

    bambooTabs.forEach((tab, index) => {
      tab.tabIndex = index === 0 ? 0 : -1;
      tab.addEventListener('click', () => activateBambooTab(tab));
      tab.addEventListener('keydown', (event) => {
        let nextIndex = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          nextIndex = (index + 1) % bambooTabs.length;
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          nextIndex = (index - 1 + bambooTabs.length) % bambooTabs.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = bambooTabs.length - 1;
        }
        if (nextIndex !== null) {
          event.preventDefault();
          bambooTabs[nextIndex].focus();
          activateBambooTab(bambooTabs[nextIndex]);
        }
      });
    });

    activateBambooTab(bambooTabs.find((t) => t.classList.contains('is-active')) || bambooTabs[0]);
  }

  /* ----------------------------------------
     5. Live 388-Store WA Dispensary Finder
  ---------------------------------------- */
  const searchInput = document.getElementById('store-search');
  const clearBtn = document.getElementById('store-clear');
  const cityPills = Array.from(document.querySelectorAll('.city-pill'));
  const storeStatus = document.getElementById('store-status');
  const storeGrid = document.getElementById('store-grid');
  const storeMoreWrap = document.getElementById('store-more-wrap');
  const storeShowAllBtn = document.getElementById('store-show-all');

  let allRetailers = [];
  let selectedCity = '';
  let showAllMatches = false;

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(raw) {
    if (!raw || typeof raw !== 'string') return '';
    const trimmed = raw.trim();
    if (!/^https?:\/\//i.test(trimmed)) return '';
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.href : '';
    } catch {
      return '';
    }
  }

  function formatCityLine(store) {
    const base = [store.city, store.state || 'WA'].filter(Boolean).join(', ');
    return base + (store.zip ? ` ${store.zip}` : '');
  }

  function renderStores() {
    if (!storeGrid || !storeStatus) return;

    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    if (clearBtn) {
      clearBtn.hidden = query.length === 0 && selectedCity === '';
    }

    const filtered = allRetailers.filter((store) => {
      const cityMatch = !selectedCity || (store.city || '').toLowerCase() === selectedCity.toLowerCase();
      if (!cityMatch) return false;
      if (!query) return true;
      const haystack = `${store.name || ''} ${store.city || ''} ${store.address || ''} ${store.zip || ''}`.toLowerCase();
      return haystack.includes(query);
    });

    const visibleLimit = showAllMatches ? filtered.length : DEFAULT_STORE_LIMIT;
    const slice = filtered.slice(0, visibleLimit);

    if (filtered.length === 0) {
      const desc = query || selectedCity || 'your filter';
      storeStatus.textContent = `0 of ${allRetailers.length} stores matched "${desc}"`;
      storeGrid.innerHTML = `<div class="store-empty">No Washington retail partners matched "${escapeHtml(desc)}". Try Spokane, Seattle, Tacoma, Vancouver, or clear the filter.</div>`;
      if (storeMoreWrap) storeMoreWrap.hidden = true;
      return;
    }

    const filterNote = selectedCity ? ` in ${selectedCity}` : '';
    storeStatus.textContent = `Showing ${slice.length} of ${filtered.length} matching stores${filterNote} (${allRetailers.length} total WA partners)`;

    storeGrid.innerHTML = slice.map((store) => {
      const name = escapeHtml(store.name);
      const cityLine = escapeHtml(formatCityLine(store));
      const address = escapeHtml(store.address || '');
      const hours = escapeHtml(store.hours || 'Call store for hours');
      const phone = (store.phone || '').trim();
      const phoneDigits = phone.replace(/[^\d+]/g, '');
      const websiteHref = safeUrl(store.website);
      const mapsQuery = encodeURIComponent(`${store.name || ''} ${store.address || ''} ${store.city || ''} ${store.state || 'WA'} ${store.zip || ''}`.trim());
      const mapsHref = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

      return `
        <article class="store-card">
          <div class="store-city">${cityLine}</div>
          <h3>${name}</h3>
          <p class="store-meta">${address}</p>
          <p class="store-meta">${hours}</p>
          <div class="store-links">
            ${phone ? `<a href="tel:${escapeHtml(phoneDigits)}">${escapeHtml(phone)}</a>` : ''}
            ${websiteHref ? `<a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener">Website</a>` : ''}
            <a href="${mapsHref}" target="_blank" rel="noopener">Directions</a>
          </div>
        </article>
      `;
    }).join('');

    if (storeMoreWrap && storeShowAllBtn) {
      const hasMore = filtered.length > slice.length;
      storeMoreWrap.hidden = !hasMore;
      if (hasMore) {
        storeShowAllBtn.textContent = `Show all ${filtered.length} matching stores`;
      }
    }
  }

  async function loadRetailers() {
    if (!storeStatus) return;
    try {
      const response = await fetch('/assets/data/retailers.json');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      allRetailers = Array.isArray(data) ? data : [];
      renderStores();
    } catch {
      storeStatus.textContent = 'Unable to load live retailer feed — open full WA directory';
      if (storeGrid) {
        storeGrid.innerHTML = '<div class="store-empty">Live store feed unavailable offline. <a href="/retailers.html">Open full Washington Retailer Directory</a>.</div>';
      }
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      showAllMatches = false;
      renderStores();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      selectedCity = '';
      showAllMatches = false;
      cityPills.forEach((pill) => pill.classList.toggle('is-active', (pill.dataset.city || '') === ''));
      renderStores();
    });
  }

  cityPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      selectedCity = pill.dataset.city || '';
      showAllMatches = false;
      cityPills.forEach((p) => p.classList.toggle('is-active', p === pill));
      renderStores();
    });
  });

  if (storeShowAllBtn) {
    storeShowAllBtn.addEventListener('click', () => {
      showAllMatches = true;
      renderStores();
    });
  }

  loadRetailers();

  /* ----------------------------------------
     6. 21+ WAC Age Gate Modal & Footer Year
  ---------------------------------------- */
  const copyrightLine = document.getElementById('copyright-line');
  if (copyrightLine) {
    copyrightLine.textContent = `© ${new Date().getFullYear()} Phat Panda LLC. All rights reserved.`;
  }

  const gate = document.getElementById('gate');
  const gateYes = document.getElementById('g-yes');
  const gateNo = document.getElementById('g-no');
  const previewGateBtn = document.getElementById('preview-gate');

  let lastFocusedBeforeGate = null;

  function openGate() {
    if (!gate) return;
    lastFocusedBeforeGate = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    gate.hidden = false;
    if (gateYes) gateYes.focus();
  }

  function closeGate() {
    if (!gate) return;
    gate.hidden = true;
    if (lastFocusedBeforeGate && typeof lastFocusedBeforeGate.focus === 'function') {
      lastFocusedBeforeGate.focus();
      lastFocusedBeforeGate = null;
    }
  }

  if (gate && gateYes && gateNo) {
    const params = new URLSearchParams(window.location.search);
    const forcePreview = params.get('gate') === '1';
    let alreadyVerified = false;
    try {
      alreadyVerified = window.localStorage.getItem(AGE_STORAGE_KEY) === '1';
    } catch {
      alreadyVerified = false;
    }

    if (forcePreview || (SHOW_AGE_GATE_ON_LOAD && !alreadyVerified)) {
      openGate();
    }

    gateYes.addEventListener('click', () => {
      try {
        window.localStorage.setItem(AGE_STORAGE_KEY, '1');
      } catch {
        // Ignore storage errors in restricted environments.
      }
      closeGate();
    });

    gateNo.addEventListener('click', () => {
      window.location.href = 'https://www.google.com';
    });

    if (previewGateBtn) {
      previewGateBtn.addEventListener('click', openGate);
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !gate.hidden && !SHOW_AGE_GATE_ON_LOAD) {
        closeGate();
      }
    });
  }
})();
