(() => {
  'use strict';

  const SHOW_AGE_GATE_ON_LOAD = false;
  const AGE_STORAGE_KEY = 'pp_age_verified';

  function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      drawer.hidden = !open;
    };

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initCategoryFilter(buttonSelector, itemSelector, btnAttr, itemAttr, splitTokens) {
    const buttons = Array.from(document.querySelectorAll(buttonSelector));
    const items = Array.from(document.querySelectorAll(itemSelector));
    if (!buttons.length || !items.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute(btnAttr) || 'all';

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        items.forEach((item) => {
          const raw = item.getAttribute(itemAttr) || '';
          const match = filter === 'all'
            ? true
            : splitTokens
              ? raw.split(/\s+/).includes(filter)
              : raw === filter;
          item.hidden = !match;
        });
      });
    });
  }

  function initBambooTabs() {
    const tabs = Array.from(document.querySelectorAll('.bamboo-tab'));
    const panels = Array.from(document.querySelectorAll('.bamboo-panel'));
    if (!tabs.length || !panels.length) return;

    const activate = (nextTab, moveFocus) => {
      const targetId = nextTab.getAttribute('aria-controls');

      tabs.forEach((tab) => {
        const active = tab === nextTab;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
        tab.setAttribute('tabindex', active ? '0' : '-1');
      });

      panels.forEach((panel) => {
        const active = panel.id === targetId;
        panel.classList.toggle('is-active', active);
        panel.hidden = !active;
      });

      if (moveFocus) {
        nextTab.focus();
      }
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activate(tab, false));
      tab.addEventListener('keydown', (e) => {
        let nextIdx = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          nextIdx = (idx + 1) % tabs.length;
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          nextIdx = (idx - 1 + tabs.length) % tabs.length;
        } else if (e.key === 'Home') {
          nextIdx = 0;
        } else if (e.key === 'End') {
          nextIdx = tabs.length - 1;
        }
        if (nextIdx !== null) {
          e.preventDefault();
          activate(tabs[nextIdx], true);
        }
      });
    });
  }

  function createRetailerCard(store) {
    const card = document.createElement('article');
    card.className = 'retailer-card';

    const top = document.createElement('div');

    const cityLabel = document.createElement('span');
    cityLabel.className = 'retailer-city tabular';
    cityLabel.textContent = [store.city, store.state || 'WA'].filter(Boolean).join(', ') + (store.zip ? ' ' + store.zip : '');

    const nameEl = document.createElement('h3');
    nameEl.className = 'retailer-name';
    nameEl.textContent = store.name || 'Washington Retail Partner';

    const metaList = document.createElement('ul');
    metaList.className = 'retailer-meta';

    if (store.address) {
      const liAddr = document.createElement('li');
      liAddr.textContent = store.address;
      metaList.appendChild(liAddr);
    }

    if (store.hours) {
      const liHours = document.createElement('li');
      liHours.textContent = `Hours: ${store.hours}`;
      metaList.appendChild(liHours);
    }

    if (store.phone) {
      const liPhone = document.createElement('li');
      const telLink = document.createElement('a');
      const digits = store.phone.replace(/[^\d+]/g, '');
      telLink.href = `tel:${digits}`;
      telLink.textContent = store.phone;
      liPhone.appendChild(telLink);
      metaList.appendChild(liPhone);
    }

    top.appendChild(cityLabel);
    top.appendChild(nameEl);
    top.appendChild(metaList);

    const links = document.createElement('div');
    links.className = 'retailer-links';

    const query = encodeURIComponent(
      `${store.name || ''} ${store.address || ''} ${store.city || ''} ${store.state || 'WA'} ${store.zip || ''}`.trim()
    );
    const mapLink = document.createElement('a');
    mapLink.href = `https://www.google.com/maps/search/?api=1&query=${query}`;
    mapLink.target = '_blank';
    mapLink.rel = 'noopener';
    mapLink.textContent = 'Directions';
    links.appendChild(mapLink);

    if (store.website && /^https?:\/\//i.test(store.website)) {
      const siteLink = document.createElement('a');
      siteLink.href = store.website;
      siteLink.target = '_blank';
      siteLink.rel = 'noopener';
      siteLink.textContent = 'Store Menu';
      links.appendChild(siteLink);
    }

    card.appendChild(top);
    card.appendChild(links);
    return card;
  }

  function initRetailerLocator() {
    const searchInput = document.getElementById('retailer-search');
    const citySelect = document.getElementById('retailer-city');
    const resetBtn = document.getElementById('retailer-reset');
    const emptyResetBtn = document.getElementById('retailer-empty-reset');
    const countEl = document.getElementById('retailer-count');
    const resultsEl = document.getElementById('retailer-results');
    const emptyEl = document.getElementById('retailer-empty');
    const moreWrap = document.getElementById('retailer-more-wrap');
    const showMoreBtn = document.getElementById('retailer-show-more');
    const quickCities = Array.from(document.querySelectorAll('.quick-city'));

    if (!resultsEl || !countEl) return;

    const PAGE_SIZE = 12;
    let allStores = [];
    let filteredStores = [];
    let visibleLimit = PAGE_SIZE;

    const syncQuickCities = (activeCity) => {
      const lower = (activeCity || '').toLowerCase();
      quickCities.forEach((btn) => {
        const btnCity = (btn.getAttribute('data-city') || '').toLowerCase();
        btn.classList.toggle('is-active', Boolean(lower && btnCity === lower));
      });
    };

    const render = () => {
      resultsEl.textContent = '';
      const slice = filteredStores.slice(0, visibleLimit);

      if (!filteredStores.length) {
        if (emptyEl) emptyEl.hidden = false;
        if (moreWrap) moreWrap.hidden = true;
        countEl.textContent = `0 of ${allStores.length} Washington locations matched`;
        return;
      }

      if (emptyEl) emptyEl.hidden = true;
      const frag = document.createDocumentFragment();
      slice.forEach((store) => frag.appendChild(createRetailerCard(store)));
      resultsEl.appendChild(frag);

      countEl.textContent = `Showing ${slice.length} of ${filteredStores.length} matching (${allStores.length} total WA stores)`;
      if (moreWrap) {
        moreWrap.hidden = visibleLimit >= filteredStores.length;
      }
    };

    const applyFilter = (resetLimit = true) => {
      const term = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const city = citySelect ? citySelect.value : '';
      if (resetLimit) visibleLimit = PAGE_SIZE;

      filteredStores = allStores.filter((store) => {
        if (city && (store.city || '').toLowerCase() !== city.toLowerCase()) {
          return false;
        }
        if (!term) return true;
        const haystack = `${store.name || ''} ${store.city || ''} ${store.zip || ''} ${store.address || ''}`.toLowerCase();
        return haystack.includes(term);
      });

      syncQuickCities(city);
      render();
    };

    const resetAll = () => {
      if (searchInput) searchInput.value = '';
      if (citySelect) citySelect.value = '';
      applyFilter(true);
    };

    if (searchInput) searchInput.addEventListener('input', () => applyFilter(true));
    if (citySelect) citySelect.addEventListener('change', () => applyFilter(true));
    if (resetBtn) resetBtn.addEventListener('click', resetAll);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAll);

    quickCities.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetCity = btn.getAttribute('data-city') || '';
        if (citySelect) {
          citySelect.value = citySelect.value === targetCity ? '' : targetCity;
        }
        if (searchInput) searchInput.value = '';
        applyFilter(true);
      });
    });

    if (showMoreBtn) {
      showMoreBtn.addEventListener('click', () => {
        visibleLimit += 24;
        render();
      });
    }

    fetch('/assets/data/retailers.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        allStores = Array.isArray(data) ? data : [];
        if (citySelect) {
          const cities = Array.from(new Set(allStores.map((s) => s.city).filter(Boolean))).sort((a, b) => a.localeCompare(b));
          cities.forEach((city) => {
            const opt = document.createElement('option');
            opt.value = city;
            opt.textContent = city;
            citySelect.appendChild(opt);
          });
        }
        applyFilter(true);
      })
      .catch(() => {
        countEl.textContent = 'Unable to load retailer directory.';
        if (emptyEl) emptyEl.hidden = false;
      });
  }

  function initAgeGate() {
    const gate = document.getElementById('gate');
    const yesBtn = document.getElementById('g-yes');
    const noBtn = document.getElementById('g-no');
    const previewBtn = document.getElementById('preview-gate-btn');
    if (!gate || !yesBtn || !noBtn) return;

    let lastFocused = null;

    const openGate = () => {
      lastFocused = document.activeElement;
      gate.hidden = false;
      document.body.classList.add('gate-open');
      yesBtn.focus();
    };

    const closeGate = () => {
      gate.hidden = true;
      document.body.classList.remove('gate-open');
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    };

    yesBtn.addEventListener('click', () => {
      try {
        window.localStorage.setItem(AGE_STORAGE_KEY, '1');
      } catch (_) {}
      closeGate();
    });

    noBtn.addEventListener('click', () => {
      window.location.href = 'https://www.google.com';
    });

    if (previewBtn) {
      previewBtn.addEventListener('click', openGate);
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !SHOW_AGE_GATE_ON_LOAD && !gate.hidden) {
        closeGate();
      }
    });

    const params = new URLSearchParams(window.location.search);
    let verified = false;
    try {
      verified = window.localStorage.getItem(AGE_STORAGE_KEY) === '1';
    } catch (_) {}

    if (params.get('gate') === '1' || (SHOW_AGE_GATE_ON_LOAD && !verified)) {
      openGate();
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initCategoryFilter('[data-product-filter]', '.product-tile', 'data-product-filter', 'data-product-cat', false);
    initCategoryFilter('[data-brand-filter]', '.brand-card', 'data-brand-filter', 'data-categories', true);
    initBambooTabs();
    initRetailerLocator();
    initAgeGate();
  });
})();
