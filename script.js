// ============================================================
// DATA — All ground info lives here.
// Later, replace this array with a fetch() call to your backend API.
// ============================================================

const grounds = [
  {
    id: 1,
    name: "StrikeZone Arena",
    area: "Madhapur",
    address: "Plot 42, Hi-Tech City Rd, Madhapur, Hyderabad – 500081",
    distance: "2.3 km away",
    mapUrl: "https://maps.google.com/?q=Madhapur+Hyderabad",
    price: 900,
    rating: 4.8,
    reviews: 142,
    available: true,
    badge: "Popular",
    badgeClass: "badge-popular",
    bgColor: "#e8f5ee",
    pitchColor: "#c5e8d2",
    amenities: ["🔦 Floodlights", "🌿 Artificial Turf", "🚗 Parking", "🚿 Changing Room", "💧 Drinking Water"],
    slots: [
      { time: "6AM",  free: true  }, { time: "7AM",  free: false },
      { time: "8AM",  free: true  }, { time: "9AM",  free: false },
      { time: "5PM",  free: true  }, { time: "6PM",  free: false },
      { time: "7PM",  free: true  }, { time: "8PM",  free: true  },
      { time: "9PM",  free: false }, { time: "10PM", free: true  },
      { time: "11PM", free: true  }, { time: "12AM", free: false }
    ],
    description: "A premium covered box cricket arena with professional-grade artificial turf and full floodlighting. Ideal for tournaments and practice sessions."
  },
  {
    id: 2,
    name: "Century Pitch",
    area: "Gachibowli",
    address: "Nallagandla Rd, Near DLF Cyber City, Gachibowli – 500032",
    distance: "5.1 km away",
    mapUrl: "https://maps.google.com/?q=Gachibowli+Hyderabad",
    price: 1100,
    rating: 4.6,
    reviews: 98,
    available: true,
    badge: "Premium",
    badgeClass: "badge-premium",
    bgColor: "#eef2fb",
    pitchColor: "#c8d6f5",
    amenities: ["🔦 Floodlights", "🌿 Astro Turf", "☕ Cafeteria", "📊 Scoreboard", "🚗 Parking", "🚿 Changing Room"],
    slots: [
      { time: "6AM",  free: false }, { time: "7AM",  free: true  },
      { time: "8AM",  free: false }, { time: "9AM",  free: true  },
      { time: "5PM",  free: false }, { time: "6PM",  free: true  },
      { time: "7PM",  free: false }, { time: "8PM",  free: true  },
      { time: "9PM",  free: true  }, { time: "10PM", free: false },
      { time: "11PM", free: true  }, { time: "12AM", free: false }
    ],
    description: "Top-tier multi-bay arena near DLF Cyber City with electronic scoreboard and a dedicated cafeteria. Great for corporate tournaments."
  },
  {
    id: 3,
    name: "PowerPlay Box",
    area: "Kompally",
    address: "Suchitra Circle, Kompally, Hyderabad – 500067",
    distance: "12.4 km away",
    mapUrl: "https://maps.google.com/?q=Kompally+Hyderabad",
    price: 700,
    rating: 4.3,
    reviews: 67,
    available: true,
    badge: "Budget-Friendly",
    badgeClass: "badge-budget",
    bgColor: "#fdf5e8",
    pitchColor: "#f5dfa0",
    amenities: ["🔦 Floodlights", "🍃 Natural Turf", "🚗 Parking", "💧 Drinking Water"],
    slots: [
      { time: "6AM",  free: true  }, { time: "7AM",  free: true  },
      { time: "8AM",  free: true  }, { time: "9AM",  free: false },
      { time: "5PM",  free: true  }, { time: "6PM",  free: true  },
      { time: "7PM",  free: false }, { time: "8PM",  free: false },
      { time: "9PM",  free: true  }, { time: "10PM", free: true  },
      { time: "11PM", free: true  }, { time: "12AM", free: false }
    ],
    description: "Affordable and spacious ground ideal for casual matches. Plenty of natural grass area around the box for warm-ups."
  },
  {
    id: 4,
    name: "Smash Stadium",
    area: "Uppal",
    address: "Ramanthapur Rd, Near Metro Station, Uppal – 500039",
    distance: "8.7 km away",
    mapUrl: "https://maps.google.com/?q=Uppal+Hyderabad",
    price: 800,
    rating: 4.5,
    reviews: 113,
    available: false,
    badge: "Trending",
    badgeClass: "badge-popular",
    bgColor: "#f5eef8",
    pitchColor: "#e0c8f0",
    amenities: ["🔦 Floodlights", "🌿 Artificial Turf", "🏋️ Coaching", "🚿 Dressing Room", "💧 Drinking Water"],
    slots: [
      { time: "6AM",  free: false }, { time: "7AM",  free: false },
      { time: "8AM",  free: false }, { time: "9AM",  free: false },
      { time: "5PM",  free: false }, { time: "6PM",  free: false },
      { time: "7PM",  free: false }, { time: "8PM",  free: true  },
      { time: "9PM",  free: true  }, { time: "10PM", free: true  },
      { time: "11PM", free: false }, { time: "12AM", free: false }
    ],
    description: "Close to Uppal Metro. Features a coaching facility and professional dressing rooms. Highly popular on weekends — book early."
  },
  {
    id: 5,
    name: "Boundary Line",
    area: "Kukatpally",
    address: "KPHB Colony, Phase 5, Kukatpally – 500072",
    distance: "6.2 km away",
    mapUrl: "https://maps.google.com/?q=Kukatpally+Hyderabad",
    price: 850,
    rating: 4.4,
    reviews: 85,
    available: true,
    badge: null,
    badgeClass: "",
    bgColor: "#eef8f5",
    pitchColor: "#b8e8d8",
    amenities: ["🔦 Floodlights", "🌿 Artificial Turf", "☕ Cafeteria", "🚗 Parking", "🚿 Changing Room"],
    slots: [
      { time: "6AM",  free: true  }, { time: "7AM",  free: false },
      { time: "8AM",  free: true  }, { time: "9AM",  free: true  },
      { time: "5PM",  free: false }, { time: "6PM",  free: true  },
      { time: "7PM",  free: true  }, { time: "8PM",  free: false },
      { time: "9PM",  free: true  }, { time: "10PM", free: true  },
      { time: "11PM", free: false }, { time: "12AM", free: true  }
    ],
    description: "Well-maintained ground in the heart of KPHB. Great for evening matches. Has a small cafeteria on site."
  },
  {
    id: 6,
    name: "Six Sixes Club",
    area: "Miyapur",
    address: "Near JNTU-H, Miyapur, Hyderabad – 500049",
    distance: "9.8 km away",
    mapUrl: "https://maps.google.com/?q=Miyapur+Hyderabad",
    price: 750,
    rating: 4.2,
    reviews: 41,
    available: true,
    badge: "New",
    badgeClass: "badge-new",
    bgColor: "#eef4fb",
    pitchColor: "#b8d4f0",
    amenities: ["🔦 Floodlights", "🏏 Matting Pitch", "🚿 Changing Room", "💧 Drinking Water"],
    slots: [
      { time: "6AM",  free: true  }, { time: "7AM",  free: true  },
      { time: "8AM",  free: false }, { time: "9AM",  free: true  },
      { time: "5PM",  free: true  }, { time: "6PM",  free: true  },
      { time: "7PM",  free: true  }, { time: "8PM",  free: true  },
      { time: "9PM",  free: true  }, { time: "10PM", free: false },
      { time: "11PM", free: true  }, { time: "12AM", free: false }
    ],
    description: "Brand new facility near JNTU. Modern infrastructure and great lighting. Opening discount available — call to enquire."
  }
];

