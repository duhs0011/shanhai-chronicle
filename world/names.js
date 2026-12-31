const labels = new Map(`
Egypt|埃及
Elam|埃兰
Ur|乌尔
Norte Chico|小北文明
Indus valley civilization|印度河流域文明
Minoan|米诺斯文明
Cycladic|基克拉泽斯文化
Yamnaya culture|颜那亚文化
Afanasevo|阿凡纳谢沃文化
Andronovo|安德罗诺沃文化
Assyria|亚述
Babylonia|巴比伦
Achaemenid Empire|阿契美尼德帝国
Empire of Alexander|亚历山大帝国
Carthaginian Empire|迦太基
Greek city-states|希腊城邦
Rome|罗马
Roman Republic|罗马共和国
Roman Empire|罗马帝国
Western Roman Empire|西罗马帝国
Eastern Roman Empire|东罗马帝国
Byzantine Empire|拜占庭帝国
Hunnic Empire|匈人帝国
Seleucid Empire|塞琉古帝国
Ptolemaic Kingdom|托勒密王国
Maurya Empire|孔雀王朝
Magadha|摩揭陀
Saka Kingdom|塞种王国
Parthian Empire|安息帝国
Gupta Empire|笈多帝国
Kushan Empire|贵霜帝国
Nabatean Kingdom|纳巴泰王国
Persia|波斯
Sasanian Empire|萨珊帝国
Kush|库施王国
Axum|阿克苏姆
Meroe|麦罗埃
Saba|示巴
Hadramaut|哈德拉毛
Himyarite Kingdom|希木叶尔王国
Aramaeans|阿拉米人
Dacia|达契亚
Celts|凯尔特人
Hittites|赫梯
Phoenicia|腓尼基
Kingdom of Israel|以色列王国
Qin|秦
Han|汉
Jin|晋
Sixteen Kingdoms|十六国诸政权
Zhou states|周诸侯国
Yue|越
Wu|吴
Zhoa|周
Ruanruan|柔然
Göktürks|突厥汗国
Sui Empire|隋
Tang Empire|唐
Song Empire|宋
Liao|辽
Xixia|西夏
Jurchen Jin Empire|金
Southern Xiongnu|南匈奴
Xiongnu|匈奴
Nan Chao|南诏
Nanzhao|南诏
Dali Kingdom|大理国
Tibetan Empire|吐蕃
Tibet|西藏地区
Kara Khitai Khaganate|西辽
Yuan Dynasty|元
Great Khanate|大汗国
Mongol Empire|蒙古帝国
Ilkhanate|伊利汗国
Chagatai Khanate|察合台汗国
Khanate of the Golden Horde|金帐汗国
White Horde|白帐汗国
Ming Chinese Empire|明
Manchu Empire|清
Qing Empire|清
Republic of China|中华民国
Chinese Warlords|中国各军阀势力
Manchuria|中国东北地区
Xinjiang|新疆地区
Xinjiang (Republic of China)|新疆地区
Hong Kong|香港
Taiwan|台湾地区
Hainan|海南岛
Zhangzhung Kingdom|象雄
Uyghurs|回鹘汗国
Tungus|通古斯诸族
Koguryo|高句丽
Paekche|百济
Silla|新罗
Korea|朝鲜半岛
Korea (USA)|朝鲜半岛南部（美军受降区）
Korea (USSR)|朝鲜半岛北部（苏军受降区）
Yayoi|弥生文化
Jōmon|绳文文化
Late Jomon culture|晚期绳文文化
Ainu|阿伊努人
Ainus|阿伊努人
Japan|日本
Japan (Warring States)|日本战国诸领
Imperial Japan (Fujiwara)|日本平安时代
Shogun Japan (Kamakura)|镰仓幕府
Imperial Japan|日本帝国
Empire of Japan|日本帝国
Japan (USA)|日本（盟军占领时期）
Annam|安南
Đại Việt|大越
Champa|占城
Cambodia|柬埔寨
Khmer Empire|高棉帝国
Sukhothai|素可泰
Ayutthaya|阿瑜陀耶王国
Rattanakosin Kingdom|拉达那哥欣王国
Srivijaya Empire|三佛齐
Majapahit Empire|满者伯夷
Pagan|蒲甘王国
Kingdom of Pagan|蒲甘王国
Burma|缅甸
Malay kingdoms|马来诸政权
Malaya|马来亚
Netherlands Indies|荷属东印度
Dutch East Indies|荷属东印度
French Indo-China|法属印度支那
French Indochina|法属印度支那
Cochin China|交趾支那
Cochinchina|交趾支那
Tonkin|北圻
British Raj|英属印度
British East India Company|英国东印度公司
Ceylon|锡兰
Hindu kingdoms|南亚诸王国
Hindu kingdoms and republics|南亚诸国与共和国
Chola Empire|朱罗帝国
Chalukya Empire|遮娄其王朝
Sultanate of Delhi|德里苏丹国
Mughal Empire|莫卧儿帝国
Maratha Confederacy|马拉塔联盟
Bengal|孟加拉
Ghaznavid Emirate|伽色尼王朝
Khazars|可萨汗国
Cuman Khanates|库曼诸汗国
Kimek-Kipchak khaganate|钦察—基马克汗国
Quazaq Khanate|哈萨克汗国
Khiva Khanate|希瓦汗国
central Asian khanates|中亚诸汗国
Turan|图兰地区
Abbasid Caliphate|阿拔斯王朝
Umayyad Caliphate|倭马亚王朝
Fatimid Caliphate|法蒂玛王朝
Caliphate of Córdoba|科尔多瓦哈里发国
Buyid Emirate|布韦希王朝
Buwayhid Emirates|布韦希诸领
Ayyubid Sultanate|阿尤布王朝
Seljuk Empire|塞尔柱帝国
Seljuk Caliphate|塞尔柱诸领
Mamluke Sultanate|马穆鲁克苏丹国
Timurid Emirates|帖木儿诸领
Timurid Empire|帖木儿帝国
Safavid Empire|萨法维帝国
Ottoman Empire|奥斯曼帝国
Emirate of the White Sheep Turks|白羊王朝
Mandate for Palestine|巴勒斯坦英国委任统治地
Trucial States|特鲁西尔诸酋长国
Arabia|阿拉伯半岛地区
Arabia (Nejd)|内志
British Protectorate|英国保护领
Frankish Kingdom|法兰克王国
Carolingian Empire|加洛林帝国
West Francia|西法兰克
East Francia|东法兰克
Kingdom of France|法兰西王国
France|法国
England|英格兰
English territory|英格兰领地
Scotland|苏格兰
Ireland|爱尔兰
United Kingdom|英国
United Kingdom of Great Britain and Ireland|大不列颠及爱尔兰联合王国
Great Britain|大不列颠
British Empire|大英帝国
Aragón|阿拉贡
Castile|卡斯蒂利亚
Castilla|卡斯蒂利亚
Castille|卡斯蒂利亚
León|莱昂
Navarre|纳瓦拉
Granada|格拉纳达
Spain|西班牙
Portugal|葡萄牙
Papal States|教皇国
Venice|威尼斯
Sicily|西西里
Corsica|科西嘉
Sardinia|撒丁岛
Florence|佛罗伦萨
Genoa|热那亚
Kingdom of Italy|意大利王国
Holy Roman Empire|神圣罗马帝国
Prussia|普鲁士
Kingdom of Prussia|普鲁士王国
German Empire|德意志帝国
Germany|德国
Germany (France)|德国法国占领区
Germany (Soviet)|德国苏联占领区
Germany (UK)|德国英国占领区
Germany (USA)|德国美国占领区
Austro-Hungarian Empire|奥匈帝国
Austrian Empire|奥地利帝国
Austria|奥地利
Habsburg Monarchy|哈布斯堡君主国
Switzerland|瑞士
Czechoslovakia|捷克斯洛伐克
Hungary|匈牙利
Bohemia|波希米亚
Poland-Lithuania|波兰立陶宛联邦
Poland|波兰
Lithuania|立陶宛
Kyivan Rus|基辅罗斯
Kievan Rus|基辅罗斯
Novgorod|诺夫哥罗德
Grand Duchy of Moscow|莫斯科大公国
Tsardom of Muscovy|俄罗斯沙皇国
Russian Empire|俄罗斯帝国
Russia|俄罗斯
Soviet Russia|苏维埃俄国
Far Eastern SSR|远东共和国
USSR|苏联
Ukraine|乌克兰
Belarus|白俄罗斯
Kalmar Union|卡尔马联盟
Denmark-Norway|丹麦—挪威
Sweden–Norway|瑞典—挪威联合
Sweden|瑞典
Denmark|丹麦
Finland|芬兰
Norway|挪威
Icelandic Commonwealth|冰岛自由邦
Iceland|冰岛
Greenland|格陵兰
Netherlands|荷兰
United Provinces|尼德兰联省共和国
Belgium|比利时
Greece|希腊
Romania|罗马尼亚
Serbia|塞尔维亚
Bulgaria|保加利亚
Bulgar Khanate|保加尔汗国
Yugoslavia|南斯拉夫
Croatia|克罗地亚
Montenegro|黑山
Albania|阿尔巴尼亚
Armenia|亚美尼亚
Azerbaijan|阿塞拜疆
Georgia|格鲁吉亚
Cyprus|塞浦路斯
Estonia|爱沙尼亚
Latvia|拉脱维亚
Moldova|摩尔多瓦
Trebizond|特拉比松
Luxembourg|卢森堡
Malta|马耳他
Monaco|摩纳哥
Andorra|安道尔
Alwa|阿洛迪亚
Makkura|马库里亚
Nubia|努比亚
Ethiopia|埃塞俄比亚
Abyssinia|阿比西尼亚
Mali|马里
Songhai|桑海
Songhai Empire|桑海帝国
Ghana|加纳
Benin|贝宁
Morocco|摩洛哥
Algeria|阿尔及利亚
Algeria (France)|法属阿尔及利亚
Tunisia|突尼斯
Libya|利比亚
Sudan|苏丹
Anglo-Egyptian Sudan|英埃苏丹
Senegal|塞内加尔
Mauritania|毛里塔尼亚
Nigeria|尼日利亚
Niger|尼日尔
Chad|乍得
Cameroon|喀麦隆
Kamerun|德属喀麦隆
Central African Republic|中非共和国
Gabon|加蓬
Guinea|几内亚
Guinea-Bissau|几内亚比绍
Sierra Leone|塞拉利昂
Liberia|利比里亚
Ivory Coast|科特迪瓦
Gold Coast|黄金海岸
Gambia, The|冈比亚
Burkina Faso|布基纳法索
Togo|多哥
Togoland|多哥兰
Congo|刚果
Belgian Congo|比属刚果
Zaire (Belgium)|比属刚果
Angola|安哥拉
Angola (Portugal)|葡属安哥拉
Mozambique|莫桑比克
Mozambique (Portugal)|葡属莫桑比克
Madagascar|马达加斯加
Madagascar (France)|法属马达加斯加
Central Madagascar|马达加斯加中部
South Africa|南非
Union of South Africa|南非联邦
Botswana|博茨瓦纳
Namibia|纳米比亚
Tanzania, United Republic of|坦桑尼亚
Zimbabwe|津巴布韦
Zambia|赞比亚
Uganda|乌干达
Kenya|肯尼亚
Rwanda|卢旺达
Burundi|布隆迪
Somalia|索马里
British Somaliland|英属索马里兰
Djibouti|吉布提
Eritrea|厄立特里亚
Ghana Empire|加纳帝国
French West Africa|法属西非
French Equatorial Africa|法属赤道非洲
British East Africa|英属东非
German E. Africa (Tanganyika)|德属东非
German South-West Africa|德属西南非
Rhodesia|罗得西亚
Northern Rhodesia|北罗得西亚
Nyasaland|尼亚萨兰
Malawi|马拉维
Swaziland|斯威士兰
Lesotho|莱索托
Great Zimbabwe|大津巴布韦
Merina Kingdom|伊梅里纳王国
Maya chiefdoms and states|玛雅诸邦
Maya city-states|玛雅城邦
Inca Empire|印加帝国
Aztec Empire|阿兹特克帝国
Chimú Empire|奇穆王国
Chimú|奇穆
Olmec|奥尔梅克文化
Toltec Empire|托尔特克诸领
Moche|莫切文化
Nazca|纳斯卡文化
Tiahuanaco Empire|蒂瓦纳科文明
Huari Empire|瓦里文明
Teotihuacan|特奥蒂瓦坎
Zapotec Empire|萨波特克诸领
United States|美国
United States of America|美国
USA|美国
Canada|加拿大
Quebec|魁北克
Rupert's Land|鲁珀特领地
New France|新法兰西
New Netherlands|新尼德兰
Viceroyalty of New Spain|新西班牙总督区
Viceroyalty of Peru|秘鲁总督区
Viceroyalty of New Granada|新格拉纳达总督区
Viceroyalty of the Río de la Plata|拉普拉塔总督区
Viceroyalty of Brazil|葡属巴西
Kingdom of Brazil|巴西王国
United Provinces of the Río de la Plata|拉普拉塔联合省
Brazil|巴西
Argentina|阿根廷
Mexico|墨西哥
Chile|智利
Peru|秘鲁
Uruguay|乌拉圭
Paraguay|巴拉圭
Bolivia|玻利维亚
Colombia|哥伦比亚
Ecuador|厄瓜多尔
Venezuela|委内瑞拉
Suriname|苏里南
Guyana|圭亚那
French Guiana|法属圭亚那
Belize|伯利兹
Guatemala|危地马拉
Honduras|洪都拉斯
Nicaragua|尼加拉瓜
El Salvador|萨尔瓦多
Costa Rica|哥斯达黎加
Panama|巴拿马
Cuba|古巴
Haiti|海地
Dominican Republic|多米尼加
Puerto Rico|波多黎各
Jamaica|牙买加
Bahamas|巴哈马
Barbados|巴巴多斯
Australia|澳大利亚
New Zealand|新西兰
New South Wales|新南威尔士
Papua New Guinea|巴布亚新几内亚
Fiji|斐济
Samoa|萨摩亚
Tonga|汤加
Maori|毛利人
Polynesians|波利尼西亚人
Austronesians|南岛语族群
India|印度
Sri Lanka|斯里兰卡
Nepal|尼泊尔
Bhutan|不丹
Afghanistan|阿富汗
Iran|伊朗
Iraq|伊拉克
Jordan|约旦
Kuwait|科威特
Lebanon|黎巴嫩
Syria|叙利亚
Turkey|土耳其
Saudi Arabia|沙特阿拉伯
Yemen|也门
Oman|阿曼
Qatar|卡塔尔
Indonesia|印度尼西亚
Malaysia|马来西亚
Philippines|菲律宾
Thailand|泰国
Laos|老挝
Brunei|文莱
Singapore|新加坡
Timor-Leste|东帝汶
Mongolia|蒙古
Siberians|西伯利亚诸族
Paleo-Siberian hunter-gatherers|古西伯利亚狩猎采集人群
Arctic marine mammal hunters|北极沿海狩猎人群
Finno-Ugric taiga hunter-gatherers|芬乌语族泰加林人群
Australian aboriginal hunter-gatherers|澳大利亚原住民
Aboriginal tribes|澳大利亚原住民
Aboriginal Tasmanians|塔斯马尼亚原住民
Tasmanian hunter-gatherers|塔斯马尼亚狩猎采集人群
Subarctic forest hunter-gatherers|亚北极森林狩猎采集人群
Saharan pastoral nomads|撒哈拉游牧人群
West African cereal farmers|西非谷物种植人群
Savanna hunter-gatherers|热带草原狩猎采集人群
Eastern North American hunter-gatherers|北美东部狩猎采集人群
Amazon hunter-gatherers|亚马孙狩猎采集人群
Andean hunter-gatherers|安第斯狩猎采集人群
North American Pacific foraging, hunting and fishing peoples|北美太平洋沿岸渔猎人群
Plain bison hunters|北美平原野牛狩猎人群
Desert hunter-gatherers|沙漠狩猎采集人群
Pampas cultures|潘帕斯草原文化
Patagonian shellfish and marine mammal hunters|巴塔哥尼亚沿海渔猎人群
Austro-Asiatic rice cultures|南亚语系稻作文化
Manioc farmers|木薯种植人群
Maize farmers|玉米种植人群
Khoisan|科伊桑人群
Bantu|班图人群
Bantu peoples|班图人群
Saami|萨米人
Sámi|萨米人
Samis|萨米人
Thule|图勒文化
Dorset|多塞特文化
Arabs|阿拉伯诸部
Touareg|图阿雷格人
Tuareg Nomadic Tribes|图阿雷格游牧诸部
Athabaskan|阿萨巴斯卡人群
Athabascan|阿萨巴斯卡人群
Inupiaq|因纽皮亚特人
Archaic Amerindian hunter-gatherers|美洲早期狩猎采集人群
`.trim().split('\n').map(line => {
  const [key, label] = line.split('|');
  return [key.toLocaleLowerCase(), label];
}));

