const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-';
const digits = new Map([...alphabet].map((c, i) => [c,i]));
function decode(encoded, precision = 100) {
  const points = [];
  let offset = 0;
  let x = 0;
  let y = 0;
  function delta() {
    let part;
    let bits = 0;
    let result = 0;
    do {
      part = digits.get(encoded[offset++]);
      result |= (part & 31) << bits;
      bits += 5;
    } while (part >= 32 && offset < encoded.length);
    return result & 1 ? ~(result >>> 1) : result >>> 1;
  }
  while (offset < encoded.length) {
    x += delta();
    y += delta();
    points.push([x / precision, y / precision]);
  }
  return points;
}
function appendLine(path, points, closed) {
  if (!points.length) return;
  path.moveTo(points[0][0], -points[0][1]);
  for (const [lon, lat] of points.slice(1)) path.lineTo(lon, -lat);
  if (closed) path.closePath();
}