// ============================================================
// STATE — tracks whether "Available Now" filter is on or off
// ============================================================
let availOnly = false;

// ============================================================
// PITCH ART — generates an SVG cricket pitch illustration
// for each card. Uses colors defined in each ground's data.
// ============================================================
function createPitchSVG(ground) {
  return `
    <svg class="pitch-svg" viewBox="0 0 400 130" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="130" fill="${ground.bgColor}"/>
      <rect x="150" y="20" width="100" height="90" rx="4" fill="${ground.pitchColor}" opacity="0.7"/>
      <line x1="150" y1="40" x2="250" y2="40" stroke="white" stroke-width="1.5" opacity="0.6"/>
      <line x1="150" y1="100" x2="250" y2="100" stroke="white" stroke-width="1.5" opacity="0.6"/>
      <rect x="193" y="25" width="3" height="14" rx="1" fill="white" opacity="0.8"/>
      <rect x="199" y="25" width="3" height="14" rx="1" fill="white" opacity="0.8"/>
      <rect x="205" y="25" width="3" height="14" rx="1" fill="white" opacity="0.8"/>
      <line x1="193" y1="26" x2="208" y2="26" stroke="white" stroke-width="1.5" opacity="0.8"/>
      <rect x="193" y="91" width="3" height="14" rx="1" fill="white" opacity="0.8"/>
      <rect x="199" y="91" width="3" height="14" rx="1" fill="white" opacity="0.8"/>
      <rect x="205" y="91" width="3" height="14" rx="1" fill="white" opacity="0.8"/>
      <line x1="193" y1="105" x2="208" y2="105" stroke="white" stroke-width="1.5" opacity="0.8"/>
      <ellipse cx="200" cy="65" rx="180" ry="58" fill="none" stroke="${ground.pitchColor}" stroke-width="2" opacity="0.5"/>
      <circle cx="50" cy="30" r="18" fill="${ground.pitchColor}" opacity="0.3"/>
      <circle cx="350" cy="100" r="14" fill="${ground.pitchColor}" opacity="0.3"/>
    </svg>
  `;
}

