const STORAGE_KEY = 'michi-trip-v1';

const recommendations = [
  { id: 'akihabara', name: 'Akihabara', city: 'Tokio', category: 'Tech', description: 'Elektronik, Games und Anime-Shops rund um den Bahnhof.', icon: '⌘', lat: 35.6984, lon: 139.7731 },
  { id: 'nakano', name: 'Nakano Broadway', city: 'Tokio', category: 'Anime', description: 'Sammelobjekte, Manga und kleine Spezialgeschäfte.', icon: '✳', lat: 35.7082, lon: 139.6658 },
  { id: 'teamlab', name: 'teamLab Borderless', city: 'Tokio', category: 'Tech', description: 'Digitale Kunstwelten in Azabudai Hills. Tickets vorab prüfen.', icon: '◌', lat: 35.6626, lon: 139.7395 },
  { id: 'nishiki', name: 'Nishiki-Markt', city: 'Kyoto', category: 'Essen', description: 'Marktstraße mit lokalen Snacks und Spezialitäten.', icon: '♨', lat: 35.005, lon: 135.7649 },
  { id: 'fushimi', name: 'Fushimi Inari-Taisha', city: 'Kyoto', category: 'Kultur', description: 'Schrein und Wege durch tausende rote Torii.', icon: '⌂', lat: 34.9671, lon: 135.7727 },
  { id: 'denden', name: 'Den Den Town', city: 'Osaka', category: 'Anime', description: 'Osakas Viertel für Anime, Games und Elektronik.', icon: '✦', lat: 34.6594, lon: 135.5058 },
  { id: 'dotonbori', name: 'Dotonbori', city: 'Osaka', category: 'Essen', description: 'Lebhafte Straßen mit Restaurants und Streetfood.', icon: '♨', lat: 34.6687, lon: 135.5013 },
  { id: 'ghibli', name: 'Ghibli Museum', city: 'Mitaka', category: 'Anime', description: 'Einblicke in die Welt von Studio Ghibli. Reservierung prüfen.', icon: '✳', lat: 35.6962, lon: 139.5704 },
  { id: 'sensoji', name: 'Sensō-ji', city: 'Tokio', category: 'Kultur', description: 'Buddhistischer Tempel im historischen Asakusa.', icon: '⌂', lat: 35.7148, lon: 139.7967 },
];

const initialState = {
  tripName: 'Japan-Abenteuer',
  cities: [
    { id: 'tokyo', name: 'Tokio', note: 'Großstadt, Anime & Streetfood' },
    { id: 'kyoto', name: 'Kyoto', note: 'Tempel, Gassen & Tradition' },
    { id: 'osaka', name: 'Osaka', note: 'Streetfood & Nachtleben' },
  ],
  places: [recommendations[0], recommendations[3]],
  people: ['Du'],
  expenses: [],
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && typeof saved.tripName === 'string' && Array.isArray(saved.cities) && Array.isArray(saved.places) && Array.isArray(saved.people) && Array.isArray(saved.expenses)) return saved;
  } catch { /* Fall back to the example trip. */ }
  return structuredClone(initialState);
}

