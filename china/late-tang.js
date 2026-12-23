'use strict';

// Date the labels independently of the approximate regional outlines in the source map.
// References: Zizhi Tongjian, vols. 255–266, Xin Tang Shu, and the Fuzhou gazetteer.
const lateTangRegionalNames = new Map([
  ['唐 · 岐', [[885,'关中诸镇与唐廷']]],
  ['西川（王建）', [[885,'西川'],[891,'西川（王建）']]],
  ['淮南（杨行密）', [[885,'江淮诸镇'],[892,'淮南（杨行密）'],[905,'淮南（杨渥）']]],
  ['镇海（钱镠）', [[885,'两浙诸州'],[896,'两浙（钱镠）']]],
  ['武安（马殷）', [[885,'湖南诸州'],[896,'湖南（马殷）'],[898,'武安军（马殷）']]],
  ['荆南（成汭）', [[885,'荆南'],[888,'荆南（成汭）'],[903,'荆南'],[906,'荆南（高季昌）']]],
  ['威武（王审知）', [[885,'福建诸州'],[893,'福建（王潮）'],[896,'威武军（王潮）'],[898,'威武军（王审知）']]],
  ['岭南（刘隐）', [[885,'岭南诸州'],[905,'清海军（刘隐）']]],
  ['闽', [[907,'威武军（王审知）'],[909,null]]],
]);