// ============================================================
// BUILD ONE CARD — takes a ground object and returns HTML string
// ============================================================
function buildCard(ground, index) {
  const freeCount = ground.slots.filter(s => s.free).length;

  // Show first 4 amenities on the card, "+N more" if extra
  const visibleAmenities = ground.amenities.slice(0, 4);
  const extraCount = ground.amenities.length - visibleAmenities.length;

  const amenityTags = visibleAmenities.map(a => `<span class="tag">${a}</span>`).join('');
  const extraTag = extraCount > 0 ? `<span class="tag">+${extraCount} more</span>` : '';

  // Mini slot dots — show first 8 slots as small coloured squares
  const slotDots = ground.slots.slice(0, 8).map(s => {
    const label = s.time.replace('AM', '').replace('PM', '');
    const suffix = s.time.includes('AM') ? 'a' : 'p';
    return `<div class="slot-dot ${s.free ? 'free' : 'busy'}">${label}<span style="font-size:7px">${suffix}</span></div>`;
  }).join('');

  const badgeHTML = ground.badge
    ? `<span class="badge ${ground.badgeClass}">${ground.badge}</span>`
    : '';

  return `
    <div class="card" style="animation-delay: ${index * 55}ms">
      <div class="card-visual">
        ${createPitchSVG(ground)}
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
            <span class="price-unit">/ hour</span>
          </div>
          <div class="avail-chip ${ground.available ? 'free' : 'busy'}">
            <span class="avail-dot"></span>
            ${ground.available ? `${freeCount} slots free` : 'Filling up'}
          </div>
        </div>
        <div class="amenities">${amenityTags}${extraTag}</div>
        <div class="slots-preview">${slotDots}</div>
      </div>

      <div class="card-footer">
        <a class="btn btn-outline" href="${ground.mapUrl}" target="_blank">
          <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          Directions
        </a>
        <button class="btn btn-primary" onclick="openModal(${ground.id})">View Details →</button>
      </div>
    </div>
  `;
}

// ============================================================
// RENDER CARDS — runs every time a filter or search changes
// ============================================================
function renderCards() {
  const query  = document.getElementById('searchInput').value.toLowerCase();
  const area   = document.getElementById('areaFilter').value;
  const sort   = document.getElementById('sortFilter').value;

  // 1. Filter
  let filtered = grounds.filter(g => {
    const matchSearch = g.name.toLowerCase().includes(query) || g.area.toLowerCase().includes(query);
    const matchArea   = !area || g.area === area;
    const matchAvail  = !availOnly || g.available;
    return matchSearch && matchArea && matchAvail;
  });

  // 2. Sort
  if (sort === 'price-asc')  filtered.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  if (sort === 'rating')     filtered.sort((a, b) => b.rating - a.rating);
  if (sort === 'name')       filtered.sort((a, b) => a.name.localeCompare(b.name));

  // 3. Update count label
  document.getElementById('resultsLabel').innerHTML =
    `Showing <strong>${filtered.length}</strong> of <strong>${grounds.length}</strong> grounds`;

  // 4. Render
  const grid = document.getElementById('grid');

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty">
        <span class="empty-icon">🏏</span>
        <div class="empty-title">No grounds found</div>
        <p>Try adjusting your search or filters.</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map((g, i) => buildCard(g, i)).join('');
}

