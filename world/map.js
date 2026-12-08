import { placeName } from './names.js';

const years = [-3000, -2000, -1000, -500, -323, -200, -1, 100, 400, 600, 800, 1000, 1200, 1279, 1500, 1600, 1715, 1783, 1815, 1880, 1900, 1914, 1920, 1938, 1945, 1960, 1994, 2010];
const milestones = [[-3000, '早期文明'], [-323, '古典时代'], [100, '帝国时代'], [800, '中世纪'], [1279, '蒙古诸汗国'], [1500, '大航海时代'], [1815, '维也纳会议'], [1914, '一战前夕'], [1945, '二战结束'], [1994, '冷战之后']];
const regions = {
  world: [0, 6, 360, 168], asia: [96, 31, 142, 102], europe: [18, 52, 74, 46],
  africa: [18, 3, 90, 85], americas: [-92, 10, 145, 159], oceania: [142, -20, 83, 71],
};
const palette = ['#afc6ac', '#c5b6d5', '#ddba86', '#99b9c4', '#d6a492', '#c6c493', '#b9b7db', '#94bdaf', '#dbbeaa', '#bdb795', '#aabdd0', '#d8b2c8', '#bfd8b2', '#c4b3a1', '#c7cce2', '#c0cda2', '#9abfc1', '#d6ab90', '#b6c4ab'];
const seaNames = [['太 平 洋', -145, -11], ['大 西 洋', -37, 2], ['印 度 洋', 78, -27]];
const culturalRegion = /culture|hunter|farmers|pastoral|gatherer|tribes|peoples|Siberians|Khoisan|^Bantu$|^Saami$|^Thule$|^Dorset$/i;
const minimumZoom = 1;
const maximumZoom = 9;
const $ = id => document.getElementById(id);
const canvas = $('map');
const ctx = canvas.getContext('2d');
const slider = $('timeline');
const legend = $('legend');
const filter = $('filter');
const tooltip = $('tooltip');
const requestedYear = Number(new URLSearchParams(location.search).get('year'));
const defaultYear = 1500;
const state = {
  index: Math.max(0, years.indexOf(years.includes(requestedYear) ? requestedYear : defaultYear)),
  snapshot: null,
  land: null,
  selected: null,
  timer: null,
  revision: 0,
};
const camera = {lon: 0, lat: 6, zoom: 1, width: 0, height: 0, scale: 1, dpr: 1};
const snapshots = new Map();
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const yearText = y => y < 0 ? `公元前 ${-y} 年` : `公元 ${y} 年`;
const shortYear = y => y < 0 ? `前${-y}` : String(y);

function color(name) {
  const hash = Array.from(name).reduce((value, char) => Math.imul(value, 31) + char.codePointAt(0) | 0, 0);
  return palette[(hash >>> 0) % palette.length];
}

async function getJSON(file) {
  const response = await fetch(new URL(file, import.meta.url));
  if (!response.ok) throw new Error(`Could not load ${file}`);
  return response.json();
}

function makePath(polygons) {
  const path = new Path2D();
  for (const rings of polygons) {
    for (const ring of rings) {
      path.moveTo(ring[0], -ring[1]);
      for (let i = 2; i < ring.length; i += 2) path.lineTo(ring[i], -ring[i + 1]);
      path.closePath();
    }
  }
  return path;
}

function measure(polygons) {
  let area = 0;
  let biggest = 0;
  let anchor = [0, 0];
  let bounds = [0, 0, 0, 0];
  for (const [ring] of polygons) {
    let doubleArea = 0;
    let weightedLon = 0;
    let weightedLat = 0;
    let west = Infinity, east = -Infinity, south = Infinity, north = -Infinity;
    for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
      const lon = ring[i], lat = ring[i + 1];
      const oldLon = ring[j], oldLat = ring[j + 1];
      const cross = oldLon * lat - lon * oldLat;
      doubleArea += cross;
      weightedLon += (oldLon + lon) * cross;
      weightedLat += (oldLat + lat) * cross;
      west = Math.min(west, lon);
      east = Math.max(east, lon);
      south = Math.min(south, lat);
      north = Math.max(north, lat);
    }
    const size = Math.abs(doubleArea) / 2;
    area += size;
    if (size <= biggest) continue;
    biggest = size;
    anchor = [weightedLon / (3 * doubleArea), weightedLat / (3 * doubleArea)];
    bounds = [west, south, east, north];
  }
  return {area, biggest, anchor, bounds};
}

