// Generate content-addressed category packs and on-demand site profiles. The original catalogue,
// coordinate references, photo licences and detailed histories remain in china/.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {createHash} = require('node:crypto');
const base = path.join(__dirname, '../china');
const inputs = ['data','catalogue','places','wikidata','catalogue-view'];
const src = inputs.map(name => fs.readFileSync(path.join(base, 'heritage-' + name + '.js'),'utf8')).join('\n');
const {sites, provinces, categories, photos, area} = vm.runInNewContext(src + `
  ({sites:buildHeritageCatalogue(), provinces:heritageProvinces, categories:heritageCategories,
    photos:heritagePhotographs, area:new Map(heritageCatalogueRows.map(row => [row[0], row[4]]))})
`);
// Keep the matching evidence and Commons file names in the source catalogue.
// Commons page IDs double as WebP keys. Archives and other sources have
// dedicated numeric keys and a required link back to the original record.
const byNumber = new Map(sites.map(site => [site.nationalId,site]));
const profiles = JSON.parse(fs.readFileSync(path.join(base,'heritage-profiles.json'),'utf8'));
const detailsDir = path.join(base,'heritage-details');
const albums = JSON.parse(fs.readFileSync(path.join(base,'heritage-albums.json'),'utf8'));
const pageSize = 80;
fs.mkdirSync(detailsDir,{recursive:true});
if (Object.keys(profiles).length !== sites.length) throw new Error('Incomplete heritage profiles');
for (const {nationalId} of sites) {
  const profile = profiles[nationalId];
  if (!profile?.[0]?.trim() || (profile[1] && !/^(?:zh|en|de|ja|zh-yue|fr|ru|th):[^:]+$/.test(profile[1]))) {
    throw Error('Missing or invalid heritage profile: ' + nationalId);
  }
}
for (const [id,page] of Object.entries(albums)) {
  if (!byNumber.has(id) || !Number.isSafeInteger(page) || page < 1) throw Error('Invalid heritage album: ' + id);
}
const images = JSON.parse(fs.readFileSync(path.join(base,'heritage-images.json'),'utf8'));
const galleries = new Set(photos.map(([id]) => id));
const covers = new Map();
const imageIds = new Set();
for (const [number,page,file,author,license,caption,source,link] of images) {
  const site = byNumber.get(number);
  if (!site || galleries.has(site.id) || covers.has(number) || !Number.isSafeInteger(page) || page <= 0 || imageIds.has(page) ||
      ((page >= 1e10 || link) && !/^https:\/\//.test(link)) || !file || !author || !license || !source) throw new Error('Invalid heritage photo: ' + number);
  imageIds.add(page);
  for (const size of ['thumbs','full']) {
    fs.accessSync(path.join(base,'heritage-photos',size,page + '.webp'));
  }
  covers.set(number,link ? [page,author,license,caption,link] : caption ? [page,author,license,caption] : [page,author,license]);
}
const packs = categories.map((name, category) => {
  const entries = sites.filter(site => site.category === category);
  const ids = new Set(entries.map(site => site.id));
  const rows = entries.map(site => {
    const {nationalId,unit,province,era,from,lon,lat,coordinateSource,regionalSource} = site;
    const source = coordinateSource?.replace(/^https:\/\/www\.wikidata\.org\/wiki\/(Q\d+)$/, '$1');
    const row = [nationalId,unit,province,area.get(nationalId),era,from,lon,lat,source,regionalSource ? 1 : 0];
    if (site.events.length) row.push({id:site.id,name:site.name,location:site.location,events:site.events,sources:site.sources});
    return row;
  });
  // Browsing a category shouldn't require downloading thousands of descriptions.
  const details = [];
  for (let start = 0; start < entries.length; start += pageSize) {
    const chunk = entries.slice(start,start+pageSize).map(({nationalId}) => [nationalId,profiles[nationalId]]);
    const content = JSON.stringify(Object.fromEntries(chunk)) + '\n';
    const digest = createHash('sha256').update(content).digest('hex').slice(0,16);
    const name = category + '-' + details.length + '.' + digest + '.json';
    fs.writeFileSync(path.join(detailsDir,name),content);
    details.push('heritage-details/' + name);
  }
  // Align single covers with the rows so the pack never repeats their national IDs.
  const bytes = JSON.stringify({category,provinces,rows,photos:photos.filter(([id]) => ids.has(id)),
    pageSize,details,
    albums:Object.fromEntries(entries.filter(s => albums[s.nationalId])
      .map(s => [s.nationalId,albums[s.nationalId]])),
    covers:entries.map(site => covers.get(site.nationalId) ?? 0)}) + '\n';
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0,16);
  const file = 'heritage-packs/' + category + '.' + hash + '.json';
  fs.writeFileSync(path.join(base,file),bytes);
  return {name,file,count:rows.length};
});
const app = path.join(base,'heritage-menu.js');
const text = fs.readFileSync(app,'utf8');
if (!/^const heritagePacks = .*;$/m.test(text)) throw new Error('Missing heritage pack manifest');
fs.writeFileSync(app,text.replace(/^const heritagePacks = .*;$/m, 'const heritagePacks = ' + JSON.stringify(packs) + ';'));
