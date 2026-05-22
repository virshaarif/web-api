/* ══════════════════════════════════════════════════════════════
   WANDERLUST TRAVEL PLANNER — script.js
   Organized into clearly commented modules
══════════════════════════════════════════════════════════════ */

'use strict';

/* ═══════════════════════════════════════════════
   MODULE 1: DATA — Destinations & Tips
═══════════════════════════════════════════════ */

const DESTINATIONS = [
  {
    id: 1, name: 'Kyoto', country: 'Japan', category: 'culture',
    budget: 120, days: 5, transport: '✈ Flight + 🚆 Rail',
    climate: 'Temperate', rating: 4.9,
    desc: 'Ancient temples, geisha districts, and bamboo groves in Japan\'s cultural capital.',
    img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80',
    badge: 'Top Pick'
  },
  {
    id: 2, name: 'Santorini', country: 'Greece', category: 'beach',
    budget: 180, days: 7, transport: '✈ Flight + 🚢 Ferry',
    climate: 'Mediterranean', rating: 4.8,
    desc: 'Iconic white-washed cliffs, volcanic beaches, and breathtaking Aegean sunsets.',
    img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80',
    badge: 'Trending'
  },
  {
    id: 3, name: 'Patagonia', country: 'Argentina', category: 'adventure',
    budget: 95, days: 14, transport: '✈ Flight + 🚗 Road',
    climate: 'Cold & Windy', rating: 4.9,
    desc: 'Untamed wilderness, glaciers, and dramatic peaks at the end of the world.',
    img: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80',
    badge: 'Adventure'
  },
  {
    id: 4, name: 'Marrakech', country: 'Morocco', category: 'culture',
    budget: 75, days: 6, transport: '✈ Flight',
    climate: 'Desert', rating: 4.6,
    desc: 'Labyrinthine medinas, vibrant souks, and a riot of color and spice.',
    img: 'https://images.unsplash.com/photo-1539020140153-e479b8b08178?w=600&q=80',
    badge: 'Cultural Gem'
  },
  {
    id: 5, name: 'Amalfi Coast', country: 'Italy', category: 'beach',
    budget: 200, days: 8, transport: '✈ Flight + 🚗 Drive',
    climate: 'Mediterranean', rating: 4.8,
    desc: 'Dramatic cliffs dropping into turquoise seas with charming coastal villages.',
    img: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=600&q=80',
    badge: 'Romantic'
  },
  {
    id: 6, name: 'Banff', country: 'Canada', category: 'mountain',
    budget: 140, days: 7, transport: '✈ Flight + 🚗 Drive',
    climate: 'Alpine', rating: 4.9,
    desc: 'Turquoise lakes, towering peaks, and abundant wildlife in the Rockies.',
    img: 'https://images.unsplash.com/photo-1510797215324-95aa89f43c33?w=600&q=80',
    badge: 'Nature'
  },
  {
    id: 7, name: 'Tokyo', country: 'Japan', category: 'city',
    budget: 130, days: 8, transport: '✈ Flight',
    climate: 'Temperate', rating: 4.9,
    desc: 'Neon-lit streets, ancient shrines, world-class ramen, and infinite energy.',
    img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80',
    badge: 'Iconic'
  },
  {
    id: 8, name: 'Bali', country: 'Indonesia', category: 'beach',
    budget: 60, days: 10, transport: '✈ Flight',
    climate: 'Tropical', rating: 4.7,
    desc: 'Sacred temples, emerald rice terraces, surf breaks, and spiritual retreats.',
    img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80',
    badge: 'Beloved'
  },
  {
    id: 9, name: 'New York', country: 'USA', category: 'city',
    budget: 220, days: 5, transport: '✈ Flight',
    climate: 'Continental', rating: 4.7,
    desc: 'The city that never sleeps — Broadway, Central Park, and skyline magic.',
    img: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=600&q=80',
    badge: 'Classic'
  },
  {
    id: 10, name: 'Swiss Alps', country: 'Switzerland', category: 'mountain',
    budget: 250, days: 7, transport: '✈ Flight + 🚆 Train',
    climate: 'Alpine', rating: 4.9,
    desc: 'Snow-capped peaks, pristine skiing, and fairy-tale villages at every turn.',
    img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
    badge: 'Luxury'
  },
  {
    id: 11, name: 'Cape Town', country: 'South Africa', category: 'adventure',
    budget: 85, days: 9, transport: '✈ Flight',
    climate: 'Mediterranean', rating: 4.7,
    desc: 'Table Mountain, world-class wines, penguin colonies, and dramatic coastlines.',
    img: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&q=80',
    badge: 'Wild'
  },
  {
    id: 12, name: 'Dubai', country: 'UAE', category: 'city',
    budget: 190, days: 5, transport: '✈ Flight',
    climate: 'Desert', rating: 4.6,
    desc: 'Futuristic skylines, gold souks, desert dunes, and impossible architecture.',
    img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80',
    badge: 'Futuristic'
  }
];

