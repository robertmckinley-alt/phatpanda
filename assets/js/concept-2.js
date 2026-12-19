(() => {
  'use strict';

  // Flip to true before merging to production main
  const SHOW_AGE_GATE_ON_LOAD = false;
  const AGE_STORAGE_KEY = 'pp_age_verified';

  const BRAND_SPECS = {
    'phat-panda': {
      name: 'Phat Panda',
      category: 'FLOWER · CONCENTRATE',
      logo: '/assets/img/logos/PP-BlackGreen-Square.svg',
      desc: "Flagship craft flower & concentrates, Spokane Valley's #1 WA producer.",
      detail:
        "Signature indoor cultivars include Golden Pineapple, White Runtz, Wedding Cake, Lust, Beef Cake, and GMO—grown inside Grow Op Farms' 60,000+ sq ft Spokane Valley facility.",
      photo: '/assets/img/products/flower.jpg',
      photoAlt: 'Phat Panda Golden Pineapple flower jar',
      caption: 'PRODUCT PLATE · GOLDEN PINEAPPLE FLOWER'
    },
    dabstract: {
      name: 'Dabstract',
      category: 'CONCENTRATE · VAPE',
      logo: '/assets/img/logos/sub-brands/Dabstract%20Black.svg',
      desc: 'Fresh-frozen single-source live resin, diamonds & terpene vapes; 6x DOPE Cup & High Times Cup winner.',
      detail:
        'Apr 2026 Live Resin Spring Drop features Pineapple Mintz, Tropical Trifle, Blueberry Pancakes, and Apple Tartz alongside award-winning Orange Zkittlez and Point Break Live Rosin.',
      photo: '/assets/img/products/concentrate.jpg',
      photoAlt: 'Dabstract Live Resin concentrate jar',
      caption: 'PRODUCT PLATE · DABSTRACT LIVE RESIN'
    },
    'hot-sugar': {
      name: 'Hot Sugar',
      category: 'EDIBLE',
      logo: '/assets/img/logos/sub-brands/Hot%20Sugar%20Black.svg',
      desc: 'Bold fruit drops and confections crafted for vibrant flavor and precise 10mg dosing.',
      detail:
        'Consistently formulated for exact 10mg per-piece dosing in punchy fruit profiles including Watermelon Fruit Drops.',
      photo: '/assets/img/products/edible.jpg',
      photoAlt: 'Hot Sugar Watermelon Fruit Drops edible pouch',
      caption: 'PRODUCT PLATE · HOT SUGAR FRUIT DROPS'
    },
    'panda-pen': {
      name: 'Panda Pen',
      category: 'VAPE',
      logo: '/assets/img/logos/sub-brands/Panda%20Pen%20Black.svg',
      desc: 'High-potency 1g strain-specific vapes built for everyday portability.',
      detail:
        'Clean 1g strain-specific hardware engineered for reliable airflow and classic cultivar profiles like Green Crack Sativa.',
      photo: '/assets/img/products/vape.jpg',
      photoAlt: 'Panda Pen 1g Sativa Green Crack vape package',
      caption: 'PRODUCT PLATE · PANDA PEN 1G SATIVA'
    },
    bangers: {
      name: 'Bangers',
      category: 'PRE-ROLL',
      logo: '/assets/img/logos/sub-brands/Bangers%20Black.svg',
      desc: 'Infused and signature pre-rolls packed with full-bud flower.',
      detail:
        'Signature and infused pre-rolls packed with full-bud Spokane Valley indoor flower.',
      photo: '/assets/img/products/flower.jpg',
      photoAlt: 'Phat Panda indoor flower used in Bangers pre-rolls',
      caption: 'PRODUCT PLATE · FULL-BUD FLOWER LINE'
    },
    'juice-box': {
      name: 'Juice Box',
      category: 'VAPE',
      logo: '/assets/img/logos/sub-brands/Juice%20Box%20Full%20Color.svg',
      desc: 'Fruit-forward terpene vapes engineered for bold aroma and smooth draw.',
      detail:
        'Bright botanical and fruit-inspired terpene blends calibrated for clean vapor production from first draw to finish.',
      photo: '/assets/img/products/vape.jpg',
      photoAlt: 'Phat Panda vape hardware and packaging',
      caption: 'PRODUCT PLATE · TERPENE VAPE HARDWARE'
    },
    'cake-house': {
      name: 'Cake House',
      category: 'FLOWER',
      logo: '/assets/img/logos/sub-brands/cakehouse-stacked-004.svg',
      desc: 'Dessert-genetics indoor flower selected for dense frost and sweet aromatics.',
      detail:
        'Curated phenotypes from our 800-mother library spotlighting creamy, sweet dessert lineages such as Wedding Cake and Beef Cake.',
      photo: '/assets/img/hero/room-2-wedding-cake.jpg',
      photoAlt: 'Wedding Cake indoor flower canopy',
      caption: 'ROOM PLATE · WEDDING CAKE CULTIVATION'
    },
    'kandy-shoppe': {
      name: 'Kandy Shoppe',
      category: 'FLOWER',
      logo: '/assets/img/logos/sub-brands/Kandy%20Shoppe%20Logo.svg',
      desc: 'Candy-profile cultivars harvested from our Spokane Valley indoor rooms.',
      detail:
        'Aromatic confection-terpene selections cured in temperature-controlled vaults to preserve vibrant nose and trichome density.',
      photo: '/assets/img/hero/room-1-white-runtz.jpg',
      photoAlt: 'White Runtz indoor cannabis canopy',
      caption: 'ROOM PLATE · WHITE RUNTZ CULTIVATION'
    },
    'snickle-fritz': {
      name: 'Snickle Fritz',
      category: 'FLOWER · RESIN · VAPE',
      logo: '/assets/img/logos/sub-brands/SnickleFritz%20-%20Black.svg',
      desc: 'Value-forward Washington staple across flower, concentrates, and vapes.',
      detail:
        'Accessible everyday formats backed by the same Grow Op Farms cultivation standards and multi-stage quality testing.',
      photo: '/assets/img/products/flower.jpg',
      photoAlt: 'Washington indoor flower product',
      caption: 'PRODUCT PLATE · EVERYDAY WA STAPLE'
    },
    'hot-shotz': {
      name: 'Hot Shotz',
      category: 'BEVERAGE',
      logo: '/assets/img/logos/sub-brands/Hotshotz%20Black.svg',
      desc: 'Fast-acting cannabis-infused shots in bold fruit flavors.',
      detail:
        'Fast-acting cannabis-infused shots formulated in bold fruit flavors.',
      photo: '/assets/img/products/edible.jpg',
      photoAlt: 'Fruit-forward infused edible and beverage line',
      caption: 'PRODUCT PLATE · FRUIT INFUSION LINE'
    },
    eluzion: {
      name: 'Eluzion',
      category: 'FLOWER',
      logo: '/assets/img/logos/sub-brands/28Eluzion%20Blue.png',
      desc: 'Small-batch exotic indoor flower selections.',
      detail:
        'Small-batch exotic indoor flower selections grown at our Spokane Valley campus.',
      photo: '/assets/img/hero/room-3-lust.jpg',
      photoAlt: 'Small-batch exotic indoor flower canopy',
      caption: 'ROOM PLATE · EXOTIC INDOOR LOT'
    },
    firecracker: {
      name: 'Firecracker',
      category: 'PRE-ROLL',
      logo: '/assets/img/logos/sub-brands/Firecracker%20Full%20Color.svg',
      desc: 'High-impact pre-rolls built to spark any session.',
      detail:
        'Boldly rolled for even burn and high-terpene punch using indoor-grown Spokane Valley flower.',
      photo: '/assets/img/hero/room-4-beef-cake.jpg',
      photoAlt: 'Indoor cannabis canopy for Firecracker pre-rolls',
      caption: 'ROOM PLATE · HIGH-POTENCY HARVEST'
    }
  };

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

  function initHeroVideo() {
    const video = document.getElementById('hero-video');
    const toggle = document.getElementById('hero-motion-toggle');
    if (!video || !toggle) return;

    const label = toggle.querySelector('.motion-toggle-label');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncState = (paused) => {
      toggle.setAttribute('aria-pressed', String(paused));
      toggle.setAttribute('aria-label', paused ? 'Play hero background video' : 'Pause hero background video');
      if (label) {
        label.textContent = paused ? 'PLAY LOOP' : 'PAUSE LOOP';
      }
    };

    video.addEventListener('play', () => syncState(false));
    video.addEventListener('playing', () => syncState(false));
    video.addEventListener('pause', () => syncState(true));
    video.addEventListener('ended', () => syncState(true));

    if (reducedMotion.matches) {
      video.pause();
      syncState(true);
    } else {
      syncState(video.paused);
    }

    toggle.addEventListener('click', () => {
      if (video.paused) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            syncState(true);
          });
        }
      } else {
        video.pause();
      }
    });

    if (typeof reducedMotion.addEventListener === 'function') {
      reducedMotion.addEventListener('change', (e) => {
        if (e.matches) {
          video.pause();
          syncState(true);
        }
      });
    }
  }

  function initTabGroup(tabSelector, panelSelector, tabPanelAttr) {
    const tabs = Array.from(document.querySelectorAll(tabSelector));
    const panels = Array.from(document.querySelectorAll(panelSelector));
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
        const active = panel.id === targetId || (tabPanelAttr && panel.dataset[tabPanelAttr] === nextTab.dataset[tabPanelAttr]);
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

  function initStrainPlates() {
    const plateImg = document.getElementById('cultivation-plate-img');
    const pills = Array.from(document.querySelectorAll('.strain-pill'));
    if (!plateImg || !pills.length) return;
    const caption = plateImg.parentElement ? plateImg.parentElement.querySelector('.panel-caption') : null;

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const src = pill.getAttribute('data-plate-src');
        const cap = pill.getAttribute('data-plate-caption');
        if (!src) return;
        plateImg.src = src;
        plateImg.alt = `${pill.textContent.trim()} indoor cultivation plate`;
        if (caption && cap) {
          caption.textContent = cap;
        }
        pills.forEach((p) => p.classList.toggle('is-active', p === pill));
      });
    });
  }

  function initBrandMatrix() {
    const filterButtons = Array.from(document.querySelectorAll('[data-brand-filter]'));
    const rows = Array.from(document.querySelectorAll('.brand-row'));
    const dossierLogo = document.getElementById('dossier-logo');
    const dossierCat = document.getElementById('dossier-category');
    const dossierName = document.getElementById('dossier-name');
    const dossierDesc = document.getElementById('dossier-desc');
    const dossierDetail = document.getElementById('dossier-detail');
    const dossierPhoto = document.getElementById('dossier-photo');
    const dossierCaption = document.getElementById('dossier-caption');

    if (!rows.length) return;

    const selectBrand = (row) => {
      const id = row.getAttribute('data-brand-id');
      const spec = BRAND_SPECS[id];
      if (!spec) return;

      rows.forEach((r) => {
        const selected = r === row;
        r.classList.toggle('is-selected', selected);
        r.setAttribute('aria-expanded', String(selected));
      });

      if (dossierLogo) {
        dossierLogo.src = spec.logo;
        dossierLogo.alt = `${spec.name} logo`;
      }
      if (dossierCat) dossierCat.textContent = spec.category;
      if (dossierName) dossierName.textContent = spec.name;
      if (dossierDesc) dossierDesc.textContent = spec.desc;
      if (dossierDetail) dossierDetail.textContent = spec.detail;
      if (dossierPhoto) {
        dossierPhoto.src = spec.photo;
        dossierPhoto.alt = spec.photoAlt;
      }
      if (dossierCaption) dossierCaption.textContent = spec.caption;
    };

    rows.forEach((row) => {
      row.addEventListener('click', () => selectBrand(row));
    });

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-brand-filter') || 'all';
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        let firstVisible = null;
        let selectedStillVisible = false;

        rows.forEach((row) => {
          const cats = (row.getAttribute('data-categories') || '').split(/\s+/);
          const match = filter === 'all' || cats.includes(filter);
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

  function createRetailerCard(store) {
    const card = document.createElement('article');
    card.className = 'retailer-card';

    const top = document.createElement('div');
    const cityLabel = document.createElement('span');
    cityLabel.className = 'retailer-city mono-metric';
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

    const query = encodeURIComponent(`${store.name || ''} ${store.address || ''} ${store.city || ''} ${store.state || 'WA'} ${store.zip || ''}`.trim());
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

  function initRetailerTerminal() {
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

      countEl.textContent = `Showing ${slice.length} of ${filteredStores.length} matching (${allStores.length} total WA locations)`;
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
    initHeroVideo();
    initTabGroup('.facility-tab', '.facility-panel', 'stage');
    initTabGroup('.bamboo-tab', '.bamboo-panel', null);
    initStrainPlates();
    initBrandMatrix();
    initRetailerTerminal();
    initAgeGate();
  });
})();