// ============================================================
// TOGGLE "AVAILABLE NOW" button
// ============================================================
function toggleAvail() {
  availOnly = !availOnly;
  document.getElementById('availBtn').classList.toggle('active', availOnly);
  renderCards();
}

// ============================================================
// OPEN MODAL — fills the popup with full ground details
// ============================================================
function openModal(id) {
  const g = grounds.find(ground => ground.id === id);
  const freeCount = g.slots.filter(s => s.free).length;

  // Header
  document.getElementById('mName').textContent = g.name;
  document.getElementById('mArea').textContent =
    `${g.area}, Hyderabad · ⭐ ${g.rating} (${g.reviews} reviews) · ${g.distance}`;

  // Pricing blocks
  const priceCards = `
    <div class="price-cards">
      <div class="price-card"><div class="amt">₹${g.price}</div><div class="dur">1 Hour</div></div>
      <div class="price-card"><div class="amt">₹${g.price * 2}</div><div class="dur">2 Hours</div></div>
      <div class="price-card"><div class="amt">₹${Math.round(g.price * 2.7)}</div><div class="dur">3 Hours</div></div>
    </div>`;

  // All time slots
  const slotsGrid = `
    <div class="slots-full">
      ${g.slots.map(s => `
        <div class="slot-card ${s.free ? 'free' : 'busy'}">
          ${s.time}
          <div class="slot-status">${s.free ? 'Available' : 'Booked'}</div>
        </div>
      `).join('')}
    </div>`;

  // Amenities
  const amenitiesFull = `
    <div class="amenities-full">
      ${g.amenities.map(a => `<span class="amenity-tag">${a}</span>`).join('')}
    </div>`;

  // Location link
  const mapCard = `
    <a class="map-card" href="${g.mapUrl}" target="_blank">
      <div class="map-icon">🗺️</div>
      <div>
        <div class="map-address">${g.address}</div>
        <div class="map-cta">Open in Google Maps →</div>
      </div>
    </a>`;

  // Assemble modal body
  document.getElementById('mBody').innerHTML = `
    <p style="font-size:14px;color:var(--muted);line-height:1.7;margin-bottom:20px">${g.description}</p>

    <div class="modal-section">
      <div class="section-label">💰 Pricing</div>
      ${priceCards}
    </div>

    <div class="modal-section">
      <div class="section-label">🕐 Today's Slots — ${freeCount} of ${g.slots.length} free</div>
      ${slotsGrid}
    </div>

    <div class="modal-section">
      <div class="section-label">🏟️ Amenities</div>
      ${amenitiesFull}
    </div>

    <div class="modal-section">
      <div class="section-label">📍 Location & Directions</div>
      ${mapCard}
    </div>

    <button class="btn btn-primary" style="width:100%;padding:13px" onclick="handleBooking(${g.id})">
      🏏 Book This Ground
    </button>
  `;

  document.getElementById('overlay').classList.add('open');
}

// ============================================================
// CLOSE MODAL — clicking the backdrop or pressing Escape
// ============================================================
function closeModal() {
  document.getElementById('overlay').classList.remove('open');
}

function handleOverlayClick(event) {
  // Only close if the user clicked the dark overlay itself, not the modal box
  if (event.target === document.getElementById('overlay')) {
    closeModal();
  }
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeModal();
});

// ============================================================
// BOOKING — placeholder for future backend integration
// When you add a backend, replace the alert() with a fetch() call.
// ============================================================
function handleBooking(groundId) {
  const ground = grounds.find(g => g.id === groundId);
  alert(`Booking flow coming soon!\n\nYou selected: ${ground.name}\nThis button will send a booking request to your backend.`);
}

// ============================================================
// INIT — run on page load
// ============================================================
renderCards();