const GALLERY_ITEMS = [
  { id: 1, src: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80', caption: 'Fushimi Inari, Kyoto, Japan', category: 'culture' },
  { id: 2, src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', caption: 'Pristine tropical beach, Maldives', category: 'landscape' },
  { id: 3, src: 'https://images.unsplash.com/photo-1527856263669-12c3a0af2aa6?w=800&q=80', caption: 'Eiffel Tower at golden hour, Paris', category: 'city' },
  { id: 4, src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80', caption: 'Torres del Paine, Patagonia', category: 'nature' },
  { id: 5, src: 'https://images.unsplash.com/photo-1539020140153-e479b8b08178?w=800&q=80', caption: 'Medina colors, Marrakech', category: 'culture' },
  { id: 6, src: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&q=80', caption: 'Northern Lights, Iceland', category: 'nature' },
  { id: 7, src: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=800&q=80', caption: 'Grand Canyon at sunrise, USA', category: 'landscape' },
  { id: 8, src: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80', caption: 'Dubai skyline at night', category: 'city' },
  { id: 9, src: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80', caption: 'Rice terraces, Ubud, Bali', category: 'nature' },
  { id: 10, src: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800&q=80', caption: 'Positano cliffs, Amalfi Coast', category: 'landscape' },
  { id: 11, src: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800&q=80', caption: 'Table Mountain, Cape Town', category: 'landscape' },
  { id: 12, src: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80', caption: 'Tokyo streets at night', category: 'city' },
];

const TIPS = [
  { icon: '🎒', title: 'Pack Like a Pro', body: 'Use the 1-2-3-4-5-6 rule: 1 hat, 2 pairs of shoes, 3 bottoms, 4 tops, 5 pairs of socks and underwear, 6 travel-sized toiletries. Roll clothes instead of folding to save 30% space. Always pack a day outfit in your carry-on.' },
  { icon: '💰', title: 'Master Your Money', body: 'Notify your bank before traveling to avoid card blocks. Carry two cards from different networks (Visa + Mastercard). Use ATMs at airports sparingly — find local bank ATMs for better rates. Always keep $50 emergency cash separate from your wallet.' },
  { icon: '🛡️', title: 'Stay Safe Anywhere', body: 'Research your destination\'s common scams before arrival. Share your itinerary with someone at home. Keep digital and physical copies of all documents. Use hotel safes for passports and back up photos to cloud daily.' },
  { icon: '✈️', title: 'Fly Smarter', body: 'Book flights on Tuesdays for the best deals. Use Google Flights\' date grid to find cheapest days. Sign up for fare alerts 2–3 months before travel. Arrive at airports 10 minutes before check-in opens for the best seat upgrades.' },
  { icon: '🍜', title: 'Eat Like a Local', body: 'Avoid restaurants on main tourist squares — prices are 2–3× higher. Ask your hotel staff where they personally eat. Look for packed local restaurants at lunchtime. Learn 5–10 food words in the local language. Markets are your best friend for cheap, authentic food.' },
  { icon: '📱', title: 'Stay Connected', body: 'Get a local SIM card at the airport arrivals hall — usually 80% cheaper than roaming. Download offline maps (Maps.me or Google Maps offline) before leaving your hotel. WhatsApp and Telegram work over WiFi everywhere. A eSIM like Airalo is perfect for multi-country trips.' },
  { icon: '⏰', title: 'Fight Jet Lag', body: 'Sync to your destination timezone as soon as you board. Stay hydrated and avoid alcohol on the flight. Get sunlight exposure immediately upon arrival. Melatonin (0.5mg) taken at destination bedtime for 3 nights significantly reduces adjustment time.' },
  { icon: '🌍', title: 'Travel Sustainably', body: 'Choose direct flights when possible — takeoffs account for most flight emissions. Stay in locally-owned guesthouses to put money directly into communities. Carry a reusable water bottle and refuse single-use plastics. Walk or cycle whenever it\'s feasible and safe.' },
  { icon: '📋', title: 'Document Everything', body: 'Photograph all receipts for expenses you\'ll claim. Email yourself copies of all bookings the moment you make them. Keep your insurance policy number easily accessible. A simple trip journal — even notes in your phone — makes memories last a lifetime.' },
];

/* ═══════════════════════════════════════════════
   MODULE 2: UTILITIES
═══════════════════════════════════════════════ */

/**
 * Show a toast notification
 * @param {string} msg - Message to display
 * @param {'success'|'error'|''} type - Toast type
 */
function showToast(msg, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = 'toast visible ' + type;
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => { toast.className = 'toast'; }, 3500);
}

/** Format number as USD currency string */
function formatUSD(n) {
  return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

/** Generate star rating string */
function stars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  return '★'.repeat(full) + (half ? '½' : '') + ' ' + rating;
}

/* ═══════════════════════════════════════════════
   MODULE 3: THEME TOGGLE (Light/Dark Mode)
═══════════════════════════════════════════════ */
(function initTheme() {
  const saved = localStorage.getItem('wl-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
})();

function updateThemeIcon(theme) {
  const icon = document.getElementById('theme-icon');
  if (icon) icon.textContent = theme === 'dark' ? '☀' : '☾';
}

document.getElementById('theme-toggle').addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('wl-theme', next);
  updateThemeIcon(next);
});

/* ═══════════════════════════════════════════════
   MODULE 4: NAVBAR — scroll, active, hamburger
═══════════════════════════════════════════════ */
const header = document.getElementById('site-header');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

// Scroll effects
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('back-to-top').classList.toggle('visible', window.scrollY > 400);
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => observer.observe(s));

// Hamburger toggle
hamburger.addEventListener('click', () => {
  const open = hamburger.classList.toggle('open');
  navLinks.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

// Close nav on link click
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  });
});

// Back to top
document.getElementById('back-to-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ═══════════════════════════════════════════════
   MODULE 5: SCROLL REVEAL ANIMATIONS
═══════════════════════════════════════════════ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children if it's a grid
      entry.target.style.transitionDelay = entry.target.dataset.delay || '0ms';
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

function observeReveal() {
  document.querySelectorAll('.reveal-up:not(.visible)').forEach(el => revealObserver.observe(el));
}
observeReveal();

/* ═══════════════════════════════════════════════
   MODULE 6: ANIMATED COUNTERS
═══════════════════════════════════════════════ */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

/* ═══════════════════════════════════════════════
   MODULE 7: DESTINATION CARDS — render, search, filter, sort
═══════════════════════════════════════════════ */
let currentFilter = 'all';
let currentSort = 'default';
let searchQuery = '';

function renderDestinations() {
  const grid = document.getElementById('destinations-grid');
  const noResults = document.getElementById('no-results');

  let data = [...DESTINATIONS];

  // Filter by category
  if (currentFilter !== 'all') data = data.filter(d => d.category === currentFilter);

  // Filter by search query
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    data = data.filter(d =>
      d.name.toLowerCase().includes(q) ||
      d.country.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q) ||
      d.desc.toLowerCase().includes(q)
    );
  }

  // Sort
  switch (currentSort) {
    case 'name-asc': data.sort((a,b) => a.name.localeCompare(b.name)); break;
    case 'name-desc': data.sort((a,b) => b.name.localeCompare(a.name)); break;
    case 'budget-asc': data.sort((a,b) => a.budget - b.budget); break;
    case 'budget-desc': data.sort((a,b) => b.budget - a.budget); break;
    case 'rating-desc': data.sort((a,b) => b.rating - a.rating); break;
  }

  noResults.classList.toggle('hidden', data.length > 0);

  grid.innerHTML = data.map(d => `
    <div class="dest-card reveal-up" role="listitem" data-category="${d.category}">
      <div class="dest-card-img">
        <img src="${d.img}" alt="${d.name}, ${d.country}" loading="lazy" />
        <span class="dest-card-badge">${d.badge}</span>
      </div>
      <div class="dest-card-body">
        <h3 class="dest-card-title">${d.name}</h3>
        <p class="dest-card-country">📍 ${d.country}</p>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:0.75rem">${d.desc}</p>
        <div class="dest-card-meta">
          <span class="dest-rating">${stars(d.rating)}</span>
          <span class="dest-budget">From ${formatUSD(d.budget)}/day</span>
          <span class="dest-days">⏱ ${d.days} days</span>
        </div>
      </div>
      <div class="dest-card-actions">
        <button class="btn btn-primary btn-sm" onclick="prefillPlan('${d.name}', '${d.country}', ${d.days}, ${d.budget})">Plan Trip</button>
        <button class="btn btn-ghost btn-sm" onclick="fetchWeatherForCity('${d.name}')">Weather</button>
      </div>
    </div>
  `).join('');

  observeReveal();
}

/** Pre-fill the trip planner form from a destination card */
function prefillPlan(name, country, days, budget) {
  document.getElementById('dest-to').value = `${name}, ${country}`;
  const depart = new Date();
  depart.setDate(depart.getDate() + 30);
  const ret = new Date(depart);
  ret.setDate(ret.getDate() + days);
  document.getElementById('date-depart').value = depart.toISOString().split('T')[0];
  document.getElementById('date-return').value = ret.toISOString().split('T')[0];
  document.getElementById('total-budget').value = budget * days;
  document.getElementById('planner').scrollIntoView({ behavior: 'smooth' });
  showToast(`Planning trip to ${name}! ✦`, 'success');
}

// Search input
document.getElementById('dest-search').addEventListener('input', (e) => {
  searchQuery = e.target.value.trim();
  renderDestinations();
});

// Filter chips
document.querySelectorAll('[data-filter]').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    currentFilter = chip.dataset.filter;
    renderDestinations();
  });
});

