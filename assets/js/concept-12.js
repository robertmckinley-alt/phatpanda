(() => {
  'use strict';

  const SHOW_AGE_GATE_ON_LOAD = false;

  const ROOM_DATA = {
    'white-runtz': {
      title: 'Room 01 · White Runtz',
      img: '/assets/img/hero/room-1-white-runtz.jpg',
      alt: 'Indoor White Runtz cannabis canopy inside Phat Panda Spokane Valley cultivation room',
      note: 'Creamy confectionary aromatics and dense violet-flecked colas grown under precision indoor lighting at 2611 N Woodruff Rd.'
    },
    'wedding-cake': {
      title: 'Room 02 · Wedding Cake',
      img: '/assets/img/hero/room-2-wedding-cake.jpg',
      alt: 'Indoor Wedding Cake cannabis canopy inside Grow Op Farms Spokane Valley',
      note: 'Frosted dessert genetics selected from our 800-mother-plant library for rich trichome density and peppery-vanilla terpenes.'
    },
    'lust': {
      title: 'Room 03 · Lust',
      img: '/assets/img/hero/room-3-lust.jpg',
      alt: 'Indoor Lust cannabis canopy inside Phat Panda Spokane Valley facility',
      note: 'Expressive floral-berry indoor cultivar tended through independent climate zoning and slow Spokane Valley curing.'
    },
    'beef-cake': {
      title: 'Room 04 · Beef Cake',
      img: '/assets/img/hero/room-4-beef-cake.jpg',
      alt: 'Indoor Beef Cake cannabis canopy inside Phat Panda Spokane Valley facility',
      note: 'Heavyweight colas cultivated in dedicated Spokane Valley flowering bays with full seed-to-sale traceability via Bamboo.'
    }
  };

  const BRAND_SPOTLIGHTS = {
    'phat-panda': {
      name: 'Phat Panda',
      category: 'Flower · Pre-Rolls · Vapes',
      logo: '/assets/img/logos/PP-BlackGreen-Square.svg',
      logoAlt: 'Phat Panda brand mark',
      story: 'Founded in Spokane Valley in 2014, our flagship house anchors Grow Op Farms as Washington\'s #1-selling Tier-3 producer from 2019 through 2025—bringing indoor craft flower, pre-rolls, and strain-forward vapes to 388+ licensed retailers.',
      highlight: 'Flagship House · #1 WA Tier-3 Producer (2019–2025)'
    },
    'dabstract': {
      name: 'Dabstract',
      category: 'Concentrates · Vapes',
      logo: '/assets/img/logos/sub-brands/Dabstract%20Black.svg',
      logoAlt: 'Dabstract brand mark',
      story: 'Our single-source fresh-frozen live resin and distillate extraction house. Dabstract holds 6 DOPE Cup placements (including 1st Place Live Resin and 1st Place Distillate), won 1st Place Vape at the 2019 High Times Cannabis Cup (Orange Zkittlez), and released its Apr 2026 Spring Drop featuring Pineapple Mintz, Tropical Trifle, Blueberry Pancakes, and Apple Tartz.',
      highlight: '6 DOPE Cup Placements · Apr 2026 Spring Drop · WA, MD & MO'
    },
    'hot-sugar': {
      name: 'Hot Sugar',
      category: 'Edibles',
      logo: '/assets/img/logos/sub-brands/Hot%20Sugar%20Black.svg',
      logoAlt: 'Hot Sugar brand mark',
      story: 'Artisanal infused edibles and fruit confections crafted inside our Spokane Valley kitchen for vibrant flavor, consistent texture, and dependable 10mg single-piece dosing.',
      highlight: 'In-House Spokane Valley Confections · 10mg / 100mg Packs'
    },
    'panda-pen': {
      name: 'Panda Pen',
      category: 'Vapes',
      logo: '/assets/img/logos/sub-brands/Panda%20Pen%20Black.svg',
      logoAlt: 'Panda Pen brand mark',
      story: 'Our sleek 1g all-in-one disposable vape line engineered for an effortless draw and clean, strain-true flavor—spanning bright sativas, hybrids, and evening cultivars.',
      highlight: '1g All-in-One Disposable Vape · Strain-True Terpenes'
    },
    'bangers': {
      name: 'Bangers',
      category: 'Pre-Rolls',
      logo: '/assets/img/logos/sub-brands/Bangers%20Black.svg',
      logoAlt: 'Bangers brand mark',
      story: 'Potent infused pre-rolls blending indoor Spokane Valley flower with high-terpene extracts for slow, even combustion and full-spectrum aroma.',
      highlight: 'Infused Indoor Flower · High-Terpene Blend'
    },
    'juice-box': {
      name: 'Juice Box',
      category: 'Vapes',
      logo: '/assets/img/logos/sub-brands/Juice%20Box%20Full%20Color.svg',
      logoAlt: 'Juice Box brand mark',
      story: 'Fruit-forward vaporizers crafted for vibrant everyday terpene profiles and smooth, approachable flavor across Washington dispensary shelves.',
      highlight: 'Fruit-Forward Terpene Vaporizers'
    },
    'cake-house': {
      name: 'Cake House',
      category: 'Flower',
      logo: '/assets/img/logos/sub-brands/cakehouse-stacked-004.svg',
      logoAlt: 'Cake House brand mark',
      story: 'Dessert-leaning indoor cultivars selected from our 800-mother-plant library for heavy frost, rich creamy aromatics, and dense hand-trimmed buds.',
      highlight: 'Dessert-Genetics Indoor Flower'
    },
    'kandy-shoppe': {
      name: 'Kandy Shoppe',
      category: 'Edibles',
      logo: '/assets/img/logos/sub-brands/Kandy%20Shoppe%20Logo.svg',
      logoAlt: 'Kandy Shoppe brand mark',
      story: 'Sweet fruit-forward infused candies produced in-house in Spokane Valley with bold confection flavors and measured adult-use potency.',
      highlight: 'In-House Infused Candies'
    },
    'snickle-fritz': {
      name: 'Snickle Fritz',
      category: 'Flower · Pre-Rolls',
      logo: '/assets/img/logos/sub-brands/SnickleFritz%20-%20Black.svg',
      logoAlt: 'Snickle Fritz brand mark',
      story: 'Reliable everyday Washington indoor flower and pre-rolls delivering consistent Spokane Valley quality and accessible value across the state.',
      highlight: 'Everyday Washington Indoor Value'
    },
    'hot-shotz': {
      name: 'Hot Shotz',
      category: 'Beverages',
      logo: '/assets/img/logos/sub-brands/Hotshotz%20Black.svg',
      logoAlt: 'Hot Shotz brand mark',
      story: 'Crisp, fast-acting infused cannabis beverages crafted in bold fruit profiles for measured social sessions without smoke.',
      highlight: 'Fast-Acting Infused Cannabis Beverages'
    },
    'eluzion': {
      name: 'Eluzion',
      category: 'Flower',
      logo: '/assets/img/logos/sub-brands/28Eluzion%20Blue.png',
      logoAlt: 'Eluzion brand mark',
      story: 'Select indoor exotic genetics curated from small-batch Woodruff Road flowering bays for elevated aroma, structure, and visual appeal.',
      highlight: 'Select Indoor Exotic Genetics'
    },
    'firecracker': {
      name: 'Firecracker',
      category: 'Pre-Rolls',
      logo: '/assets/img/logos/sub-brands/Firecracker%20Full%20Color.svg',
      logoAlt: 'Firecracker brand mark',
      story: 'High-impact infused pre-rolls rolled for bold potency, clean ash, and slow burn from first spark to finish.',
      highlight: 'High-Impact Infused Pre-Rolls'
    }
  };

  const REGIONS = {
    'Seattle': ['Seattle', 'Bellevue', 'Renton', 'Burien', 'Tukwila', 'Shoreline', 'Kirkland', 'Redmond', 'Lynnwood', 'Bothell', 'Issaquah', 'Mercer Island', 'Edmonds', 'Everett', 'Federal Way', 'Kent', 'Auburn', 'SeaTac', 'Marysville', 'Arlington', 'Stanwood', 'Monroe', 'Snohomish', 'Lake Stevens', 'Granite Falls', 'Mukilteo', 'Kenmore', 'Mountlake Terrace', 'Woodinville', 'Lake Forest Park', 'Des Moines', 'Newcastle', 'Ballard', 'Capitol Hill', 'Queen Anne', 'Greenwood', 'Sodo', 'Fremont', 'Magnolia', 'White Center', 'Pioneer Square', 'Bellingham', 'Lynden', 'Ferndale', 'Birch Bay', 'Custer', 'Blaine', 'Sumas', 'Anacortes', 'Mount Vernon', 'Mt Vernon', 'Sedro Woolley', 'Burlington', 'Bow', 'Oak Harbor', 'Coupeville', 'Greenbank', 'Freeland', 'Langley', 'Clinton', 'Friday Harbor', 'Bainbridge Island', 'Vashon Island', 'Bothell', 'Sammamish', 'Gold Bar', 'Sultan'],
    'Vancouver': ['Vancouver', 'Camas', 'Battle Ground', 'Ridgefield', 'Washougal', 'Longview', 'Kelso', 'Woodland', 'Castle Rock', 'Cathlamet', 'Kalama', 'La Center', 'Seaview', 'Ilwaco', 'South Bend', 'Long Beach', 'Ocean Park', 'Raymond', 'Naselle', 'Chinook'],
    'Tri': ['Kennewick', 'Pasco', 'Richland', 'West Richland', 'Benton City', 'Burbank', 'Prosser', 'Connell', 'Eltopia', 'Mesa', 'Plymouth', 'Finley'],
    'Spokane': ['Spokane', 'Spokane Valley', 'Cheney', 'Pullman', 'Liberty Lake', 'Airway Heights', 'Deer Park', 'Colville', 'Walla Walla', 'Yakima', 'Wenatchee', 'Ellensburg', 'Moses Lake', 'East Wenatchee', 'Toppenish', 'Selah', 'Sunnyside', 'Othello', 'Quincy', 'Ephrata', 'Newport', 'Republic', 'Mead', 'Medical Lake', 'Clarkston', 'Omak', 'Okanogan', 'Tonasket', 'Leavenworth', 'Chelan', 'Brewster', 'Kettle Falls', 'Goldendale', 'Ritzville', 'Davenport', 'Sprague', 'Otis Orchards', 'Nine Mile Falls', 'Valley', 'Loon Lake', 'Twisp', 'Winthrop', 'Grand Coulee', 'Peshastin', 'Cle Elum', 'Cashmere', 'Manson', 'Mabton', 'Wapato', 'Granger', 'Grandview', 'Dayton', 'College Place', 'Pomeroy', 'Waitsburg', 'Asotin', 'Tekoa', 'Colfax', 'Rosalia', 'Garfield', 'Palouse', 'Endicott', 'Lacrosse', 'Oroville', 'Curlew', 'Northport', 'Ione', 'Metaline Falls', 'White Salmon', 'Stevenson', 'Bingen', 'Klickitat', 'Lyle', 'Glenwood'],
    'Tacoma': ['Tacoma', 'Lakewood', 'University Place', 'Puyallup', 'Gig Harbor', 'Olympia', 'Lacey', 'Tumwater', 'Bremerton', 'Port Orchard', 'Silverdale', 'Aberdeen', 'Hoquiam', 'Centralia', 'Chehalis', 'Shelton', 'Yelm', 'Bonney Lake', 'Sumner', 'Buckley', 'Enumclaw', 'Eatonville', 'Fife', 'Spanaway', 'Graham', 'Black Diamond', 'Maple Valley', 'Covington', 'Tenino', 'Rainier', 'Roy', 'Mineral', 'Ashford', 'Packwood', 'Morton', 'Mossyrock', 'Toledo', 'Winlock', 'Vader', 'Pe Ell', 'Cosmopolis', 'Westport', 'Tokeland', 'Montesano', 'Elma', 'Mccleary', 'Oakville', 'Rochester', 'Port Townsend', 'Port Angeles', 'Sequim', 'Forks', 'Port Hadlock', 'Chimacum', 'Kingston', 'Hansville', 'Poulsbo', 'Allyn', 'Belfair', 'Hoodsport', 'Quilcene', 'Brinnon', 'Carlsborg', 'Joyce', 'Neah Bay']
  };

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

  function escapeHtml(value) {
    if (value == null) return '';
    return String(value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function safeWebsiteUrl(url) {
    if (!url) return '';
    const trimmed = String(url).trim();
    return /^https?:\/\//i.test(trimmed) ? trimmed : '';
  }

  function formatCityStateZip(r) {
    const city = r.city ? String(r.city).trim() : '';
    const state = r.state ? String(r.state).trim() : 'WA';
    const zip = r.zip ? String(r.zip).trim() : '';
    const cityState = city ? `${city}, ${state}` : state;
    return zip ? `${cityState} ${zip}` : cityState;
  }

  function formatAddressHtml(r) {
    const street = r.address ? String(r.address).trim() : '';
    const line2 = formatCityStateZip(r);
    if (street) {
      return `${escapeHtml(street)}<br>${escapeHtml(line2)}`;
    }
    return escapeHtml(line2);
  }

  function initHeader() {
    const header = document.getElementById('site-header');
    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');

    if (header) {
      const syncScroll = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 10);
      };
      window.addEventListener('scroll', syncScroll, { passive: true });
      syncScroll();
    }

    if (toggle && drawer) {
      const closeDrawer = () => {
        drawer.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
      };

      toggle.addEventListener('click', () => {
        const willOpen = drawer.hidden;
        drawer.hidden = !willOpen;
        toggle.setAttribute('aria-expanded', String(willOpen));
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

  function initRoomViewer() {
    const buttons = Array.from(document.querySelectorAll('#room-controls .room-btn'));
    const img = document.getElementById('room-img');
    const titleEl = document.getElementById('room-title');
    const noteEl = document.getElementById('room-note');
    if (!buttons.length || !img || !titleEl || !noteEl) return;

    const selectRoom = (btn) => {
      const room = ROOM_DATA[btn.dataset.room];
      if (!room) return;
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      img.src = room.img;
      img.alt = room.alt;
      titleEl.textContent = room.title;
      noteEl.textContent = room.note;
    };

    buttons.forEach((btn, idx) => {
      btn.addEventListener('click', () => selectRoom(btn));
      btn.addEventListener('keydown', (event) => {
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

  function initBrandsDirectory() {
    const filterBtns = Array.from(document.querySelectorAll('#brand-filters .pill-btn'));
    const cards = Array.from(document.querySelectorAll('#brands-grid .brand-card'));
    const countEl = document.getElementById('brands-count');
    const spotlightLogo = document.getElementById('spotlight-logo');
    const spotlightCat = document.getElementById('spotlight-cat');
    const spotlightName = document.getElementById('spotlight-name');
    const spotlightStory = document.getElementById('spotlight-story');
    const spotlightHighlight = document.getElementById('spotlight-highlight');

    if (!cards.length) return;

    let activeBrandKey = 'phat-panda';

    const updateSpotlight = (key) => {
      const info = BRAND_SPOTLIGHTS[key];
      if (!info) return;
      activeBrandKey = key;

      cards.forEach((card) => {
        const selected = card.dataset.brand === key;
        card.classList.toggle('is-selected', selected);
        card.setAttribute('aria-pressed', String(selected));
      });

      if (spotlightLogo) {
        spotlightLogo.src = info.logo;
        spotlightLogo.alt = info.logoAlt;
      }
      if (spotlightCat) spotlightCat.textContent = info.category;
      if (spotlightName) spotlightName.textContent = info.name;
      if (spotlightStory) spotlightStory.textContent = info.story;
      if (spotlightHighlight) spotlightHighlight.textContent = info.highlight;
    };

    cards.forEach((card) => {
      card.addEventListener('click', () => {
        updateSpotlight(card.dataset.brand);
      });
    });

    if (filterBtns.length) {
      const applyFilter = (btn) => {
        const filter = btn.dataset.filter || 'all';
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        let visibleCount = 0;
        let firstVisibleKey = null;
        let activeStillVisible = false;

        cards.forEach((card) => {
          const cats = (card.dataset.categories || '').split(/\s+/);
          const show = filter === 'all' || cats.includes(filter);
          card.hidden = !show;
          if (show) {
            visibleCount += 1;
            if (!firstVisibleKey) firstVisibleKey = card.dataset.brand;
            if (card.dataset.brand === activeBrandKey) activeStillVisible = true;
          }
        });

        if (countEl) {
          countEl.textContent = `Showing ${visibleCount} of ${cards.length} brands`;
        }

        if (!activeStillVisible && firstVisibleKey) {
          updateSpotlight(firstVisibleKey);
        }
      };

      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => applyFilter(btn));
      });
    }

    updateSpotlight(activeBrandKey);
  }

  function initLocator() {
    const mapEl = document.getElementById('map');
    const resultsEl = document.getElementById('results');
    const countEl = document.getElementById('count');
    const searchEl = document.getElementById('search');
    const regionBtns = Array.from(document.querySelectorAll('#region-filters .region-btn'));

    if (!mapEl || !resultsEl || !countEl || !searchEl) return;

    if (typeof L === 'undefined') {
      setTimeout(initLocator, 200);
      return;
    }

    const DEFAULT_CENTER = [47.5, -120.5];
    const DEFAULT_ZOOM = 7;

    const map = L.map('map', {
      zoomControl: true,
      scrollWheelZoom: false
    }).setView(DEFAULT_CENTER, DEFAULT_ZOOM);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
    }).addTo(map);

    const markerLayer = L.layerGroup().addTo(map);
    const markers = new Map();

    let retailers = [];
    let activeRegion = 'all';
    let query = '';
    let activeId = null;

    function popupHtml(r) {
      const site = safeWebsiteUrl(r.website);
      return `<h4 class="popup-name">${escapeHtml(r.name)}</h4>` +
        `<p class="popup-addr">${formatAddressHtml(r)}</p>` +
        (r.phone ? `<div class="popup-row"><a href="tel:${escapeHtml(r.phone.replace(/[^0-9+]/g, ''))}">${escapeHtml(r.phone)}</a></div>` : '') +
        (r.hours ? `<div class="popup-row">${escapeHtml(r.hours)}</div>` : '') +
        (site ? `<div class="popup-row"><a href="${escapeHtml(site)}" target="_blank" rel="noopener">Visit website</a></div>` : '') +
        `<a class="popup-directions" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(String(r.lat))},${encodeURIComponent(String(r.lng))}">Get directions</a>`;
    }

    function filteredList() {
      return retailers.filter((r) => {
        if (activeRegion !== 'all' && r.region !== activeRegion) return false;
        if (!query) return true;
        const hay = `${r.name || ''} ${r.city || ''} ${r.zip || ''} ${r.address || ''}`.toLowerCase();
        return hay.includes(query);
      });
    }

    function scrollCardInsideResults(cardEl) {
      if (!cardEl || !resultsEl) return;
      const top = cardEl.offsetTop - resultsEl.offsetTop;
      const bottom = top + cardEl.offsetHeight;
      const viewTop = resultsEl.scrollTop;
      const viewBottom = viewTop + resultsEl.clientHeight;
      if (top < viewTop || bottom > viewBottom) {
        resultsEl.scrollTop = Math.max(0, top - 12);
      }
    }

    function focusRetailer(id, fromMarker) {
      activeId = id;
      const retailer = retailers.find((item) => item.id === id);
      if (!retailer) return;

      let activeCard = null;
      resultsEl.querySelectorAll('.locator-card').forEach((card) => {
        const isMatch = Number(card.dataset.id) === id;
        card.classList.toggle('is-active', isMatch);
        if (isMatch) activeCard = card;
      });

      if (activeCard) {
        scrollCardInsideResults(activeCard);
      }

      if (retailer.lat && retailer.lng) {
        if (!fromMarker) {
          map.flyTo([retailer.lat, retailer.lng], 14, { duration: 0.6 });
          const marker = markers.get(id);
          if (marker) {
            setTimeout(() => {
              if (markerLayer.hasLayer(marker)) {
                marker.openPopup();
              }
            }, 650);
          }
        }
      } else if (!fromMarker) {
        const searchTerms = [retailer.name, retailer.city, retailer.state || 'WA', 'cannabis'].filter(Boolean).join(' ');
        window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(searchTerms)}`, '_blank', 'noopener');
      }
    }

    function render() {
      const list = filteredList();
      countEl.textContent = String(list.length);

      if (list.length === 0) {
        resultsEl.innerHTML = '<div class="locator-empty">No licensed Washington retailers match your search. Try another city, ZIP code, or region.</div>';
      } else {
        resultsEl.innerHTML = list.map((r) => {
          const hasCoords = Boolean(r.lat && r.lng);
          const site = safeWebsiteUrl(r.website);
          const phoneHref = r.phone ? r.phone.replace(/[^0-9+]/g, '') : '';
          return `<div class="locator-card${r.id === activeId ? ' is-active' : ''}${!hasCoords ? ' is-list-only' : ''}" data-id="${r.id}" tabindex="0" role="button">` +
            `<div class="locator-card-top">` +
              `<h3 class="locator-card-name">${escapeHtml(r.name)}</h3>` +
              (!hasCoords ? `<span class="locator-card-badge">List only</span>` : '') +
            `</div>` +
            `<p class="locator-card-addr">${formatAddressHtml(r)}</p>` +
            `<div class="locator-card-meta">` +
              (r.phone ? `<a href="tel:${escapeHtml(phoneHref)}">${escapeHtml(r.phone)}</a>` : '') +
              (site ? `<a href="${escapeHtml(site)}" target="_blank" rel="noopener">Website</a>` : '') +
            `</div>` +
          `</div>`;
        }).join('');

        resultsEl.querySelectorAll('.locator-card').forEach((card) => {
          card.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', (event) => {
              event.stopPropagation();
            });
          });
          card.addEventListener('click', () => focusRetailer(Number(card.dataset.id), false));
          card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              focusRetailer(Number(card.dataset.id), false);
            }
          });
        });
      }

      markerLayer.clearLayers();
      const withCoords = list.filter((r) => r.lat && r.lng);
      withCoords.forEach((r) => {
        const marker = markers.get(r.id);
        if (marker) markerLayer.addLayer(marker);
      });

      if (activeRegion === 'all' && !query) {
        map.setView(DEFAULT_CENTER, DEFAULT_ZOOM);
      } else if (withCoords.length > 0) {
        const bounds = L.latLngBounds(withCoords.map((r) => [r.lat, r.lng]));
        if (bounds.isValid()) {
          map.fitBounds(bounds, { padding: [36, 36], maxZoom: 12 });
        }
      }
    }

    fetch('/assets/data/retailers.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        retailers = data.map((r, idx) => ({
          ...r,
          id: idx,
          region: regionFor(r.city)
        }));

        retailers.forEach((r) => {
          if (!r.lat || !r.lng) return;
          const icon = L.divIcon({
            className: '',
            html: '<div class="pp-marker">PP</div>',
            iconSize: [26, 26],
            iconAnchor: [13, 13]
          });
          const marker = L.marker([r.lat, r.lng], { icon, title: r.name || 'Phat Panda Retailer' });
          marker.bindPopup(popupHtml(r));
          marker.on('click', () => focusRetailer(r.id, true));
          markers.set(r.id, marker);
        });

        render();
      })
      .catch(() => {
        resultsEl.innerHTML = '<div class="locator-empty">Could not load Washington retailer directory. Please refresh or open the full-screen map.</div>';
      });

    searchEl.addEventListener('input', (event) => {
      query = event.target.value.trim().toLowerCase();
      render();
    });

    regionBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        regionBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        activeRegion = btn.dataset.region || 'all';
        render();
      });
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
    const previewBtn = document.getElementById('preview-gate');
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
    initRoomViewer();
    initBrandsDirectory();
    initLocator();
    initBambooTabs();
    initAgeGate();
  });
})();