function originalName(name, year) {
  if (name === 'Han') return year < 9 ? '西汉' : '东汉';
  if (name === 'Song Empire') return year < 1127 ? '北宋' : '南宋';
  if (name === 'Mongol Empire' && year < 1206) return '蒙古诸部';
  return labels.get(name.toLocaleLowerCase()) || name;
}

const corrections = {
 '-2000':{Xia:'中原早期文化区',Thai:'东亚大陆早期人群'},
 '-1500':{Zhoa:'商代中原地区'},'-1000':{Zhoa:'西周'},'-700':{Zhoa:'东周诸国'},
 '-100':{'Kushan Empire':'西北印度诸部'},
 300:{Jin:'西晋','Han Zhao':'匈奴诸部','Gupta Empire':'恒河流域诸国'},
 400:{Jin:'东晋',Persia:'萨珊帝国'},
 500:{'Jin Empire':'南齐','Toba Wei':'北魏'},
 700:{'Sui Empire':'武周'},800:{Japan:'日本（平安时代）'},900:{Yamato:'日本（平安时代）'},
 1000:{Xixia:'党项诸部'},1200:{Liao:'金','Song Empire':'宋金地区','Fatimid Caliphate':'埃及与北非诸国','Sultanate of Delhi':'古尔王朝在印度的领地','Imperial Japan (Fujiwara)':'镰仓幕府','Huari Empire':'安第斯中部诸地','Tiahuanaco Empire':'的的喀喀湖诸地'},
 1300:{'Great Khanate':'元'},1400:{'Great Khanate':'明与北元诸部','Shogun Japan (Kamakura)':'室町幕府'},
 1492:{'Ming Empire':'明',Japan:'室町幕府'},1500:{Japan:'日本战国诸领',Korea:'朝鲜王朝',Congo:'刚果王国',Benin:'贝宁王国'},
 1530:{'Tsardom of Muscovy':'莫斯科大公国'},1700:{'Post-Ming Warlords':'中国南部地区'},1930:{'White Russia':'苏联'},
  1945:{'Saar Protectorate':'萨尔地区','Burkina Faso':'伏尔塔河上游地区','Central African Republic':'乌班吉河流域',
    Malaysia:'马来地区','Tanzania, United Republic of':'东非沿海地区','Sri Lanka':'锡兰'}
};
function labelFor(raw,y){
  const key=raw.trim();
  if(corrections[y]?.[key])return corrections[y][key];
  if(key==='Moche' && y<100)return '秘鲁北岸早期文化';
  if(key==='Chagatai Khanate'&&(y===1492||y===1500))return '中亚与蒙古诸部';
  if(key==='Songhai'&&y>=1600)return '桑海地区';
  if(key==='Ghana'&&y<1300)return '古加纳';
  if(key==='Korea'&&y>=950&&y<1392)return '高丽';
  if(key==='Korea'&&y>=1392&&y<1897)return '朝鲜王朝';
  if(key==='Japan'&&y>=1603&&y<1868)return '江户幕府';
  if(key==='Han Empire')return y<9?'西汉':'东汉';
  if(!key||key==='?')return '资料未明地区';
  const v=originalName(key,y);
  return v===key?(DATA.extra[key]||key):v;
}