// Sort select
document.getElementById('sort-select').addEventListener('change', (e) => {
  currentSort = e.target.value;
  renderDestinations();
});

// Initial render
renderDestinations();

/* ═══════════════════════════════════════════════
   MODULE 8: TRIP TABLE — render, search, filter, sort
═══════════════════════════════════════════════ */
let tableSearch = '';
let tableFilter = 'all';
let tableSortCol = null;
let tableSortDir = 1;

function renderTable() {
  const tbody = document.getElementById('table-body');
  let data = [...DESTINATIONS];

  if (tableFilter !== 'all') data = data.filter(d => d.category === tableFilter);
  if (tableSearch) {
    const q = tableSearch.toLowerCase();
    data = data.filter(d => d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q));
  }
  if (tableSortCol) {
    data.sort((a, b) => {
      let av = a[tableSortCol], bv = b[tableSortCol];
      if (typeof av === 'string') av = av.toLowerCase(), bv = bv.toLowerCase();
      return tableSortDir * (av < bv ? -1 : av > bv ? 1 : 0);
    });
  }

  tbody.innerHTML = data.map(d => `
    <tr>
      <td><span class="table-dest-name">${d.name}</span><br><small style="color:var(--text-muted)">${d.country}</small></td>
      <td class="table-budget">${formatUSD(d.budget)}</td>
      <td>${d.days} days</td>
      <td>${d.transport}</td>
      <td>${d.climate}</td>
      <td class="table-rating">${stars(d.rating)}</td>
      <td><span class="table-badge">${d.category}</span></td>
    </tr>
  `).join('');
}

