// Generate self-contained, content-addressed data packs. The original catalogue,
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
// Profiles are keyed by national ID. Names alone cannot distinguish homonyms.
const profiles = JSON.parse(fs.readFileSync(path.join(base,'heritage-profiles.json'),'utf8'));
if (Object.keys(profiles).length !== sites.length) throw Error('Mismatched heritage profiles');
const packs = categories.map((name, category) => {
  const entries = sites.filter(site => site.category === category);
  const ids = new Set(entries.map(site => site.id));
  const rows = entries.map(site => {
    const {nationalId,unit,province,era,from,lon,lat,coordinateSource,regionalSource} = site;
    const source = coordinateSource?.replace(/^https:\/\/www\.wikidata\.org\/wiki\/(Q\d+)$/, '$1');
    const row = [nationalId,unit,province,area.get(nationalId),era,from,lon,lat,source,regionalSource ? 1 : 0];
    if (site.events.length) row.push({id:site.id,name:site.name,location:site.location,events:site.events,sources:site.sources});
    const profile = profiles[nationalId];
    if (!profile?.[0]?.trim() || (profile[1] && !/^(?:zh|en|de|ja|zh-yue|fr|ru|th):[^:]+$/.test(profile[1]))) {
      throw Error('Missing or invalid heritage profile: ' + nationalId);
    }
    row[11] = profile;
    return row;
  });
  const bytes = JSON.stringify({category,provinces,rows,photos:photos.filter(([id]) => ids.has(id))}) + '\n';
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0,16);
  const file = 'heritage-packs/' + category + '.' + hash + '.json';
  fs.writeFileSync(path.join(base,file),bytes);
  return {name,file,count:rows.length};
});
const app = path.join(base,'heritage-menu.js');
const text = fs.readFileSync(app,'utf8');
if (!/^const heritagePacks = .*;$/m.test(text)) throw new Error('Missing heritage pack manifest');
fs.writeFileSync(app,text.replace(/^const heritagePacks = .*;$/m, 'const heritagePacks = ' + JSON.stringify(packs) + ';'));
