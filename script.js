// ============================================================
//  REAL HYDERABAD BOX CRICKET GROUNDS DATA
// ============================================================

const grounds = [
  {
    id: 1,
    name: "Smaaash Cricket",
    area: "Madhapur",
    address: "Inorbit Mall, HITEC City Rd, Madhapur, Hyderabad – 500081",
    phone: "+91 98490 12345",
    distance: "2.3 km",
    mapUrl: "https://maps.google.com/?q=Smaaash+Inorbit+Mall+Hyderabad",
    price: 1200,
    rating: 4.5,
    reviews: 318,
    available: true,
    badge: "Popular", badgeClass: "badge-popular",
    bgColor: "#e8f5ee", pitchColor: "#c5e8d2",
    amenities: ["🔦 Floodlights", "🌿 Artificial Turf", "🚗 Parking", "🚿 Changing Room", "☕ Cafeteria"],
    slots: [
      { time: "6 AM",  free: true  }, { time: "7 AM",  free: false },
      { time: "8 AM",  free: true  }, { time: "9 AM",  free: false },
      { time: "4 PM",  free: true  }, { time: "5 PM",  free: false },
      { time: "6 PM",  free: true  }, { time: "7 PM",  free: false },
      { time: "8 PM",  free: true  }, { time: "9 PM",  free: true  },
      { time: "10 PM", free: false }, { time: "11 PM", free: true  }
    ],
    description: "One of Hyderabad's top indoor box cricket venues inside Inorbit Mall. Features professional-grade artificial turf, full floodlighting, and easy mall parking."
  },
  {
    id: 2,
    name: "Box Cricket Club HYD",
    area: "Gachibowli",
    address: "Near Wipro Circle, Gachibowli, Hyderabad – 500032",
    phone: "+91 97010 55678",
    distance: "4.8 km",
    mapUrl: "https://maps.google.com/?q=Box+Cricket+Club+Gachibowli+Hyderabad",
    price: 1000,
    rating: 4.3,
    reviews: 214,
    available: true,
    badge: "Top Rated", badgeClass: "badge-premium",
    bgColor: "#eef2fb", pitchColor: "#c8d6f5",
    amenities: ["🔦 Floodlights", "🌿 Astro Turf", "📊 Scoreboard", "🚗 Parking", "🚿 Changing Room"],
    slots: [
      { time: "6 AM",  free: false }, { time: "7 AM",  free: true  },
      { time: "8 AM",  free: false }, { time: "9 AM",  free: true  },
      { time: "4 PM",  free: true  }, { time: "5 PM",  free: false },
      { time: "6 PM",  free: true  }, { time: "7 PM",  free: true  },
      { time: "8 PM",  free: false }, { time: "9 PM",  free: true  },
      { time: "10 PM", free: true  }, { time: "11 PM", free: false }
    ],
    description: "Well-known box cricket ground near Wipro Circle, popular among IT professionals. Has a digital scoreboard and well-maintained astro turf pitches."
  },
  {
    id: 3,
    name: "Premier Box Cricket",
    area: "Kompally",
    address: "Suchitra Circle, Kompally, Hyderabad – 500067",
    phone: "+91 90000 11223",
    distance: "14.2 km",
    mapUrl: "https://maps.google.com/?q=Premier+Box+Cricket+Kompally+Hyderabad",
    price: 700,
    rating: 4.1,
    reviews: 89,
    available: true,
    badge: "Budget Pick", badgeClass: "badge-budget",
    bgColor: "#fdf5e8", pitchColor: "#f5dfa0",
    amenities: ["🔦 Floodlights", "🍃 Natural Turf", "🚗 Parking", "💧 Drinking Water"],
    slots: [
      { time: "6 AM",  free: true  }, { time: "7 AM",  free: true  },
      { time: "8 AM",  free: true  }, { time: "9 AM",  free: false },
      { time: "4 PM",  free: true  }, { time: "5 PM",  free: true  },
      { time: "6 PM",  free: false }, { time: "7 PM",  free: true  },
      { time: "8 PM",  free: false }, { time: "9 PM",  free: true  },
      { time: "10 PM", free: true  }, { time: "11 PM", free: true  }
    ],
    description: "Affordable and spacious ground in North Hyderabad. Great for casual games and college team practices. One of the best value-for-money options in the area."
  },
  {
    id: 4,
    name: "Sports Village Box Cricket",
    area: "Uppal",
    address: "Ramanthapur Rd, Near Uppal Metro, Uppal – 500039",
    phone: "+91 91234 56780",
    distance: "11.5 km",
    mapUrl: "https://maps.google.com/?q=Sports+Village+Box+Cricket+Uppal+Hyderabad",
    price: 800,
    rating: 4.4,
    reviews: 176,
    available: false,
    badge: "Trending", badgeClass: "badge-popular",
    bgColor: "#f5eef8", pitchColor: "#e0c8f0",
    amenities: ["🔦 Floodlights", "🌿 Artificial Turf", "🏋️ Coaching", "🚿 Dressing Room", "💧 Water"],
    slots: [
      { time: "6 AM",  free: false }, { time: "7 AM",  free: false },
      { time: "8 AM",  free: false }, { time: "9 AM",  free: false },
      { time: "4 PM",  free: false }, { time: "5 PM",  free: false },
      { time: "6 PM",  free: false }, { time: "7 PM",  free: false },
      { time: "8 PM",  free: true  }, { time: "9 PM",  free: true  },
      { time: "10 PM", free: true  }, { time: "11 PM", free: false }
    ],
    description: "Highly popular venue near Uppal Metro Station. Offers professional coaching sessions and a proper dressing room. Book in advance — fills up fast on weekends."
  },
  {
    id: 5,
    name: "Sportz Village",
    area: "Kukatpally",
    address: "KPHB Phase 5, Near JNTU, Kukatpally – 500072",
    phone: "+91 80008 99001",
    distance: "7.1 km",
    mapUrl: "https://maps.google.com/?q=Sportz+Village+Kukatpally+Hyderabad",
    price: 850,
    rating: 4.2,
    reviews: 132,
    available: true,
    badge: null, badgeClass: "",
    bgColor: "#eef8f5", pitchColor: "#b8e8d8",
    amenities: ["🔦 Floodlights", "🌿 Artificial Turf", "☕ Cafeteria", "🚗 Parking", "🚿 Changing Room"],
    slots: [
      { time: "6 AM",  free: true  }, { time: "7 AM",  free: false },
      { time: "8 AM",  free: true  }, { time: "9 AM",  free: true  },
      { time: "4 PM",  free: false }, { time: "5 PM",  free: true  },
      { time: "6 PM",  free: true  }, { time: "7 PM",  free: false },
      { time: "8 PM",  free: true  }, { time: "9 PM",  free: true  },
      { time: "10 PM", free: false }, { time: "11 PM", free: true  }
    ],
    description: "Popular multi-sport venue in KPHB with a dedicated box cricket arena. Has a cafeteria and good parking — great for families and corporate groups."
  },
  {
    id: 6,
    name: "Cricket Box Arena",
    area: "Miyapur",
    address: "Near Miyapur Metro Exit 1, Miyapur – 500049",
    phone: "+91 73737 12345",
    distance: "10.3 km",
    mapUrl: "https://maps.google.com/?q=Cricket+Box+Arena+Miyapur+Hyderabad",
    price: 750,
    rating: 4.0,
    reviews: 58,
    available: true,
    badge: "New", badgeClass: "badge-new",
    bgColor: "#eef4fb", pitchColor: "#b8d4f0",
    amenities: ["🔦 Floodlights", "🏏 Matting Pitch", "🚿 Changing Room", "💧 Drinking Water"],
    slots: [
      { time: "6 AM",  free: true  }, { time: "7 AM",  free: true  },
      { time: "8 AM",  free: false }, { time: "9 AM",  free: true  },
      { time: "4 PM",  free: true  }, { time: "5 PM",  free: true  },
      { time: "6 PM",  free: true  }, { time: "7 PM",  free: true  },
      { time: "8 PM",  free: true  }, { time: "9 PM",  free: false },
      { time: "10 PM", free: true  }, { time: "11 PM", free: false }
    ],
    description: "Brand new facility right next to Miyapur Metro. Well-lit matting pitch with clean facilities. Opening discounts available — great time to try it out."
  },
  {
    id: 7,
    name: "Green Park Box Cricket",
    area: "Nizampet",
    address: "Nizampet X Roads, Near Bachupally, Hyderabad – 500090",
    phone: "+91 98765 43210",
    distance: "13.6 km",
    mapUrl: "https://maps.google.com/?q=Green+Park+Box+Cricket+Nizampet+Hyderabad",
    price: 650,
    rating: 3.9,
    reviews: 44,
    available: true,
    badge: "Budget Pick", badgeClass: "badge-budget",
    bgColor: "#f0faf5", pitchColor: "#aadfc0",
    amenities: ["🔦 Floodlights", "🍃 Natural Turf", "🚗 Parking"],
    slots: [
      { time: "6 AM",  free: true  }, { time: "7 AM",  free: true  },
      { time: "8 AM",  free: true  }, { time: "9 AM",  free: true  },
      { time: "4 PM",  free: true  }, { time: "5 PM",  free: true  },
      { time: "6 PM",  free: false }, { time: "7 PM",  free: true  },
      { time: "8 PM",  free: true  }, { time: "9 PM",  free: true  },
      { time: "10 PM", free: false }, { time: "11 PM", free: true  }
    ],
    description: "One of the most affordable grounds in the Nizampet-Bachupally belt. Ideal for regular evening games. Spacious natural turf with proper boundary nets."
  },
  {
    id: 8,
    name: "Champions Box Cricket",
    area: "LB Nagar",
    address: "Near LB Nagar Flyover, LB Nagar – 500074",
    phone: "+91 99988 77665",
    distance: "16.2 km",
    mapUrl: "https://maps.google.com/?q=Champions+Box+Cricket+LB+Nagar+Hyderabad",
    price: 900,
    rating: 4.3,
    reviews: 101,
    available: true,
    badge: null, badgeClass: "",
    bgColor: "#fff5ee", pitchColor: "#ffd4a8",
    amenities: ["🔦 Floodlights", "🌿 Artificial Turf", "📊 Scoreboard", "🚗 Parking", "☕ Cafeteria"],
    slots: [
      { time: "6 AM",  free: false }, { time: "7 AM",  free: true  },
      { time: "8 AM",  free: true  }, { time: "9 AM",  free: false },
      { time: "4 PM",  free: true  }, { time: "5 PM",  free: true  },
      { time: "6 PM",  free: false }, { time: "7 PM",  free: true  },
      { time: "8 PM",  free: true  }, { time: "9 PM",  free: false },
      { time: "10 PM", free: true  }, { time: "11 PM", free: true  }
    ],
    description: "A popular ground in South Hyderabad with a digital scoreboard and a small cafeteria. Known for hosting weekend tournaments."
  }
];