document.getElementById('table-search').addEventListener('input', e => {
  tableSearch = e.target.value.trim();
  renderTable();
});

document.querySelectorAll('[data-table-filter]').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('[data-table-filter]').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    tableFilter = chip.dataset.tableFilter;
    renderTable();
  });
});

document.querySelectorAll('th.sortable').forEach(th => {
  th.addEventListener('click', () => {
    const col = th.dataset.col;
    if (tableSortCol === col) {
      tableSortDir *= -1;
    } else {
      tableSortCol = col;
      tableSortDir = 1;
    }
    document.querySelectorAll('th').forEach(h => { h.classList.remove('sorted-asc', 'sorted-desc'); });
    th.classList.add(tableSortDir === 1 ? 'sorted-asc' : 'sorted-desc');
    const arrow = th.querySelector('.sort-arrow');
    if (arrow) arrow.textContent = tableSortDir === 1 ? '↑' : '↓';
    renderTable();
  });
});

renderTable();

/* ═══════════════════════════════════════════════
   MODULE 9: TRIP PLANNER FORM + LocalStorage
═══════════════════════════════════════════════ */
const tripForm = document.getElementById('trip-form');

/** Validate the trip form fields, return true if valid */
function validateTripForm() {
  let valid = true;
  const errors = {
    'traveler-name': { el: 'err-name', test: v => v.trim().length >= 2, msg: 'Please enter your full name.' },
    'traveler-email': { el: 'err-email', test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Please enter a valid email address.' },
    'travelers-count': { el: 'err-count', test: v => v >= 1 && v <= 50, msg: 'Enter a number between 1 and 50.' },
    'trip-type': { el: 'err-type', test: v => v !== '', msg: 'Please select a trip type.' },
    'dest-from': { el: 'err-from', test: v => v.trim().length >= 2, msg: 'Enter your departure location.' },
    'dest-to': { el: 'err-to', test: v => v.trim().length >= 2, msg: 'Enter your destination.' },
    'date-depart': { el: 'err-depart', test: v => { const d = new Date(v); return d >= new Date(new Date().toDateString()); }, msg: 'Departure date must be today or later.' },
    'date-return': { el: 'err-return', test: v => {
      const dep = document.getElementById('date-depart').value;
      return dep && new Date(v) > new Date(dep);
    }, msg: 'Return date must be after departure.' },
    'total-budget': { el: 'err-budget', test: v => v >= 100, msg: 'Budget must be at least $100.' },
  };

  Object.entries(errors).forEach(([id, rule]) => {
    const input = document.getElementById(id);
    const errEl = document.getElementById(rule.el);
    if (!rule.test(input.value)) {
      errEl.textContent = rule.msg;
      input.style.borderColor = 'var(--danger)';
      valid = false;
    } else {
      errEl.textContent = '';
      input.style.borderColor = '';
    }
  });
  return valid;
}

tripForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validateTripForm()) {
    showToast('Please fix the errors above.', 'error');
    return;
  }
  const trip = {
    id: Date.now(),
    name: document.getElementById('traveler-name').value,
    email: document.getElementById('traveler-email').value,
    from: document.getElementById('dest-from').value,
    to: document.getElementById('dest-to').value,
    depart: document.getElementById('date-depart').value,
    return: document.getElementById('date-return').value,
    transport: document.getElementById('transport-mode').value,
    accommodation: document.getElementById('accommodation').value,
    budget: document.getElementById('total-budget').value,
    count: document.getElementById('travelers-count').value,
    type: document.getElementById('trip-type').value,
  };
  saveTrip(trip);
  showToast(`Trip to ${trip.to} saved! ✦`, 'success');
  tripForm.reset();
});

