'use strict';

function citySearchDetail(city,query) {
  const q = query.normalize('NFKC').trim();
  const names = q && typeof historicSearchNames === 'function' ? historicSearchNames().get(city) : null;
  if (names?.some(name => name.includes(q))) return names[0];
  return city.province !== city.fullName ? city.province : '';
}
function revealHistoricMatch(city,query) {
  // Only an explicit historical-name match should change the layer preference.
  if (typeof historicSearchNames !== 'function' || state.showHistoricalCities) return;
  const q = query.normalize('NFKC').trim();
  if (q && q!==city.name && q!==city.fullName && historicSearchNames().get(city)?.includes(q)) {
    $('historical-city-toggle').click();
  }
}
function searchModernCities(records, query) {
  const terms = query.normalize('NFKC').trim().split(/\s+/).filter(Boolean);
  const exact = terms.join('');
  const historical = exact && typeof historicSearchNames === 'function' ? historicSearchNames() : new Map();
  return records.map(city => {
    if (!exact) return {city, rank: 0};
    const province = city.province.replace(/(?:壮族自治区|回族自治区|维吾尔自治区|自治区|特别行政区|省)$/, '');
    const labels = [city.fullName, province + city.fullName, city.province + city.fullName];
    if (city.name === exact || labels.includes(exact)) return {city, rank: 0};
    const aliases = historical.get(city) ?? [];
    if (aliases.includes(exact)) return {city, rank: 0.5};
    labels.push(...aliases);
    if (city.name.startsWith(exact)) return {city, rank: 1};
    return {city, rank: terms.every(term => labels.some(label => label.includes(term))) ? 2 : Infinity};
  }).filter(result => Number.isFinite(result.rank))
    .sort((a,b) => a.rank - b.rank || a.city.name.localeCompare(b.city.name,'zh-CN'))
    .map(result => result.city);
}

function modernCityAt(markers, x, y, padding = 0) {
  for (const {city,label} of markers) {
    if (x >= label.left && x <= label.left + label.width && y >= label.top && y <= label.top + label.height) return city;
  }
  let nearest;
  let distance = Infinity;
  for (const marker of markers) {
    const gap = Math.hypot(x - marker.x,y - marker.y);
    if (gap <= marker.radius + padding && gap < distance) {
      nearest = marker.city;
      distance = gap;
    }
  }
  return nearest;
}

function createCitySearch(onSelect) {
  const trigger = $('open-city-search');
  const dialog = $('city-search-dialog');
  const input = $('city-query');
  const results = $('city-results');
  const count = $('city-search-count');
  let matches = [];

  function choose(city) {
    dialog.close();
    revealHistoricMatch(city,input.value);
    onSelect(city);
  }

  function render() {
    matches = searchModernCities(cities,input.value);
    count.textContent = matches.length ? matches.length + ' 个地点' : '没有找到匹配的城市';
    results.replaceChildren(...matches.map(city => {
      const row = create('li');
      const button = create('button','',city.fullName);
      button.type = 'button';
      const detail = citySearchDetail(city,input.value);
      if (detail) button.append(create('small','',detail));
      button.addEventListener('click',() => choose(city));
      row.append(button);
      return row;
    }));
    results.scrollTop = 0;
  }

  trigger.addEventListener('click', () => {
    input.value = '';
    render();
    dialog.showModal();
  });
  input.addEventListener('input',render);
  input.addEventListener('keydown',event => {
    if (event.isComposing) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      results.querySelector('button')?.focus();
    } else if (event.key === 'Enter' && (matches.length === 1 ||
      input.value.trim() === matches[0]?.name || input.value.trim() === matches[0]?.fullName)) {
      event.preventDefault();
      choose(matches[0]);
    }
  });
  results.addEventListener('keydown',event => {
    const row = event.target.closest('li');
    if (!row || !['ArrowDown','ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'ArrowDown') row.nextElementSibling?.firstElementChild.focus();
    else (row.previousElementSibling?.firstElementChild ?? input).focus();
  });
}