function loadSnapshot(year) {
  if (snapshots.has(year)) return snapshots.get(year);
  const file = year < 0 ? `bc${-year}` : year;
  const request = getJSON(`./maps/${file}.json`).then(snapshot => {
    const entries = snapshot.features.map(([name, subject, part, polygons], id) => {
      const label = placeName(name, year);
      const note = [...new Set([subject, part].filter(Boolean).map(value => placeName(value, year)))].filter(value => value !== label).join(' · ');
      const cultural = culturalRegion.test(name);
      return {id, name, label, note, cultural, color: cultural ? "#d4d2bd" : color(label), path: makePath(polygons), ...measure(polygons)};
    }).sort((a,b) => Number(b.cultural) - Number(a.cultural) || b.area - a.area);
    return {year, entries, byId: new Map(entries.map(entry => [entry.id, entry]))};
  }).catch(error => {
    snapshots.delete(year);
    throw error;
  });
  snapshots.set(year, request);
  return request;
}

let landRequest;
function loadLand() {
  landRequest ??= getJSON('./maps/land.json').then(makePath).catch(error => {
    landRequest = null;
    throw error;
  });
  return landRequest;
}

for (const year of [years[0], 400, 1500, years.at(-1)]) {
  const tick = document.createElement('span');
  tick.textContent = `${shortYear(year)}年`;
  tick.style.left = `${years.indexOf(year) / (years.length - 1) * 100}%`;
  $('ticks').append(tick);
}

const milestoneButtons = new Map();
for (const [y, title] of milestones) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = `${shortYear(y)} · ${title}`;
  button.addEventListener('click', () => goTo(years.indexOf(y)));
  $('periods').append(button);
  milestoneButtons.set(y, button);
}

async function setYear(index) {
  if (!Number.isInteger(index) || index < 0 || index >= years.length) return;
  const revision = ++state.revision;
  state.index = index;
  const year = years[index];
  slider.value = index;
  slider.setAttribute('aria-valuetext', yearText(year));
  $('year').textContent = yearText(year);
  $('prev').disabled = index === 0;
  $('next').disabled = index === years.length - 1;
  for (const [milestone, button] of milestoneButtons) button.setAttribute('aria-pressed', String(milestone === year));
  $('retry').hidden = true;
  $('map-message').textContent = `正在加载${yearText(year)}图幅`;
  try {
    const [land, snapshot] = await Promise.all([loadLand(), loadSnapshot(year)]);
    if (revision !== state.revision) return;
    state.land = land;
    state.snapshot = snapshot;
    state.selected = null;
    hideTooltip();
    $('map-year').textContent = yearText(year);
    const address = new URL(location.href);
    if (year !== defaultYear) address.searchParams.set('year', year);
    else address.searchParams.delete('year');
    history.replaceState(null, '', address);
    renderLegend();
    requestDraw();
  } catch (error) {
    if (revision !== state.revision) return;
    stopPlayback();
    $('map-message').textContent = `${yearText(year)}图幅加载失败`;
    $('retry').hidden = false;
  }
}

function renderLegend() {
  if (!state.snapshot) return;
  const query = filter.value.trim().toLocaleLowerCase();
  const found = state.snapshot.entries.filter(entry => !query || [entry.label, entry.name, entry.note].some(value => value.toLocaleLowerCase().includes(query)));
  const items = document.createDocumentFragment();
  for (const entry of [...found.filter(entry => !entry.cultural), ...found.filter(entry => entry.cultural)]) {
    const li = document.createElement('li');
    const button = document.createElement('button');
    const swatch = document.createElement('span');
    const name = document.createElement('span');
    button.type = 'button';
    button.className = 'place';
    button.dataset.entry = entry.id;
    button.setAttribute('aria-pressed', String(state.selected === entry));
    swatch.className = 'swatch';
    swatch.style.setProperty('--swatch', entry.color);
    swatch.setAttribute('aria-hidden', 'true');
    name.textContent = entry.label;
    if (entry.note) {
      const small = document.createElement('small');
      small.textContent = entry.note;
      name.append(small);
    }
    button.append(swatch, name);
    li.append(button);
    items.append(li);
  }
  $('map-message').textContent = `${yearText(state.snapshot.year)} · ${found.length} 个政权与地区`;
  if (!found.length) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = '没有符合的政权或地区';
    items.append(empty);
  }
  legend.replaceChildren(items);
}