document.getElementById('clear-form').addEventListener('click', () => {
  tripForm.reset();
  document.querySelectorAll('.field-error').forEach(el => el.textContent = '');
  document.querySelectorAll('.trip-form input, .trip-form select').forEach(el => el.style.borderColor = '');
});

// Clear errors on focus
tripForm.querySelectorAll('input, select').forEach(input => {
  input.addEventListener('focus', () => { input.style.borderColor = ''; });
});

/** Save trip to LocalStorage and re-render panel */
function saveTrip(trip) {
  const trips = JSON.parse(localStorage.getItem('wl-trips') || '[]');
  trips.unshift(trip);
  localStorage.setItem('wl-trips', JSON.stringify(trips));
  renderSavedTrips();
}

function renderSavedTrips() {
  const trips = JSON.parse(localStorage.getItem('wl-trips') || '[]');
  const list = document.getElementById('saved-trips-list');
  document.getElementById('trip-count').textContent = trips.length;

  if (trips.length === 0) {
    list.innerHTML = '<p class="empty-msg">No trips saved yet. Plan your first adventure!</p>';
    return;
  }

  list.innerHTML = trips.map(t => `
    <div class="saved-trip-item">
      <button class="trip-delete" onclick="deleteTrip(${t.id})" aria-label="Delete trip to ${t.to}">✕</button>
      <h5>${t.to}</h5>
      <p>📅 ${t.depart} → ${t.return}</p>
      <p>👥 ${t.count} traveler(s) · 💰 ${formatUSD(t.budget)}</p>
    </div>
  `).join('');
}

function deleteTrip(id) {
  const trips = JSON.parse(localStorage.getItem('wl-trips') || '[]').filter(t => t.id !== id);
  localStorage.setItem('wl-trips', JSON.stringify(trips));
  renderSavedTrips();
  showToast('Trip removed.', '');
}

// Expose to HTML
window.deleteTrip = deleteTrip;
window.prefillPlan = prefillPlan;
window.fetchWeatherForCity = fetchWeatherForCity;

renderSavedTrips();

/* ═══════════════════════════════════════════════
   MODULE 10: BUDGET CALCULATOR
═══════════════════════════════════════════════ */
document.getElementById('calc-budget').addEventListener('click', calculateBudget);

function calculateBudget() {
  const days     = parseFloat(document.getElementById('b-days').value) || 0;
  const acc      = parseFloat(document.getElementById('b-accommodation').value) || 0;
  const food     = parseFloat(document.getElementById('b-food').value) || 0;
  const trans    = parseFloat(document.getElementById('b-transport').value) || 0;
  const act      = parseFloat(document.getElementById('b-activities').value) || 0;
  const flights  = parseFloat(document.getElementById('b-flights').value) || 0;
  const misc     = parseFloat(document.getElementById('b-misc').value) || 0;
  const travelers = Math.max(1, parseFloat(document.getElementById('b-travelers-calc').value) || 1);

  const accTotal  = acc * days * travelers;
  const foodTotal = food * days * travelers;
  const transTotal= trans * days * travelers;
  const actTotal  = act * days * travelers;
  const flightTotal = flights * travelers;
  const total     = accTotal + foodTotal + transTotal + actTotal + flightTotal + misc;

  document.getElementById('result-total').textContent = formatUSD(total);

  const breakdown = [
    ['✈ Flights', flightTotal],
    ['🏨 Accommodation', accTotal],
    ['🍜 Food & Dining', foodTotal],
    ['🚌 Local Transport', transTotal],
    ['🎭 Activities', actTotal],
    ['🎲 Miscellaneous', misc],
  ];

  document.getElementById('result-breakdown').innerHTML = breakdown.map(([label, val]) => `
    <div class="result-line">
      <span>${label}</span>
      <span>${formatUSD(val)}</span>
    </div>
  `).join('');

  const perDay = days > 0 ? formatUSD(total / days) : '$0';
  const tips = [
    total < 1000 ? '💡 Budget-friendly trip! Consider adding a buffer for unexpected costs.' : '',
    total > 5000 ? '💡 Premium trip — look for early bird flight deals to save up to 30%.' : '',
    days > 14 ? '💡 Long trip! Check if monthly apartment rentals are cheaper than hotels.' : '',
    travelers > 3 ? '💡 Group discounts available for accommodation and tour bookings.' : '',
  ].filter(Boolean)[0] || `💡 Estimated ${perDay}/day per person. Great planning!`;

  document.getElementById('result-tip').textContent = tips;
  showToast('Budget calculated! ✦', 'success');
}

