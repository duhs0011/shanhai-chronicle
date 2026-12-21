'use strict';

const {runInNewContext} = require('node:vm');

// Build the first frame from the same rings, colours and stacking order as the
// interactive map. Only the preview uses tenths of a degree.
module.exports = function openingMap(initial, selected, page) {
  function source(start, end) {
    const a = page.lastIndexOf(start, page.indexOf('function layerFor('));
    const b = page.indexOf(end, a);
    if (a < 0 || b < 0) throw new Error('Missing map source: ' + start);
    return page.slice(a, b);
  }
  const {alphabet, decode, mass, colorFor, layerOrder} = runInNewContext([
    source('const importantColors =', 'const $ ='),
    require('node:fs').readFileSync(require('node:path').join(__dirname,'../china/map-codec.js'),'utf8'),
    source('const mass =', 'function ringData('),
    source('function layerOrder(', 'function layerFor('),
    '({alphabet, decode, mass, colorFor, layerOrder})',
  ].join('\n'));
  const rings = new Map();
  function ring(id) {
    if (!rings.has(id)) rings.set(id, decode(initial.rings[id]));
    return rings.get(id);
  }
  const features = selected.ids.map(id => {
    const [title, role, anchor, ids, colorTitle = title] = initial.features[id];
    const area = Math.abs(ids.reduce((sum, i) => sum + mass(ring(i)), 0));
    return {title, role, anchor, ids, area, color:colorFor(colorTitle, role)};
  }).sort(layerOrder);

  // Protect shared borders so adjacent states cannot develop gaps as their
  // independent coastlines are simplified.
  const seen = new Set(), shared = new Set();
  for (const {ids} of features) for (const id of ids) {
    for (const p of ring(id)) {
      const key = String(p);
      if (seen.has(key)) shared.add(key);
      seen.add(key);
    }
  }

  // Douglas-Peucker on the closed outline, keeping all shared vertices.
  function simplify(points, tolerance, protect) {
    const path = [...points, points[0]], result = [];
    function visit(start, end) {
      const [x,y] = path[start];
      const dx = path[end][0] - x, dy = path[end][1] - y;
      const length2 = dx * dx + dy * dy;
      let best = tolerance * tolerance, split;
      for (let i = start + 1; i < end; i++) {
        if (protect && shared.has(String(path[i]))) { split = i; break; }
        const u = path[i][0] - x, v = path[i][1] - y;
        const t = length2 ? Math.max(0, Math.min(1, (u*dx + v*dy) / length2)) : 0;
        const distance2 = (u - t*dx) ** 2 + (v - t*dy) ** 2;
        if (distance2 > best) { best = distance2; split = i; }
      }
      if (split === undefined) result.push(path[start]);
      else { visit(start, split); visit(split, end); }
    }
    visit(0, points.length);
    return result;
  }

  function delta(n) {
    let bits = n < 0 ? -2*n-1 : 2*n, code = '';
    while (bits >= 32) {
      code += alphabet[32 | (bits & 31)];
      bits >>>= 5;
    }
    return code + alphabet[bits];
  }
  function outline(points) {
    const rounded = [];
    for (const [lon,lat] of points) {
      const u = Math.round(lon * 10), v = Math.round(lat * 10);
      const last = rounded.at(-1), prev = rounded.at(-2);
      if (last && u === last[0] && v === last[1]) continue;
      // A narrow inlet can collapse to a single line after rounding.
      if (prev && u === prev[0] && v === prev[1]) rounded.pop();
      else rounded.push([u,v]);
    }
    if (String(rounded[0]) === String(rounded.at(-1))) rounded.pop();
    if (rounded.length < 3 || !mass(rounded)) return '';
    let x = 0, y = 0, code = '';
    for (const [u,v] of rounded) {
      code += delta(u-x) + delta(v-y);
      x = u;
      y = v;
    }
    return code;
  }
  function paths(ids, tolerance, minArea, protect = false) {
    const result = [];
    for (const id of ids) {
      const points = ring(id);
      if (Math.abs(mass(points)) < minArea) continue;
      const simple = simplify(points, tolerance, protect);
      const code = outline(simple.length >= 3 ? simple : points);
      if (code) result.push(code);
    }
    return result;
  }
  return {
    land: paths(initial.land, .19, .35),
    lakes: paths(initial.lakes, .12, .4),
    features: features.map(({title, role, anchor, area, color, ids}) => {
      const shapes = paths(ids, .12, 0, true);
      if (!shapes.length) throw new Error('Missing preview shape for ' + title);
      return [title, role, anchor, area, color, shapes];
    }),
  };
};