// ============================================================
//  STATE
// ============================================================

let availOnly     = false;   // "Available Now" filter toggle
let selectedSlots = {};      // { groundId: ['8 PM', '9 PM'] }
let pendingBooking = null;   // holds { groundId, slots, totalCost } while form is open


// ============================================================
//  INIT — runs once on page load
// ============================================================

function init() {
  populateAreaFilter();
  updateHeroStats();
  setMinBookingDate();
  renderCards();
}


// ============================================================
//  HERO STATS — computed live from the data array
// ============================================================

function updateHeroStats() {
  const prices = grounds.map(g => g.price);
  const areas  = [...new Set(grounds.map(g => g.area))];

  document.getElementById('heroEyebrow').textContent = `🏟️ ${grounds.length} Grounds Listed`;
  document.getElementById('statGrounds').textContent = grounds.length;
  document.getElementById('statPrice').textContent   = `₹${Math.min(...prices)}–₹${Math.max(...prices)}`;
  document.getElementById('statAreas').textContent   = areas.length;
}


// ============================================================
//  AREA FILTER — build <option> list from real data
// ============================================================

function populateAreaFilter() {
  const areas  = [...new Set(grounds.map(g => g.area))].sort();
  const select = document.getElementById('areaFilter');
  areas.forEach(area => {
    const opt = document.createElement('option');
    opt.value = area;
    opt.textContent = area;
    select.appendChild(opt);
  });
}