/* ═══════════════════════════════════════════════
   MODULE 11: CURRENCY EXCHANGE RATE API
   Using exchangerate-api (free open endpoint)
═══════════════════════════════════════════════ */
document.getElementById('convert-btn').addEventListener('click', convertCurrency);

async function convertCurrency() {
  const amount = parseFloat(document.getElementById('ex-amount').value);
  const from = document.getElementById('ex-from').value;
  const to = document.getElementById('ex-to').value;
  const resultEl = document.getElementById('exchange-result');

  if (isNaN(amount) || amount <= 0) {
    resultEl.textContent = 'Please enter a valid amount.';
    return;
  }

  resultEl.innerHTML = '<div class="spinner"></div>';

  try {
    // Open ExchangeRate-API (no key required for basic usage)
    const res = await fetch(`https://open.er-api.com/v6/latest/${from}`);
    const data = await res.json();

    if (data.result === 'success' && data.rates[to]) {
      const converted = (amount * data.rates[to]).toFixed(2);
      resultEl.innerHTML = `
        <strong>${amount.toLocaleString()} ${from}</strong>
        &nbsp;=&nbsp;
        <strong>${parseFloat(converted).toLocaleString()} ${to}</strong>
        <small style="display:block;color:var(--text-muted);margin-top:0.3rem;font-size:0.75rem">Rate: 1 ${from} = ${data.rates[to].toFixed(4)} ${to}</small>
      `;
    } else {
      resultEl.textContent = 'Conversion failed. Try again.';
    }
  } catch (err) {
    resultEl.textContent = 'Network error. Check your connection.';
  }
}

/* ═══════════════════════════════════════════════
   MODULE 12: WEATHER API (OpenWeatherMap)
   Using a free public demo approach with fallback
═══════════════════════════════════════════════ */

// NOTE: Replace 'demo' with your actual OpenWeatherMap API key for live data.
// Free key at: https://openweathermap.org/api
const OWM_KEY = '41110da2f4cbe5aeec58a629c71a4e48';

const WEATHER_ICONS = {
  Clear: '☀️', Clouds: '☁️', Rain: '🌧️', Drizzle: '🌦️',
  Thunderstorm: '⛈️', Snow: '❄️', Mist: '🌫️', Fog: '🌫️',
  Haze: '🌫️', Dust: '🌪️', Smoke: '🌫️', Tornado: '🌪️',
};

// Simulated weather data for demo (used when API key is not set)
const DEMO_WEATHER = {
  tokyo: { city: 'Tokyo', country: 'JP', temp: 22, feels: 21, desc: 'partly cloudy', main: 'Clouds', humidity: 68, wind: 4.2, visibility: 10 },
  paris: { city: 'Paris', country: 'FR', temp: 16, feels: 14, desc: 'light rain', main: 'Rain', humidity: 78, wind: 5.1, visibility: 8 },
  'new york': { city: 'New York', country: 'US', temp: 24, feels: 23, desc: 'clear sky', main: 'Clear', humidity: 55, wind: 3.8, visibility: 10 },
  dubai: { city: 'Dubai', country: 'AE', temp: 38, feels: 42, desc: 'sunny', main: 'Clear', humidity: 45, wind: 2.1, visibility: 10 },
  bali: { city: 'Bali', country: 'ID', temp: 30, feels: 34, desc: 'scattered clouds', main: 'Clouds', humidity: 82, wind: 2.5, visibility: 9 },
  london: { city: 'London', country: 'GB', temp: 14, feels: 12, desc: 'overcast clouds', main: 'Clouds', humidity: 72, wind: 6.2, visibility: 7 },
};

function renderWeatherCard(data) {
  const icon = WEATHER_ICONS[data.main] || '🌤️';
  document.getElementById('weather-display').innerHTML = `
    <div class="weather-card">
      <div class="weather-city-name">${data.city}</div>
      <div class="weather-country">${data.country}</div>
      <div class="weather-main">
        <span class="weather-icon">${icon}</span>
        <span class="weather-temp">${Math.round(data.temp)}°C</span>
      </div>
      <div class="weather-desc">${data.desc}</div>
      <div class="weather-details">
        <div class="weather-detail">
          <div class="weather-detail-value">${data.humidity}%</div>
          <div class="weather-detail-label">Humidity</div>
        </div>
        <div class="weather-detail">
          <div class="weather-detail-value">${data.wind} m/s</div>
          <div class="weather-detail-label">Wind Speed</div>
        </div>
        <div class="weather-detail">
          <div class="weather-detail-value">${data.feels}°C</div>
          <div class="weather-detail-label">Feels Like</div>
        </div>
      </div>
    </div>
  `;
}