let state = loadState();
let filter = 'Alle';
let selectedPlaceId = state.places[0]?.id;
let editingCityId = null;
const app = document.querySelector('#app');
const modal = document.querySelector('#modal');
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const yen = (value) => `¥${new Intl.NumberFormat('de-DE').format(value)}`;
const id = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
const mapsSearch = (name, city = '') => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([name, city].filter(Boolean).join(', '))}`;
const mapsRoute = (from, to) => `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(from)}&destination=${encodeURIComponent(to)}&travelmode=transit`;
const external = 'target="_blank" rel="noopener noreferrer"';

function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch { toast('Speichern fehlgeschlagen. Prüfe deinen Browserspeicher.'); }
}

let toastTimer;
function toast(message) {
  const element = document.querySelector('#toast');
  element.textContent = message;
  element.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove('visible'), 3000);
}

function currentPage() {
  const page = location.hash.slice(1);
  return ['overview', 'itinerary', 'places', 'expenses'].includes(page) ? page : 'overview';
}

function heading(kicker, title, description, button = '') {
  return `<div class="page-heading"><div><span class="eyebrow">${kicker}</span><h1>${title}</h1><p>${description}</p></div>${button}</div>`;
}

function routeList(editable = false) {
  if (!state.cities.length) return '<div class="empty">Noch keine Stopps geplant.<br>Füge deine erste Stadt hinzu.</div>';
  return state.cities.map((city, index) => {
    const dates = [city.start, city.end].filter(Boolean).map((date) => new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`))).join(' – ');
    const detail = [dates, city.note].filter(Boolean).join(' · ') || 'Dein nächstes Abenteuer';
    const expanded = editable && city.id === editingCityId;
    return `<div class="route-item${editable ? ' route-item-editable' : ''}"><span class="route-number">${String(index + 1).padStart(2, '0')}</span><div class="route-info"><strong>${escapeHtml(city.name)}</strong><small>${escapeHtml(detail)}</small></div>${editable ? `<button class="route-toggle" data-action="toggle-city-controls" data-index="${index}" aria-expanded="${expanded}" aria-controls="city-actions-${index}" aria-label="${escapeHtml(city.name)}: Optionen ${expanded ? 'schließen' : 'öffnen'}">${expanded ? 'Schließen' : 'Bearbeiten'}</button><div class="route-controls" id="city-actions-${index}" ${expanded ? '' : 'hidden'}><button data-action="edit-city" data-index="${index}">Details ändern</button><button data-action="move-city" data-index="${index}" data-direction="-1" ${index === 0 ? 'disabled' : ''}>↑ Nach oben</button><button data-action="move-city" data-index="${index}" data-direction="1" ${index === state.cities.length - 1 ? 'disabled' : ''}>↓ Nach unten</button><button class="route-remove" data-action="remove-city" data-index="${index}">Entfernen</button></div>` : `<span class="route-tag">Stopp ${index + 1}</span>`}</div>${editable && index < state.cities.length - 1 ? `<div class="route-divider"><a href="${mapsRoute(city.name, state.cities[index + 1].name)}" ${external}>↗ Verbindung mit ÖPNV ansehen</a></div>` : ''}`;
  }).join('');
}

function overview() {
  const total = state.expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const firstPlace = state.places[0];
  return `<div class="overview-heading"><div><span class="eyebrow">DEIN REISEÜBERBLICK</span><h1>Alles für eure Reise.</h1><p>Die schönsten Pläne beginnen hier.</p></div><span class="overview-heading-note">PLANEN &nbsp;·&nbsp; ENTDECKEN &nbsp;·&nbsp; ERLEBEN</span></div>
    <section class="hero" aria-label="Deine Reise"><div class="hero-content"><span class="hero-kicker"><span class="hero-indicator"></span> DEINE REISE</span><h2>${escapeHtml(state.tripName)}</h2><p>Von der ersten Idee bis zum letzten Stopp. Euer Reiseplan an einem Ort.</p><a class="button button-light" href="#itinerary">Reiseplan ansehen <span aria-hidden="true">↗</span></a></div><span class="hero-caption">UNTERWEGS MIT MICHI &nbsp; / &nbsp; 01</span></section>
    <div class="overview-intro"><div><span class="eyebrow">DEIN ÜBERBLICK</span><h2 class="section-title">Gut geplant. Ganz entspannt.</h2></div><a class="text-link" href="#itinerary">Zur Reiseplanung <span aria-hidden="true">↗</span></a></div>
    <div class="stats"><a class="stat" href="#itinerary"><span class="stat-top"><span>REISEPLAN</span><span aria-hidden="true">↗</span></span><span class="stat-value">${state.cities.length}</span><span class="stat-label">${state.cities.length === 1 ? 'Stopp auf eurer Route' : 'Stopps auf eurer Route'}</span></a><a class="stat" href="#places"><span class="stat-top"><span>MERKLISTE</span><span aria-hidden="true">↗</span></span><span class="stat-value">${state.places.length}</span><span class="stat-label">${state.places.length === 1 ? 'Gespeicherter Ort' : 'Gespeicherte Orte'}</span></a><a class="stat" href="#expenses"><span class="stat-top"><span>AUSGABEN</span><span aria-hidden="true">↗</span></span><span class="stat-value">${yen(total)}</span><span class="stat-label">Gemeinsame Ausgaben</span></a></div>
    <div class="dashboard-grid"><section class="card route-card"><div class="card-heading"><div><span class="eyebrow">DER WEG IST DAS ZIEL</span><h2>Eure Route</h2><p>Alle Stopps auf einen Blick.</p></div><a class="text-link" href="#itinerary">Bearbeiten ↗</a></div>${routeList()}</section><section class="card inspiration-card"><div class="card-heading"><div><span class="eyebrow">FÜR UNTERWEGS</span><h2>Orte, die bleiben.</h2><p>Sammelt eure Ideen für unterwegs.</p></div></div><div class="discover-card"><span class="discover-number" aria-hidden="true">✳</span><div><span class="eyebrow">EURE MERKLISTE</span><h3>Entdeckt mehr<br>von der Welt.</h3><p>Anime, Essen, Kultur und alles dazwischen.</p><a class="button button-primary button-small" href="#places">Orte entdecken <span aria-hidden="true">↗</span></a></div></div>${firstPlace ? `<div class="mini-place"><span class="mini-place-icon">⌖</span><div class="place-info"><strong>${escapeHtml(firstPlace.name)}</strong><small>${escapeHtml(firstPlace.city)} · Gespeichert</small></div><a class="text-link" href="#places">Ansehen ↗</a></div>` : ''}</section></div>`;
}