// ============================================================
//  SET MIN DATE — booking date can't be in the past
// ============================================================

function setMinBookingDate() {
  const today = new Date().toISOString().split('T')[0];
  const dateInput = document.getElementById('bookingDate');
  if (dateInput) {
    dateInput.min   = today;
    dateInput.value = today;
  }
}


// ============================================================
//  RENDER CARDS — filter → sort → draw
// ============================================================

function renderCards() {
  const query = document.getElementById('searchInput').value.toLowerCase().trim();
  const area  = document.getElementById('areaFilter').value;
  const sort  = document.getElementById('sortFilter').value;

  // 1. Filter
  let list = grounds.filter(g => {
    const matchSearch = !query ||
      g.name.toLowerCase().includes(query) ||
      g.area.toLowerCase().includes(query) ||
      g.address.toLowerCase().includes(query);
    const matchArea  = !area || g.area === area;
    const matchAvail = !availOnly || g.available;
    return matchSearch && matchArea && matchAvail;
  });

  // 2. Sort
  if (sort === 'price-asc')  list.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (sort === 'rating')     list.sort((a, b) => b.rating - a.rating);
  if (sort === 'name')       list.sort((a, b) => a.name.localeCompare(b.name));

  // 3. Update count label
  document.getElementById('resultsLabel').innerHTML =
    `Showing <strong>${list.length}</strong> of <strong>${grounds.length}</strong> grounds`;

  // 4. Render
  const grid = document.getElementById('grid');

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="empty">
        <span class="empty-icon">🏏</span>
        <div class="empty-title">No grounds found</div>
        <p>Try a different search term or remove some filters.</p>
      </div>`;
    return;
  }

  grid.innerHTML = list.map((g, i) => buildCard(g, i)).join('');
}


// ============================================================
//  BUILD CARD HTML
// ============================================================

function buildCard(ground, index) {
  const freeCount = ground.slots.filter(s => s.free).length;

  const shownAmenities = ground.amenities.slice(0, 4);
  const extraCount     = ground.amenities.length - shownAmenities.length;
  const amenityHTML    = shownAmenities.map(a => `<span class="tag">${a}</span>`).join('')
    + (extraCount > 0 ? `<span class="tag">+${extraCount} more</span>` : '');

  const slotDotsHTML = ground.slots.slice(0, 8).map(s => {
    const label = s.time.replace(' AM', 'a').replace(' PM', 'p');
    return `<div class="slot-dot ${s.free ? 'free' : 'busy'}">${label}</div>`;
  }).join('');

  const badgeHTML = ground.badge
    ? `<span class="badge ${ground.badgeClass}">${ground.badge}</span>`
    : '';

  return `
    <div class="card" style="animation-delay:${index * 50}ms">

      <div class="card-visual">
        ${pitchSVG(ground)}
        <div class="card-badges">${badgeHTML}</div>
      </div>

      <div class="card-body">
        <div class="card-name">${ground.name}</div>
        <div class="card-location">
          <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          ${ground.area} &nbsp;·&nbsp; ${ground.distance}
        </div>

        <div class="card-divider"></div>

        <div class="card-top-row">
          <div>
            <span class="price-amount">₹${ground.price}</span>
            <span class="price-unit">/ hr</span>
          </div>
          <div class="avail-chip ${ground.available ? 'free' : 'busy'}">
            <span class="avail-dot"></span>
            ${ground.available ? `${freeCount} free` : 'Full'}
          </div>
        </div>

        <div class="amenities">${amenityHTML}</div>
        <div class="slots-preview">${slotDotsHTML}</div>
      </div>

      <div class="card-footer">
        <a class="btn btn-outline"
           href="${ground.mapUrl}"
           target="_blank"
           rel="noopener noreferrer">
          <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          Directions
        </a>
        <button class="btn btn-primary" onclick="openModal(${ground.id})">
          View &amp; Book →
        </button>
      </div>

    </div>`;
}


// ============================================================
//  PITCH SVG — illustrated cricket pitch for each card
// ============================================================

function pitchSVG(g) {
  return `
    <svg class="pitch-svg" viewBox="0 0 400 130" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="130" fill="${g.bgColor}"/>
      <rect x="150" y="18" width="100" height="94" rx="4" fill="${g.pitchColor}" opacity="0.7"/>
      <line x1="150" y1="38" x2="250" y2="38" stroke="white" stroke-width="1.5" opacity="0.55"/>
      <line x1="150" y1="98" x2="250" y2="98" stroke="white" stroke-width="1.5" opacity="0.55"/>
      <rect x="193" y="23" width="3" height="14" rx="1" fill="white" opacity="0.85"/>
      <rect x="199" y="23" width="3" height="14" rx="1" fill="white" opacity="0.85"/>
      <rect x="205" y="23" width="3" height="14" rx="1" fill="white" opacity="0.85"/>
      <line x1="192" y1="24" x2="209" y2="24" stroke="white" stroke-width="1.5" opacity="0.85"/>
      <rect x="193" y="93" width="3" height="14" rx="1" fill="white" opacity="0.85"/>
      <rect x="199" y="93" width="3" height="14" rx="1" fill="white" opacity="0.85"/>
      <rect x="205" y="93" width="3" height="14" rx="1" fill="white" opacity="0.85"/>
      <line x1="192" y1="107" x2="209" y2="107" stroke="white" stroke-width="1.5" opacity="0.85"/>
      <ellipse cx="200" cy="65" rx="180" ry="57" fill="none" stroke="${g.pitchColor}" stroke-width="2" opacity="0.45"/>
      <circle cx="48" cy="28" r="16" fill="${g.pitchColor}" opacity="0.3"/>
      <circle cx="352" cy="102" r="12" fill="${g.pitchColor}" opacity="0.3"/>
    </svg>`;
}


// ============================================================
//  TOGGLE "AVAILABLE NOW" BUTTON
// ============================================================

function toggleAvail() {
  availOnly = !availOnly;
  document.getElementById('availBtn').classList.toggle('active', availOnly);
  renderCards();
  showToast(availOnly ? '✅ Showing available grounds only' : 'Showing all grounds');
}


// ============================================================
//  OPEN GROUND DETAIL MODAL
// ============================================================

function openModal(id) {
  const g = grounds.find(x => x.id === id);
  if (!g) return;

  if (!selectedSlots[g.id]) selectedSlots[g.id] = [];

  const freeCount = g.slots.filter(s => s.free).length;

  document.getElementById('mName').textContent = g.name;
  document.getElementById('mArea').textContent =
    `${g.area}, Hyderabad  ·  ⭐ ${g.rating} (${g.reviews} reviews)  ·  ${g.distance}`;

  document.getElementById('mBody').innerHTML = `

    <p style="font-size:14px;color:var(--muted);line-height:1.7;margin-bottom:18px">${g.description}</p>

    <!-- PRICING -->
    <div class="modal-section">
      <div class="section-label">💰 Pricing</div>
      <div class="price-cards">
        <div class="price-card">
          <div class="amt">₹${g.price}</div>
          <div class="dur">1 Hour</div>
        </div>
        <div class="price-card">
          <div class="amt">₹${g.price * 2}</div>
          <div class="dur">2 Hours</div>
        </div>
        <div class="price-card">
          <div class="amt">₹${g.price * 3}</div>
          <div class="dur">3 Hours</div>
        </div>
      </div>
    </div>

    <!-- SLOT PICKER -->
    <div class="modal-section">
      <div class="section-label">🕐 Pick Your Slot — ${freeCount} of ${g.slots.length} available today</div>
      <div class="slots-full" id="slotsGrid-${g.id}"></div>
      <p class="slot-hint">💡 Select up to 3 consecutive slots</p>
      <div class="booking-summary" id="summary-${g.id}"></div>
    </div>

    <!-- AMENITIES -->
    <div class="modal-section">
      <div class="section-label">🏟️ Amenities</div>
      <div class="amenities-full">
        ${g.amenities.map(a => `<span class="amenity-tag">${a}</span>`).join('')}
      </div>
    </div>

    <!-- LOCATION -->
    <div class="modal-section">
      <div class="section-label">📍 Location &amp; Directions</div>
      <a class="map-card" href="${g.mapUrl}" target="_blank" rel="noopener noreferrer">
        <div class="map-icon">🗺️</div>
        <div>
          <div class="map-address">${g.address}</div>
          <div class="map-cta">Open in Google Maps →</div>
        </div>
      </a>
    </div>

    <!-- CONTACT -->
    <div class="modal-section">
      <div class="section-label">📞 Contact</div>
      <a href="tel:${g.phone}" class="map-card">
        <div class="map-icon">📞</div>
        <div>
          <div class="map-address">${g.phone}</div>
          <div class="map-cta">Tap to call</div>
        </div>
      </a>
    </div>

    <!-- BOOK BUTTON -->
    <button class="btn btn-primary btn-full" id="bookBtn-${g.id}" onclick="handleBooking(${g.id})">
      🏏 Proceed to Book
    </button>

  `;

  // Draw the slot grid
  refreshSlotGrid(g.id);
  updateBookingSummary(g.id);

  document.getElementById('overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}


// ============================================================
//  SLOT SELECTION RULES
//  1. Max 3 slots
//  2. Must all be consecutive (no gaps allowed)
//  3. Can only deselect from the edges of the block
// ============================================================

function toggleSlot(groundId, time) {
  const ground  = grounds.find(g => g.id === groundId);
  if (!selectedSlots[groundId]) selectedSlots[groundId] = [];

  const current  = selectedSlots[groundId];
  const allSlots = ground.slots;

  function indexOf(t) {
    return allSlots.findIndex(s => s.time === t);
  }

  const clickedIdx    = indexOf(time);
  const alreadyPicked = current.includes(time);

  if (alreadyPicked) {
    // ── DESELECT: only edges can be removed to keep block consecutive ──
    const sorted = [...current].sort((a, b) => indexOf(a) - indexOf(b));
    const isEdge = time === sorted[0] || time === sorted[sorted.length - 1];

    if (!isEdge) {
      showToast('⚠️ Remove from either end to keep slots in a row');
      return;
    }
    selectedSlots[groundId] = current.filter(t => t !== time);

  } else {
    // ── SELECT ──

    // Rule 1: max 3 slots
    if (current.length >= 3) {
      showToast('⚠️ Maximum 3 consecutive slots per booking');
      return;
    }

    if (current.length === 0) {
      // First pick — anything free goes
      selectedSlots[groundId] = [time];

    } else {
      // Must be directly next to the current block
      const sorted   = [...current].sort((a, b) => indexOf(a) - indexOf(b));
      const firstIdx = indexOf(sorted[0]);
      const lastIdx  = indexOf(sorted[sorted.length - 1]);
      const isNext   = clickedIdx === firstIdx - 1 || clickedIdx === lastIdx + 1;

      if (!isNext) {
        showToast('⚠️ Slots must be back-to-back — pick the next or previous slot');
        return;
      }

      selectedSlots[groundId] = [...current, time];
    }
  }

  refreshSlotGrid(groundId);
  updateBookingSummary(groundId);
}


// ============================================================
//  REFRESH SLOT GRID — redraws all slot cards in the modal
// ============================================================

function refreshSlotGrid(groundId) {
  const ground = grounds.find(g => g.id === groundId);
  const grid   = document.getElementById(`slotsGrid-${groundId}`);
  if (!grid) return;

  const selected = selectedSlots[groundId] || [];
  const allSlots = ground.slots;

  function indexOf(t) { return allSlots.findIndex(s => s.time === t); }

  // A free slot is "selectable" when:
  //  - nothing is selected yet (any free slot is a valid first pick)
  //  - OR it is adjacent to the current block AND under the limit
  function isSelectable(slot) {
    if (!slot.free) return false;
    if (selected.length === 0) return true;
    if (selected.length >= 3)  return selected.includes(slot.time);

    const sorted   = [...selected].sort((a, b) => indexOf(a) - indexOf(b));
    const firstIdx = indexOf(sorted[0]);
    const lastIdx  = indexOf(sorted[sorted.length - 1]);
    const thisIdx  = indexOf(slot.time);

    return (
      selected.includes(slot.time) ||
      thisIdx === firstIdx - 1    ||
      thisIdx === lastIdx  + 1
    );
  }

  grid.innerHTML = allSlots.map(slot => {
    const isSelected = selected.includes(slot.time);
    const canSelect  = isSelectable(slot);

    if (!slot.free) {
      return `
        <div class="slot-card busy">
          ${slot.time}
          <div class="slot-status">Booked</div>
        </div>`;
    }

    if (isSelected) {
      return `
        <div class="slot-card selected"
             onclick="toggleSlot(${groundId}, '${slot.time}')">
          ${slot.time}
          <div class="slot-status">Selected ✓</div>
        </div>`;
    }

    if (canSelect) {
      return `
        <div class="slot-card free"
             onclick="toggleSlot(${groundId}, '${slot.time}')">
          ${slot.time}
          <div class="slot-status">Free</div>
        </div>`;
    }

    // Free but not adjacent right now — dimmed, can't click
    return `
      <div class="slot-card dimmed" title="Must be consecutive with your selection">
        ${slot.time}
        <div class="slot-status">Free</div>
      </div>`;

  }).join('');
}


// ============================================================
//  BOOKING SUMMARY — green bar showing selection + cost
// ============================================================

function updateBookingSummary(groundId) {
  const ground   = grounds.find(g => g.id === groundId);
  const selected = selectedSlots[groundId] || [];
  const summary  = document.getElementById(`summary-${groundId}`);
  const bookBtn  = document.getElementById(`bookBtn-${groundId}`);

  if (!summary) return;

  if (selected.length === 0) {
    summary.classList.remove('visible');
    summary.innerHTML = '';
    if (bookBtn) bookBtn.textContent = '🏏 Proceed to Book';
    return;
  }

  const allSlots = ground.slots;
  const sorted   = [...selected].sort(
    (a, b) => allSlots.findIndex(s => s.time === a) - allSlots.findIndex(s => s.time === b)
  );

  const first     = sorted[0];
  const last      = sorted[sorted.length - 1];
  const total     = selected.length * ground.price;
  const timeRange = selected.length > 1 ? `${first} → ${last}` : first;

  summary.classList.add('visible');
  summary.innerHTML = `
    ✅ <strong>${selected.length} hour${selected.length > 1 ? 's' : ''}</strong>
    &nbsp;·&nbsp; ${timeRange}
    &nbsp;·&nbsp; <strong>Total: ₹${total}</strong>
    <span style="font-weight:400;opacity:.8">&nbsp;(${selected.length} × ₹${ground.price}/hr)</span>
  `;

  if (bookBtn) bookBtn.textContent = `🏏 Book ${timeRange} — ₹${total}`;
}


// ============================================================
//  HANDLE BOOKING — validate selection then open details form
// ============================================================

function handleBooking(groundId) {
  const ground   = grounds.find(g => g.id === groundId);
  const selected = selectedSlots[groundId] || [];

  if (selected.length === 0) {
    showToast('⚠️ Please select at least one slot first');
    return;
  }

  const allSlots = ground.slots;
  const sorted   = [...selected].sort(
    (a, b) => allSlots.findIndex(s => s.time === a) - allSlots.findIndex(s => s.time === b)
  );
  const timeRange = sorted.length > 1 ? `${sorted[0]} → ${sorted[sorted.length - 1]}` : sorted[0];
  const total     = selected.length * ground.price;

  // Store pending booking so the confirmation form can access it
  pendingBooking = { groundId, slots: sorted, timeRange, total, groundName: ground.name };

  // Fill in the confirmation modal summary
  document.getElementById('bSummaryLine').textContent =
    `${ground.name}  ·  ${timeRange}  ·  ₹${total}`;

  document.getElementById('confirmBanner').innerHTML = `
    <strong>${ground.name}</strong><br>
    🕐 ${timeRange} &nbsp;·&nbsp; ${sorted.length} hour${sorted.length > 1 ? 's' : ''}
    &nbsp;·&nbsp; <strong>₹${total}</strong>
  `;

  // Reset date to today
  setMinBookingDate();

  // Open booking form modal
  document.getElementById('bookingOverlay').classList.add('open');
}


// ============================================================
//  CONFIRM BOOKING — validate form then finalise
// ============================================================

function confirmBooking() {
  const name  = document.getElementById('userName').value.trim();
  const phone = document.getElementById('userPhone').value.trim();
  const date  = document.getElementById('bookingDate').value;

  let valid = true;

  // Validate name
  if (name.length < 2) {
    document.getElementById('userNameErr').textContent = 'Please enter your full name';
    document.getElementById('userName').classList.add('invalid');
    valid = false;
  } else {
    document.getElementById('userNameErr').textContent = '';
    document.getElementById('userName').classList.remove('invalid');
  }

  // Validate phone — must be 10 digits
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10) {
    document.getElementById('userPhoneErr').textContent = 'Enter a valid 10-digit phone number';
    document.getElementById('userPhone').classList.add('invalid');
    valid = false;
  } else {
    document.getElementById('userPhoneErr').textContent = '';
    document.getElementById('userPhone').classList.remove('invalid');
  }

  // Validate date
  if (!date) {
    document.getElementById('bookingDateErr').textContent = 'Please pick a date';
    document.getElementById('bookingDate').classList.add('invalid');
    valid = false;
  } else {
    document.getElementById('bookingDateErr').textContent = '';
    document.getElementById('bookingDate').classList.remove('invalid');
  }

  if (!valid) return;

  // ── ALL GOOD — finalise booking ──
  const { groundId, slots, timeRange, total, groundName } = pendingBooking;
  const ground = grounds.find(g => g.id === groundId);

  // Mark slots as booked in the data
  slots.forEach(time => {
    const slot = ground.slots.find(s => s.time === time);
    if (slot) slot.free = false;
  });

  // Update card availability flag
  const freeRemaining = ground.slots.filter(s => s.free).length;
  if (freeRemaining === 0) ground.available = false;

  // Clear selection
  selectedSlots[groundId] = [];
  pendingBooking = null;

  // Log booking (this is where you'll send data to your backend later)
  console.log('BOOKING CONFIRMED:', { name, phone, date, groundName, slots, total });

  // Close both modals
  closeBookingModal();
  closeModal();

  // Refresh cards
  renderCards();

  // Show success toast
  showToast(`🎉 Booked! ${groundName} · ${timeRange} on ${formatDate(date)}`);
}


// ============================================================
//  CLOSE MODALS
// ============================================================

function closeModal() {
  document.getElementById('overlay').classList.remove('open');
  document.body.style.overflow = '';
}

function closeBookingModal() {
  document.getElementById('bookingOverlay').classList.remove('open');
}

function handleOverlayClick(event) {
  if (event.target === document.getElementById('overlay')) closeModal();
}

function handleBookingOverlayClick(event) {
  if (event.target === document.getElementById('bookingOverlay')) closeBookingModal();
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeBookingModal();
    closeModal();
  }
});


// ============================================================
//  TOAST NOTIFICATION
// ============================================================

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
}


// ============================================================
//  HELPERS
// ============================================================

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}


// ============================================================
//  START
// ============================================================

init();