async function fetchWeatherForCity(city) {
  const display = document.getElementById('weather-display');
  const cityLower = city.toLowerCase();
  display.innerHTML = '<div class="weather-loading"><div class="spinner"></div><p>Fetching weather data…</p></div>';
  document.getElementById('weather-city').value = city;
  document.getElementById('weather').scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Use demo data if no real API key
  if (OWM_KEY === 'demo') {
    await new Promise(r => setTimeout(r, 800));
    const demo = DEMO_WEATHER[cityLower];
    if (demo) {
      renderWeatherCard(demo);
    } else {
      // Generate plausible random data for unknown cities
      const mains = ['Clear', 'Clouds', 'Rain', 'Mist'];
      const main = mains[Math.floor(Math.random() * mains.length)];
      renderWeatherCard({
        city: city,
        country: '—',
        temp: Math.floor(Math.random() * 30) + 10,
        feels: Math.floor(Math.random() * 30) + 9,
        desc: main.toLowerCase(),
        main: main,
        humidity: Math.floor(Math.random() * 40) + 50,
        wind: (Math.random() * 8 + 1).toFixed(1),
        visibility: 10,
      });
    }
    return;
  }

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${OWM_KEY}&units=metric`
    );
    if (!res.ok) throw new Error('City not found');
    const d = await res.json();
    renderWeatherCard({
      city: d.name,
      country: d.sys.country,
      temp: d.main.temp,
      feels: d.main.feels_like,
      desc: d.weather[0].description,
      main: d.weather[0].main,
      humidity: d.main.humidity,
      wind: d.wind.speed,
      visibility: (d.visibility / 1000).toFixed(1),
    });
  } catch (err) {
    display.innerHTML = `<div class="weather-error">⚠️ Could not find weather for "<strong>${city}</strong>". Please check the city name.</div>`;
  }
}

document.getElementById('weather-btn').addEventListener('click', () => {
  const city = document.getElementById('weather-city').value.trim();
  if (!city) { showToast('Please enter a city name.', 'error'); return; }
  fetchWeatherForCity(city);
});

document.getElementById('weather-city').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') document.getElementById('weather-btn').click();
});

document.querySelectorAll('.city-pill').forEach(btn => {
  btn.addEventListener('click', () => fetchWeatherForCity(btn.dataset.city));
});

/* ═══════════════════════════════════════════════
   MODULE 13: REST COUNTRIES API
═══════════════════════════════════════════════ */
document.getElementById('country-btn').addEventListener('click', fetchCountry);
document.getElementById('country-search').addEventListener('keydown', e => { if (e.key === 'Enter') fetchCountry(); });

async function fetchCountry() {
  const query = document.getElementById('country-search').value.trim();
  const result = document.getElementById('country-result');
  if (!query) return;

  result.innerHTML = '<div class="spinner"></div>';

  try {
    const res = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(query)}?fields=name,capital,population,region,subregion,currencies,languages,flags,area`);
    if (!res.ok) throw new Error('Not found');
    const data = await res.json();
    const countries = data.slice(0, 4);

    result.innerHTML = countries.map(c => {
      const currency = Object.values(c.currencies || {})[0];
      const lang = Object.values(c.languages || {}).slice(0,2).join(', ');
      const pop = c.population ? c.population.toLocaleString() : '—';
      return `
        <div class="country-card">
          <div class="country-flag">${c.flags?.emoji || '🏳️'}</div>
          <div class="country-name">${c.name.common}</div>
          <div class="country-detail">🏙 ${c.capital?.[0] || '—'}</div>
          <div class="country-detail">🌍 ${c.region} — ${c.subregion || ''}</div>
          <div class="country-detail">👥 ${pop}</div>
          <div class="country-detail">💱 ${currency ? currency.name + ' (' + (currency.symbol || '') + ')' : '—'}</div>
          <div class="country-detail">🗣 ${lang}</div>
        </div>
      `;
    }).join('');
  } catch (err) {
    result.innerHTML = `<p style="color:var(--danger);padding:1rem;">Country not found. Try "Japan" or "France".</p>`;
  }
}

/* ═══════════════════════════════════════════════
   MODULE 14: GALLERY — render, filter, lightbox
═══════════════════════════════════════════════ */
let lightboxIndex = 0;
let galleryVisible = [...GALLERY_ITEMS];

function renderGallery(filter = 'all') {
  galleryVisible = filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter(i => i.category === filter);
  const grid = document.getElementById('gallery-grid');
  grid.innerHTML = galleryVisible.map((item, i) => `
    <div class="gallery-item" data-index="${i}" role="button" tabindex="0" aria-label="View ${item.caption}">
      <figure>
        <img src="${item.src}" alt="${item.caption}" loading="lazy" />
        <figcaption>${item.caption}</figcaption>
      </figure>
    </div>
  `).join('');

  grid.querySelectorAll('.gallery-item').forEach(el => {
    el.addEventListener('click', () => openLightbox(parseInt(el.dataset.index)));
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openLightbox(parseInt(el.dataset.index)); });
  });
}