function select(entry, moveCamera = false) {
  state.selected = state.selected === entry ? null : entry;
  const buttons = legend.querySelectorAll('button');
  for (const button of buttons) {
    const current = Number(button.dataset.entry) === state.selected?.id;
    button.setAttribute('aria-pressed', String(current));
    if (current && !moveCamera) legend.scrollTop += Math.max(0, button.offsetTop - legend.offsetTop - legend.scrollTop - legend.clientHeight + button.offsetHeight);
  }
  if (moveCamera && state.selected) {
    const [x, y] = project(...entry.anchor);
    if (x < 12 || x > camera.width - 12 || y < 12 || y > camera.height - 12) {
      [camera.lon, camera.lat] = entry.anchor;
      $('region').value = 'world';
    }
  }
  requestDraw();
}

legend.addEventListener('click', event => {
  const button = event.target.closest('button[data-entry]');
  if (button) select(state.snapshot.byId.get(Number(button.dataset.entry)), true);
});
filter.addEventListener('input', renderLegend);
$('retry-button').addEventListener('click', () => setYear(state.index));

function fitScale() {
  return Math.max(0.01, Math.min((camera.width - 16) / 360, (camera.height - 16) / 168));
}

function updateCamera() {
  camera.scale = fitScale() * camera.zoom;
  const maxLon = Math.max(0, 188 - camera.width / (2 * camera.scale));
  const latTravel = Math.max(0, 87 - camera.height / (2 * camera.scale));
  camera.lon = clamp(camera.lon, -maxLon, maxLon);
  camera.lat = clamp(camera.lat, 6 - latTravel, 6 + latTravel);
  $('zoom-out').disabled = camera.zoom <= minimumZoom;
  $('zoom-in').disabled = camera.zoom >= maximumZoom;
  canvas.classList.toggle('zoomed', camera.zoom > 1);
}

function project(lon, lat) {
  return [camera.width / 2 + (lon - camera.lon) * camera.scale, camera.height / 2 - (lat - camera.lat) * camera.scale];
}

function unproject(x, y) {
  return [camera.lon + (x - camera.width / 2) / camera.scale, camera.lat - (y - camera.height / 2) / camera.scale];
}

function setRegion(region) {
  const [lon, lat, spanLon, spanLat] = regions[region] || regions.world;
  const fit = Math.min((camera.width - 12) / spanLon, (camera.height - 12) / spanLat);
  Object.assign(camera, {lon, lat, zoom: region === 'world' ? 1 : clamp(fit / fitScale(), minimumZoom, maximumZoom)});
  updateCamera();
  hideTooltip();
  requestDraw();
}
$('region').addEventListener('change', event => setRegion(event.target.value));
$('reset').addEventListener('click', () => { $('region').value = 'world'; setRegion('world'); });

function zoomBy(factor, x = camera.width / 2, y = camera.height / 2) {
  const [beforeLon, beforeLat] = unproject(x, y);
  const zoom = clamp(camera.zoom * factor, minimumZoom, maximumZoom);
  if (zoom === camera.zoom) return;
  camera.zoom = zoom;
  camera.scale = fitScale() * zoom;
  const [afterLon, afterLat] = unproject(x, y);
  camera.lon += beforeLon - afterLon;
  camera.lat += beforeLat - afterLat;
  updateCamera();
  hideTooltip();
  requestDraw();
}
$('zoom-in').addEventListener('click', () => zoomBy(1.35));
$('zoom-out').addEventListener('click', () => zoomBy(1 / 1.35));

let frame = 0;
function requestDraw() {
  if (frame) return;
  frame = requestAnimationFrame(() => { frame = 0; draw(); });
}

function resize() {
  const {width, height} = canvas.getBoundingClientRect();
  if (!width || !height) return;
  camera.width = width;
  camera.height = height;
  camera.dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * camera.dpr);
  canvas.height = Math.round(height * camera.dpr);
  updateCamera();
  draw();
}

