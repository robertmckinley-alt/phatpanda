(() => {
  'use strict';

  // Flip to true before merging this concept to production main.
  const SHOW_AGE_GATE_ON_LOAD = false;

  const STRAINS = {
    'white-runtz': {
      img: '/assets/img/hero/room-1-white-runtz.jpg',
      alt: 'Indoor White Runtz cannabis canopy inside Phat Panda Spokane Valley facility',
      note: 'Creamy confectionary aromatics and dense violet-flecked colas cultivated under dialed high-efficiency indoor arrays in Spokane Valley.',
      meta: 'Cultivar · White Runtz · Indoor canopy plate'
    },
    'wedding-cake': {
      img: '/assets/img/hero/room-2-wedding-cake.jpg',
      alt: 'Indoor Wedding Cake cannabis canopy at Phat Panda',
      note: 'Frosted dessert genetics selected from our 800-mother-plant library for thick resin density and balanced peppery-vanilla terpenes.',
      meta: 'Cultivar · Wedding Cake · Indoor canopy plate'
    },
    'lust': {
      img: '/assets/img/hero/room-3-lust.jpg',
      alt: 'Indoor Lust cannabis canopy at Phat Panda',
      note: 'Expressive floral-berry indoor cultivar tended through single-roof climate zoning and Spokane Valley curing.',
      meta: 'Cultivar · Lust · Indoor canopy plate'
    },
    'beef-cake': {
      img: '/assets/img/hero/room-4-beef-cake.jpg',
      alt: 'Indoor Beef Cake cannabis canopy at Phat Panda',
      note: 'Heavyweight colas grown in dedicated Spokane Valley flowering bays with full seed-to-sale traceability via Bamboo.',
      meta: 'Cultivar · Beef Cake · Indoor canopy plate'
    }
  };

  const BRANDS = {
    'phat-panda': {
      name: 'Phat Panda',
      categoryLabel: 'Flower · Concentrates',
      logo: '/assets/img/logos/PP-BlackGreen-Square.svg',
      desc: "Flagship craft flower and concentrates from Spokane Valley's #1 Washington Tier 3 producer—featuring Golden Pineapple, GMO, White Runtz, and Wedding Cake.",
      photo: '/assets/img/products/flower.jpg',
      photoAlt: 'Phat Panda Golden Pineapple indoor flower jar',
      photoCaption: 'Golden Pineapple · Indoor flower jar'
    },
    'dabstract': {
      name: 'Dabstract',
      categoryLabel: 'Concentrates · Vapes',
      logo: '/assets/img/logos/sub-brands/Dabstract%20Black.svg',
      desc: 'Fresh-frozen single-source live resin, diamonds, and terpene vapes; 6x DOPE Cup & High Times Cup winner, including the Apr 2026 Spring Drop.',
      photo: '/assets/img/products/concentrate.jpg',
      photoAlt: 'Dabstract Live Resin concentrate packaging',
      photoCaption: 'Dabstract Live Resin · Single-source extracts'
    },
    'hot-sugar': {
      name: 'Hot Sugar',
      categoryLabel: 'Edibles',
      logo: '/assets/img/logos/sub-brands/Hot%20Sugar%20Black.svg',
      desc: 'Bold fruit drops and confections crafted for vibrant flavor and precise 10mg dosing.',
      photo: '/assets/img/products/edible.jpg',
      photoAlt: 'Hot Sugar Watermelon Fruit Drops edible pouch',
      photoCaption: 'Hot Sugar · Fruit Drops · 10mg dosing'
    },
    'panda-pen': {
      name: 'Panda Pen',
      categoryLabel: 'Vapes',
      logo: '/assets/img/logos/sub-brands/Panda%20Pen%20Black.svg',
      desc: 'High-potency 1g strain-specific vapes built for everyday portability.',
      photo: '/assets/img/products/vape.jpg',
      photoAlt: 'Panda Pen 1g Sativa Green Crack cartridge packaging',
      photoCaption: 'Panda Pen · 1g strain-specific vape'
    },
    'bangers': {
      name: 'Bangers',
      categoryLabel: 'Pre-Rolls',
      logo: '/assets/img/logos/sub-brands/Bangers%20Black.svg',
      desc: 'Infused and signature pre-rolls packed with full-bud Spokane Valley indoor flower.',
      photo: '/assets/img/products/flower.jpg',
      photoAlt: 'Indoor whole flower harvested for Bangers pre-rolls',
      photoCaption: 'Bangers · Full-bud & infused pre-rolls'
    },
    'juice-box': {
      name: 'Juice Box',
      categoryLabel: 'Vapes',
      logo: '/assets/img/logos/sub-brands/Juice%20Box%20Full%20Color.svg',
      desc: 'Fruit-forward terpene vapes engineered for bold aroma and smooth draw.',
      photo: '/assets/img/products/vape.jpg',
      photoAlt: 'Fruit-forward vaporizer hardware and packaging',
      photoCaption: 'Juice Box · Terpene vape hardware'
    },
    'cake-house': {
      name: 'Cake House',
      categoryLabel: 'Flower',
      logo: '/assets/img/logos/sub-brands/cakehouse-stacked-004.svg',
      desc: 'Dessert-genetics indoor flower selected for dense frost and sweet aromatics.',
      photo: '/assets/img/products/flower.jpg',
      photoAlt: 'Cake House dessert-genetics indoor flower',
      photoCaption: 'Cake House · Dessert cultivars'
    },
    'kandy-shoppe': {
      name: 'Kandy Shoppe',
      categoryLabel: 'Flower',
      logo: '/assets/img/logos/sub-brands/Kandy%20Shoppe%20Logo.svg',
      desc: 'Candy-profile cultivars harvested from our Spokane Valley indoor rooms.',
      photo: '/assets/img/products/flower.jpg',
      photoAlt: 'Kandy Shoppe indoor candy-profile flower',
      photoCaption: 'Kandy Shoppe · Candy-profile flower'
    },
    'snickle-fritz': {
      name: 'Snickle Fritz',
      categoryLabel: 'Flower · Concentrates · Vapes',
      logo: '/assets/img/logos/sub-brands/SnickleFritz%20-%20Black.svg',
      desc: 'Value-forward Washington staple across flower, concentrates, and vapes.',
      photo: '/assets/img/products/flower.jpg',
      photoAlt: 'Snickle Fritz Washington cannabis line',
      photoCaption: 'Snickle Fritz · Washington staple'
    },
    'hot-shotz': {
      name: 'Hot Shotz',
      categoryLabel: 'Beverages',
      logo: '/assets/img/logos/sub-brands/Hotshotz%20Black.svg',
      desc: 'Fast-acting cannabis-infused shots in bold fruit flavors.',
      photo: '/assets/img/products/edible.jpg',
      photoAlt: 'Hot Shotz infused fruit beverage flavor inspiration',
      photoCaption: 'Hot Shotz · Fast-acting infused shots'
    },
    'eluzion': {
      name: 'Eluzion',
      categoryLabel: 'Flower',
      logo: '/assets/img/logos/sub-brands/28Eluzion%20Blue.png',
      desc: 'Small-batch exotic indoor flower selections grown in Spokane Valley.',
      photo: '/assets/img/products/flower.jpg',
      photoAlt: 'Eluzion small-batch exotic indoor flower',
      photoCaption: 'Eluzion · Small-batch exotic flower'
    },
    'firecracker': {
      name: 'Firecracker',
      categoryLabel: 'Pre-Rolls',
      logo: '/assets/img/logos/sub-brands/Firecracker%20Full%20Color.svg',
      desc: 'High-impact pre-rolls built to spark any session.',
      photo: '/assets/img/products/flower.jpg',
      photoAlt: 'Firecracker high-impact pre-rolls',
      photoCaption: 'Firecracker · Signature pre-rolls'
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

  function initRoomSwitcher() {
    const tabs = Array.from(document.querySelectorAll('.room-tab'));
    const img = document.getElementById('room-strain-img');
    const note = document.getElementById('room-strain-note');
    const meta = document.getElementById('room-strain-meta');
    if (!tabs.length || !img || !note || !meta) return;

    function selectRoom(tab) {
      const key = tab.dataset.strain;
      const data = STRAINS[key];
      if (!data) return;

      tabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      img.src = data.img;
      img.alt = data.alt;
      note.textContent = data.note;
      meta.textContent = data.meta;
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => selectRoom(tab));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          const next = tabs[(idx + 1) % tabs.length];
          next.focus();
          selectRoom(next);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
          prev.focus();
          selectRoom(prev);
        }
      });
    });
  }

  function initHerbarium() {
    const filters = Array.from(document.querySelectorAll('.filter-chip'));
    const rows = Array.from(document.querySelectorAll('.specimen-row'));
    const dLogo = document.getElementById('dossier-logo');
    const dCat = document.getElementById('dossier-cat');
    const dName = document.getElementById('dossier-name');
    const dDesc = document.getElementById('dossier-desc');
    const dImg = document.getElementById('dossier-img');
    const dCap = document.getElementById('dossier-photo-caption');

    if (!rows.length || !dLogo || !dName) return;

    function selectBrand(row) {
      const key = row.dataset.brand;
      const brand = BRANDS[key];
      if (!brand) return;

      rows.forEach((btn) => {
        const active = btn === row;
        btn.classList.toggle('is-selected', active);
        btn.setAttribute('aria-selected', String(active));
      });

      dLogo.src = brand.logo;
      dLogo.alt = `${brand.name} logo`;
      dCat.textContent = brand.categoryLabel;
      dName.textContent = brand.name;
      dDesc.textContent = brand.desc;
      dImg.src = brand.photo;
      dImg.alt = brand.photoAlt;
      dCap.textContent = brand.photoCaption;
    }

    rows.forEach((row) => {
      row.addEventListener('click', () => selectBrand(row));
    });

    filters.forEach((chip) => {
      chip.addEventListener('click', () => {
        const cat = chip.dataset.filter;
        filters.forEach((btn) => {
          const active = btn === chip;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });

        let firstVisible = null;
        let selectedStillVisible = false;

        rows.forEach((row) => {
          const cats = (row.dataset.categories || '').split(/\s+/);
          const match = cat === 'all' || cats.includes(cat);
          row.hidden = !match;
          if (match) {
            if (!firstVisible) firstVisible = row;
            if (row.classList.contains('is-selected')) selectedStillVisible = true;
          }
        });

        if (!selectedStillVisible && firstVisible) {
          selectBrand(firstVisible);
        }
      });
    });
  }

  function initBambooTabs() {
    const tabs = Array.from(document.querySelectorAll('.bamboo-tab'));
    const panels = Array.from(document.querySelectorAll('.bamboo-panel'));
    if (!tabs.length || !panels.length) return;

    function activateTab(tab) {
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
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activateTab(tab));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          const next = tabs[(idx + 1) % tabs.length];
          next.focus();
          activateTab(next);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
          prev.focus();
          activateTab(prev);
        }
      });
    });
  }

  function initRetailerFinder() {
    const heroInput = document.getElementById('hero-store-search');
    const heroClear = document.getElementById('hero-clear-btn');
    const heroDrawer = document.getElementById('hero-results-drawer');
    const heroList = document.getElementById('hero-results-list');
    const heroCount = document.getElementById('hero-match-count');
    const heroSummary = document.getElementById('hero-results-summary');
    const heroPills = Array.from(document.querySelectorAll('.quick-cities .city-pill'));

    const atlasInput = document.getElementById('atlas-search-input');
    const atlasClear = document.getElementById('atlas-clear-btn');
    const atlasCount = document.getElementById('atlas-count');
    const atlasGrid = document.getElementById('atlas-grid');
    const atlasEmpty = document.getElementById('atlas-empty');
    const atlasEmptyReset = document.getElementById('atlas-empty-reset');
    const atlasLoadWrap = document.getElementById('atlas-load-more-wrap');
    const atlasLoadBtn = document.getElementById('atlas-load-more');
    const atlasChips = Array.from(document.querySelectorAll('.atlas-city-chips .city-pill'));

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

    function createStoreCard(store) {
      const card = document.createElement('article');
      card.className = 'atlas-card';

      const head = document.createElement('div');
      head.className = 'atlas-card-head';

      const cityTag = document.createElement('span');
      cityTag.className = 'mono-stat';
      cityTag.textContent = formatLocation(store);

      const title = document.createElement('h3');
      title.textContent = store.name || 'Washington Partner';

      const addr = document.createElement('p');
      addr.className = 'atlas-card-address';
      addr.textContent = store.address || '';

      head.append(cityTag, title, addr);

      const meta = document.createElement('div');
      meta.className = 'atlas-card-meta';

      if (store.hours) {
        const hrs = document.createElement('span');
        hrs.textContent = `Hours: ${store.hours}`;
        meta.appendChild(hrs);
      }
      if (store.phone) {
        const phoneWrap = document.createElement('span');
        const phoneLink = document.createElement('a');
        phoneLink.href = `tel:${store.phone.replace(/[^\d+]/g, '')}`;
        phoneLink.textContent = store.phone;
        phoneWrap.append('Tel: ', phoneLink);
        meta.appendChild(phoneWrap);
      }

      const links = document.createElement('div');
      links.className = 'atlas-card-links';

      const mapsLink = document.createElement('a');
      mapsLink.className = 'text-link-green';
      mapsLink.href = buildMapsUrl(store);
      mapsLink.target = '_blank';
      mapsLink.rel = 'noopener';
      mapsLink.textContent = 'Directions →';
      links.appendChild(mapsLink);

      if (store.website && /^https?:\/\//i.test(store.website)) {
        const webLink = document.createElement('a');
        webLink.className = 'text-link-green';
        webLink.href = store.website;
        webLink.target = '_blank';
        webLink.rel = 'noopener';
        webLink.textContent = 'Store Site →';
        links.appendChild(webLink);
      }

      card.append(head, meta, links);
      return card;
    }

    function filterStores(query) {
      const q = query.trim().toLowerCase();
      if (!q) return retailers;
      return retailers.filter((store) => {
        const haystack = [
          store.name,
          store.city,
          store.zip,
          store.address
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });
    }

    function syncControls(query) {
      const clean = query.trim();
      const lower = clean.toLowerCase();

      if (heroInput && heroInput.value !== query) heroInput.value = query;
      if (atlasInput && atlasInput.value !== query) atlasInput.value = query;
      if (heroClear) heroClear.hidden = clean.length === 0;
      if (atlasClear) atlasClear.hidden = clean.length === 0;

      heroPills.forEach((pill) => {
        pill.classList.toggle('is-active', (pill.dataset.city || '').toLowerCase() === lower && lower !== '');
      });

      atlasChips.forEach((chip) => {
        const target = (chip.dataset.atlasCity || '').toLowerCase();
        chip.classList.toggle('is-active', target === lower);
      });
    }

    function renderResults() {
      const matches = filterStores(currentQuery);
      const total = retailers.length;
      const hasQuery = currentQuery.trim().length > 0;

      if (heroCount) {
        heroCount.textContent = hasQuery
          ? `${matches.length} Matching Store${matches.length === 1 ? '' : 's'}`
          : `${total} WA Partners`;
      }

      if (heroDrawer && heroList && heroSummary) {
        if (!hasQuery) {
          heroDrawer.hidden = true;
          heroList.innerHTML = '';
        } else {
          heroDrawer.hidden = false;
          heroList.innerHTML = '';
          const topMatches = matches.slice(0, 4);
          if (topMatches.length === 0) {
            const li = document.createElement('li');
            li.className = 'hero-result-item';
            li.textContent = `No WA stores matched "${currentQuery.trim()}".`;
            heroList.appendChild(li);
          } else {
            topMatches.forEach((store) => {
              const li = document.createElement('li');
              li.className = 'hero-result-item';

              const left = document.createElement('div');
              const name = document.createElement('strong');
              name.textContent = store.name;
              const sub = document.createElement('span');
              const loc = [store.address, formatLocation(store)].filter(Boolean).join(', ');
              sub.textContent = `${loc}${store.hours ? ' · ' + store.hours : ''}`;
              left.append(name, sub);

              const link = document.createElement('a');
              link.className = 'text-link-green';
              link.href = buildMapsUrl(store);
              link.target = '_blank';
              link.rel = 'noopener';
              link.textContent = 'Map →';

              li.append(left, link);
              heroList.appendChild(li);
            });
          }
          heroSummary.textContent = `Showing ${Math.min(4, matches.length)} of ${matches.length} matching stores`;
        }
      }

      if (atlasGrid && atlasCount && atlasEmpty && atlasLoadWrap) {
        atlasGrid.innerHTML = '';
        const shown = matches.slice(0, visibleLimit);

        if (matches.length === 0) {
          atlasCount.textContent = `0 of ${total} WA stores`;
          atlasEmpty.hidden = false;
          atlasLoadWrap.hidden = true;
        } else {
          atlasEmpty.hidden = true;
          const frag = document.createDocumentFragment();
          shown.forEach((store) => frag.appendChild(createStoreCard(store)));
          atlasGrid.appendChild(frag);
          atlasCount.textContent = hasQuery
            ? `Showing ${shown.length} of ${matches.length} matches (${total} total)`
            : `Showing ${shown.length} of ${total} WA retail partners`;
          atlasLoadWrap.hidden = shown.length >= matches.length;
        }
      }
    }

    function updateQuery(nextQuery, resetLimit = true) {
      currentQuery = nextQuery;
      if (resetLimit) visibleLimit = 12;
      syncControls(currentQuery);
      renderResults();
    }

    if (heroInput) {
      heroInput.addEventListener('input', (e) => updateQuery(e.target.value));
    }
    if (atlasInput) {
      atlasInput.addEventListener('input', (e) => updateQuery(e.target.value));
    }
    if (heroClear) {
      heroClear.addEventListener('click', () => {
        updateQuery('');
        if (heroInput) heroInput.focus();
      });
    }
    if (atlasClear) {
      atlasClear.addEventListener('click', () => {
        updateQuery('');
        if (atlasInput) atlasInput.focus();
      });
    }
    if (atlasEmptyReset) {
      atlasEmptyReset.addEventListener('click', () => updateQuery(''));
    }

    heroPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const city = pill.dataset.city || '';
        updateQuery(currentQuery.trim().toLowerCase() === city.toLowerCase() ? '' : city);
      });
    });

    atlasChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        updateQuery(chip.dataset.atlasCity || '');
      });
    });

    if (atlasLoadBtn) {
      atlasLoadBtn.addEventListener('click', () => {
        visibleLimit += 24;
        renderResults();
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
          renderResults();
        }
      })
      .catch(() => {
        if (atlasCount) {
          atlasCount.textContent = '388 WA partners — open /retailers.html to browse';
        }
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

    initHeader();
    initRoomSwitcher();
    initHerbarium();
    initBambooTabs();
    initRetailerFinder();
    initAgeGate();
  });
})();
