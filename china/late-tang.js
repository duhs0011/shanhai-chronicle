'use strict';

// Date the labels independently of the approximate regional outlines in the source map.
// References: Zizhi Tongjian, vols. 255–266, Xin Tang Shu, and the Fuzhou gazetteer.
const lateTangRegionalNames = new Map([
  ['唐 · 岐', [[885,'关中诸镇与唐廷']]],
  ['西川（王建）', [[885,'西川'],[891,'西川（王建）']]],
  ['淮南（杨行密）', [[885,'江淮诸镇'],[892,'淮南（杨行密）'],[905,'淮南（杨渥）']]],
  ['镇海（钱镠）', [[885,'两浙诸州'],[896,'两浙（钱镠）']]],
  ['武安（马殷）', [[885,'湖南诸州'],[896,'湖南（马殷）'],[898,'武安军（马殷）']]],
  ['荆南（成汭）', [[885,'荆南'],[888,'荆南（成汭）'],[903,'荆南']]],
  ['威武（王审知）', [[885,'福建诸州'],[893,'福建（王潮）'],[896,'威武军（王潮）'],[898,'威武军（王审知）']]],
  ['岭南（刘隐）', [[885,'岭南诸州']]],
  ['闽', [[907,'威武军（王审知）'],[909,'闽']]],
]);

const lateTangRegionNotes = new Map([
  ['关中诸镇与唐廷','唐末关中形势示意'], ['江淮诸镇','江淮各地归属随战事变化'],
  ['两浙诸州','浙西与浙东的州镇'], ['湖南诸州','湖南各地归属随战事变化'],
  ['福建诸州','福建观察使治福州，各州实际控制有变化'],
  ['岭南诸州','岭南各地归属随战事变化'],
  ['西川','剑南西川 · 治成都'], ['荆南','唐代方镇 · 治江陵'],
  ['宣武（朱温）','883 年起领宣武军'], ['河东（李克用）','883 年起领河东镇'],
  ['西川（王建）','891 年起据成都'], ['淮南（杨行密）','892 年起复据扬州'],
  ['淮南（杨渥）','905 年接掌淮南'], ['两浙（钱镠）','896 年起兼领镇海、镇东'],
  ['湖南（马殷）','896 年起主湖南军府'], ['武安军（马殷）','898 年起为武安军留后，后任节度使'],
  ['荆南（成汭）','888 年起据江陵，903 年战死'],
  ['福建（王潮）','893 年起据福州，任福建观察使'],
  ['威武军（王潮）','896 年福建升威武军'],
  ['威武军（王审知）','898 年已接掌威武军，909 年受封闽王'],
]);

// Control at selected cities, independent of the schematic polygons.
// Chen Yan's epitaph and Xin Tang Shu put his death in 892; Zizhi Tongjian uses 891.
const lateTangCityControls = new Map([
  ['福州', [
    [885,'福建观察使（陈岩）'],[892,'福建留后（范晖）'],[893,'福建观察使（王潮）'],
    [896,'威武军（王潮）'],[898,'威武军（王审知）'],[909,'闽（王审知）'],[926,null],
  ]],
  ['成都', [[885,'西川（陈敬瑄）'],[891,'西川（王建）'],[907,null]]],
  ['扬州', [
    [885,'淮南（高骈）'],[887,'淮南（杨行密）'],[888,'淮南（孙儒）'],
    [892,'淮南（杨行密）'],[905,'淮南（杨渥）'],[907,null],
  ]],
  ['杭州', [
    [885,'杭州刺史（董昌）'],[887,'杭州刺史（钱镠）'],[892,'武胜军（钱镠）'],
    [893,'镇海军（钱镠）'],[896,'镇海、镇东（钱镠）'],[907,null],
  ]],
  ['绍兴', [
    [885,'浙东（唐）'],[887,'威胜军（董昌）'],[895,'越州（董昌）'],
    [896,'镇东军（钱镠）'],[907,null],
  ]],
  ['长沙', [
    [885,'钦化军（闵勖）'],[886,'武安军（周岳）'],[893,'武安军（邓处讷）'],
    [894,'湖南留后（刘建锋）'],[895,'武安军（刘建锋）'],
    [896,'湖南军府（马殷）'],[898,'武安军（马殷）'],[907,null],
  ]],
  ['荆州', [
    [888,'荆南（成汭）'],[903,'荆南（赵匡明）'],
    [905,'荆南（贺瓌）'],[906,'荆南（高季昌）'],[907,null],
  ]],
  ['广州', [[885,'岭南东道（唐）'],[901,'清海军（刘隐）'],[907,null]]],
  ['武汉', [[885,'鄂州（路审中）'],[886,'武昌军（杜洪）'],[905,'武昌军（淮南）'],[907,null]]],
]);

function lateTangCityAt(name,year) {
  const title = lateTangCityControls.get(name)?.findLast(([start]) => start <= year)?.[1];
  return title ? {title} : null;
}

// The source also uses one name across successive late Yuan governments.
// Use the documented names for the selected year, retaining the source rings.
// https://www.sipac.gov.cn/szdaglzx/yqfzxtzz/202102/e0af1f3883fa4f4b867171f5e5b32bb9.shtml
// https://www.njyh.gov.cn/zt/wyyh/yhldm/202412/t20241210_5029753.html
const yuanPeriodNames = new Map([
  // 《元史·世祖纪》至元八年建国号诏。Keep the period geometry intact.
  ['大蒙古国', [[1271,'元']]],
  ['周（张士诚）', [[1357,'张士诚（奉元）'],[1363,'吴（张士诚）'],[1367,'吴（朱元璋）']]],
  ['吴（朱元璋）', [[1356,'朱元璋（应天）'],[1364,'吴（朱元璋）']]],
  ['天完 · 陈友谅', [[1351,'天完（徐寿辉）'],[1360,'汉（陈友谅）']]],
]);

function buildMapRanges(atlas) {
  const variants = new Map();
  const cutYears = new Set([...lateTangRegionalNames.values(), ...lateTangCityControls.values()]
    .flatMap(periods => periods.map(([year]) => year)));

  function featureAtYear(id,year,names) {
    const [original,role,anchor,rings] = atlas.features[id];
    const title = names.get(original)?.findLast(([start]) => start <= year)?.[1];
    if (!title || title === original) return id;
    const key = id + ':' + title;
    if (!variants.has(key)) {
      variants.set(key,atlas.features.push([title,role,anchor,rings,names === yuanPeriodNames ? title : original])-1);
    }
    return variants.get(key);
  }

  return atlas.slices.flatMap(([from,to,dynasty,ids]) => {
    const yuan = (from <= 1275 && to >= 1271) || (from >= 1351 && to <= 1367);
    if (!yuan && (to < 885 || from >= 909)) return {from,to,dynasty,ids};
    const cuts = yuan ? [1271,1353,1355,1356,1357,1360,1364,1367] : [...cutYears];
    const starts = [from,...cuts.filter(year => year > from && year <= to && (yuan || year <= 909)).sort((a,b) => a-b)];
    return starts.map((year,index) => ({
      from:year, to:(starts[index+1] ?? to+1)-1, dynasty,
      ids:year < 909 || yuan ? ids.map(id => featureAtYear(id,year,yuan ? yuanPeriodNames : lateTangRegionalNames)) : ids,
    }));
  });
}