function itinerary() {
  return `${heading('DER WEG IST DAS ZIEL', 'Euer Reiseplan', 'Sammelt eure Stopps und bringt sie in die richtige Reihenfolge.', '<button class="button button-primary" data-action="add-city">＋ Stadt hinzufügen</button>')}
    <div class="page-grid"><section class="card"><div class="card-heading"><div><h2>Die Route</h2><p>Wähle „Bearbeiten“, um einen Stopp zu ändern oder zu verschieben.</p></div><span class="tag">${state.cities.length} Stopps</span></div>${routeList(true)}<div class="hint" style="margin-top:20px"><strong>Gut zu wissen:</strong> Die Beispielroute Tokio–Kyoto–Osaka ist ein Ausgangspunkt, keine automatisch optimierte Route. Verbindungen und Fahrzeiten bitte extern prüfen.</div></section><div class="stack"><section class="card"><div class="card-heading"><div><h2>Große Bahnhöfe, entspannt</h2><p>Ein paar Orientierungspunkte für Japan.</p></div></div><div class="station-list"><a href="${mapsSearch('Tokyo Station', 'Tokyo Japan')}" ${external}><strong>Tokyo Station ↗</strong><p>Wichtiger Shinkansen-Knoten. Bahnhof und Gleis vor Abfahrt prüfen.</p></a><a href="${mapsSearch('Shinjuku Station', 'Tokyo Japan')}" ${external}><strong>Shinjuku Station ↗</strong><p>Sehr groß: Ausgang und Bahngesellschaft vorher nachsehen.</p></a><a href="${mapsSearch('Kyoto Station', 'Kyoto Japan')}" ${external}><strong>Kyoto Station ↗</strong><p>Umstieg zwischen Shinkansen, Nahverkehr und Bussen.</p></a><a href="${mapsSearch('Shin-Osaka Station', 'Osaka Japan')}" ${external}><strong>Shin-Osaka Station ↗</strong><p>Shinkansen halten hier, nicht am Bahnhof Osaka.</p></a></div></section><div class="hint">✦ &nbsp; Die ÖPNV-Links öffnen Google Maps. Fahrpläne, Umstiege und Tickets dort beziehungsweise beim Betreiber prüfen.</div></div></div>`;
}

