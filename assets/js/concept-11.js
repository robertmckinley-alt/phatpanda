/* Concept 11 — Dark Flagship Brand House */
(function () {
  'use strict';

  const SHOW_AGE_GATE_ON_LOAD = false;
  const AGE_STORAGE_KEY = 'pp_age_verified_21';

  /* ---------- Utilities ---------- */
  function escapeHtml(value) {
    if (value == null) return '';
    return String(value).replace(/[&<>"']/g, function (ch) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[ch];
    });
  }

  function isSafeHttpUrl(url) {
    return typeof url === 'string' && /^https?:\/\//i.test(url.trim());
  }

  /* ---------- Mobile Drawer ---------- */
  function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    }

    toggle.addEventListener('click', function () {
      setOpen(drawer.hidden);
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ---------- House of 12 Brands Filter & Spotlight ---------- */
  function initBrandsShowcase() {
    const filterButtons = document.querySelectorAll('.filter-pill[data-brand-filter]');
    const brandCards = Array.from(document.querySelectorAll('.brand-card[data-brand]'));
    const countEl = document.getElementById('brand-count');
    const logoEl = document.getElementById('spotlight-logo');
    const catEl = document.getElementById('spotlight-cat');
    const nameEl = document.getElementById('spotlight-name');
    const descEl = document.getElementById('spotlight-desc');
    const accoladeEl = document.getElementById('spotlight-accolade');

    if (!brandCards.length) return;

    const BRANDS = {
      'phat-panda': {
        logo: '/assets/img/logos/PP-BlackGreen-Square.svg',
        alt: 'Phat Panda logo',
        cat: 'Flower · Pre-Rolls · Vapes',
        name: 'PHAT PANDA',
        desc: 'Flagship indoor Washington flower, pre-rolls, and vapes; #1 WA producer 2019–2025.',
        accolade: 'Stewarding 80+ strains and 800 mother plants inside our 60,000+ sq ft Spokane Valley facility — led by Golden Pineapple, White Runtz, Wedding Cake, and GMO.'
      },
      'dabstract': {
        logo: '/assets/img/logos/sub-brands/Dabstract%20Black.svg',
        alt: 'Dabstract logo',
        cat: 'Concentrates · Vapes',
        name: 'DABSTRACT',
        desc: 'Fresh-frozen live resin & distillate extraction house.',
        accolade: '6 DOPE Cup placements (incl. 1st Live Resin & 1st Distillate), 2019 High Times Cannabis Cup 1st Place Vape (Orange Zkittlez), and the Apr 2026 Spring Drop (Pineapple Mintz, Tropical Trifle, Blueberry Pancakes, Apple Tartz).'
      },
      'hot-sugar': {
        logo: '/assets/img/logos/sub-brands/Hot%20Sugar%20Black.svg',
        alt: 'Hot Sugar logo',
        cat: 'Edibles',
        name: 'HOT SUGAR',
        desc: 'Infused artisan confections crafted in Spokane Valley for bold flavor and consistency.',
        accolade: 'Produced in our dedicated in-house Spokane Valley kitchen for reliable cannabinoid calibration and vibrant fruit profiles.'
      },
      'panda-pen': {
        logo: '/assets/img/logos/sub-brands/Panda%20Pen%20Black.svg',
        alt: 'Panda Pen logo',
        cat: 'Vapes',
        name: 'PANDA PEN',
        desc: '1g all-in-one disposable vape built for smooth draw and strain-forward flavor.',
        accolade: 'Sleek ready-to-enjoy 1g all-in-one hardware engineered for clean airflow and consistent potency.'
      },
      'bangers': {
        logo: '/assets/img/logos/sub-brands/Bangers%20Black.svg',
        alt: 'Bangers logo',
        cat: 'Pre-Rolls',
        name: 'BANGERS',
        desc: 'Potent infused pre-rolls combining indoor flower with high-terpene extracts.',
        accolade: 'Crafted from whole Spokane Valley indoor flower paired with house extracts for clean, even combustion.'
      },
      'juice-box': {
        logo: '/assets/img/logos/sub-brands/Juice%20Box%20Full%20Color.svg',
        alt: 'Juice Box logo',
        cat: 'Vapes',
        name: 'JUICE BOX',
        desc: 'Bright, fruit-forward vaporizers formulated for bold everyday flavor.',
        accolade: 'Aroma-driven botanical and terpene profiles crafted for smooth, expressive vapor.'
      },
      'cake-house': {
        logo: '/assets/img/logos/sub-brands/cakehouse-stacked-004.svg',
        alt: 'Cake House logo',
        cat: 'Flower',
        name: 'CAKE HOUSE',
        desc: 'Dessert-profile indoor genetics grown for dense frost and sweet aroma.',
        accolade: 'Focused on rich confection-inspired cultivars cultivated and cured in small Spokane Valley batches.'
      },
      'kandy-shoppe': {
        logo: '/assets/img/logos/sub-brands/Kandy%20Shoppe%20Logo.svg',
        alt: 'Kandy Shoppe logo',
        cat: 'Edibles',
        name: 'KANDY SHOPPE',
        desc: 'Nostalgic fruit-forward infused candies made in-house.',
        accolade: 'Sweet shoppe flavors produced under Grow Op Farms quality standards for consistent everyday dosing.'
      },
      'snickle-fritz': {
        logo: '/assets/img/logos/sub-brands/SnickleFritz%20-%20Black.svg',
        alt: 'Snickle Fritz logo',
        cat: 'Flower · Pre-Rolls',
        name: 'SNICKLE FRITZ',
        desc: 'Dependable everyday Washington flower and pre-rolls built for approachable value.',
        accolade: 'High-value staple grown in the same indoor Spokane Valley rooms as our flagship tier.'
      },
      'hot-shotz': {
        logo: '/assets/img/logos/sub-brands/Hotshotz%20Black.svg',
        alt: 'Hot Shotz logo',
        cat: 'Beverages',
        name: 'HOT SHOTZ',
        desc: 'Crisp, fast-acting infused beverages built for effortless sessions.',
        accolade: 'Pocket-sized cannabis-infused fruit tonics formulated for clean taste and rapid onset.'
      },
      'pocket-rocket': {
        logo: '/assets/img/logos/sub-brands/Pocket-Rocket.png',
        alt: 'Pocket Rocket logo',
        cat: 'Vapes · Pod System',
        name: 'POCKET ROCKET',
        desc: 'Swap the Tank, Keep the Rocket — Phat Panda\'s proprietary reloadable pod system pairing a 280mAh USB-C rechargeable battery with 1g & 2g postless Gas Tank pods.',
        accolade: 'Engineered with 1.8V–3.2V precision voltage control (0.1V increments), preheat function, digital voltage & battery display, adjustable airflow, pass-through USB-C charging, and 12 signature finishes in a compact 74.3mm × 45mm × 21mm pocket body.'
      },
      'firecracker': {
        logo: '/assets/img/logos/sub-brands/Firecracker%20Full%20Color.svg',
        alt: 'Firecracker logo',
        cat: 'Pre-Rolls',
        name: 'FIRECRACKER',
        desc: 'High-impact infused pre-rolls engineered for slow, potent burn.',
        accolade: 'Packed for heavy terpene punch and sustained combustion from spark to finish.'
      }
    };

    function selectBrand(slug) {
      const data = BRANDS[slug];
      if (!data) return;

      brandCards.forEach(function (card) {
        const isMatch = card.getAttribute('data-brand') === slug;
        card.classList.toggle('is-selected', isMatch);
        card.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      });

      if (logoEl) {
        logoEl.src = data.logo;
        logoEl.alt = data.alt;
      }
      if (catEl) catEl.textContent = data.cat;
      if (nameEl) nameEl.textContent = data.name;
      if (descEl) descEl.textContent = data.desc;
      if (accoladeEl) accoladeEl.textContent = data.accolade;
    }

    brandCards.forEach(function (card) {
      card.addEventListener('click', function () {
        selectBrand(card.getAttribute('data-brand'));
      });
    });

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-brand-filter');

        filterButtons.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        let visibleCount = 0;
        let firstVisible = null;
        let selectedStillVisible = false;

        brandCards.forEach(function (card) {
          const cats = (card.getAttribute('data-categories') || '').split(/\s+/);
          const show = filter === 'all' || cats.indexOf(filter) !== -1;
          card.hidden = !show;
          if (show) {
            visibleCount += 1;
            if (!firstVisible) firstVisible = card;
            if (card.classList.contains('is-selected')) selectedStillVisible = true;
          }
        });

        if (countEl) {
          countEl.textContent = visibleCount === 1 ? '1 brand shown' : visibleCount + ' brands shown';
        }

        if (!selectedStillVisible && firstVisible) {
          selectBrand(firstVisible.getAttribute('data-brand'));
        }
      });
    });
  }

  /* ---------- Embedded Dark Interactive WA Leaflet Locator ---------- */
  function initLocator() {
    const mapEl = document.getElementById('map');
    const resultsEl = document.getElementById('results');
    const searchEl = document.getElementById('search');
    const countEl = document.getElementById('count');
    const regionBtns = document.querySelectorAll('#region-filters button[data-region]');
    const geoStatusEl = document.getElementById('geo-status');
    const geoGpsBtn = document.getElementById('geo-gps-btn');
    const geoResetBtn = document.getElementById('geo-reset-btn');

    if (!mapEl || !resultsEl || !searchEl || !countEl) return;

    const REGIONS = {
      Seattle: ['Seattle', 'Bellevue', 'Renton', 'Burien', 'Tukwila', 'Shoreline', 'Kirkland', 'Redmond', 'Lynnwood', 'Bothell', 'Issaquah', 'Mercer Island', 'Edmonds', 'Everett', 'Federal Way', 'Kent', 'Auburn', 'SeaTac', 'Marysville', 'Arlington', 'Stanwood', 'Monroe', 'Snohomish', 'Lake Stevens', 'Granite Falls', 'Mukilteo', 'Kenmore', 'Mountlake Terrace', 'Woodinville', 'Lake Forest Park', 'Des Moines', 'Newcastle', 'Ballard', 'Capitol Hill', 'Queen Anne', 'Greenwood', 'Sodo', 'Fremont', 'Magnolia', 'White Center', 'Pioneer Square', 'Bellingham', 'Lynden', 'Ferndale', 'Birch Bay', 'Custer', 'Blaine', 'Sumas', 'Anacortes', 'Mount Vernon', 'Mt Vernon', 'Sedro Woolley', 'Burlington', 'Bow', 'Oak Harbor', 'Coupeville', 'Greenbank', 'Freeland', 'Langley', 'Clinton', 'Friday Harbor', 'Bainbridge Island', 'Vashon Island', 'Bothell', 'Sammamish', 'Gold Bar', 'Sultan'],
      Vancouver: ['Vancouver', 'Camas', 'Battle Ground', 'Ridgefield', 'Washougal', 'Longview', 'Kelso', 'Woodland', 'Castle Rock', 'Cathlamet', 'Kalama', 'La Center', 'Seaview', 'Ilwaco', 'South Bend', 'Long Beach', 'Ocean Park', 'Raymond', 'Naselle', 'Chinook'],
      Tri: ['Kennewick', 'Pasco', 'Richland', 'West Richland', 'Benton City', 'Burbank', 'Prosser', 'Connell', 'Eltopia', 'Mesa', 'Plymouth', 'Finley'],
      Spokane: ['Spokane', 'Spokane Valley', 'Cheney', 'Pullman', 'Liberty Lake', 'Airway Heights', 'Deer Park', 'Colville', 'Walla Walla', 'Yakima', 'Wenatchee', 'Ellensburg', 'Moses Lake', 'East Wenatchee', 'Toppenish', 'Selah', 'Sunnyside', 'Othello', 'Quincy', 'Ephrata', 'Newport', 'Republic', 'Mead', 'Medical Lake', 'Clarkston', 'Omak', 'Okanogan', 'Tonasket', 'Leavenworth', 'Chelan', 'Brewster', 'Kettle Falls', 'Goldendale', 'Ritzville', 'Davenport', 'Sprague', 'Otis Orchards', 'Nine Mile Falls', 'Valley', 'Loon Lake', 'Twisp', 'Winthrop', 'Grand Coulee', 'Peshastin', 'Cle Elum', 'Cashmere', 'Manson', 'Mabton', 'Wapato', 'Granger', 'Grandview', 'Dayton', 'College Place', 'Pomeroy', 'Waitsburg', 'Asotin', 'Tekoa', 'Colfax', 'Rosalia', 'Garfield', 'Palouse', 'Endicott', 'Lacrosse', 'Oroville', 'Curlew', 'Northport', 'Ione', 'Metaline Falls', 'White Salmon', 'Stevenson', 'Bingen', 'Klickitat', 'Lyle', 'Glenwood'],
      Tacoma: ['Tacoma', 'Lakewood', 'University Place', 'Puyallup', 'Gig Harbor', 'Olympia', 'Lacey', 'Tumwater', 'Bremerton', 'Port Orchard', 'Silverdale', 'Aberdeen', 'Hoquiam', 'Centralia', 'Chehalis', 'Shelton', 'Yelm', 'Bonney Lake', 'Sumner', 'Buckley', 'Enumclaw', 'Eatonville', 'Fife', 'Spanaway', 'Graham', 'Black Diamond', 'Maple Valley', 'Covington', 'Tenino', 'Rainier', 'Roy', 'Mineral', 'Ashford', 'Packwood', 'Morton', 'Mossyrock', 'Toledo', 'Winlock', 'Vader', 'Pe Ell', 'Cosmopolis', 'Westport', 'Tokeland', 'Montesano', 'Elma', 'Mccleary', 'Oakville', 'Rochester', 'Port Townsend', 'Port Angeles', 'Sequim', 'Forks', 'Port Hadlock', 'Chimacum', 'Kingston', 'Hansville', 'Poulsbo', 'Allyn', 'Belfair', 'Hoodsport', 'Quilcene', 'Brinnon', 'Carlsborg', 'Joyce', 'Neah Bay']
    };

    function regionFor(city) {
      if (!city) return 'Other';
      const c = String(city).toLowerCase();
      let best = null;
      let bestLen = 0;
      Object.entries(REGIONS).forEach(function (entry) {
        const key = entry[0];
        const list = entry[1];
        for (let i = 0; i < list.length; i += 1) {
          const item = list[i];
          if (c.indexOf(item.toLowerCase()) !== -1 && item.length > bestLen) {
            best = key;
            bestLen = item.length;
          }
        }
      });
      return best || 'Other';
    }

    function formatLocationLine(r) {
      const stateZip = [r.state, r.zip].filter(Boolean).join(' ');
      if (r.city && stateZip) {
        return escapeHtml(r.city) + ', ' + escapeHtml(stateZip);
      }
      if (r.city) {
        return escapeHtml(r.city);
      }
      if (stateZip) {
        return escapeHtml(stateZip);
      }
      return 'Washington';
    }

    function formatAddressHtml(r) {
      const locLine = formatLocationLine(r);
      if (r.address) {
        return escapeHtml(r.address) + '<br>' + locLine;
      }
      return locLine;
    }

    function haversineMiles(lat1, lng1, lat2, lng2) {
      const toRad = function (deg) { return (deg * Math.PI) / 180; };
      const R = 3958.8;
      const dLat = toRad(lat2 - lat1);
      const dLng = toRad(lng2 - lng1);
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
        Math.sin(dLng / 2) * Math.sin(dLng / 2);
      const d = 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return Math.round(d * 10) / 10;
    }

    function fetchJsonWithTimeout(url, timeoutMs) {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = controller ? setTimeout(function () { controller.abort(); }, timeoutMs) : null;
      return fetch(url, controller ? { signal: controller.signal } : {})
        .then(function (res) {
          if (timer) clearTimeout(timer);
          if (!res.ok) return null;
          return res.json();
        })
        .catch(function () {
          if (timer) clearTimeout(timer);
          return null;
        });
    }

    let RETAILERS = [];
    let activeRegion = 'all';
    let query = '';
    let activeId = null;
    let map = null;
    let markerLayer = null;
    let userLocation = null;
    let userMarker = null;
    let userInteracted = false;
    const markers = new Map();

    function popupHtml(r) {
      const telHref = r.phone ? 'tel:' + r.phone.replace(/[^0-9+]/g, '') : '';
      const websiteLink = isSafeHttpUrl(r.website)
        ? '<div class="popup-row"><a href="' + escapeHtml(r.website) + '" target="_blank" rel="noopener">Website</a></div>'
        : '';
      const distBadge = (userLocation && userLocation.inWA && Number.isFinite(r.distanceMi))
        ? '<div class="locator-card-dist popup-dist">' + r.distanceMi.toFixed(1) + ' mi</div>'
        : '';

      return (
        '<h4 class="popup-name">' + escapeHtml(r.name) + '</h4>' +
        distBadge +
        '<p class="popup-addr">' + formatAddressHtml(r) + '</p>' +
        (r.phone ? '<div class="popup-row"><a href="' + telHref + '">' + escapeHtml(r.phone) + '</a></div>' : '') +
        (r.hours ? '<div class="popup-row">' + escapeHtml(r.hours) + '</div>' : '') +
        websiteLink +
        '<a class="popup-directions" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=' +
        encodeURIComponent(r.lat + ',' + r.lng) +
        '">Get directions</a>'
      );
    }

    function scrollCardInsideResults(cardEl) {
      if (!cardEl) return;
      const cardTop = cardEl.offsetTop;
      const cardBottom = cardTop + cardEl.offsetHeight;
      const viewTop = resultsEl.scrollTop;
      const viewBottom = viewTop + resultsEl.clientHeight;

      if (cardTop < viewTop) {
        resultsEl.scrollTop = cardTop - 8;
      } else if (cardBottom > viewBottom) {
        resultsEl.scrollTop = cardBottom - resultsEl.clientHeight + 8;
      }
    }

    function focusRetailer(id, fromMarker) {
      activeId = id;
      const r = RETAILERS.find(function (item) { return item.id === id; });
      if (!r) return;

      resultsEl.querySelectorAll('.locator-card').forEach(function (card) {
        const isMatch = Number(card.dataset.id) === id;
        card.classList.toggle('is-active', isMatch);
        if (isMatch && fromMarker) {
          scrollCardInsideResults(card);
        }
      });

      if (r.lat && r.lng && map) {
        if (!fromMarker) {
          map.flyTo([r.lat, r.lng], 14, { duration: 0.6 });
          const marker = markers.get(id);
          if (marker) {
            setTimeout(function () {
              marker.openPopup();
            }, 650);
          }
        }
      } else if (!fromMarker) {
        const q = encodeURIComponent(r.name + ' ' + (r.city || '') + ' ' + (r.state || 'WA') + ' cannabis');
        window.open('https://www.google.com/maps/search/?api=1&query=' + q, '_blank', 'noopener');
      }
    }

    function getFiltered() {
      return RETAILERS.filter(function (r) {
        if (activeRegion !== 'all' && r.region !== activeRegion) return false;
        if (!query) return true;
        const hay = (
          (r.name || '') + ' ' +
          (r.city || '') + ' ' +
          (r.zip || '') + ' ' +
          (r.address || '')
        ).toLowerCase();
        return hay.indexOf(query) !== -1;
      });
    }

    function render() {
      const list = getFiltered();
      countEl.textContent = String(list.length);

      if (list.length === 0) {
        resultsEl.innerHTML = '<div class="locator-empty">No retailers match your search. Try a different city, ZIP, or region.</div>';
      } else {
        resultsEl.innerHTML = list.map(function (r) {
          const hasCoords = Boolean(r.lat && r.lng);
          const telHref = r.phone ? 'tel:' + r.phone.replace(/[^0-9+]/g, '') : '';
          const siteHtml = isSafeHttpUrl(r.website)
            ? '<a href="' + escapeHtml(r.website) + '" target="_blank" rel="noopener">Website</a>'
            : '';
          const showDist = Boolean(userLocation && userLocation.inWA && Number.isFinite(r.distanceMi));
          const badgeHtml = showDist
            ? '<span class="locator-card-dist">' + r.distanceMi.toFixed(1) + ' mi</span>'
            : (!hasCoords ? '<span class="locator-list-badge">Directory only</span>' : '');

          return (
            '<div class="locator-card' +
            (r.id === activeId ? ' is-active' : '') +
            (!hasCoords ? ' is-list-only' : '') +
            '" data-id="' + r.id + '" tabindex="0" role="button">' +
              '<div class="locator-card-top">' +
                '<h3 class="locator-card-name">' + escapeHtml(r.name) + '</h3>' +
                badgeHtml +
              '</div>' +
              '<p class="locator-card-addr">' + formatAddressHtml(r) + '</p>' +
              '<div class="locator-card-meta">' +
                (r.phone ? '<a href="' + telHref + '">' + escapeHtml(r.phone) + '</a>' : '') +
                siteHtml +
              '</div>' +
            '</div>'
          );
        }).join('');

        resultsEl.querySelectorAll('.locator-card').forEach(function (card) {
          card.addEventListener('click', function () {
            focusRetailer(Number(card.dataset.id), false);
          });
          card.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              focusRetailer(Number(card.dataset.id), false);
            }
          });
        });

        resultsEl.querySelectorAll('.locator-card a').forEach(function (link) {
          link.addEventListener('click', function (e) {
            e.stopPropagation();
          });
        });
      }

      if (markerLayer && map) {
        markerLayer.clearLayers();
        const withCoords = list.filter(function (r) { return r.lat && r.lng; });
        withCoords.forEach(function (r) {
          const marker = markers.get(r.id);
          if (marker) markerLayer.addLayer(marker);
        });

        if (activeRegion === 'all' && query === '') {
          if (userLocation && userLocation.inWA && !userInteracted && withCoords.length) {
            const nearestPts = withCoords.slice(0, 8).map(function (r) { return [r.lat, r.lng]; });
            nearestPts.push([userLocation.lat, userLocation.lng]);
            const userBounds = L.latLngBounds(nearestPts);
            if (userBounds.isValid()) {
              map.fitBounds(userBounds, { padding: [42, 42], maxZoom: 12 });
            }
          } else {
            map.setView([47.5, -120.5], 7);
          }
        } else if (withCoords.length) {
          const bounds = L.latLngBounds(withCoords.map(function (r) { return [r.lat, r.lng]; }));
          if (bounds.isValid()) {
            map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
          }
        }
      }
    }

    function applyUserLocation(loc) {
      if (!loc || !Number.isFinite(loc.lat) || !Number.isFinite(loc.lng)) return;

      let nearestMi = Infinity;
      RETAILERS.forEach(function (r) {
        if (r.lat && r.lng) {
          r.distanceMi = haversineMiles(loc.lat, loc.lng, r.lat, r.lng);
          if (r.distanceMi < nearestMi) {
            nearestMi = r.distanceMi;
          }
        } else {
          r.distanceMi = Infinity;
        }
      });

      const regionUpper = String(loc.region || '').trim().toUpperCase();
      const isInOrNearWA =
        regionUpper === 'WA' ||
        regionUpper === 'WASHINGTON' ||
        (loc.lat >= 45.45 && loc.lat <= 49.08 && loc.lng >= -124.85 && loc.lng <= -116.85) ||
        nearestMi <= 60;

      userLocation = Object.assign({}, loc, { inWA: isInOrNearWA });

      if (isInOrNearWA) {
        RETAILERS.sort(function (a, b) {
          if (a.distanceMi !== b.distanceMi) {
            return a.distanceMi - b.distanceMi;
          }
          return String(a.name || '').localeCompare(String(b.name || ''));
        });

        RETAILERS.forEach(function (r) {
          const marker = markers.get(r.id);
          if (marker) {
            marker.setPopupContent(popupHtml(r));
          }
        });

        if (map) {
          if (userMarker) {
            map.removeLayer(userMarker);
          }
          const userIcon = L.divIcon({
            className: '',
            html: '<div class="pp-user-marker" aria-hidden="true"></div>',
            iconSize: [18, 18],
            iconAnchor: [9, 9]
          });
          const popupTitle = loc.source === 'gps' ? 'Your exact location' : 'Your approximate location';
          const popupCity = loc.city ? '<p class="popup-addr">' + escapeHtml(loc.city) + ', WA</p>' : '';
          userMarker = L.marker([loc.lat, loc.lng], { icon: userIcon, zIndexOffset: 1000 })
            .bindPopup('<h4 class="popup-name">' + escapeHtml(popupTitle) + '</h4>' + popupCity)
            .addTo(map);
        }

        if (geoStatusEl) {
          geoStatusEl.textContent = loc.source === 'gps'
            ? 'Closest to your exact GPS location'
            : 'Closest to ' + (loc.city || 'your area') + ', WA (by IP)';
        }
        if (geoResetBtn) {
          geoResetBtn.hidden = false;
        }
      } else {
        RETAILERS.forEach(function (r) {
          r.distanceMi = Infinity;
          const marker = markers.get(r.id);
          if (marker) {
            marker.setPopupContent(popupHtml(r));
          }
        });

        if (userMarker && map) {
          map.removeLayer(userMarker);
          userMarker = null;
        }

        const place = [loc.city, loc.region].filter(Boolean).join(', ');
        if (geoStatusEl) {
          geoStatusEl.textContent = 'Located in ' + (place || 'outside WA') + ' · Showing ' + RETAILERS.length + ' WA retailers';
        }
        if (geoResetBtn) {
          geoResetBtn.hidden = true;
        }
      }

      render();
    }

    function detectUserLocation() {
      const params = new URLSearchParams(window.location.search);
      const latParam = params.get('lat');
      const lngParam = params.get('lng');
      if (latParam !== null && lngParam !== null && latParam !== '' && lngParam !== '') {
        const qLat = Number(latParam);
        const qLng = Number(lngParam);
        if (Number.isFinite(qLat) && Number.isFinite(qLng)) {
          return Promise.resolve({
            lat: qLat,
            lng: qLng,
            city: params.get('city') || '',
            region: params.get('region') || '',
            source: 'query'
          });
        }
      }

      return fetchJsonWithTimeout('/api/geo', 2000).then(function (data) {
        if (data && data.ok && Number.isFinite(Number(data.lat)) && Number.isFinite(Number(data.lng))) {
          return {
            lat: Number(data.lat),
            lng: Number(data.lng),
            city: data.city || '',
            region: data.region || '',
            source: 'vercel-ip'
          };
        }

        return fetchJsonWithTimeout('https://get.geojs.io/v1/ip/geo.json', 2500).then(function (geo) {
          if (!geo) return null;
          const gLat = parseFloat(geo.latitude);
          const gLng = parseFloat(geo.longitude);
          if (Number.isFinite(gLat) && Number.isFinite(gLng)) {
            return {
              lat: gLat,
              lng: gLng,
              city: geo.city || '',
              region: geo.region || '',
              source: 'geojs-ip'
            };
          }
          return null;
        });
      });
    }

    function bootMap(attempts) {
      if (typeof L === 'undefined') {
        if (attempts < 40) {
          setTimeout(function () { bootMap(attempts + 1); }, 150);
        }
        return;
      }

      map = L.map('map', {
        zoomControl: true,
        scrollWheelZoom: false
      }).setView([47.5, -120.5], 7);

      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
      }).addTo(map);

      markerLayer = L.layerGroup().addTo(map);

      fetch('/assets/data/retailers.json')
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .then(function (data) {
          RETAILERS = data.map(function (r, idx) {
            return Object.assign({}, r, { id: idx, region: regionFor(r.city) });
          });

          RETAILERS.forEach(function (r) {
            if (!r.lat || !r.lng) return;
            const icon = L.divIcon({
              className: '',
              html: '<div class="pp-marker">PP</div>',
              iconSize: [24, 24],
              iconAnchor: [12, 12]
            });
            const marker = L.marker([r.lat, r.lng], { icon: icon });
            marker.bindPopup(popupHtml(r));
            marker.on('click', function () {
              focusRetailer(r.id, true);
            });
            markers.set(r.id, marker);
          });

          render();

          detectUserLocation().then(function (loc) {
            if (loc) {
              applyUserLocation(loc);
            } else if (geoStatusEl) {
              geoStatusEl.textContent = 'Showing ' + RETAILERS.length + ' licensed WA retailers';
            }
          });
        })
        .catch(function (err) {
          console.error('Retailer load failed', err);
          resultsEl.innerHTML = '<div class="locator-empty">Could not load Washington retailers. Please refresh to try again.</div>';
        });
    }

    searchEl.addEventListener('input', function (e) {
      userInteracted = true;
      query = e.target.value.trim().toLowerCase();
      render();
    });

    regionBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        userInteracted = true;
        regionBtns.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        activeRegion = btn.getAttribute('data-region') || 'all';
        render();
      });
    });

    if (geoGpsBtn) {
      geoGpsBtn.addEventListener('click', function () {
        if (!navigator.geolocation) {
          if (geoStatusEl) {
            geoStatusEl.textContent = 'Exact GPS is unavailable in this browser.';
          }
          return;
        }
        if (geoStatusEl) {
          geoStatusEl.textContent = 'Requesting exact GPS location…';
        }
        geoGpsBtn.disabled = true;

        navigator.geolocation.getCurrentPosition(
          function (pos) {
            geoGpsBtn.disabled = false;
            userInteracted = false;
            applyUserLocation({
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
              city: '',
              region: '',
              source: 'gps'
            });
          },
          function () {
            geoGpsBtn.disabled = false;
            if (geoStatusEl) {
              geoStatusEl.textContent = 'GPS permission denied — showing WA view.';
            }
          },
          { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
        );
      });
    }

    if (geoResetBtn) {
      geoResetBtn.addEventListener('click', function () {
        userInteracted = true;
        query = '';
        searchEl.value = '';
        activeRegion = 'all';
        regionBtns.forEach(function (b) {
          const active = b.getAttribute('data-region') === 'all';
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        render();
        if (map) {
          map.setView([47.5, -120.5], 7);
        }
        geoResetBtn.hidden = true;
      });
    }

    bootMap(0);
  }

  /* ---------- Bamboo 4-Tab Switcher ---------- */
  function initBambooTabs() {
    const tabs = Array.from(document.querySelectorAll('.bamboo-tab[role="tab"]'));
    const panels = Array.from(document.querySelectorAll('.bamboo-panel[role="tabpanel"]'));
    if (!tabs.length || !panels.length) return;

    function activateTab(tab) {
      const targetId = tab.getAttribute('aria-controls');
      tabs.forEach(function (t) {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.setAttribute('tabindex', active ? '0' : '-1');
      });

      panels.forEach(function (panel) {
        panel.hidden = panel.id !== targetId;
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activateTab(tab);
      });

      tab.addEventListener('keydown', function (e) {
        let nextIndex = null;
        if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIndex = 0;
        else if (e.key === 'End') nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          e.preventDefault();
          activateTab(tabs[nextIndex]);
          tabs[nextIndex].focus();
        }
      });
    });
  }

  /* ---------- 21+ Age Gate Modal ---------- */
  function initAgeGate() {
    const gate = document.getElementById('gate');
    const yesBtn = document.getElementById('g-yes');
    const noBtn = document.getElementById('g-no');
    const previewBtn = document.getElementById('preview-gate');
    if (!gate || !yesBtn || !noBtn) return;

    let lastTrigger = null;

    function isVerified() {
      try {
        return window.localStorage.getItem(AGE_STORAGE_KEY) === '1';
      } catch (err) {
        return false;
      }
    }

    function openGate(trigger) {
      lastTrigger = trigger || null;
      gate.hidden = false;
      yesBtn.focus();
    }

    function closeGate() {
      gate.hidden = true;
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    yesBtn.addEventListener('click', function () {
      try {
        window.localStorage.setItem(AGE_STORAGE_KEY, '1');
      } catch (err) {
        // Ignore storage errors in restricted contexts
      }
      closeGate();
    });

    noBtn.addEventListener('click', function () {
      window.location.href = 'https://www.google.com';
    });

    if (previewBtn) {
      previewBtn.addEventListener('click', function () {
        openGate(previewBtn);
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !gate.hidden) {
        closeGate();
      }
    });

    const params = new URLSearchParams(window.location.search);
    if (params.get('gate') === '1' || (SHOW_AGE_GATE_ON_LOAD && !isVerified())) {
      openGate(null);
    }
  }

  /* ---------- Boot ---------- */
  function init() {
    initMobileNav();
    initBrandsShowcase();
    initLocator();
    initBambooTabs();
    initAgeGate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