function draw() {
  if (!camera.width) return;
  const {scale, width, height, lon, lat, dpr} = camera;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = '#e0ece8';
  ctx.fillRect(0, 0, width, height);
  ctx.save();
  ctx.translate(width / 2 - lon * scale, height / 2 + lat * scale);
  ctx.scale(scale, scale);
  ctx.lineJoin = 'round';
  if (state.land) {
    ctx.fillStyle = '#e9e6d6';
    ctx.strokeStyle = '#9fac9f';
    ctx.lineWidth = 0.7 / scale;
    ctx.fill(state.land, 'evenodd');
    ctx.stroke(state.land);
  }
  ctx.beginPath();
  const step = camera.zoom > 3 ? 10 : 30;
  for (let x = -180; x <= 180; x += step) {
    ctx.moveTo(x, -83);
    ctx.lineTo(x, 72);
  }
  for (let y = -70; y <= 80; y += step) {
    ctx.moveTo(-180, y);
    ctx.lineTo(180, y);
  }
  ctx.strokeStyle = '#496c6027';
  ctx.lineWidth = 0.6 / scale;
  ctx.stroke();
  const entries = state.snapshot?.entries || [];
  for (const entry of entries) {
    ctx.globalAlpha = state.selected && state.selected !== entry ? .57 : 1;
    ctx.fillStyle = entry.color;
    ctx.strokeStyle = state.selected === entry ? '#75352c' : '#627866';
    ctx.lineWidth = (state.selected === entry ? 1.7 : .48) / scale;
    ctx.fill(entry.path, 'evenodd');
    ctx.stroke(entry.path);
  }
  ctx.restore();
  drawLabels(entries);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}

