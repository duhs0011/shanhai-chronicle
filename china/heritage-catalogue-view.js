'use strict';

const heritageCategories = ['古遗址', '古墓葬', '古建筑', '石窟寺及石刻', '近现代史迹及建筑', '其他'];
const heritageProvinces = [
  ['北京市',116.407,39.904], ['天津市',117.2,39.084], ['河北省',114.514,38.042],
  ['山西省',112.549,37.87], ['内蒙古自治区',111.75,40.842], ['辽宁省',123.432,41.806],
  ['吉林省',125.324,43.886], ['黑龙江省',126.535,45.803], ['上海市',121.474,31.23],
  ['江苏省',118.797,32.06], ['浙江省',120.155,30.274], ['安徽省',117.227,31.821],
  ['福建省',119.296,26.074], ['江西省',115.858,28.683], ['山东省',117,36.667],
  ['河南省',113.62,34.75], ['湖北省',114.305,30.593], ['湖南省',112.938,28.228],
  ['广东省',113.264,23.129], ['广西壮族自治区',108.366,22.817], ['海南省',110.199,20.044],
  ['重庆市',106.551,29.563], ['四川省',104.067,30.572], ['贵州省',106.63,26.647],
  ['云南省',102.833,24.88], ['西藏自治区',91.132,29.66], ['陕西省',108.939,34.341],
  ['甘肃省',103.834,36.061], ['青海省',101.778,36.617], ['宁夏回族自治区',106.27,38.487],
  ['新疆维吾尔自治区',87.617,43.826],
];

const periodEnd = new Map(Object.entries({
  '旧石器时代':-10000, '中石器时代':-8000, '新石器时代':-2000, '史前':-2000,
  '夏':-1600, '商':-1046, '殷':-1046, '西周':-771, '春秋':-476, '战国':-221,
  '东周':-256, '周':-256, '秦':-207, '西汉':8, '东汉':220, '汉':220,
  '三国':280, '西晋':316, '东晋':420, '晋':420, '十六国':439, '北魏':535,
  '东魏':550, '西魏':557, '北齐':577, '北周':581, '北朝':581, '南朝':589,
  '南北朝':589, '隋':618, '唐':907, '渤海':926, '后周':960, '五代':960,
  '南诏':902, '大理':1253, '北宋':1127, '南宋':1279, '宋':1279,
  '辽':1125, '西夏':1227, '金':1234, '元':1368, '明':1644, '清':1911,
  '民国':1949, '中华人民共和国':1949,
}));

// A gazetteer period bounds visibility. It is never displayed as a construction date.
function heritagePeriodEnd(period) {
  const era = period.normalize('NFKC').trim().replace(/^公元/, '').replace(/^新时器/, '新石器').replace(/民國/g,'民国');
  const year = era.match(/^(前)?([1-9][0-9]{2,3})(?:年?\s*[-—－至~～–]\s*(?:公元)?(前)?([1-9][0-9]{2,3}))?\s*年?(?=$|[、，,（（ ])/);
  if (year) {
    const [,firstSign,first,lastSign,last] = year;
    return last ? Number(last) * (lastSign ? -1 : 1) : Number(first) * (firstSign ? -1 : 1);
  }
  const century = era.match(/^([1-9][0-9]?)世纪/);
  if (century) return 100 * Number(century[1]);
  const key = periodKeys.find(prefix => era.startsWith(prefix));
  return periodEnd.get(key) ?? null;
}

const periodKeys = [...periodEnd.keys()].sort((a,b) => b.length-a.length);

function buildHeritageCatalogue() {
  const detailedIds = new Map(heritageDetailedIds.map(([id,nationalId]) => [nationalId,id]));
  const detailsById = new Map(heritageBuildings.map(site => [site.id,site]));
  const locationsById = new Map(heritageVerifiedPlaces.map(([id,lon,lat,coordinateSource]) => [id,{lon,lat,coordinateSource}]));
  const referenceById = new Map(heritageReferencedPositions.map(([id,lon,lat]) => [id,{lon,lat}]));
  const wikidataById = new Map(heritageWikidataPositions.map(([id,lon,lat,item]) => [id,{
    lon,lat,regionalSource:true,coordinateSource:'https://www.wikidata.org/wiki/' + item,
  }]));
  const sites = heritageCatalogueRows.map(([nationalId,name,category,province,area,era]) => {
    const detail = detailsById.get(detailedIds.get(nationalId));
    const provinceName = heritageProvinces[province][0];
    const location = detail?.location ?? (area && !area.startsWith(provinceName) ? provinceName + ' · ' + area : area || provinceName);
    const reference = referenceById.get(nationalId);
    const coordinates = detail ? {lon:detail.lon,lat:detail.lat,coordinateSource:detail.coordinateSource} :
      locationsById.get(nationalId) ?? (reference ? {
        ...reference,
        regionalSource: true,
        coordinateSource: 'https://zh.wikipedia.org/zh-cn/' + encodeURIComponent(provinceName + '境内的全国重点文物保护单位列表'),
      } : wikidataById.get(nationalId));
    return {
      id: detail?.id ?? nationalId, nationalId, unit: name, name: detail?.name ?? name,
      province, category, location, era, from: heritagePeriodEnd(era),
      events: detail?.events ?? [], sources: detail?.sources ?? [],
      ...coordinates,
      search: [name,detail?.name,detail?.unit,provinceName,area,era,nationalId].filter(Boolean).join(' ').normalize('NFKC').toLowerCase(),
    };
  });
  return sites.sort((a,b) => Number(Boolean(b.coordinateSource)) - Number(Boolean(a.coordinateSource)) ||
    a.province - b.province || a.name.localeCompare(b.name,'zh-CN'));
}