const lateTangRegionNotes = new Map([
  ['淮南诸军','袁术死后，原部众和地盘分散'],
  ['突厥诸部','后突厥复兴前的草原诸部'],
  ['后突厥','682 年起复兴，745 年汗廷覆亡'],
  ['漠北诸部（回纥兴起）','744 年回纥立汗，后突厥残部仍在'],
  ['回纥','744 年立汗，788 年改号回鹘'],
  ['回鹘诸部','840 年汗国瓦解，部众分散迁徙'],
  ['李仁达部','945 年据福州，947 年吴越军入城'],
  ['燕云（金、宋）','金占大同，1123 年宋接收燕京等州，1125 年金再取燕京'],
  ['台湾（荷、西据点）','荷兰据大员，西班牙据鸡笼等北部据点，分布以点位为准'],
  ['台湾（荷兰据点）','标示沿海据点，岛内各社仍各有治理范围'],
  ['齐（徐知诰）','937 年代吴，939 年改国号为唐'],
  ['伊吾屯田与南道通使','73 年汉军屯田伊吾，班超出使鄯善等国'],
  ['西域都护（陈睦）','74 年复置都护，次年陈睦遇害'],
  ['西域诸国（东汉设长史）','123 年起设西域长史，诸国仍各有君长'],
  ['党项诸部','982 年纳土后仍在活动的党项部众，范围示意'],
  ['宋与党项争夺','985 年银州遭袭，994 年宋毁夏州城，997 年李继迁获授定难军节度使'],
  ['瓜沙争夺区','党项已取瓜州，沙州归属仍有反复'],
  ['凉州（六谷部）','河西吐蕃诸部，曾受宋册封'],
  ['甘州回鹘','河西回鹘势力，1028 年甘州城失守'],
  ['关中诸镇与唐廷','唐末关中形势示意'], ['江淮诸镇','江淮各地归属随战事变化'],
  ['两浙诸州','浙西与浙东的州镇'], ['湖南诸州','湖南各地归属随战事变化'],
  ['福建诸州','福建观察使治福州，各州实际控制有变化'],
  ['岭南诸州','岭南各地归属随战事变化'],
  ['西川','剑南西川 · 治成都'], ['荆南','唐代方镇 · 治江陵'],
  ['宣武（朱温）','883 年起领宣武军'], ['河东（李克用）','883 年起领河东镇'],
  ['西川（王建）','891 年起据成都'], ['淮南（杨行密）','892 年起复据扬州'],
  ['淮南（杨隆演）','908 年继掌淮南，910 年嗣吴王'],
  ['荆南（高季昌）','906 年起主荆南，治江陵'],
  ['荆南（高季兴）','高季昌改名，924 年封南平王'],
  ['清海军（刘隐）','905 年任清海军节度使'],
  ['清海军（刘岩）','911 年接掌清海军'],
  ['大越（刘岩）','917 年称帝，次年改国号为汉'],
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
// Date by the events within each source plate. Only use polygons supplied by
// that dynasty's pack. "null" is a return to the original name.
// Late Tang/Five Dynasties: 資治通鑑 265–267, 270, 273; 新五代史 65.
// https://wglj.gz.gov.cn/mdjl/cjwt/whyww/content/post_9635957.html
// https://www.fuzhou.gov.cn/zgfzzt/zjrc/mdfc/mdrj/201501/t20150104_129520.htm
// Dali: 中国通史 vol.7, 大长和、大天兴、大义宁.
// https://szzy.7lue.cn/read/fae1cf09d14af1ce3943c3c21912fd06/52e8c071302a6cc3bb625ef958b3606d.md
const plateNames = new Map([
  ...lateTangRegionalNames,
  // 《后汉书》卷八十八 https://zh.wikisource.org/zh-hans/後漢書/卷88
  // Military posts, the protectorate and the chief clerk had different remits.
  ['西域都护（伊吾 · 南道）', [[73,'伊吾屯田与南道通使'],[74,'西域都护（陈睦）'],[75,'西域诸国'],[91,null]]],
  ['西域都护府', [[107,'西域诸国'],[123,'西域诸国（东汉设长史）'],[189,null]]],
  ['吴', [[907,'淮南（杨渥）'],[908,'淮南（杨隆演）'],[910,null]]],
  ['荆南（南平）', [[907,'荆南（高季昌）'],[923,'荆南（高季兴）'],[924,null]]],
  ['南汉', [[907,'清海军（刘隐）'],[911,'清海军（刘岩）'],[917,'大越（刘岩）'],[918,null]]],
  ['南诏', [[705,'洱海诸诏'],[738,null],[902,'大长和']]],
  ['大长和', [[928,'大天兴'],[929,'大义宁']]],
  ['南唐', [[937,'齐（徐知诰）'],[939,null]]],
  ['大理', [[936,'大义宁'],[937,null]]],
  ['清源军', [[947,'泉漳（留从效）'],[949,null]]],
  ['大越（安南）', [[979,'大瞿越'],[1054,null]]],
  // 秦汉、魏晋。三国志·先主传、吴主传；晋书·载记。
  // 周王室和东周君不是同一政权。《史记·秦始皇本纪》注释。
  // https://www.nlc.cn/upload/attachments/2023-12-01/ae70fd1c.pdf#page=57
  ['周', [[-256,'东周国']]],
  ['南越（赵佗）', [[-207,'岭南（赵佗）'],[-204,null]]],
  ['卫氏朝鲜', [[-202,'古朝鲜'],[-194,null]]],
  ['成家（公孙述）', [[23,'蜀地诸军'],[24,'公孙述'],[25,null]]],
  ['董卓', [[192,'李傕、郭汜']]],
  // 《三国志》武帝纪、先主传；《资治通鉴考异》卷三。
  ['吕布', [[198,'曹操'],[199,'刘备（徐州）'],[200,null]]],
  ['袁术', [[199,'淮南诸军'],[200,null]]],
  ['曹操', [[189,'兖州诸军'],[192,null]]],
  ['袁绍', [[189,'冀州诸军'],[191,null]]],
  ['刘繇 · 孙氏', [[189,'江东诸军'],[194,'刘繇'],[195,'刘繇 · 孙氏']]],
  ['刘焉', [[194,'刘璋']]],
  ['陶谦 · 刘备', [[189,'陶谦'],[194,'刘备（徐州）']]],
  ['蜀汉', [[220,'刘备'],[221,null]]],
  ['孙吴', [[220,'孙权'],[222,null]]],
  ['前燕', [[317,'慕容部'],[337,null]]],
  ['柔然', [[317,'漠北诸部'],[402,null]]],
  ['后凉', [[385,'吕光军'],[386,null]]],
  ['代', [[385,'拓跋部'],[386,null]]],
  // 晋书卷100，谯纵起兵在义熙元年。
  ['谯蜀', [[404,'东晋'],[405,null]]],
  ['西魏', [[534,'北魏（关中）'],[535,null]]],
  ['西梁', [[554,'萧詧'],[555,null]]],
  // 隋唐：资治通鉴卷183–188；唐书及洛阳、长安的逐年城址记录。
  ['唐（李渊）', [[617,'隋（李渊掌权）']]],
  ['夏（窦建德）', [[617,'窦建德（长乐王）'],[618,null]]],
  ['吴（杜伏威）', [[617,'江淮（杜伏威）']]],
  ['郑（王世充）', [[618,'隋（杨侗）'],[619,null]]],
  ['吐蕃', [[618,'吐蕃诸部'],[633,null],[843,'吐蕃诸部']]],
  ['吐谷浑（唐册封诺曷钵）', [[663,'吐蕃'],[668,null]]],
  // 回纥立汗、后突厥覆亡和改号回鹘是三件事。
  // https://ba.china-embassy.gov.cn/chn/zt/zgzfbps/201908/t20190822_2382558.htm
  ['突厥', [[676,'突厥诸部'],[682,'后突厥'],[744,'漠北诸部（回纥兴起）'],[745,'回纥'],[755,null]]],
  ['回鹘', [[755,'回纥'],[788,null],[840,'回鹘诸部']]],
  ['百济', [[661,'百济故地']]],
  ['大燕（安禄山）', [[755,'安禄山军'],[756,null]]],
  ['大燕（史思明）', [[757,'大燕（安庆绪）'],[759,null],[761,'大燕（史朝义）']]],
  ['大齐（黄巢）', [[880,'黄巢军'],[881,null]]],
  // Yuan: 元史·世祖纪, 明史卷1、123, and local histories for Suzhou/Nanjing.
  // https://www.dpm.org.cn/lemmas/243198.html
  // https://dfz.cq.gov.cn/zqlswh/rwby_417819/202311/t20231102_12510537.html
  ['大蒙古国', [[1271,'元']]],
  ['察合台汗国', [[1348,'察合台诸部']]],
  ['周（张士诚）', [[1351,'元'],[1356,null],[1357,'张士诚（奉元）'],[1363,'吴（张士诚）'],[1367,'吴（朱元璋）']]],
  ['吴（朱元璋）', [[1351,'元'],[1356,'朱元璋（应天）'],[1364,null]]],
  ['宋（韩林儿）', [[1351,'红巾军（刘福通）'],[1355,null]]],
  ['天完 · 陈友谅', [[1351,'天完（徐寿辉）'],[1360,'汉（陈友谅）']]],
  ['夏（明玉珍）', [[1351,'元'],[1357,'天完（明玉珍）'],[1360,'陇蜀（明玉珍）']]],
  ['明夏（明玉珍）', [[1366,'明夏（明升）']]],
  ['朝鲜', [[1388,'高丽'],[1392,null]]],
  ['台湾（荷占）', [[1616,'东番'],[1624,'台湾（荷兰据点）'],[1626,'台湾（荷、西据点）'],[1642,'台湾（荷兰据点）']]],
  ['大顺（李自成）', [[1643,'李自成军'],[1644,null]]],
  ['大西（张献忠）', [[1643,'张献忠军'],[1644,null]]],
  ['西藏（驻藏大臣）', [[1720,'西藏'],[1727,null]]],
  ['沙皇俄国', [[1721,'俄罗斯帝国']]],
  // https://www.dlmodernmuseum.com/exhibition/detail/37.html
  ['伊犁（沙俄侵占）', [[1864,'伊犁战事'],[1866,'伊犁苏丹政权'],[1871,null]]],
  ['旅大（俄租）', [[1905,'旅大（日租）']]],
  ['护法军政府 · 西南各系', [[1916,'西南各系'],[1917,null]]],
  ['广州国民政府', [[1924,'广州政府（孙中山）'],[1925,null]]],
  ['五省联军（孙传芳）', [[1924,'孙传芳部'],[1925,null]]],
  ['安国军政府 · 奉系（张作霖）', [[1926,'北洋政府 · 奉系（张作霖）'],[1927,null]]],
]);

// Explicit chains, bounded in time: 晋 in the 3rd century and 晋 in Hedong
// must never be linked. A reused ring, similar name, or colour is not evidence.
// Each chain's first name is the palette key. Neighbours can share geometry
// without being successors (e.g. Zhang Shicheng and Zhu Yuanzhang, 1367).
const lineages = [
  [-207,-202,'西楚（项羽）','楚（怀王 · 项羽）'],
  [-206,8,'汉','汉（刘邦）'],
  [-207,-112,'南越','南越（赵佗）','岭南（赵佗）'],
  [-202,-61,'辰国（三韩）','三韩（辰国）'],
  [23,188,'东汉','刘秀'],
  [24,35,'成家（公孙述）','公孙述'],
  [189,213,'刘璋','刘焉'],
  [192,264,'曹魏','曹操'],
  [208,262,'蜀汉','刘备'],
  [196,279,'孙吴','孙策','孙权'],
  [265,419,'东晋','晋'],
  [304,328,'前赵','汉赵'],
  [317,369,'前燕','慕容部'],
  [385,403,'后凉','吕光军'],
  [385,533,'北魏','拓跋部'],
  [534,556,'西魏','北魏（关中）'],
  [554,586,'西梁','萧詧'],
  [617,689,'唐','隋（李渊掌权）'],
  [617,620,'夏（窦建德）','窦建德（长乐王）'],
  [745,839,'回鹘','回纥'],
  [630,662,'吐谷浑','吐谷浑（唐册封诺曷钵）'],
  [640,789,'安西都护府','安西都护府（西州）','安西都护府（孤悬坚守）'],
  [640,675,'安北都护府','燕然（安北）都护府'],
  [702,789,'北庭都护府','北庭都护府（孤悬坚守）'],
  [755,762,'大燕（安禄山）','安禄山军','大燕（安庆绪）','大燕（史思明）','大燕（史朝义）'],
  [848,1035,'沙州归义军','归义军（张议潮）'],
  [880,884,'大齐（黄巢）','黄巢军'],
  [885,922,'后梁','宣武（朱温）'],
  [885,935,'后唐','河东（李克用）','晋'],
  [891,924,'前蜀','西川（王建）'],
  [892,936,'吴','淮南（杨行密）','淮南（杨渥）','淮南（杨隆演）'],
  [896,977,'吴越','两浙（钱镠）'],
  [896,950,'楚（马楚）','湖南（马殷）','武安军（马殷）'],
  [893,944,'闽','福建（王潮）','威武军（王潮）','威武军（王审知）'],
  [905,970,'南汉','清海军（刘隐）','清海军（刘岩）','大越（刘岩）'],
  [906,962,'荆南（南平）','荆南（高季昌）','荆南（高季兴）'],
  [937,975,'南唐','齐（徐知诰）'],
  [907,1124,'辽','契丹'],
  [947,977,'清源军','泉漳（留从效）'],
  [866,1126,'高昌回鹘'],
  [880,1226,'西夏','党项（定难军）'],
  [960,1278,'南宋','北宋','南宋（闽广行朝）'],
  [1206,1387,'元','大蒙古国','北元'],
  [979,1278,'大越（安南）','大瞿越'],
  [1351,1362,'宋（韩林儿）','红巾军（刘福通）'],
  [1356,1366,'周（张士诚）','张士诚（奉元）','吴（张士诚）'],
  [1356,1661,'明','朱元璋（应天）','吴（朱元璋）','南明'],
  [1357,1370,'明夏（明玉珍）','天完（明玉珍）','陇蜀（明玉珍）','明夏（明升）'],
  [1616,1911,'清','后金'],
  [1616,1911,'俄罗斯帝国','沙皇俄国'],
  [1643,1644,'大顺（李自成）','李自成军'],
  [1643,1644,'大西（张献忠）','张献忠军'],
  [1916,1927,'奉系（张作霖）','北洋政府 · 奉系（张作霖）','安国军政府 · 奉系（张作霖）'],
  [1916,1925,'直系（吴佩孚）','直系（冯国璋 · 曹锟）','北洋政府 · 直系（曹锟 · 吴佩孚）'],
  [1924,1925,'五省联军（孙传芳）','孙传芳部'],
  [1925,1927,'国民政府','广州国民政府'],
];

// Reuse the atlas' own boundaries at 0.01° precision. These are schematic
// subdivisions, not surveyed borders. Source ring numbers and GEOS operations:
// 727 ∩ 724 = Lingzhou, remainder ∩ 670 = Dingnan seats, rest = northern groups.
// 716 ∩ 672 = Liangzhou, remainder ∩ 671 = Ganzhou, rest = western corridor.
// 《宋史》卷485, 中国社会科学网 https://www.cssn.cn/lsx/lsx_zgs/202210/t20221024_5552496.shtml
// 凉州据《武威历史沿革》 https://manage.gsei.com.cn/index.php/cms/item-view-id-210026-page-1
// For competing dates in the far west see the notes to tangut-road:4–6.
function regionalChanges(atlas) {
  Object.assign(atlas.rings, {
    "1048": "wsU0jHhBIFEGODeKABLeb",
    "1049": "mpUyrHXanBMbDLWKaaMdkBcqBwBQqBuBuBaCSVSHeGUNCACuDXkLPqCPuBjBwCzD8BrIQNLBKTLLtCSCgBRKxDAQarB0BrBDpBKZrBzEjCclBTTEdkBlB3BmBrBGbcpCSZJEIFSEANiBC0C",
    "1050": "u1VwzHECIPPhBPK",
    "1051": "o3V01HVvBBBACLFRJABDBTlBFYXIhCsCDCIBIOSAQTUBaUMccAKKETHLgBP",
    "1052": "6wVu1H3BXGMYOaA",
    "1053": "suVuyHHfgCJSRcAMT7BHJPazBLABNMVXQZHHPdAILhBXCPPJDC3BhBT+BPKvCX1BBFfhBMRUrCBlBgBDMCCaCEUnBMT8CpCsDMIqBlBsCCSTiBLGgB2BCwCYOFWhC0BkBgBPSCMPAUeYaGOO",
    "1054": "4qUsmHeEGRDHDBAHJA",
    "1055": "onU0+HuBiEO0CyCQ4BABtByCBSP6DiCwGoCgLyB8FLa3BzBhCURQtBwBFHLMXNLSXJNuBhBNTiBIiDVjB3B2BX+EpBKrBPZSvBPRtBHUNfQIMDUJJbALbZTTCPURAHNHChBUFGCBBAMfZAXNFLFDBCPJRHJXEBNNZFdXATLQRBfQzBjBViCNGvCX1BBFfhBMRUrCBpBmBLHFItBkBpCQjLQtDYABNCT0BrB+D",
    "1056": "qrVupHrBRvBDCPbNOJHLXMdHIeXyBlBNIPJPRGDLtBHRcbjBbgEmBfsCCSTiBLGgB2BCwCYQJU9B4BiBEB",
    "1057": "y-UktHoBLDTZBBB",
    "1058": "wiU8jHHWbaEGQIDGAABCRUbMIWcEHOrBmB3BYGOdsBfXrBkBbITPtBcWUcGUiBTe+BmBOW+CMsEqByBA8BXaxBRFRZDBCBHLejBPHRFCLDLMTADiCXWTRRFbOTXRXxBUdB1BOZHTZPtCeTFlBeLJ",
    "1059": "8xT+uHBAlDyBZWPeVMtBUIKTS1BKffZUXAJAHddRnEqCiBcTiBKeyBOwBcFMiByC+BRyBK+BFwCjC8BZyBnBUA8BtByBPuBlBAJmCNYRAL6BZcENV9BlBUdThBbFVTvBYEa7BADOzBOTchBMLJenB",
    "1060": "shUslHcZIVlBuB",
    "1061": "sgUinHcLSTCBvBgB",
    "1062": "s+TwnHtBMzCsB5CMXHQiBiBSRkBSSlDmBzDmCQPBLdoBMKiBLUb0BNEN8BADZwBXuBbUQcHsBjBgBYerBFN4BXsBlBINbDDNEQ",
    "1063": "otTkxHjEiDfbgBgB2BJURHJuBTWLQdaViBR",
    "1064": "ymT+zHYAaT",
    "1065": "sgT60HtBIV9CDpCJDlCMdoBvBIjEwC7BYvCIvHLlEQEiBtB4CiByBGuCsBGYHgD6BuG4FoDcmESSUDwBKkCyCIiEeuDFyHpBuISKM6FnBwDBwBzBwCP4BAuE3ByCJNzCtBhEOxCsB9DUzBcDHXKZWRBRtBZpBtBdJZyB7BYxBArEpB9CLbD5BaAMXSlCOAKtBmBxBQ7BuBTAxBoB7BavCkC9BGxBJ9BShBxCGLvBbxBNJdUhBhBboEpC",
    "1066": "mnU4sHoBLYZoCrBBzCQzBdxBElBJPSNNPjBJBQvCQaQIUNaC2BTeYyBYSNUGcSSVUhCYAEAB"
});
  const regions = {"ling": [1048, 1049, 1050], "core": [1051, 1052, 1053], "north": [1054, 1055, 1056, 1057], "liang": [1058], "gan": [1059], "west": [1060, 1061, 1062, 1063, 1064, 1065, 1066]};
  // Coastal Fuzhou = 686 ∩ 655. Yanyun = 743 ∩ 673, showing the
  // contested belt, not an invented line between individual prefectures.
  // Gaochang = ring 717, also needed before its lazy pack becomes available.
  Object.assign(atlas.rings, {
    "1067": "0qXo-EFAFELAAHHUTHAMPIAcvBL3BAPLLnBfDzBYjBATLHEAYLIAcUcAUTAAMgBMAQ0BQEQ0BIQHMcDYcQQsBYEYgBsBLgBgBYDAcgBLAMQEH4BcnCgBEEMcDIMYAQDMXcDDVrBNLfXALLQXDXfDDLTDAQYEAQQQTAHbPMjBEHPAHkBAQrBUAAH3BPLPUrBDLPDAjBXDBDBAAHcLAPMAIEAJLBAPDDLAAIPAAIDE",
    "1068": "o8W0zH-DuB1BBtDX1GHtEgBnDLlEClEa9DwBRwBQaJsB9EqB1BYkB4BhDWhBHOUtBiBKODEkCRErB0FU4CHUQgBA4CvBkCD0BQgCoBsBMsCoB0BIQM4BA4CjBsBD4D4BkFUkBQ4DQ4C0BsBA4BT4BADPbEDTgBbDTQHIXgCDcQMTMA0BMLfnBPEXXDDbQToBLUX0BEYHE3BUAAXSNDFRNRDRBDTBBZJABBAFPLVABBFIPCBFDVJpBlBBBDECEFAAAjCA7BHdSZSDALAzBTDDXXHLABAAAAClBTE",
    "1069": "8pQwhI2NsNmIsFiPnEsDV6IX+BjBOnCN9FvB-F3B-BzDlC1GhGpEY7GU9JgCtKCpCarB+B7B0E"
});
  Object.assign(regions,{"fuzhou": [1067], "yan": [1068], "xizhou": [1069]});
  const made = new Map();
  function sector(part,name,anchor) {
    const key = part + ':' + name;
    if (!made.has(key)) made.set(key,atlas.features.push([name,3,anchor,regions[part]])-1);
    return made.get(key);
  }
  const tangut = '党项（定难军）';
  return (id,year) => {
    if (id===123 && year>=75 && year<=90) return [];  // underlying 西域诸国
    if (id===457 && year>=945 && year<947)
      return [id,sector('fuzhou','李仁达部',[119.3,26.08])];
    if (id===518 && year>=1122 && year<=1124)
      return [id,sector('yan',year===1122 ? '金' : '燕云（金、宋）',[115.04,40.38])];
    if (id===500 && year>=979 && year<1002) {
      // In 982 the Song took over the seats. Li Jiqian's followers stayed
      // active. Yinzhou changed hands in 985 and Xiazhou was razed in 994.
      const unsettled = year>=982 && year<997;
      return [
        sector('ling','北宋',[106.2,37.99]),
        sector('north',unsettled ? '党项诸部' : tangut,[107.14,40.48]),
        sector('core',!unsettled ? tangut : year<985 ? '北宋' : '宋与党项争夺',[108.85,37.99])
      ];
    }
    if (id===489 && year>=960 && year<1038) {
      return [
        sector('liang',year<1032 ? '凉州（六谷部）' : tangut,[102.63,37.93]),
        sector('gan',year<1028 ? '甘州回鹘' : tangut,[100.45,38.93]),
        sector('west',year<1036 ? '沙州归义军' : '瓜沙争夺区',[95.41,40.25])
      ];
    }
    return [id];
  };
}

function buildMapRanges(atlas) {
  const sectors = regionalChanges(atlas);
  const variants = new Map();
  // Make the year of a name/control change a real slice boundary. No
  // interpolation between sparse maps, and no mixing lazy geometry packs.
  const cityCuts = [...lateTangCityControls.values()].flatMap(list => list.map(([year]) => year));
  const sui = atlas.slices.find(([from]) => from === 609);
  function resolve(id,year) {
    const [original,role,anchor,rings] = atlas.features[id];
    const title = plateNames.get(original)?.findLast(([start])=>start<=year)?.[1] ?? original;
    const chain = lineages.find(([from,to,...aliases])=>year>=from && year<=to && aliases.includes(title));
    const palette = chain?.[2] ?? title;
    // These subdivisions still belong to the surrounding state. Fill them
    // but skip their future internal border until the breakaway.
    const merged = (title==='吐蕃' && original.startsWith('吐谷浑')) || (title==='北宋' && role===3) || (title==='元' && original!=='元' && year>=1351) ||
      (title==='东晋' && original==='谯蜀');
    if (!chain && title === original) return id;
    const key = id + ':' + title + ':' + palette;
    if (!variants.has(key)) {
      const feature = [title,title==='西域诸国' ? 0 : title==='高昌回鹘' ? 3 : role,anchor,rings,palette,chain ? chain[0]+'-'+palette : null];
      if (merged) feature.push(true);
      variants.set(key,atlas.features.push(feature)-1);
    }
    return variants.get(key);
  }
  const sectorGaochang=atlas.features.push(['高昌回鹘',3,[88.9,42.1],[1069]])-1;
  return atlas.slices.flatMap(([from,to,dynasty,ids]) => {
    const cuts = new Set([from]);
    // Western Uyghur centres are separate from the steppe confederation.
    // https://www.nopss.gov.cn/n/2013/0422/c362362-21233214.html
    const withGaochang=year=>year>=866 && year<=1126 && !ids.includes(490)
      ? [sectorGaochang] : [];
    const add = year => { if (year > from && year <= to) cuts.add(year); };
    if (from === 614) add(617);
    [866,947,1122,1123].forEach(add);
    if (ids.includes(500)) [982,985,997,1002].forEach(add);
    if (ids.includes(489)) [1028,1032,1036].forEach(add);
    if (from === 885) cityCuts.forEach(add);
    for (const id of ids) {
      const title = atlas.features[id][0];
      for (const [start] of plateNames.get(title) ?? []) add(start);
    }
    const starts = [...cuts].sort((a,b)=>a-b);
    return starts.map((year,index) => ({
      from:year, to:(starts[index+1] ?? to+1)-1, dynasty,
      ids:(from===614 && year<617 ? sui[3] : ids).flatMap(id=>sectors(id,year)).concat(withGaochang(year)).map(id=>resolve(id,year)),
    }));
  });
}
