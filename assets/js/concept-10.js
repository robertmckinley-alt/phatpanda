(() => {
  'use strict';

  // Flip to true before merging this concept to production main.
  const SHOW_AGE_GATE_ON_LOAD = false;

  const BRAND_DOSSIERS = {
    'phat-panda': {
      name: 'Phat Panda',
      cat: 'Flower · Pre-Rolls · Vapes',
      badge: 'Flagship House Brand',
      logo: '/assets/img/logos/PP-BlackGreen-Square.svg',
      alt: 'Phat Panda logo',
      story: 'Flagship Washington indoor craft flower, pre-rolls, and vapes grown from an 800-mother genetic library in Spokane Valley. Ranked Washington’s #1 Tier-3 producer seven consecutive years (2019–2025).',
      accolades: [
        '#1 Washington Producer seven consecutive years (2019–2025)',
        '2020 Inlander Best of NW — Best Cannabis Brand',
        '80+ indoor strains cultivated at 2611 N Woodruff Rd'
      ]
    },
    'dabstract': {
      name: 'Dabstract',
      cat: 'Concentrates · Vapes',
      badge: 'Hydrocarbon Extraction',
      logo: '/assets/img/logos/sub-brands/Dabstract%20Black.svg',
      alt: 'Dabstract logo',
      story: 'Hydrocarbon live resin and distillate pioneer extracted in-house from fresh-frozen single-source flower. Expanding across WA, CA, MA, and licensed partnerships in MD and MO.',
      accolades: [
        '6 DOPE Cup placements (incl. 1st Live Resin & 1st Distillate)',
        '2019 High Times Cannabis Cup 1st Place Vape (Orange Zkittlez)',
        'Apr 2026 Live Resin Spring Drop: Pineapple Mintz, Tropical Trifle, Blueberry Pancakes, Apple Tartz'
      ]
    },
    'hot-sugar': {
      name: 'Hot Sugar',
      cat: 'Edibles',
      badge: 'In-House Confections',
      logo: '/assets/img/logos/sub-brands/Hot%20Sugar%20Black.svg',
      alt: 'Hot Sugar logo',
      story: 'Artisanal infused edibles and confections crafted in-house at our Spokane Valley kitchen for consistent dosing, bright fruit flavor, and dependable shelf quality.',
      accolades: [
        'In-house culinary & infusion formulation',
        'Precision batch consistency synced through Bamboo Trace',
        'Flagship Watermelon Fruit Drops & seasonal releases'
      ]
    },
    'panda-pen': {
      name: 'Panda Pen',
      cat: 'Vapes',
      badge: 'All-In-One Hardware',
      logo: '/assets/img/logos/sub-brands/Panda%20Pen%20Black.svg',
      alt: 'Panda Pen logo',
      story: 'Sleek 1g all-in-one disposable vape line engineered for clean airflow, effortless portability, and strain-true terpene expression across indica, sativa, and hybrid profiles.',
      accolades: [
        '1g all-in-one disposable vape hardware',
        'Strain-specific formulations powered by in-house oil',
        'Stocked across 388+ Washington retail storefronts'
      ]
    },
    'bangers': {
      name: 'Bangers',
      cat: 'Pre-Rolls',
      badge: 'Infused & Full-Bud',
      logo: '/assets/img/logos/sub-brands/Bangers%20Black.svg',
      alt: 'Bangers logo',
      story: 'Heavy-hitting infused pre-rolls packed with indoor Spokane Valley flower and potent concentrates—rolled for an even, slow burn from first spark to finish.',
      accolades: [
        'Full-bud indoor flower blended with house concentrates',
        '2018 DOPE Cup Washington Best Infused Pre-Roll lineage',
        'Engineered for even draw and high-potency sessions'
      ]
    },
    'juice-box': {
      name: 'Juice Box',
      cat: 'Vapes',
      badge: 'Fruit-Forward Terpenes',
      logo: '/assets/img/logos/sub-brands/Juice%20Box%20Full%20Color.svg',
      alt: 'Juice Box full color logo',
      story: 'Bold fruit-forward distillate and terpene vaporizers built for bright everyday flavor, unmistakable aroma, and smooth draws.',
      accolades: [
        'Vibrant fruit-terpene blends formulated in Spokane Valley',
        'Consistent oil clarity and hardware reliability',
        'Built for flavor-first Washington dispensary menus'
      ]
    },
    'cake-house': {
      name: 'Cake House',
      cat: 'Flower',
      badge: 'Dessert Genetics',
      logo: '/assets/img/logos/sub-brands/cakehouse-stacked-004.svg',
      alt: 'Cake House logo',
      story: 'Dessert-leaning indoor cultivars selected from our 800-mother library for heavy trichome frost, rich bakery nose, and creamy terpene profiles.',
      accolades: [
        'Curated sweet & creamy indoor phenotypes',
        'Slow-cured in climate-controlled Woodruff Rd rooms',
        'Small-batch quality at Tier-3 scale'
      ]
    },
    'kandy-shoppe': {
      name: 'Kandy Shoppe',
      cat: 'Edibles',
      badge: 'Sweet Confections',
      logo: '/assets/img/logos/sub-brands/Kandy%20Shoppe%20Logo.svg',
      alt: 'Kandy Shoppe full color logo',
      story: 'Playful fruit-forward cannabis candies and sweet confections made in Spokane Valley with reliable potency and vibrant flavor.',
      accolades: [
        'Crafted inside our dedicated Spokane Valley kitchen',
        'Lab-verified cannabinoid uniformity per piece',
        'Bright nostalgia-driven confection lineup'
      ]
    },
    'snickle-fritz': {
      name: 'Snickle Fritz',
      cat: 'Flower · Pre-Rolls',
      badge: 'Everyday WA Staple',
      logo: '/assets/img/logos/sub-brands/SnickleFritz%20-%20Black.svg',
      alt: 'Snickle Fritz logo',
      story: 'Approachable everyday Washington flower and pre-rolls delivering reliable value, clean burn, and consistent indoor cultivation standards.',
      accolades: [
        'High-velocity Washington everyday flower & pre-roll line',
        'Cultivated under the same Woodruff Road roof as Phat Panda',
        'Trusted across urban and regional WA markets'
      ]
    },
    'hot-shotz': {
      name: 'Hot Shotz',
      cat: 'Beverages',
      badge: 'Infused Beverages',
      logo: '/assets/img/logos/sub-brands/Hotshotz%20Black.svg',
      alt: 'Hot Shotz logo',
      story: 'Fast-acting infused cannabis beverages crafted for social sessions, predictable onset, and crisp fruit refreshment without smoke.',
      accolades: [
        'Ready-to-enjoy liquid cannabis format',
        'Formulated for clean taste and rapid onset',
        'Expands the 12-brand portfolio into functional beverages'
      ]
    },
    'pocket-rocket': {
      name: 'Pocket Rocket',
      cat: 'Vapes · Pod System',
      badge: 'Proprietary Gas Tanks',
      logo: '/assets/img/logos/sub-brands/Pocket-Rocket.png',
      alt: 'Pocket Rocket full color logo',
      story: 'Swap the Tank, Keep the Rocket — Phat Panda’s proprietary reloadable pod system pairing a compact 280mAh USB-C rechargeable battery with 1g & 2g postless Gas Tank pods for precision control and bold flavor.',
      accolades: [
        '1g & 2g reloadable postless Gas Tank pods (PCTG tank, 1.4ohm)',
        '1.8V–3.2V precision voltage control (0.1V steps), preheat & adjustable airflow',
        '280mAh USB-C battery with digital display & pass-through charging (12 finishes)'
      ]
    },
    'firecracker': {
      name: 'Firecracker',
      cat: 'Pre-Rolls',
      badge: 'High-Energy Pre-Rolls',
      logo: '/assets/img/logos/sub-brands/Firecracker%20Full%20Color.svg',
      alt: 'Firecracker full color logo',
      story: 'High-energy infused pre-rolls rolled for bold potency, lively terpene character, and a slow, even burn.',
      accolades: [
        'Indoor flower paired with potent house infusions',
        'Precision-packed for smooth airflow',
        'Built for celebrations and high-impact sessions'
      ]
    }
  };

  // Exact city-to-region lists from /assets/js/retailers.js
  const REGIONS = {
    'Seattle': ['Seattle', 'Bellevue', 'Renton', 'Burien', 'Tukwila', 'Shoreline', 'Kirkland', 'Redmond', 'Lynnwood', 'Bothell', 'Issaquah', 'Mercer Island', 'Edmonds', 'Everett', 'Federal Way', 'Kent', 'Auburn', 'SeaTac', 'Marysville', 'Arlington', 'Stanwood', 'Monroe', 'Snohomish', 'Lake Stevens', 'Granite Falls', 'Mukilteo', 'Kenmore', 'Mountlake Terrace', 'Woodinville', 'Lake Forest Park', 'Des Moines', 'Newcastle', 'Ballard', 'Capitol Hill', 'Queen Anne', 'Greenwood', 'Sodo', 'Fremont', 'Magnolia', 'White Center', 'Pioneer Square', 'Bellingham', 'Lynden', 'Ferndale', 'Birch Bay', 'Custer', 'Blaine', 'Sumas', 'Anacortes', 'Mount Vernon', 'Mt Vernon', 'Sedro Woolley', 'Burlington', 'Bow', 'Oak Harbor', 'Coupeville', 'Greenbank', 'Freeland', 'Langley', 'Clinton', 'Friday Harbor', 'Bainbridge Island', 'Vashon Island', 'Bothell', 'Sammamish', 'Gold Bar', 'Sultan'],
    'Vancouver': ['Vancouver', 'Camas', 'Battle Ground', 'Ridgefield', 'Washougal', 'Longview', 'Kelso', 'Woodland', 'Castle Rock', 'Cathlamet', 'Kalama', 'La Center', 'Seaview', 'Ilwaco', 'South Bend', 'Long Beach', 'Ocean Park', 'Raymond', 'Naselle', 'Chinook'],
    'Tri': ['Kennewick', 'Pasco', 'Richland', 'West Richland', 'Benton City', 'Burbank', 'Prosser', 'Connell', 'Eltopia', 'Mesa', 'Plymouth', 'Finley'],
    'Spokane': ['Spokane', 'Spokane Valley', 'Cheney', 'Pullman', 'Liberty Lake', 'Airway Heights', 'Deer Park', 'Colville', 'Walla Walla', 'Yakima', 'Wenatchee', 'Ellensburg', 'Moses Lake', 'East Wenatchee', 'Toppenish', 'Selah', 'Sunnyside', 'Othello', 'Quincy', 'Ephrata', 'Newport', 'Republic', 'Mead', 'Medical Lake', 'Clarkston', 'Omak', 'Okanogan', 'Tonasket', 'Leavenworth', 'Chelan', 'Brewster', 'Kettle Falls', 'Goldendale', 'Ritzville', 'Davenport', 'Sprague', 'Otis Orchards', 'Nine Mile Falls', 'Valley', 'Loon Lake', 'Twisp', 'Winthrop', 'Grand Coulee', 'Peshastin', 'Cle Elum', 'Cashmere', 'Manson', 'Mabton', 'Wapato', 'Granger', 'Grandview', 'Dayton', 'College Place', 'Pomeroy', 'Waitsburg', 'Asotin', 'Tekoa', 'Colfax', 'Rosalia', 'Garfield', 'Palouse', 'Endicott', 'Lacrosse', 'Oroville', 'Curlew', 'Northport', 'Ione', 'Metaline Falls', 'White Salmon', 'Stevenson', 'Bingen', 'Klickitat', 'Lyle', 'Glenwood'],
    'Tacoma': ['Tacoma', 'Lakewood', 'University Place', 'Puyallup', 'Gig Harbor', 'Olympia', 'Lacey', 'Tumwater', 'Bremerton', 'Port Orchard', 'Silverdale', 'Aberdeen', 'Hoquiam', 'Centralia', 'Chehalis', 'Shelton', 'Yelm', 'Bonney Lake', 'Sumner', 'Buckley', 'Enumclaw', 'Eatonville', 'Fife', 'Spanaway', 'Graham', 'Black Diamond', 'Maple Valley', 'Covington', 'Tenino', 'Rainier', 'Roy', 'Mineral', 'Ashford', 'Packwood', 'Morton', 'Mossyrock', 'Toledo', 'Winlock', 'Vader', 'Pe Ell', 'Cosmopolis', 'Westport', 'Tokeland', 'Montesano', 'Elma', 'Mccleary', 'Oakville', 'Rochester', 'Port Townsend', 'Port Angeles', 'Sequim', 'Forks', 'Port Hadlock', 'Chimacum', 'Kingston', 'Hansville', 'Poulsbo', 'Allyn', 'Belfair', 'Hoodsport', 'Quilcene', 'Brinnon', 'Carlsborg', 'Joyce', 'Neah Bay']
  };

  function escapeHtml(value) {
    if (value == null) return '';
    return String(value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[ch]);
  }

  function safeExternalUrl(url) {
    if (typeof url !== 'string') return '';
    const trimmed = url.trim();
    return /^https?:\/\//i.test(trimmed) ? trimmed : '';
  }

  function haversineMiles(lat1, lng1, lat2, lng2) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const R = 3958.8;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
  }

  async function fetchJsonWithTimeout(url, timeoutMs) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const res = await fetch(url, controller ? { signal: controller.signal } : undefined);
      if (!res.ok) return null;
      return await res.json();
    } catch (_) {
      return null;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function formatCityLine(r) {
    const city = r.city ? String(r.city).trim() : '';
    const rawState = r.state ? String(r.state).trim() : 'WA';
    const state = rawState || 'WA';
    const zip = r.zip ? String(r.zip).trim() : '';
    let base = state;
    if (city) {
      base = city.toLowerCase().endsWith(state.toLowerCase()) ? city : `${city}, ${state}`;
    }
    return zip ? `${base} ${zip}` : base;
  }

  function formatAddressHtml(r) {
    const addr = r.address ? String(r.address).trim() : '';
    const cityLine = formatCityLine(r);
    if (addr) {
      return `${escapeHtml(addr)}<br>${escapeHtml(cityLine)}`;
    }
    return escapeHtml(cityLine);
  }

  function regionFor(city) {
    if (!city) return 'Other';
    const c = String(city).toLowerCase();
    let best = null;
    let bestLen = 0;
    for (const [key, list] of Object.entries(REGIONS)) {
      for (const item of list) {
        if (c.includes(item.toLowerCase()) && item.length > bestLen) {
          best = key;
          bestLen = item.length;
        }
      }
    }
    return best || 'Other';
  }

  function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', () => {
      setOpen(drawer.hidden);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initBrandHouse() {
    const filterButtons = Array.from(document.querySelectorAll('.brand-filter'));
    const cards = Array.from(document.querySelectorAll('#brands-grid .brand-card'));
    const countEl = document.getElementById('brand-visible-count');
    const dossierLogo = document.getElementById('dossier-logo');
    const dossierCat = document.getElementById('dossier-cat');
    const dossierBadge = document.getElementById('dossier-badge');
    const dossierName = document.getElementById('dossier-name');
    const dossierStory = document.getElementById('dossier-story');
    const dossierAccolades = document.getElementById('dossier-accolades');
    if (!cards.length) return;

    let selectedKey = 'phat-panda';

    function renderDossier(key) {
      const data = BRAND_DOSSIERS[key];
      if (!data) return;
      selectedKey = key;

      if (dossierLogo) {
        dossierLogo.src = data.logo;
        dossierLogo.alt = data.alt;
      }
      if (dossierCat) dossierCat.textContent = data.cat;
      if (dossierBadge) dossierBadge.textContent = data.badge;
      if (dossierName) dossierName.textContent = data.name;
      if (dossierStory) dossierStory.textContent = data.story;
      if (dossierAccolades) {
        dossierAccolades.innerHTML = '';
        data.accolades.forEach((item) => {
          const li = document.createElement('li');
          li.textContent = item;
          dossierAccolades.appendChild(li);
        });
      }

      cards.forEach((card) => {
        const isCurrent = card.dataset.brand === key;
        card.classList.toggle('is-selected', isCurrent);
        card.setAttribute('aria-pressed', String(isCurrent));
      });
    }

    cards.forEach((card) => {
      card.addEventListener('click', () => {
        if (card.dataset.brand) renderDossier(card.dataset.brand);
      });
    });

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.cat || 'all';
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        let visibleCount = 0;
        let firstVisibleKey = null;
        let selectedStillVisible = false;

        cards.forEach((card) => {
          const cats = (card.dataset.cats || '').split(/\s+/);
          const show = cat === 'all' || cats.includes(cat);
          card.hidden = !show;
          if (show) {
            visibleCount += 1;
            if (!firstVisibleKey) firstVisibleKey = card.dataset.brand;
            if (card.dataset.brand === selectedKey) selectedStillVisible = true;
          }
        });

        if (countEl) {
          countEl.textContent = `Showing ${visibleCount} of ${cards.length} house brands`;
        }

        if (!selectedStillVisible && firstVisibleKey) {
          renderDossier(firstVisibleKey);
        }
      });
    });
  }

  function initRetailerMap() {
    const mapEl = document.getElementById('map');
    const searchInput = document.getElementById('search');
    const clearBtn = document.getElementById('search-clear');
    const regionBtns = Array.from(document.querySelectorAll('#region-filters button'));
    const countEl = document.getElementById('count');
    const resultsEl = document.getElementById('results');
    const geoStatusEl = document.getElementById('geo-status');
    const gpsBtn = document.getElementById('geo-gps-btn');
    const resetBtn = document.getElementById('geo-reset-btn');
    if (!mapEl || !resultsEl || !countEl) return;

    let retailers = [];
    let activeRegion = 'all';
    let query = '';
    let activeId = null;
    let map = null;
    let markerLayer = null;
    let userLocation = null;
    let userMarker = null;
    let userInteracted = false;
    let fullWaView = false;
    const markers = new Map();

    function formatDistanceLabel(r) {
      if (!userLocation || !userLocation.isInOrNearWA) return '';
      if (!Number.isFinite(r.distanceMi)) return '';
      return r.distanceMi.toFixed(1) + ' mi';
    }

    function popupHtml(r) {
      const safeSite = safeExternalUrl(r.website);
      const phoneClean = r.phone ? String(r.phone).replace(/[^0-9+]/g, '') : '';
      const distLabel = formatDistanceLabel(r);
      return '<div class="popup-head">' +
          '<h4 class="popup-name">' + escapeHtml(r.name) + '</h4>' +
          (distLabel ? '<span class="popup-dist">' + escapeHtml(distLabel) + '</span>' : '') +
        '</div>' +
        '<p class="popup-addr">' + formatAddressHtml(r) + '</p>' +
        (r.phone ? '<div class="popup-row"><a href="tel:' + escapeHtml(phoneClean) + '">' + escapeHtml(r.phone) + '</a></div>' : '') +
        (r.hours ? '<div class="popup-row">' + escapeHtml(r.hours) + '</div>' : '') +
        (safeSite ? '<div class="popup-row"><a href="' + escapeHtml(safeSite) + '" target="_blank" rel="noopener">Website &#8599;</a></div>' : '') +
        '<a class="popup-directions" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(r.lat + ',' + r.lng) + '">Get directions &#8599;</a>';
    }

    function filteredList() {
      return retailers.filter((r) => {
        if (activeRegion !== 'all' && r.region !== activeRegion) return false;
        if (!query) return true;
        const hay = [r.name, r.city, r.zip, r.address].filter(Boolean).join(' ').toLowerCase();
        return hay.includes(query);
      });
    }

    function scrollResultIntoPane(id) {
      const card = resultsEl.querySelector(`.locator-card[data-id="${id}"]`);
      if (!card) return;
      const targetTop = card.offsetTop - Math.max(0, (resultsEl.clientHeight - card.offsetHeight) / 2);
      resultsEl.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    }

    function focusRetailer(id, fromMarker) {
      userInteracted = true;
      activeId = id;
      const r = retailers.find((item) => item.id === id);
      if (!r) return;

      resultsEl.querySelectorAll('.locator-card').forEach((card) => {
        card.classList.toggle('is-active', Number(card.dataset.id) === id);
      });

      if (fromMarker) {
        scrollResultIntoPane(id);
      }

      if (r.lat && r.lng && map) {
        if (!fromMarker) {
          map.flyTo([r.lat, r.lng], 14, { duration: 0.6 });
          const m = markers.get(id);
          if (m) setTimeout(() => m.openPopup(), 650);
        }
      } else {
        const q = encodeURIComponent([r.name, r.city, r.state || 'WA', 'cannabis'].filter(Boolean).join(' '));
        window.open('https://www.google.com/maps/search/?api=1&query=' + q, '_blank', 'noopener');
      }
    }

    function render(options = {}) {
      const list = filteredList();
      countEl.textContent = String(list.length);
      if (clearBtn) clearBtn.hidden = query.length === 0;

      if (list.length === 0) {
        resultsEl.innerHTML = '<div class="locator-empty">No licensed WA retailers matched your search. Try a different city, ZIP, or region.</div>';
      } else {
        resultsEl.innerHTML = list.map((r) => {
          const hasCoords = Boolean(r.lat && r.lng);
          const safeSite = safeExternalUrl(r.website);
          const phoneClean = r.phone ? String(r.phone).replace(/[^0-9+]/g, '') : '';
          const distLabel = formatDistanceLabel(r);
          return '<div class="locator-card' + (r.id === activeId ? ' is-active' : '') + (!hasCoords ? ' is-list-only' : '') + '" data-id="' + r.id + '" tabindex="0" role="button">' +
            '<div class="locator-card-top">' +
              '<h3 class="locator-card-name">' + escapeHtml(r.name) + '</h3>' +
              (distLabel
                ? '<span class="locator-card-dist">' + escapeHtml(distLabel) + '</span>'
                : (!hasCoords ? '<span class="locator-card-badge">List Only &#8599;</span>' : '')) +
            '</div>' +
            '<p class="locator-card-addr">' + formatAddressHtml(r) + '</p>' +
            '<div class="locator-card-meta">' +
              (r.phone ? '<a href="tel:' + escapeHtml(phoneClean) + '">' + escapeHtml(r.phone) + '</a>' : '') +
              (safeSite ? '<a href="' + escapeHtml(safeSite) + '" target="_blank" rel="noopener">Website &#8599;</a>' : '') +
            '</div>' +
          '</div>';
        }).join('');

        resultsEl.querySelectorAll('.locator-card').forEach((card) => {
          card.addEventListener('click', () => focusRetailer(Number(card.dataset.id), false));
          card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              focusRetailer(Number(card.dataset.id), false);
            }
          });
        });

        resultsEl.querySelectorAll('.locator-card a').forEach((link) => {
          link.addEventListener('click', (e) => e.stopPropagation());
        });
      }

      if (map && markerLayer) {
        markerLayer.clearLayers();
        const withCoords = list.filter((r) => r.lat && r.lng);
        withCoords.forEach((r) => {
          const m = markers.get(r.id);
          if (m) markerLayer.addLayer(m);
        });

        if (options.resetView) {
          map.setView([47.5, -120.5], 7);
        } else if (activeRegion === 'all' && query === '') {
          if (userLocation && userLocation.isInOrNearWA && !fullWaView && (options.forceFit || !userInteracted)) {
            const nearestCoords = withCoords.slice(0, 8).map((r) => [r.lat, r.lng]);
            const bounds = L.latLngBounds([[userLocation.lat, userLocation.lng], ...nearestCoords]);
            if (bounds.isValid()) {
              map.fitBounds(bounds, { padding: [42, 42], maxZoom: 12 });
            } else {
              map.setView([47.5, -120.5], 7);
            }
          } else {
            map.setView([47.5, -120.5], 7);
          }
        } else if (withCoords.length) {
          const bounds = L.latLngBounds(withCoords.map((r) => [r.lat, r.lng]));
          if (bounds.isValid()) map.fitBounds(bounds, { padding: [36, 36], maxZoom: 12 });
        }
      }
    }

    function applyUserLocation(lat, lng, city, region, source, opts = {}) {
      let nearestMi = Infinity;
      retailers.forEach((r) => {
        const rLat = Number(r.lat);
        const rLng = Number(r.lng);
        if (r.lat != null && r.lng != null && Number.isFinite(rLat) && Number.isFinite(rLng)) {
          const d = haversineMiles(lat, lng, rLat, rLng);
          r.distanceMi = d;
          if (d < nearestMi) nearestMi = d;
        } else {
          r.distanceMi = Infinity;
        }
      });

      const regStr = String(region || '').trim();
      const regUpper = regStr.toUpperCase();
      const isInOrNearWA =
        regUpper === 'WA' ||
        regUpper === 'WASHINGTON' ||
        (lat >= 45.45 && lat <= 49.08 && lng >= -124.85 && lng <= -116.85) ||
        nearestMi <= 60;

      userLocation = {
        lat,
        lng,
        city: city ? String(city).trim() : '',
        region: regStr,
        source,
        isInOrNearWA
      };

      if (isInOrNearWA) {
        fullWaView = false;
        retailers.sort((a, b) => {
          const diff = a.distanceMi - b.distanceMi;
          if (diff !== 0) return diff;
          return String(a.name || '').localeCompare(String(b.name || ''));
        });

        retailers.forEach((r) => {
          const m = markers.get(r.id);
          if (m) m.setPopupContent(popupHtml(r));
        });

        if (map) {
          const userIcon = L.divIcon({
            className: '',
            html: '<div class="pp-user-marker" aria-label="Your location"></div>',
            iconSize: [22, 22],
            iconAnchor: [11, 11]
          });
          const title = source === 'gps' ? 'Your exact location' : 'Your approximate location';
          const stateDisplay = regUpper === 'WASHINGTON' ? 'WA' : regStr;
          const place = [userLocation.city, stateDisplay].filter(Boolean).join(', ');
          const popupContent = '<strong>' + escapeHtml(title) + '</strong>' + (place ? '<br>' + escapeHtml(place) : '');

          if (userMarker) {
            userMarker.setLatLng([lat, lng]).setPopupContent(popupContent);
          } else {
            userMarker = L.marker([lat, lng], { icon: userIcon, zIndexOffset: 900 }).addTo(map);
            userMarker.bindPopup(popupContent);
          }
        }

        if (geoStatusEl) {
          if (source === 'gps') {
            geoStatusEl.textContent = 'Closest to your exact GPS location';
          } else {
            const areaLabel = userLocation.city ? `${userLocation.city}, WA` : 'your area, WA';
            geoStatusEl.textContent = `Closest to ${areaLabel} (by IP)`;
          }
        }

        if (resetBtn) resetBtn.hidden = false;
        render({ forceFit: Boolean(opts.forceFit) });
      } else {
        if (userMarker && map) {
          map.removeLayer(userMarker);
          userMarker = null;
        }

        retailers.forEach((r) => {
          const m = markers.get(r.id);
          if (m) m.setPopupContent(popupHtml(r));
        });

        if (geoStatusEl) {
          const place = [userLocation.city, regStr].filter(Boolean).join(', ');
          geoStatusEl.textContent = `Located in ${place || 'outside WA'} · Showing ${retailers.length} WA retailers`;
        }

        if (resetBtn) resetBtn.hidden = true;
        render({ resetView: !userInteracted && activeRegion === 'all' && query === '' });
      }
    }

    async function detectUserLocation() {
      const params = new URLSearchParams(window.location.search);
      const qLat = parseFloat(params.get('lat'));
      const qLng = parseFloat(params.get('lng'));
      if (Number.isFinite(qLat) && Number.isFinite(qLng)) {
        applyUserLocation(
          qLat,
          qLng,
          params.get('city') || '',
          params.get('region') || '',
          'query'
        );
        return;
      }

      const vercelGeo = await fetchJsonWithTimeout('/api/geo', 2000);
      if (vercelGeo && vercelGeo.ok && Number.isFinite(Number(vercelGeo.lat)) && Number.isFinite(Number(vercelGeo.lng))) {
        applyUserLocation(
          Number(vercelGeo.lat),
          Number(vercelGeo.lng),
          vercelGeo.city || '',
          vercelGeo.region || '',
          'vercel-ip'
        );
        return;
      }

      const fallbackGeo = await fetchJsonWithTimeout('https://get.geojs.io/v1/ip/geo.json', 2500);
      if (fallbackGeo && Number.isFinite(Number(fallbackGeo.latitude)) && Number.isFinite(Number(fallbackGeo.longitude))) {
        applyUserLocation(
          Number(fallbackGeo.latitude),
          Number(fallbackGeo.longitude),
          fallbackGeo.city || '',
          fallbackGeo.region || '',
          'ip'
        );
        return;
      }

      if (geoStatusEl) {
        geoStatusEl.textContent = `Showing ${retailers.length} licensed WA retailers`;
      }
    }

    function bootMap(attempts) {
      if (typeof L === 'undefined') {
        if (attempts < 25) {
          setTimeout(() => bootMap(attempts + 1), 200);
        } else {
          resultsEl.innerHTML = '<div class="locator-empty">Map library unavailable. <a href="/retailers.html">Open full retailer directory &#8599;</a></div>';
        }
        return;
      }

      map = L.map('map', { zoomControl: true, scrollWheelZoom: false }).setView([47.5, -120.5], 7);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
      }).addTo(map);
      markerLayer = L.layerGroup().addTo(map);

      fetch('/assets/data/retailers.json')
        .then((res) => {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .then((data) => {
          if (!Array.isArray(data)) throw new Error('Invalid JSON');
          retailers = data.map((r, index) => ({
            ...r,
            id: index,
            region: regionFor(r.city),
            distanceMi: Infinity
          }));

          retailers.forEach((r) => {
            if (!r.lat || !r.lng) return;
            const icon = L.divIcon({
              className: '',
              html: '<div class="pp-marker">PP</div>',
              iconSize: [26, 26],
              iconAnchor: [13, 13]
            });
            const marker = L.marker([r.lat, r.lng], { icon });
            marker.bindPopup(popupHtml(r));
            marker.on('click', () => focusRetailer(r.id, true));
            markers.set(r.id, marker);
          });

          render();
          detectUserLocation();
        })
        .catch(() => {
          countEl.textContent = '388+';
          resultsEl.innerHTML = '<div class="locator-empty">Could not load retailer coordinates. <a href="/retailers.html">Open full-screen locator &#8599;</a></div>';
        });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        userInteracted = true;
        fullWaView = false;
        query = e.target.value.trim().toLowerCase();
        render();
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener('click', () => {
        userInteracted = true;
        query = '';
        searchInput.value = '';
        render();
        searchInput.focus();
      });
    }

    regionBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        userInteracted = true;
        fullWaView = false;
        regionBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        activeRegion = btn.dataset.region || 'all';
        render();
      });
    });

    if (gpsBtn) {
      gpsBtn.addEventListener('click', () => {
        if (!navigator.geolocation) {
          if (geoStatusEl) geoStatusEl.textContent = 'Exact GPS unavailable in this browser · Showing WA retailers';
          return;
        }
        if (geoStatusEl) geoStatusEl.textContent = 'Locating your exact GPS position…';
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            query = '';
            if (searchInput) searchInput.value = '';
            activeRegion = 'all';
            regionBtns.forEach((b) => {
              const isAll = (b.dataset.region || '') === 'all';
              b.classList.toggle('is-active', isAll);
              b.setAttribute('aria-pressed', String(isAll));
            });
            applyUserLocation(pos.coords.latitude, pos.coords.longitude, '', 'WA', 'gps', { forceFit: true });
          },
          (err) => {
            if (!geoStatusEl) return;
            if (err && err.code === 1) {
              geoStatusEl.textContent = 'GPS permission denied · Showing WA retailers';
            } else {
              geoStatusEl.textContent = 'GPS signal unavailable · Showing WA retailers';
            }
          },
          { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
        );
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        query = '';
        if (searchInput) searchInput.value = '';
        activeRegion = 'all';
        regionBtns.forEach((b) => {
          const isAll = (b.dataset.region || '') === 'all';
          b.classList.toggle('is-active', isAll);
          b.setAttribute('aria-pressed', String(isAll));
        });
        fullWaView = true;
        resetBtn.hidden = true;
        render({ resetView: true });
      });
    }

    bootMap(0);
  }

  function initBambooTabs() {
    const tabs = Array.from(document.querySelectorAll('.bamboo-tab'));
    const panels = Array.from(document.querySelectorAll('.bamboo-panel[role="tabpanel"]'));
    if (!tabs.length || !panels.length) return;

    function selectTab(tab) {
      const targetId = tab.getAttribute('aria-controls');
      if (!targetId) return;

      tabs.forEach((btn) => {
        const isActive = btn === tab;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
        btn.setAttribute('tabindex', isActive ? '0' : '-1');
      });

      panels.forEach((panel) => {
        panel.hidden = (panel.id !== targetId);
      });
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectTab(tab));
      tab.addEventListener('keydown', (e) => {
        let nextIndex = null;
        if (e.key === 'ArrowRight') {
          nextIndex = (index + 1) % tabs.length;
        } else if (e.key === 'ArrowLeft') {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (e.key === 'Home') {
          nextIndex = 0;
        } else if (e.key === 'End') {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex !== null) {
          e.preventDefault();
          const next = tabs[nextIndex];
          selectTab(next);
          next.focus();
        }
      });
    });
  }

  function initAgeGate() {
    const gate = document.getElementById('gate');
    const yesBtn = document.getElementById('g-yes');
    const noBtn = document.getElementById('g-no');
    const previewBtn = document.getElementById('preview-gate');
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
    initBrandHouse();
    initRetailerMap();
    initBambooTabs();
    initAgeGate();
  });
})();
