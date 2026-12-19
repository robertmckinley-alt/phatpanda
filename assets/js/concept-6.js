(() => {
  'use strict';

  const SHOW_AGE_GATE_ON_LOAD = false;

  const ROOM_STRAINS = {
    'white-runtz': {
      img: '/assets/img/hero/room-1-white-runtz.jpg',
      alt: 'Indoor White Runtz cannabis canopy inside Phat Panda Spokane Valley cultivation room',
      note: 'Creamy confectionary aromatics and dense violet-flecked colas cultivated under precision indoor arrays at 2611 N Woodruff Rd.'
    },
    'wedding-cake': {
      img: '/assets/img/hero/room-2-wedding-cake.jpg',
      alt: 'Indoor Wedding Cake cannabis canopy inside Grow Op Farms Spokane Valley',
      note: 'Frosted dessert genetics selected from our 800-mother-plant library for thick resin density and peppery-vanilla terpenes.'
    },
    'lust': {
      img: '/assets/img/hero/room-3-lust.jpg',
      alt: 'Indoor Lust cannabis canopy inside Phat Panda Spokane Valley facility',
      note: 'Expressive floral-berry indoor cultivar tended through single-roof climate zoning and Spokane Valley curing.'
    },
    'beef-cake': {
      img: '/assets/img/hero/room-4-beef-cake.jpg',
      alt: 'Indoor Beef Cake cannabis canopy inside Phat Panda Spokane Valley facility',
      note: 'Heavyweight colas grown in dedicated Spokane Valley flowering bays with full seed-to-sale traceability via Bamboo.'
    }
  };

  function initHeader() {
    const header = document.getElementById('site-header');
    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');

    if (header) {
      const onScroll = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    if (toggle && drawer) {
      const closeDrawer = () => {
        drawer.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
      };

      toggle.addEventListener('click', () => {
        const isOpen = !drawer.hidden;
        drawer.hidden = isOpen;
        toggle.setAttribute('aria-expanded', String(!isOpen));
      });

      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeDrawer);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !drawer.hidden) {
          closeDrawer();
          toggle.focus();
        }
      });
    }
  }

  function initProductGallery() {
    const tabs = Array.from(document.querySelectorAll('.product-tabs .studio-tab'));
    const cards = Array.from(document.querySelectorAll('#product-grid .product-card'));
    const searchInput = document.getElementById('store-search');

    if (tabs.length && cards.length) {
      const activateCategory = (tab) => {
        const cat = tab.dataset.category || 'all';
        tabs.forEach((btn) => {
          const active = btn === tab;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', String(active));
        });

        cards.forEach((card) => {
          card.hidden = cat !== 'all' && card.dataset.category !== cat;
        });
      };

      tabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => activateCategory(tab));
        tab.addEventListener('keydown', (event) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault();
            const next = tabs[(idx + 1) % tabs.length];
            next.focus();
            activateCategory(next);
          } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
            prev.focus();
            activateCategory(prev);
          }
        });
      });
    }

    document.querySelectorAll('[data-find-store]').forEach((link) => {
      link.addEventListener('click', () => {
        if (searchInput) {
          setTimeout(() => searchInput.focus({ preventScroll: true }), 350);
        }
      });
    });
  }

  function initRoomSwitcher() {
    const buttons = Array.from(document.querySelectorAll('.room-selector .room-btn'));
    const img = document.getElementById('room-strain-img');
    const note = document.getElementById('room-strain-note');
    if (!buttons.length || !img || !note) return;

    const selectRoom = (button) => {
      const data = ROOM_STRAINS[button.dataset.strain];
      if (!data) return;

      buttons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      img.src = data.img;
      img.alt = data.alt;
      note.textContent = data.note;
    };

    buttons.forEach((button, idx) => {
      button.addEventListener('click', () => selectRoom(button));
      button.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          const next = buttons[(idx + 1) % buttons.length];
          next.focus();
          selectRoom(next);
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          const prev = buttons[(idx - 1 + buttons.length) % buttons.length];
          prev.focus();
          selectRoom(prev);
        }
      });
    });
  }

  function initBrandFilter() {
    const filters = Array.from(document.querySelectorAll('.brand-filters .studio-tab'));
    const tiles = Array.from(document.querySelectorAll('#brands-grid .brand-tile'));
    if (!filters.length || !tiles.length) return;

    filters.forEach((chip) => {
      chip.addEventListener('click', () => {
        const cat = chip.dataset.filter || 'all';
        filters.forEach((btn) => {
          const active = btn === chip;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });

        tiles.forEach((tile) => {
          const cats = (tile.dataset.categories || '').split(/\s+/);
          tile.hidden = cat !== 'all' && !cats.includes(cat);
        });
      });
    });
  }

  function initStoreFinder() {
    const input = document.getElementById('store-search');
    const clearBtn = document.getElementById('store-clear');
    const countEl = document.getElementById('finder-count');
    const listEl = document.getElementById('store-list');
    const emptyEl = document.getElementById('finder-empty');
    const resetBtn = document.getElementById('finder-reset');
    const moreWrap = document.getElementById('finder-more-wrap');
    const moreBtn = document.getElementById('finder-load-more');
    const cityPills = Array.from(document.querySelectorAll('.city-pills .city-pill'));

    if (!input || !listEl || !countEl) return;

    let retailers = [];
    let currentQuery = '';
    let visibleLimit = 12;

    function formatLocation(store) {
      return [store.city, store.state || 'WA'].filter(Boolean).join(', ') + (store.zip ? ' ' + store.zip : '');
    }

    function buildMapsUrl(store) {
      const q = [store.name, store.address, store.city, store.state, store.zip]
        .filter(Boolean)
        .join(', ');
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
    }

    function createStoreRow(store) {
      const row = document.createElement('article');
      row.className = 'store-row';

      const main = document.createElement('div');
      main.className = 'store-main';
      const title = document.createElement('h3');
      title.textContent = store.name || 'Washington Retail Partner';
      const loc = document.createElement('p');
      loc.className = 'store-loc';
      loc.textContent = [store.address, formatLocation(store)].filter(Boolean).join(' · ');
      main.append(title, loc);

      const meta = document.createElement('div');
      meta.className = 'store-meta';
      if (store.hours) {
        const hours = document.createElement('span');
        hours.textContent = `Hours: ${store.hours}`;
        meta.appendChild(hours);
      }
      if (store.phone) {
        const phoneWrap = document.createElement('span');
        const tel = document.createElement('a');
        tel.className = 'tabular';
        tel.href = `tel:${store.phone.replace(/[^\d+]/g, '')}`;
        tel.textContent = store.phone;
        phoneWrap.append('Phone: ', tel);
        meta.appendChild(phoneWrap);
      }

      const actions = document.createElement('div');
      actions.className = 'store-actions';

      const mapsLink = document.createElement('a');
      mapsLink.className = 'link-accent';
      mapsLink.href = buildMapsUrl(store);
      mapsLink.target = '_blank';
      mapsLink.rel = 'noopener';
      mapsLink.textContent = 'Directions';
      actions.appendChild(mapsLink);

      if (store.website && /^https?:\/\//i.test(store.website)) {
        const siteLink = document.createElement('a');
        siteLink.className = 'link-accent';
        siteLink.href = store.website;
        siteLink.target = '_blank';
        siteLink.rel = 'noopener';
        siteLink.textContent = 'Store Site';
        actions.appendChild(siteLink);
      }

      row.append(main, meta, actions);
      return row;
    }

    function filterStores(query) {
      const q = query.trim().toLowerCase();
      if (!q) return retailers;
      return retailers.filter((store) => {
        const haystack = [store.name, store.city, store.zip, store.address]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });
    }

    function syncControls(query) {
      const clean = query.trim();
      const lower = clean.toLowerCase();
      if (input.value !== query) input.value = query;
      if (clearBtn) clearBtn.hidden = clean.length === 0;

      cityPills.forEach((pill) => {
        const target = (pill.dataset.city || '').toLowerCase();
        pill.classList.toggle('is-active', target === lower);
      });
    }

    function render() {
      const matches = filterStores(currentQuery);
      const total = retailers.length;
      const hasQuery = currentQuery.trim().length > 0;
      const shown = matches.slice(0, visibleLimit);

      listEl.innerHTML = '';

      if (matches.length === 0) {
        countEl.textContent = `0 of ${total} WA stores`;
        if (emptyEl) emptyEl.hidden = false;
        if (moreWrap) moreWrap.hidden = true;
        return;
      }

      if (emptyEl) emptyEl.hidden = true;
      const frag = document.createDocumentFragment();
      shown.forEach((store) => frag.appendChild(createStoreRow(store)));
      listEl.appendChild(frag);

      countEl.textContent = hasQuery
        ? `Showing ${shown.length} of ${matches.length} matches (${total} total)`
        : `Showing ${shown.length} of ${total} WA retail partners`;

      if (moreWrap) moreWrap.hidden = shown.length >= matches.length;
    }

    function updateQuery(nextQuery, resetLimit = true) {
      currentQuery = nextQuery;
      if (resetLimit) visibleLimit = 12;
      syncControls(currentQuery);
      render();
    }

    input.addEventListener('input', (event) => updateQuery(event.target.value));

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        updateQuery('');
        input.focus();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        updateQuery('');
        input.focus();
      });
    }

    cityPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        updateQuery(pill.dataset.city || '');
      });
    });

    if (moreBtn) {
      moreBtn.addEventListener('click', () => {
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
        if (Array.isArray(data)) {
          retailers = data;
          render();
        }
      })
      .catch(() => {
        countEl.textContent = '388 WA partners — open /retailers.html';
      });
  }

  function initBambooTabs() {
    const tabs = Array.from(document.querySelectorAll('.bamboo-tabs .bamboo-tab'));
    const panels = Array.from(document.querySelectorAll('.bamboo-panels .bamboo-panel'));
    if (!tabs.length || !panels.length) return;

    const activate = (tab) => {
      const targetId = tab.getAttribute('aria-controls');
      tabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      panels.forEach((panel) => {
        const active = panel.id === targetId;
        panel.classList.toggle('is-active', active);
        panel.hidden = !active;
      });
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activate(tab));
      tab.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          const next = tabs[(idx + 1) % tabs.length];
          next.focus();
          activate(next);
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
          prev.focus();
          activate(prev);
        }
      });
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

    const openGate = () => {
      gate.hidden = false;
      yesBtn.focus();
    };

    const closeGate = () => {
      gate.hidden = true;
    };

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

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !gate.hidden && (openedViaPreview || !SHOW_AGE_GATE_ON_LOAD || isVerified)) {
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

    initHeader();
    initProductGallery();
    initRoomSwitcher();
    initBrandFilter();
    initStoreFinder();
    initBambooTabs();
    initAgeGate();
  });
})();