function openLightbox(index) {
  lightboxIndex = index;
  const item = galleryVisible[index];
  document.getElementById('lightbox-img').src = item.src;
  document.getElementById('lightbox-img').alt = item.caption;
  document.getElementById('lightbox-caption').textContent = item.caption;
  document.getElementById('lightbox').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden');
  document.body.style.overflow = '';
}

function lightboxNav(dir) {
  lightboxIndex = (lightboxIndex + dir + galleryVisible.length) % galleryVisible.length;
  openLightbox(lightboxIndex);
}

document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
document.getElementById('lightbox-prev').addEventListener('click', () => lightboxNav(-1));
document.getElementById('lightbox-next').addEventListener('click', () => lightboxNav(1));
document.getElementById('lightbox').addEventListener('click', e => { if (e.target === e.currentTarget) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (!document.getElementById('lightbox').classList.contains('hidden')) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lightboxNav(-1);
    if (e.key === 'ArrowRight') lightboxNav(1);
  }
});

document.querySelectorAll('[data-gallery]').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('[data-gallery]').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    renderGallery(chip.dataset.gallery);
  });
});

renderGallery();

/* ═══════════════════════════════════════════════
   MODULE 15: TRAVEL TIPS (Expand/Collapse)
═══════════════════════════════════════════════ */
function renderTips() {
  const grid = document.getElementById('tips-grid');
  grid.innerHTML = TIPS.map((tip, i) => `
    <div class="tip-card reveal-up" data-delay="${i * 60}ms">
      <div class="tip-header" role="button" tabindex="0" aria-expanded="false" aria-controls="tip-body-${i}">
        <div class="tip-header-left">
          <div class="tip-icon">${tip.icon}</div>
          <span class="tip-title">${tip.title}</span>
        </div>
        <span class="tip-chevron">▼</span>
      </div>
      <div class="tip-body" id="tip-body-${i}" role="region">
        <div class="tip-body-inner">${tip.body}</div>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.tip-header').forEach((header, i) => {
    function toggle() {
      const card = header.closest('.tip-card');
      const isOpen = card.classList.toggle('open');
      header.setAttribute('aria-expanded', isOpen);
    }
    header.addEventListener('click', toggle);
    header.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });

  observeReveal();
}
renderTips();

/* ═══════════════════════════════════════════════
   MODULE 16: CONTACT FORM VALIDATION
═══════════════════════════════════════════════ */
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  const fields = [
    { id: 'c-name', errId: 'err-c-name', test: v => v.trim().length >= 2, msg: 'Please enter your name.' },
    { id: 'c-email', errId: 'err-c-email', test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Please enter a valid email.' },
    { id: 'c-message', errId: 'err-c-message', test: v => v.trim().length >= 10, msg: 'Message must be at least 10 characters.' },
  ];

  fields.forEach(({ id, errId, test, msg }) => {
    const input = document.getElementById(id);
    const err = document.getElementById(errId);
    if (!test(input.value)) {
      err.textContent = msg;
      input.style.borderColor = 'var(--danger)';
      valid = false;
    } else {
      err.textContent = '';
      input.style.borderColor = '';
    }
  });

  if (valid) {
    showToast('Message sent! We\'ll be in touch. ✦', 'success');
    document.getElementById('contact-form').reset();
  } else {
    showToast('Please fix the errors above.', 'error');
  }
});

/* ═══════════════════════════════════════════════
   MODULE 17: NEWSLETTER SUBSCRIPTION
═══════════════════════════════════════════════ */
document.getElementById('newsletter-btn').addEventListener('click', () => {
  const email = document.getElementById('newsletter-email').value.trim();
  const msg = document.getElementById('newsletter-msg');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.style.color = 'var(--danger)';
    msg.textContent = 'Please enter a valid email address.';
    return;
  }
  // Simulate subscription
  msg.style.color = 'var(--success)';
  msg.textContent = '✓ Subscribed! Welcome to the Wanderlust community.';
  document.getElementById('newsletter-email').value = '';
  setTimeout(() => { msg.textContent = ''; }, 5000);
});

/* ═══════════════════════════════════════════════
   MODULE 18: INIT — Run on page load
═══════════════════════════════════════════════ */
window.addEventListener('load', () => {
  // Kick off reveal observer after everything is painted
  observeReveal();

  // Set minimum departure date to today
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('date-depart').setAttribute('min', today);
  document.getElementById('date-return').setAttribute('min', today);

  // Default budget calculation display
  calculateBudget();

  console.log('%c✦ Wanderlust Travel Planner', 'font-size:18px;color:#d4af55;font-family:serif;');
  console.log('%cAll systems operational. Have a great trip!', 'font-size:13px;color:#a09890');
});