function mapPreview() {
  const place = state.places.find((item) => item.id === selectedPlaceId) || state.places[0];
  if (!place) return '<div class="empty">Speichere einen Ort, um ihn auf der Karte zu öffnen.</div>';
  const source = place.url && !parsePlaceLink(place.url).error ? place.url : mapsSearch(place.name, place.city);
  const link = `<a class="text-link" href="${escapeHtml(source)}" ${external}>${place.url && source === place.url ? 'Original-Link öffnen' : 'In Google Maps öffnen'} ↗</a>`;
  if (!Number.isFinite(place.lat) || !Number.isFinite(place.lon)) return `<div class="hint"><strong>${escapeHtml(place.name)}</strong><br>Keine Koordinaten verfügbar. Ort extern öffnen.<br>${link}</div>`;
  const bbox = [place.lon - .012, place.lat - .008, place.lon + .012, place.lat + .008].join(',');
  const url = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${place.lat}%2C${place.lon}`;
  return `<iframe title="Karte: ${escapeHtml(place.name)}" src="${url}" loading="lazy" style="border:0;border-radius:10px;width:100%;height:220px;background:#edf3ea"></iframe><div style="display:flex;justify-content:space-between;gap:8px;margin-top:12px"><strong style="font-size:12px">${escapeHtml(place.name)}</strong>${link}</div><p class="muted">Karte: © OpenStreetMap-Mitwirkende</p>`;
}

function places() {
  const filters = ['Alle', 'Anime', 'Tech', 'Essen', 'Kultur'];
  const list = recommendations.filter((place) => filter === 'Alle' || place.category === filter);
  return `${heading('KLEINE ENTDECKUNGEN', 'Orte entdecken', 'Ein paar Ideen für Japan – oder speichere deine eigenen Lieblingsorte.', '<button class="button button-primary" data-action="add-place">＋ Eigener Ort</button>')}
    <div class="page-grid places-page"><div class="stack"><section class="card"><div class="card-heading"><div><h2>Eure Merkliste</h2><p>Orte, die ihr nicht vergessen wollt.</p></div><span class="tag">${state.places.length}</span></div><div class="saved-list">${state.places.length ? state.places.map((place) => `<div class="saved-item"><span class="mini-place-icon">⌖</span><div class="place-info"><strong>${escapeHtml(place.name)}</strong><small>${escapeHtml([place.city, place.category].filter(Boolean).join(' · ') || 'Eigener Ort')}</small></div><div class="saved-actions"><button class="icon-button" data-action="show-place" data-id="${escapeHtml(place.id)}" aria-label="${escapeHtml(place.name)} auf Karte zeigen">⌖</button><button class="icon-button" data-action="remove-place" data-id="${escapeHtml(place.id)}" aria-label="${escapeHtml(place.name)} entfernen">×</button></div></div>`).join('') : '<div class="empty">Hier ist noch Platz für eure Entdeckungen.</div>'}</div></section><section class="card"><div class="card-heading"><div><h2>Auf der Karte</h2><p>Wähle einen gespeicherten Ort aus.</p></div></div>${mapPreview()}</section></div>
    <section class="recommendations"><div class="recommendations-heading"><h2>Ideen für Japan</h2><p>Entdecke Orte und speichere deine Favoriten.</p></div><div class="filter-bar">${filters.map((item) => `<button class="filter ${filter === item ? 'active' : ''}" data-action="filter" data-filter="${item}" aria-pressed="${filter === item}">${item}</button>`).join('')}</div><div class="place-grid">${list.map((place) => { const saved = state.places.some((item) => item.id === place.id); return `<article class="place-card"><div class="place-art ${place.category.toLowerCase()}"><span>${place.icon}</span><span class="tag">${place.category}</span></div><div class="place-body"><h3>${escapeHtml(place.name)}</h3><p>${escapeHtml(place.city)} · ${escapeHtml(place.description)}</p><div class="place-actions"><button class="button ${saved ? 'button-soft' : 'button-primary'} button-small" data-action="save-place" data-id="${place.id}" ${saved ? 'disabled' : ''}>${saved ? '✓ Gespeichert' : '＋ Speichern'}</button><a class="button button-outline button-small" href="${mapsSearch(place.name, place.city)}" ${external} aria-label="${escapeHtml(place.name)} auf Google Maps öffnen">↗ Karte</a></div></div></article>`; }).join('')}</div><p class="muted">Ideen zur Inspiration, keine Live-Daten. Öffnungszeiten, Verfügbarkeit und Reservierungen vor dem Besuch prüfen.</p></section></div>`;
}

function balances() {
  const result = Object.fromEntries(state.people.map((person) => [person, 0]));
  for (const expense of state.expenses) {
    result[expense.payer] = (result[expense.payer] || 0) + expense.amount;
    const base = Math.floor(expense.amount / expense.participants.length);
    const remainder = expense.amount % expense.participants.length;
    expense.participants.forEach((person, index) => { result[person] = (result[person] || 0) - base - (index < remainder ? 1 : 0); });
  }
  return result;
}

function expenses() {
  const total = state.expenses.reduce((sum, expense) => sum + expense.amount, 0);
  return `${heading('GEMEINSAM UNTERWEGS', 'Ausgaben teilen', 'Weniger Rechnen, mehr Reise. Alle Beträge werden in Yen erfasst.', '<button class="button button-primary" data-action="add-expense">＋ Ausgabe hinzufügen</button>')}
    <div class="page-grid"><section class="card"><div class="card-heading"><div><h2>Eure Ausgaben</h2><p>Insgesamt ${yen(total)} · ${state.expenses.length} ${state.expenses.length === 1 ? 'Eintrag' : 'Einträge'}</p></div><span class="tag">JPY</span></div>${state.expenses.length ? [...state.expenses].reverse().map((expense) => `<div class="expense-item"><span class="mini-place-icon">¥</span><div class="place-info"><strong>${escapeHtml(expense.title)}</strong><small>Bezahlt: ${escapeHtml(expense.payer)} · ${expense.participants.length} ${expense.participants.length === 1 ? 'Person' : 'Personen'}</small></div><span class="money">${yen(expense.amount)}</span><button class="icon-button" data-action="remove-expense" data-id="${escapeHtml(expense.id)}" aria-label="${escapeHtml(expense.title)} entfernen">×</button></div>`).join('') : '<div class="empty">Noch keine Ausgaben.<br>Füge eure erste gemeinsame Ausgabe hinzu.</div>'}</section>
    <div class="stack"><section class="card"><div class="card-heading"><div><h2>Mitreisende</h2><p>Wer ist mit dabei?</p></div><button class="text-link" style="border:0;background:none" data-action="add-person">＋ Hinzufügen</button></div><div class="people-list">${state.people.map((person) => `<span class="person">${escapeHtml(person)}</span>`).join('')}</div><p class="muted">Neue Personen werden nur bei zukünftigen Ausgaben berücksichtigt.</p></section><section class="card"><div class="card-heading"><div><h2>So steht ihr da</h2><p>Ausgleich über alle erfassten Ausgaben.</p></div></div>${Object.entries(balances()).map(([person, amount]) => `<div class="balance-row"><span>${escapeHtml(person)}</span><strong class="${amount > 0 ? 'positive' : amount < 0 ? 'negative' : ''}">${amount > 0 ? '+' : amount < 0 ? '−' : ''}${yen(Math.abs(amount))}</strong></div>`).join('')}<p class="muted">Plus: bekommt zurück. Minus: schuldet der Gruppe. Keine automatische Zahlung.</p></section></div></div>`;
}

function render() {
  const page = currentPage();
  document.querySelector('#trip-name-header').textContent = state.tripName;
  document.querySelectorAll('[data-nav]').forEach((link) => {
    link.classList.toggle('active', link.dataset.nav === page);
    if (link.dataset.nav === page) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  app.innerHTML = ({ overview, itinerary, places, expenses })[page]();
}

function showModal(title, body, submit) {
  document.querySelector('#modal-title').textContent = title;
  document.querySelector('#modal-body').innerHTML = body;
  const form = modal.querySelector('form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const error = submit(new FormData(form));
    if (error) { form.querySelector('.form-error').textContent = error; return; }
    save();
    modal.close();
    render();
  });
  modal.showModal();
}

const formEnd = '<p class="form-error" role="alert"></p><button class="button button-primary" type="submit">Speichern</button></form>';

function openTrip() {
  showModal('Reise benennen', `<form class="form-grid"><label>Reisename<input name="name" maxlength="60" required value="${escapeHtml(state.tripName)}"></label>${formEnd}`, (data) => {
    const name = data.get('name').trim();
    if (!name) return 'Bitte gib einen Namen ein.';
    state.tripName = name;
  });
}

function openCity(index) {
  const city = index === undefined ? null : state.cities[index];
  showModal(city ? 'Stopp bearbeiten' : 'Stadt hinzufügen', `<form class="form-grid"><label>Stadt oder Ort<input name="name" maxlength="80" required placeholder="z. B. Hiroshima" value="${escapeHtml(city?.name || '')}"></label><label>Anreise (optional)<input name="start" type="date" value="${escapeHtml(city?.start || '')}"></label><label>Abreise (optional)<input name="end" type="date" value="${escapeHtml(city?.end || '')}"></label><label>Notiz (optional)<input name="note" maxlength="100" placeholder="Was möchtet ihr erleben?" value="${escapeHtml(city?.note || '')}"></label>${formEnd}`, (data) => {
    const name = data.get('name').trim();
    const start = data.get('start');
    const end = data.get('end');
    if (!name) return 'Bitte gib eine Stadt ein.';
    if (end && !start) return 'Bitte gib auch ein Anreisedatum ein.';
    if (start && end && end < start) return 'Die Abreise darf nicht vor der Anreise liegen.';
    const updated = { id: city?.id || id(), name, start, end, note: data.get('note').trim() };
    if (city) state.cities[index] = updated;
    else state.cities.push(updated);
  });
  modal.addEventListener('close', () => {
    const newIndex = city ? state.cities.findIndex((item) => item.id === city.id) : -1;
    const selector = newIndex >= 0 ? `[data-action="toggle-city-controls"][data-index="${newIndex}"]` : '[data-action="add-city"]';
    app.querySelector(selector)?.focus({ preventScroll: true });
  }, { once: true });
}

function openPlace() {
  showModal('Ort speichern', `<form class="form-grid"><label>Link zum Ort (optional)<input name="url" type="url" placeholder="https://www.google.com/maps/place/…"></label><p class="form-help" id="place-link-notice" aria-live="polite">Vollständigen Google-Maps-Link einfügen. Name und Kategorie werden, wenn möglich, vorgeschlagen.</p><label>Name des Ortes<input name="name" maxlength="100" required placeholder="z. B. Lieblingscafé"></label><label>Stadt oder Adresse (optional)<input name="city" maxlength="120" placeholder="z. B. Tokio, Japan"></label><label>Kategorie<select name="category"><option>Sonstiges</option><option>Anime</option><option>Tech</option><option>Essen</option><option>Kultur</option></select></label>${formEnd}`, (data) => {
    const name = data.get('name').trim();
    const city = data.get('city').trim();
    const url = data.get('url').trim();
    const parsed = url ? parsePlaceLink(url) : null;
    if (!name) return 'Bitte gib einen Namen ein.';
    if (parsed?.error) return parsed.error;
    if (!url && !city) return 'Bitte gib eine Stadt oder Adresse ein, wenn kein Link vorhanden ist.';
    const place = { id: id(), name, city, category: data.get('category'), ...(parsed ? { url: parsed.url } : {}) };
    if (Number.isFinite(parsed?.lat) && Number.isFinite(parsed?.lon)) Object.assign(place, { lat: parsed.lat, lon: parsed.lon });
    state.places.push(place);
    selectedPlaceId = place.id;
  });
  const form = modal.querySelector('form');
  const urlInput = form.elements.url;
  const notice = form.querySelector('#place-link-notice');
  let previous = { name: '', city: '', category: 'Sonstiges' };
  urlInput.addEventListener('input', () => {
    const value = urlInput.value.trim();
    if (!value) {
      notice.textContent = 'Vollständigen Google-Maps-Link einfügen. Name und Kategorie werden, wenn möglich, vorgeschlagen.';
      return;
    }
    const parsed = parsePlaceLink(value);
    notice.textContent = parsed.error || parsed.notice;
    if (parsed.error) return;
    for (const field of ['name', 'city', 'category']) {
      const element = form.elements[field];
      if (!element.value || element.value === previous[field]) element.value = field === 'category' ? parsed[field] : parsed[field].slice(0, element.maxLength);
    }
    previous = { name: parsed.name.slice(0, 100), city: parsed.city.slice(0, 120), category: parsed.category };
  });
}

function openPerson() {
  showModal('Mitreisende hinzufügen', `<form class="form-grid"><label>Name<input name="name" maxlength="50" required placeholder="z. B. Alex"></label>${formEnd}`, (data) => {
    const name = data.get('name').trim();
    if (!name) return 'Bitte gib einen Namen ein.';
    if (state.people.some((person) => person.toLocaleLowerCase() === name.toLocaleLowerCase())) return 'Dieser Name ist bereits vorhanden.';
    state.people.push(name);
  });
}

function openExpense() {
  showModal('Ausgabe hinzufügen', `<form class="form-grid"><label>Wofür?<input name="title" maxlength="100" required placeholder="z. B. Abendessen"></label><label>Betrag in Yen (JPY)<input name="amount" type="number" min="1" max="1000000000" step="1" required inputmode="numeric" placeholder="z. B. 4800"></label><label>Bezahlt von<select name="payer">${state.people.map((person) => `<option value="${escapeHtml(person)}">${escapeHtml(person)}</option>`).join('')}</select></label><div><span class="field-label" style="margin-bottom:8px">Aufteilen zwischen</span><div class="checkbox-list">${state.people.map((person) => `<label><input type="checkbox" name="participant" value="${escapeHtml(person)}" checked>${escapeHtml(person)}</label>`).join('')}</div></div><p class="form-help">Gleichmäßig geteilt; einzelne Yen Rundungsrest werden in angezeigter Reihenfolge verteilt.</p>${formEnd}`, (data) => {
    const title = data.get('title').trim();
    const amount = Number(data.get('amount'));
    const participants = data.getAll('participant');
    if (!title) return 'Bitte gib eine Beschreibung ein.';
    if (!Number.isSafeInteger(amount) || amount < 1 || amount > 1000000000) return 'Bitte gib einen gültigen Betrag in ganzen Yen ein.';
    if (!participants.length) return 'Bitte wähle mindestens eine Person aus.';
    state.expenses.push({ id: id(), title, amount, payer: data.get('payer'), participants });
  });
}

app.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const { action } = button.dataset;
  if (action === 'add-city') return openCity();
  if (action === 'edit-city') return openCity(Number(button.dataset.index));
  if (action === 'toggle-city-controls') {
    const index = Number(button.dataset.index);
    const city = state.cities[index];
    if (!city) return;
    editingCityId = editingCityId === city.id ? null : city.id;
    render();
    app.querySelector(`[data-action="toggle-city-controls"][data-index="${index}"]`)?.focus({ preventScroll: true });
    return;
  }
  if (action === 'add-place') return openPlace();
  if (action === 'add-person') return openPerson();
  if (action === 'add-expense') return openExpense();
  if (action === 'filter') filter = button.dataset.filter;
  if (action === 'move-city') {
    const from = Number(button.dataset.index);
    const to = from + Number(button.dataset.direction);
    if (to >= 0 && to < state.cities.length) [state.cities[from], state.cities[to]] = [state.cities[to], state.cities[from]];
  }
  if (action === 'remove-city') {
    state.cities.splice(Number(button.dataset.index), 1);
    editingCityId = null;
  }
  if (action === 'save-place') {
    const place = recommendations.find((item) => item.id === button.dataset.id);
    if (place && !state.places.some((item) => item.id === place.id)) { state.places.push(place); selectedPlaceId = place.id; toast('Ort gespeichert.'); }
  }
  if (action === 'show-place') selectedPlaceId = button.dataset.id;
  if (action === 'remove-place') state.places = state.places.filter((place) => place.id !== button.dataset.id);
  if (action === 'remove-expense') state.expenses = state.expenses.filter((expense) => expense.id !== button.dataset.id);
  save();
  render();
  if (action === 'move-city') {
    const index = state.cities.findIndex((city) => city.id === editingCityId);
    if (index >= 0) {
      const moveButton = app.querySelector(`[data-action="move-city"][data-index="${index}"][data-direction="${button.dataset.direction}"]`);
      const focusTarget = moveButton && !moveButton.disabled ? moveButton : app.querySelector(`[data-action="toggle-city-controls"][data-index="${index}"]`);
      focusTarget?.focus({ preventScroll: true });
    }
  }
  if (action === 'remove-city') {
    const index = Math.min(Number(button.dataset.index), state.cities.length - 1);
    const selector = index >= 0 ? `[data-action="toggle-city-controls"][data-index="${index}"]` : '[data-action="add-city"]';
    app.querySelector(selector)?.focus({ preventScroll: true });
  }
});

document.querySelector('#edit-trip-button').addEventListener('click', openTrip);
document.querySelector('#close-modal').addEventListener('click', () => modal.close());
modal.addEventListener('click', (event) => { if (event.target === modal) modal.close(); });
window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
render();