function drawLabels(entries) {
  const boxes = [];
  const size = camera.width < 560 ? 11 : 12;
  ctx.font = `600 ${size}px "PingFang SC", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  function label(text, lon, lat, selected, water = false) {
    const [x, y] = project(lon, lat);
    const w = ctx.measureText(text).width + 8;
    const box = [x - w / 2, y - 8, x + w / 2, y + 8];
    if (box[0] < 7 || box[2] > camera.width - 7 || box[1] < 5 || box[3] > camera.height - 5) return;
    if (boxes.some(b => b[0] < box[2] && b[2] > box[0] && b[1] < box[3] && b[3] > box[1])) return;
    boxes.push(box);
    ctx.strokeStyle = water ? '#e0ece8' : '#fff9e5dc';
    ctx.fillStyle = selected ? '#7b3226' : water ? '#64897e' : '#314638';
    ctx.lineWidth = selected ? 4 : 2.7;
    ctx.strokeText(text, x, y);
    ctx.fillText(text, x, y);
  }
  if (state.selected) label(state.selected.label, ...state.selected.anchor, true);
  for (const entry of entries) {
    if (entry === state.selected || entry.cultural && camera.zoom < 1.8 || entry.biggest * camera.scale ** 2 < (camera.width < 560 ? 230 : 460)) continue;
    const [west,,east] = entry.bounds;
    if ((east - west) * camera.scale < ctx.measureText(entry.label).width * .8) continue;
    label(entry.label, ...entry.anchor, false);
  }
  for (const [name, lon, lat] of seaNames) label(name, lon, lat, false, true);
}

function territoryAt(x, y) {
  const [lon, lat] = unproject(x, y);
  const entries = state.snapshot?.entries ?? [];
  for (let i = entries.length - 1; i >= 0; i--) {
    if (ctx.isPointInPath(entries[i].path, lon, -lat, 'evenodd')) return entries[i];
  }
  return null;
}

function hideTooltip() {
  tooltip.hidden = true;
  canvas.classList.remove('over-territory');
}

function pointerPoint(event) {
  const box = canvas.getBoundingClientRect();
  return {x: event.clientX - box.left, y: event.clientY - box.top};
}

const pointers = new Map();
let moved = false;
canvas.addEventListener('pointerdown', event => {
  if (event.button !== 0 || pointers.size >= 2) return;
  if (!pointers.size) moved = false;
  pointers.set(event.pointerId, pointerPoint(event));
  canvas.setPointerCapture(event.pointerId);
  hideTooltip();
});
canvas.addEventListener('pointermove', event => {
  const point = pointerPoint(event);
  const old = pointers.get(event.pointerId);
  if (old) {
    const dx = point.x - old.x, dy = point.y - old.y;
    if (!moved && pointers.size === 1 && Math.hypot(dx,dy) < 4) return;
    moved = true;
    pointers.set(event.pointerId, point);
    canvas.classList.add('dragging');
    if (pointers.size === 2) {
      const other = [...pointers.entries()].find(([id]) => id !== event.pointerId)[1];
      const distance = Math.hypot(old.x - other.x, old.y - other.y);
      if (distance > 1) zoomBy(Math.hypot(point.x - other.x, point.y - other.y) / distance, (point.x + other.x) / 2, (point.y + other.y) / 2);
    }
    camera.lon -= dx / camera.scale / pointers.size;
    if (event.pointerType !== 'touch' || camera.zoom > 1) camera.lat += dy / camera.scale / pointers.size;
    updateCamera();
    requestDraw();
    return;
  }
  if (event.pointerType !== 'mouse') return;
  const hit = territoryAt(point.x, point.y);
  if (!hit) { hideTooltip(); return; }
  tooltip.textContent = hit.note ? `${hit.label} · ${hit.note}` : hit.label;
  tooltip.hidden = false;
  tooltip.style.left = `${clamp(point.x + 12, 5, camera.width - tooltip.offsetWidth - 5)}px`;
  tooltip.style.top = `${clamp(point.y + 14, 5, camera.height - tooltip.offsetHeight - 5)}px`;
  canvas.classList.add('over-territory');
});

function endPointer(event) {
  if (!pointers.delete(event.pointerId)) return;
  if (pointers.size) { moved = true; return; }
  canvas.classList.remove('dragging');
  if (moved || event.type !== 'pointerup') return;
  const {x, y} = pointerPoint(event);
  const entry = territoryAt(x, y);
  if (entry) select(entry);
}
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('lostpointercapture', endPointer);
canvas.addEventListener('pointerleave', hideTooltip);
canvas.addEventListener('wheel', event => {
  if (!event.ctrlKey && !event.metaKey) return;
  event.preventDefault();
  const {x, y} = pointerPoint(event);
  zoomBy(Math.exp(-clamp(event.deltaY,-100,100) * .014), x, y);
}, {passive: false});
canvas.addEventListener('keydown', event => {
  const step = 30 / camera.scale;
  const move = {ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step]}[event.key];
  if (move) {
    event.preventDefault();
    camera.lon += move[0];
    camera.lat += move[1];
    updateCamera();
    requestDraw();
  }
  if (event.key === '+' || event.key === '=') zoomBy(1.35);
  if (event.key === '-') zoomBy(1 / 1.35);
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    const hit = territoryAt(camera.width / 2, camera.height / 2);
    if (hit) select(hit);
  }
  if (event.key === 'Escape' && state.selected) select(state.selected);
});

function stopPlayback() {
  if (state.timer === null) return;
  clearInterval(state.timer);
  state.timer = null;
  $('play').textContent = '播放';
  $('play').setAttribute('aria-pressed', 'false');
}

function goTo(index) {
  stopPlayback();
  setYear(index);
}

$('play').addEventListener('click', () => {
  if (state.timer !== null) { stopPlayback(); return; }
  if (state.index === years.length - 1) setYear(0);
  $('play').textContent = '暂停';
  $('play').setAttribute('aria-pressed', 'true');
  state.timer = setInterval(() => {
    if (state.snapshot?.year !== years[state.index]) return;
    if (state.index === years.length - 1) { stopPlayback(); return; }
    setYear(state.index + 1);
  }, 1100);
});
$('prev').addEventListener('click', () => goTo(state.index - 1));
$('next').addEventListener('click', () => goTo(state.index + 1));
slider.max = years.length - 1;
slider.addEventListener('input', () => goTo(Number(slider.value)));
$('open-sources').addEventListener('click', () => $('sources').showModal());
document.addEventListener('visibilitychange', () => { if (document.hidden) stopPlayback(); });
new ResizeObserver(resize).observe(canvas);
resize();
setYear(state.index);
