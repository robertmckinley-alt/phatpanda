(() => {
  'use strict';

  // Flip to true before merging this concept to production main.
  const SHOW_AGE_GATE_ON_LOAD = false;

  const BAMBOO_MODULES = {
    trace: {
      title: 'Bamboo Trace',
      desc: 'Real-time seed-to-sale compliance synced across BioTrack, Metrc, and CCRS—tracking every plant, mother, batch, and transfer across state lines.',
      specs: [
        'BioTrack, Metrc & CCRS compliance sync',
        'Live batch & harvest inventory tracking',
        'Multi-state regulatory readiness (WA, CA, MA, MD, MO)'
      ]
    },
    sales: {
      title: 'Bamboo Sales',
      desc: 'B2B retailer CRM and live wholesale menus giving 388 Washington partners direct visibility into fresh drops and order status.',
      specs: [
        'Live wholesale menu & SKU availability',
        'Recommended replenishment orders by store',
        'Unified account history for dispensary buyers'
      ]
    },
    cart: {
      title: 'Smart Cart AI',
      desc: 'AI-powered order drafting built from verified dispensary purchase history so buyers restock top-moving Phat Panda SKUs in seconds.',
      specs: [
        'Automated reorder suggestions from store velocity',
        'Category-balanced cart building across 12 brands',
        'Faster buyer turnaround for high-volume retailers'
      ]
    },
    portal: {
      title: 'Bamboo Portal',
      desc: 'Single sign-on across multi-state licenses and unified billing, connecting cultivation, extraction, packaging, and finance in one desk.',
      specs: [
        'Single sign-on across multi-state operations',
        'Unified invoicing & payment workflows',
        'Centralized visibility across Grow Op Farms'
      ]
    }
  };

  function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('primary-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function initProductFilter() {
    const tabs = Array.from(document.querySelectorAll('.menu-tab'));
    const cards = Array.from(document.querySelectorAll('#lineup-grid .product-card'));
    const featured = document.getElementById('featured-trio');
    const status = document.getElementById('menu-status');
    const heading = document.getElementById('lineup-heading');
    if (!tabs.length || !cards.length) return;

    function applyFilter(cat, label) {
      let visibleCount = 0;
      cards.forEach((card) => {
        const match = cat === 'all' || card.dataset.category === cat;
        card.hidden = !match;
        if (match) visibleCount += 1;
      });

      if (featured) {
        featured.hidden = cat !== 'all';
      }

      if (heading) {
        heading.textContent = cat === 'all' ? 'All flagship products' : `${label} lineup`;
      }

      if (status) {
        status.textContent = `${visibleCount} flagship ${visibleCount === 1 ? 'SKU' : 'SKUs'}`;
      }
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const cat = tab.dataset.cat || 'all';
        tabs.forEach((btn) => {
          const active = btn === tab;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', String(active));
        });
        applyFilter(cat, tab.textContent.trim());
      });
    });
  }

  function initBrandFilter() {
    const filters = Array.from(document.querySelectorAll('.brand-filter'));
    const tiles = Array.from(document.querySelectorAll('#brands-grid .brand-tile'));
    if (!filters.length || !tiles.length) return;

    filters.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.brandCat || 'all';
        filters.forEach((item) => {
          const active = item === btn;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-selected', String(active));
        });

        tiles.forEach((tile) => {
          const cats = (tile.dataset.brandCats || '').split(/\s+/);
          tile.hidden = cat !== 'all' && !cats.includes(cat);
        });
      });
    });
  }

  function initBambooTabs() {
    const tabs = Array.from(document.querySelectorAll('.bamboo-tab'));
    const titleEl = document.getElementById('bamboo-panel-title');
    const descEl = document.getElementById('bamboo-panel-desc');
    const specsEl = document.getElementById('bamboo-panel-specs');
    const panel = document.getElementById('bamboo-panel');
    if (!tabs.length || !titleEl || !descEl || !specsEl || !panel) return;

    function selectTab(tab) {
      const key = tab.dataset.bamboo || 'trace';
      const data = BAMBOO_MODULES[key];
      if (!data) return;

      tabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      titleEl.textContent = data.title;
      descEl.textContent = data.desc;
      specsEl.innerHTML = '';
      data.specs.forEach((spec) => {
        const li = document.createElement('li');
        li.textContent = spec;
        specsEl.appendChild(li);
      });
      panel.setAttribute('aria-labelledby', tab.id);
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectTab(tab));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const dir = e.key === 'ArrowRight' ? 1 : -1;
          const next = tabs[(index + dir + tabs.length) % tabs.length];
          selectTab(next);
          next.focus();
        }
      });
    });
  }

  function initRetailerFinder() {
    const input = document.getElementById('store-search');
    const clearBtn = document.getElementById('store-clear');
    const resetBtn = document.getElementById('store-reset');
    const cityButtons = Array.from(document.querySelectorAll('.city-btn'));
    const countEl = document.getElementById('store-count');
    const resultsEl = document.getElementById('store-results');
    const emptyEl = document.getElementById('store-empty');
    const loadWrap = document.getElementById('store-load-wrap');
    const loadMoreBtn = document.getElementById('store-load-more');
    if (!resultsEl || !countEl) return;

    let retailers = [];
    let query = '';
    let limit = 6;

    function formatLocation(store) {
      return [store.city, store.state || 'WA'].filter(Boolean).join(', ') + (store.zip ? ' ' + store.zip : '');
    }

    function buildMapsUrl(store) {
      const q = [store.name, store.address, formatLocation(store)].filter(Boolean).join(' ');
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
    }

    function getMatches(q) {
      const term = q.trim().toLowerCase();
      if (!term) return retailers;
      return retailers.filter((store) => {
        const hay = [store.name, store.address, store.city, store.state, store.zip].filter(Boolean).join(' ').toLowerCase();
        return hay.includes(term);
      });
    }

    function createStoreCard(store) {
      const card = document.createElement('article');
      card.className = 'store-card';

      const name = document.createElement('h3');
      name.textContent = store.name || 'Washington Dispensary';
      card.appendChild(name);

      if (store.address) {
        const addr = document.createElement('p');
        addr.textContent = store.address;
        card.appendChild(addr);
      }

      const loc = document.createElement('p');
      loc.textContent = formatLocation(store);
      card.appendChild(loc);

      if (store.hours || store.phone) {
        const meta = document.createElement('p');
        meta.className = 'tabular';
        meta.textContent = [store.hours, store.phone].filter(Boolean).join(' · ');
        card.appendChild(meta);
      }

      const links = document.createElement('div');
      links.className = 'store-card-links';

      const mapLink = document.createElement('a');
      mapLink.href = buildMapsUrl(store);
      mapLink.target = '_blank';
      mapLink.rel = 'noopener';
      mapLink.textContent = 'Directions \u2197';
      links.appendChild(mapLink);

      if (typeof store.website === 'string' && /^https?:\/\//i.test(store.website.trim())) {
        const siteLink = document.createElement('a');
        siteLink.href = store.website.trim();
        siteLink.target = '_blank';
        siteLink.rel = 'noopener';
        siteLink.textContent = 'Website \u2197';
        links.appendChild(siteLink);
      }

      card.appendChild(links);
      return card;
    }

    function render() {
      const matches = getMatches(query);
      const total = retailers.length;
      const shown = matches.slice(0, limit);

      if (clearBtn) clearBtn.hidden = query.trim().length === 0;
      cityButtons.forEach((btn) => {
        const city = (btn.dataset.city || '').toLowerCase();
        btn.classList.toggle('is-active', query.trim().toLowerCase() === city);
      });

      resultsEl.innerHTML = '';

      if (matches.length === 0) {
        countEl.textContent = `0 of ${total} WA stores`;
        if (emptyEl) emptyEl.hidden = false;
        if (loadWrap) loadWrap.hidden = true;
        return;
      }

      if (emptyEl) emptyEl.hidden = true;
      const frag = document.createDocumentFragment();
      shown.forEach((store) => frag.appendChild(createStoreCard(store)));
      resultsEl.appendChild(frag);

      countEl.textContent = query.trim()
        ? `Showing ${shown.length} of ${matches.length} matches (${total} total)`
        : `Showing ${shown.length} of ${total} WA retail partners`;

      if (loadWrap) {
        loadWrap.hidden = shown.length >= matches.length;
      }
    }

    function updateQuery(next) {
      query = next;
      limit = 6;
      if (input && input.value !== query) input.value = query;
      render();
    }

    if (input) {
      input.addEventListener('input', (e) => updateQuery(e.target.value));
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        updateQuery('');
        if (input) input.focus();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => updateQuery(''));
    }

    cityButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const city = btn.dataset.city || '';
        updateQuery(query.trim().toLowerCase() === city.toLowerCase() ? '' : city);
      });
    });

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', () => {
        limit += 12;
        render();
      });
    }

    fetch('/assets/data/retailers.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          retailers = data;
          render();
        }
      })
      .catch(() => {
        countEl.textContent = '388 WA partners — open /retailers.html to browse';
      });
  }

  function initAgeGate() {
    const gate = document.getElementById('gate');
    const yesBtn = document.getElementById('g-yes');
    const noBtn = document.getElementById('g-no');
    const previewBtn = document.getElementById('preview-gate-btn');
    if (!gate || !yesBtn || !noBtn) return;

    const params = new URLSearchParams(window.location.search);
    const forcePreview = params.get('gate') === '1';
    let isVerified = false;
    try {
      isVerified = localStorage.getItem('pp_age_verified') === '1';
    } catch (_) {}

    let openedViaPreview = forcePreview;

    function openGate() {
      gate.hidden = false;
      yesBtn.focus();
    }

    function closeGate() {
      gate.hidden = true;
    }

    if (forcePreview || (SHOW_AGE_GATE_ON_LOAD && !isVerified)) {
      openGate();
    }

    yesBtn.addEventListener('click', () => {
      isVerified = true;
      try {
        localStorage.setItem('pp_age_verified', '1');
      } catch (_) {}
      closeGate();
    });

    noBtn.addEventListener('click', () => {
      window.location.href = 'https://www.google.com';
    });

    if (previewBtn) {
      previewBtn.addEventListener('click', () => {
        openedViaPreview = true;
        openGate();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !gate.hidden && (openedViaPreview || !SHOW_AGE_GATE_ON_LOAD || isVerified)) {
        closeGate();
        if (openedViaPreview && previewBtn && !forcePreview) {
          previewBtn.focus();
        }
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('copyright-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initMobileNav();
    initProductFilter();
    initBrandFilter();
    initBambooTabs();
    initRetailerFinder();
    initAgeGate();
  });
})();
