'use strict';

// Generated dependencies. Edit the named source files, then run node tools/version-assets.cjs.
// generate tools
// modern-cities.js
// Modern city-center reference points. Prefecture-level city codes follow the 2023 NBS list.
const modernCityProvinces = {"11":"北京市","12":"天津市","13":"河北省","14":"山西省","15":"内蒙古自治区","21":"辽宁省","22":"吉林省","23":"黑龙江省","31":"上海市","32":"江苏省","33":"浙江省","34":"安徽省","35":"福建省","36":"江西省","37":"山东省","41":"河南省","42":"湖北省","43":"湖南省","44":"广东省","45":"广西壮族自治区","46":"海南省","50":"重庆市","51":"四川省","52":"贵州省","53":"云南省","54":"西藏自治区","61":"陕西省","62":"甘肃省","63":"青海省","64":"宁夏回族自治区","65":"新疆维吾尔自治区"};

const prefectureCityRows = [
  ["1100","北京市",116.407,39.904,1],
  ["1200","天津市",117.2,39.12,2],
  ["1301","石家庄市",114.52,38.05,2],
  ["1302","唐山市",118.2,39.63,3],
  ["1303","秦皇岛市",119.6,39.93,3],
  ["1304","邯郸市",114.48,36.62,4],
  ["1305","邢台市",114.48,37.07,4],
  ["1306","保定市",115.47,38.87,3],
  ["1307","张家口市",114.88,40.82,4],
  ["1308","承德市",117.963,40.952,3],
  ["1309","沧州市",116.83,38.3,4],
  ["1310","廊坊市",116.7,39.52,4],
  ["1311","衡水市",115.68,37.73,4],
  ["1401","太原市",112.549,37.871,2],
  ["1402","大同市",113.3,40.076,3],
  ["1403","阳泉市",113.57,37.85,4],
  ["1404","长治市",113.03,36.05,4],
  ["1405","晋城市",112.83,35.5,4],
  ["1406","朔州市",112.43,39.33,4],
  ["1407","晋中市",112.75,37.68,4],
  ["1408","运城市",110.98,35.02,3],
  ["1409","忻州市",112.73,38.42,4],
  ["1410","临汾市",111.52,36.08,4],
  ["1411","吕梁市",111.13,37.52,4],
  ["1501","呼和浩特市",111.749,40.842,2],
  ["1502","包头市",109.83,40.65,3],
  ["1503","乌海市",106.82,39.67,4],
  ["1504","赤峰市",118.92,42.27,3],
  ["1505","通辽市",122.27,43.62,3],
  ["1506","鄂尔多斯市",109.8,39.62,4],
  ["1507","呼伦贝尔市",119.77,49.22,4],
  ["1508","巴彦淖尔市",107.42,40.75,4],
  ["1509","乌兰察布市",113.12,40.98,4],
  ["2101","沈阳市",123.432,41.805,2],
  ["2102","大连市",121.62,38.92,3],
  ["2103","鞍山市",122.98,41.1,4],
  ["2104","抚顺市",123.9,41.88,4],
  ["2105","本溪市",123.77,41.3,4],
  ["2106","丹东市",124.38,40.13,4],
  ["2107","锦州市",121.13,41.1,4],
  ["2108","营口市",122.23,40.67,4],
  ["2109","阜新市",121.75,42.07,4],
  ["2110","辽阳市",123.07,41.22,4],
  ["2111","盘锦市",122.07,41.12,4],
  ["2112","铁岭市",123.83,42.3,4],
  ["2113","朝阳市",120.47,41.58,4],
  ["2114","葫芦岛市",120.83,40.72,4],
  ["2201","长春市",125.324,43.817,3],
  ["2202","吉林市",126.55,43.83,3],
  ["2203","四平市",124.35,43.17,4],
  ["2204","辽源市",125.13,42.88,4],
  ["2205","通化市",125.93,41.73,4],
  ["2206","白山市",126.42,41.93,4],
  ["2207","松原市",124.82,45.13,4],
  ["2208","白城市",122.83,45.62,4],
  ["2301","哈尔滨市",126.643,45.757,2],
  ["2302","齐齐哈尔市",123.95,47.33,3],
  ["2303","鸡西市",130.97,45.3,4],
  ["2304","鹤岗市",130.27,47.33,4],
  ["2305","双鸭山市",131.15,46.63,4],
  ["2306","大庆市",125.03,46.58,4],
  ["2307","伊春市",128.9,47.73,3],
  ["2308","佳木斯市",130.37,46.82,4],
  ["2309","七台河市",130.95,45.78,4],
  ["2310","牡丹江市",129.6,44.58,3],
  ["2311","黑河市",127.48,50.25,4],
  ["2312","绥化市",126.98,46.63,4],
  ["3100","上海市",121.474,31.23,2],
  ["3201","南京市",118.797,32.06,1],
  ["3202","无锡市",120.3,31.57,3],
  ["3203","徐州市",117.285,34.205,3],
  ["3204","常州市",119.95,31.78,3],
  ["3205","苏州市",120.585,31.299,3],
  ["3206","南通市",120.88,31.98,3],
  ["3207","连云港市",119.22,34.6,4],
  ["3208","淮安市",119.02,33.62,4],
  ["3209","盐城市",120.15,33.35,4],
  ["3210","扬州市",119.4,32.4,3],
  ["3211","镇江市",119.45,32.2,3],
  ["3212","泰州市",119.92,32.45,4],
  ["3213","宿迁市",118.28,33.97,4],
  ["3301","杭州市",120.155,30.274,1],
  ["3302","宁波市",121.55,29.874,3],
  ["3303","温州市",120.7,28.0,3],
  ["3304","嘉兴市",120.75,30.75,3],
  ["3305","湖州市",120.08,30.9,3],
  ["3306","绍兴市",120.47,30.08,3],
  ["3307","金华市",119.65,29.08,3],
  ["3308","衢州市",118.87,28.93,4],
  ["3309","舟山市",122.2,30.0,4],
  ["3310","台州市",121.43,28.68,3],
  ["3311","丽水市",119.92,28.45,4],
  ["3401","合肥市",117.227,31.82,3],
  ["3402","芜湖市",118.57,31.15,4],
  ["3403","蚌埠市",117.38,32.92,4],
  ["3404","淮南市",117.0,32.63,4],
  ["3405","马鞍山市",118.5,31.7,4],
  ["3406","淮北市",116.8,33.95,4],
  ["3407","铜陵市",117.78,30.95,4],
  ["3408","安庆市",117.05,30.53,4],
  ["3410","黄山市",118.33,29.72,4],
  ["3411","滁州市",118.32,32.3,4],
  ["3412","阜阳市",115.82,32.9,4],
  ["3413","宿州市",116.98,33.63,4],
  ["3415","六安市",116.5,31.77,4],
  ["3416","亳州市",115.78,33.85,4],
  ["3417","池州市",117.48,30.67,4],
  ["3418","宣城市",118.75,30.95,4],
  ["3501","福州市",119.296,26.074,2],
  ["3502","厦门市",118.089,24.48,3],
  ["3503","莆田市",119.0,25.43,4],
  ["3504","三明市",117.62,26.27,4],
  ["3505","泉州市",118.675,24.874,3],
  ["3506","漳州市",117.65,24.52,4],
  ["3507","南平市",118.17,26.65,4],
  ["3508","龙岩市",117.03,25.1,4],
  ["3509","宁德市",119.52,26.67,4],
  ["3601","南昌市",115.858,28.683,3],
  ["3602","景德镇市",117.17,29.27,3],
  ["3603","萍乡市",113.85,27.63,4],
  ["3604","九江市",115.88,29.62,3],
  ["3605","新余市",114.92,27.82,4],
  ["3606","鹰潭市",117.07,28.27,4],
  ["3607","赣州市",114.93,25.83,3],
  ["3608","吉安市",114.9,27.05,4],
  ["3609","宜春市",114.38,27.8,4],
  ["3610","抚州市",116.35,28.0,4],
  ["3611","上饶市",117.92,28.43,4],
  ["3701","济南市",117.12,36.651,2],
  ["3702","青岛市",120.38,36.07,3],
  ["3703","淄博市",118.05,36.82,3],
  ["3704","枣庄市",117.32,34.82,4],
  ["3705","东营市",118.67,37.43,4],
  ["3706","烟台市",121.43,37.45,3],
  ["3707","潍坊市",119.15,36.7,3],
  ["3708","济宁市",116.58,35.42,4],
  ["3709","泰安市",117.08,36.2,4],
  ["3710","威海市",122.12,37.52,3],
  ["3711","日照市",119.52,35.42,4],
  ["3713","临沂市",118.35,35.05,4],
  ["3714","德州市",116.3,37.45,4],
  ["3715","聊城市",115.98,36.45,4],
  ["3716","滨州市",117.97,37.38,4],
  ["3717","菏泽市",115.585,35.26,4],
  ["4101","郑州市",113.62,34.75,2],
  ["4102","开封市",114.308,34.798,2],
  ["4103","洛阳市",112.454,34.62,2],
  ["4104","平顶山市",113.18,33.77,4],
  ["4105","安阳市",114.38,36.1,3],
  ["4106","鹤壁市",114.28,35.75,4],
  ["4107","新乡市",113.8,35.2,4],
  ["4108","焦作市",113.25,35.22,4],
  ["4109","濮阳市",115.03,35.77,4],
  ["4110","许昌市",113.83,34.0,4],
  ["4111","漯河市",114.02,33.58,4],
  ["4112","三门峡市",111.2,34.78,4],
  ["4113","南阳市",112.579,33.018,3],
  ["4114","商丘市",115.65,34.45,4],
  ["4115","信阳市",114.07,32.13,4],
  ["4116","周口市",114.65,33.62,4],
  ["4117","驻马店市",114.02,32.98,4],
  ["4201","武汉市",114.305,30.593,1],
  ["4202","黄石市",115.03,30.2,4],
  ["4203","十堰市",110.78,32.65,4],
  ["4205","宜昌市",111.28,30.7,3],
  ["4206","襄阳市",112.15,32.02,3],
  ["4207","鄂州市",114.88,30.4,4],
  ["4208","荆门市",112.2,31.03,4],
  ["4209","孝感市",113.92,30.93,4],
  ["4210","荆州市",112.23,30.33,3],
  ["4211","黄冈市",114.87,30.45,4],
  ["4212","咸宁市",114.32,29.85,4],
  ["4213","随州市",113.37,31.72,4],
  ["4301","长沙市",112.938,28.228,2],
  ["4302","株洲市",113.13,27.72,4],
  ["4303","湘潭市",112.95,27.78,4],
  ["4304","衡阳市",112.57,26.9,3],
  ["4305","邵阳市",111.47,27.25,4],
  ["4306","岳阳市",113.1289,29.3567,3],
  ["4307","常德市",111.68,29.05,4],
  ["4308","张家界市",110.47,29.13,4],
  ["4309","益阳市",112.32,28.6,4],
  ["4310","郴州市",113.02,25.78,4],
  ["4311","永州市",111.62,26.43,4],
  ["4312","怀化市",110.0,27.57,4],
  ["4313","娄底市",112.0,27.73,4],
  ["4401","广州市",113.264,23.129,1],
  ["4402","韶关市",113.6,24.82,4],
  ["4403","深圳市",114.05,22.55,3],
  ["4404","珠海市",113.57,22.27,3],
  ["4405","汕头市",116.68,23.35,3],
  ["4406","佛山市",113.12,23.02,3],
  ["4407","江门市",113.08,22.58,4],
  ["4408","湛江市",110.35,21.27,4],
  ["4409","茂名市",110.92,21.67,4],
  ["4412","肇庆市",112.47,23.05,4],
  ["4413","惠州市",114.42,23.12,4],
  ["4414","梅州市",116.12,24.28,4],
  ["4415","汕尾市",115.37,22.78,4],
  ["4416","河源市",114.7,23.73,4],
  ["4417","阳江市",111.98,21.87,4],
  ["4418","清远市",113.03,23.7,4],
  ["4419","东莞市",113.75,23.05,3],
  ["4420","中山市",113.3833,22.5167,4],
  ["4451","潮州市",116.62,23.67,4],
  ["4452","揭阳市",116.37,23.55,4],
  ["4453","云浮市",112.03,22.92,4],
  ["4501","南宁市",108.366,22.817,3],
  ["4502","柳州市",109.42,24.33,3],
  ["4503","桂林市",110.28,25.28,3],
  ["4504","梧州市",111.27,23.48,4],
  ["4505","北海市",109.12,21.48,4],
  ["4506","防城港市",108.35,21.7,4],
  ["4507","钦州市",108.62,21.95,4],
  ["4508","贵港市",109.6,23.1,4],
  ["4509","玉林市",110.17,22.63,4],
  ["4510","百色市",106.62,23.9,4],
  ["4511","贺州市",111.55,24.42,4],
  ["4512","河池市",108.07,24.7,4],
  ["4513","来宾市",109.23,23.73,4],
  ["4514","崇左市",107.37,22.4,4],
  ["4601","海口市",110.199,20.044,2],
  ["4602","三亚市",109.5,18.25,3],
  ["4603","三沙市",112.3375,16.8342,4],
  ["4604","儋州市",109.581,19.521,4],
  ["5000","重庆市",106.551,29.563,2],
  ["5101","成都市",104.067,30.572,1],
  ["5103","自贡市",104.78,29.35,4],
  ["5104","攀枝花市",101.72,26.58,4],
  ["5105","泸州市",105.43,28.87,4],
  ["5106","德阳市",104.38,31.13,4],
  ["5107","绵阳市",104.73,31.47,3],
  ["5108","广元市",105.83,32.43,4],
  ["5109","遂宁市",105.57,30.52,4],
  ["5110","内江市",105.05,29.58,4],
  ["5111","乐山市",103.77,29.57,3],
  ["5113","南充市",106.08,30.78,4],
  ["5114","眉山市",103.83,30.05,4],
  ["5115","宜宾市",104.6423,28.7522,3],
  ["5116","广安市",106.63,30.47,4],
  ["5117","达州市",107.5,31.22,4],
  ["5118","雅安市",103.0,29.98,4],
  ["5119","巴中市",106.77,31.85,4],
  ["5120","资阳市",104.6497,30.1204,4],
  ["5201","贵阳市",106.631,26.647,3],
  ["5202","六盘水市",104.83,26.6,4],
  ["5203","遵义市",106.92,27.73,3],
  ["5204","安顺市",105.95,26.25,4],
  ["5205","毕节市",105.28,27.3,4],
  ["5206","铜仁市",109.1895,27.7316,4],
  ["5301","昆明市",102.833,24.88,3],
  ["5303","曲靖市",103.8,25.5,4],
  ["5304","玉溪市",102.55,24.35,4],
  ["5305","保山市",99.17,25.12,4],
  ["5306","昭通市",103.72,27.33,4],
  ["5307","丽江市",100.23,26.88,3],
  ["5308","普洱市",100.735,23.43,4],
  ["5309","临沧市",100.08,23.88,4],
  ["5401","拉萨市",91.14,29.645,1],
  ["5402","日喀则市",88.88,29.27,3],
  ["5403","昌都市",97.18,31.13,4],
  ["5404","林芝市",94.37,29.68,4],
  ["5405","山南市",91.77,29.23,4],
  ["5406","那曲市",92.07,31.48,4],
  ["6101","西安市",108.939,34.341,1],
  ["6102","铜川市",108.93,34.9,4],
  ["6103","宝鸡市",107.13,34.37,3],
  ["6104","咸阳市",108.7,34.33,3],
  ["6105","渭南市",109.5,34.5,4],
  ["6106","延安市",109.486,36.585,3],
  ["6107","汉中市",107.02,33.07,3],
  ["6108","榆林市",109.73,38.28,4],
  ["6109","安康市",109.02,32.68,4],
  ["6110","商洛市",109.93,33.87,4],
  ["6201","兰州市",103.834,36.061,2],
  ["6202","嘉峪关市",98.27,39.8,4],
  ["6203","金昌市",102.18,38.5,4],
  ["6204","白银市",104.18,36.55,4],
  ["6205","天水市",105.72,34.58,3],
  ["6206","武威市",102.63,37.93,4],
  ["6207","张掖市",100.45,38.925,3],
  ["6208","平凉市",106.67,35.55,4],
  ["6209","酒泉市",98.52,39.75,4],
  ["6210","庆阳市",107.63,35.73,4],
  ["6211","定西市",104.62,35.58,4],
  ["6212","陇南市",104.92,33.4,4],
  ["6301","西宁市",101.778,36.617,3],
  ["6302","海东市",102.12,36.5,4],
  ["6401","银川市",106.231,38.486,2],
  ["6402","石嘴山市",106.38,39.02,4],
  ["6403","吴忠市",106.2,37.98,4],
  ["6404","固原市",106.28,36.0,4],
  ["6405","中卫市",105.18,37.52,4],
  ["6501","乌鲁木齐市",87.617,43.825,2],
  ["6502","克拉玛依市",84.87,45.6,3],
  ["6504","吐鲁番市",89.17,42.95,4],
  ["6505","哈密市",93.52,42.83,3],
];

// Additional modern places already included in the atlas.
const otherCityRows = [
  ["大理","云南省",100.267,25.607,1],
  ["敦煌","甘肃省",94.662,40.142,2],
  ["玉树","青海省",97.02,33.0,4],
  ["阿克苏","新疆维吾尔自治区",80.27,41.17,4],
  ["阿勒泰","新疆维吾尔自治区",88.13,47.85,4],
  ["昌吉","新疆维吾尔自治区",87.3,44.02,4],
  ["和田","新疆维吾尔自治区",79.92,37.12,4],
  ["喀什","新疆维吾尔自治区",75.99,39.47,2],
  ["塔城","新疆维吾尔自治区",82.98,46.75,4],
  ["香港","香港特别行政区",114.169,22.319,3],
  ["澳门","澳门特别行政区",113.544,22.2,3],
  ["台北","台湾",121.565,25.033,2],
  ["台中","台湾",120.67,24.15,3],
  ["台南","台湾",120.32,23.32,3],
  ["嘉义","台湾",120.43,23.48,4],
  ["基隆","台湾",121.73,25.13,4],
  ["桃园","台湾",121.3,24.97,4],
  ["高雄","台湾",120.37,22.63,3],
];

const cities = [
  ...prefectureCityRows.map(([code, fullName, lon, lat, priority]) => ({
    code, name: fullName.slice(0,-1), fullName, province: modernCityProvinces[code.slice(0,2)], lon, lat, priority,
  })),
  ...otherCityRows.map(([name, province, lon, lat, priority]) => ({name, fullName: name, province, lon, lat, priority})),
].sort((a,b) => a.priority - b.priority);
// city-control-early.js
'use strict';

// These are point records for the city, not changes to the surrounding polygon.
// Inclusive years. The chart follows end-of-year control, not the lifetime of
// the official title. Keep contested dates and gaps visible in the notes.
const earlyCityControlPeriods = (() => {
  const xian = page => 'https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xas_16198/201405/P020240923625160882829.pdf#page=' + page;
  const liyuan = 'https://www.gsjn.gov.cn/zjjn/cjmr/art/2022/art_f54451b9681e41da95a044f52708f59a.html';
  const luoyang = page => 'https://oss.ly.gov.cn/upload-file/files/20241218/4bf4f3e74241441c9b6f9dc5f46ace8f.pdf#page=' + page;
  const xiangyang = 'https://ygx.sxu.edu.cn/db/%E5%AD%A6%E4%BD%8D/Y1701758.pdf#page=40';
  const dunhuang = 'https://dhxyjs.lzu.edu.cn/userfiles/files/20201013/6373821875243926724055362.pdf#page=9';
  const fuzhou = 'https://www.fuzhou.gov.cn/zgfzzt/zjrc/mdfc/mdrj/201501/t20150104_129520.htm';
  return new Map([
    ['北京', [
      [-226,-226,'秦','秦军攻破燕都蓟，燕王退往辽东。燕国此后仍存续数年。',
        'https://wwj.beijing.gov.cn/bjww/resource/cms/article/bjww_362762/10872052/2020101016413536793.pdf#page=44'],
    ]],
    ['太原', [
      [-247,-247,'秦','秦置太原郡，治晋阳。此年按郡治归属标注，晋阳反秦的具体时间待考。',
        'https://tgaz.fudan.edu.cn/tgaz/placename/hvd_95168'],
      [-246,-229,'秦','秦王政元年（前246年），秦军平定晋阳。赵国其后仍存，晋阳已归秦。',
        'https://chiculture.org.hk/sites/mainsite/files/2021-04/0105_qinshihuang_yuanwen_cn.pdf#page=65'],
    ]],
    ['西安', [
      [384,384,'前秦','慕容冲进占长安附近的阿城，长安城仍由前秦控制。',xian(67)],
      [385,385,'西燕（慕容冲）','苻坚离开长安，西燕慕容冲率军攻入城内。',xian(67)],
      [386,386,'后秦','姚苌取得长安，在此称帝，改长安为常安。',
        'https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsz/szdylpdf/201404/P020240923616206405975.pdf#page=94'],
      [614,616,'隋','大兴城仍为隋都，李渊至617年才起兵入城。',liyuan],
      [617,617,'隋（李渊掌权）','李渊攻入大兴城，立杨侑为隋恭帝，自己以唐王身份掌权。',liyuan],
      [618,618,'唐','李渊在长安称帝，建立唐朝。',liyuan],
      [880,880,'唐','黄巢军攻入长安在广明元年十二月，换算为公元881年1月。',
        'https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/wns_16202/201405/P020240923622131799669.pdf#page=23'],
      [881,882,'大齐（黄巢）','黄巢在长安建立大齐。881年唐军一度入城，黄巢军随后夺回长安。',xian(84)],
      [883,884,'唐','中和三年（883年）黄巢退出长安，唐军收复城池。',xian(84)],
    ]],
    ['广州', [
      [-207,-205,'南海郡（赵佗）','赵佗接掌南海郡，闭关自守。接任年份有异说，此处取前207年。',
        'https://www.heyuan.gov.cn/bmjy/hysdfzbgs/tzgg/content/post_370070.html'],
      [-204,-203,'南越','南越建国年代采用广州市的前204年说，定都番禺。',
        'https://ghzyj.gz.gov.cn/sjb/zw/zcfg/content/post_10604962.html'],
    ]],
    ['襄阳', [
      [378,378,'东晋','前秦围攻襄阳，至次年才攻下城池。',xiangyang],
      [379,383,'前秦','379年前秦攻陷襄阳，东晋守将朱序被俘。',xiangyang],
      [384,384,'东晋','淝水之战后，东晋于384年收复襄阳。',xiangyang],
    ]],
    ['洛阳', [
      [-255,-250,'秦','周赧王去世后，王城归秦。东周君另据巩，至前249年为秦所灭。',
        'https://www.nlc.cn/upload/attachments/2023-12-01/ae70fd1c.pdf#page=57'],
      [618,618,'隋（杨侗）','隋臣在洛阳拥立杨侗，王世充掌握军权。',luoyang(130)],
      [619,620,'郑（王世充）','619年王世充废杨侗，在洛阳称帝，国号郑。',luoyang(131)],
      [621,621,'唐','王世充向李世民投降，洛阳归唐。',luoyang(132)],
      [755,755,'唐','安禄山在范阳起兵。天宝十四载十二月洛阳失守，换算为公元756年初。',
        'https://daj.wuxi.gov.cn/doc/2016/02/01/2425460.shtml'],
      [756,756,'大燕（安禄山）','安禄山攻入洛阳后，在此称帝，国号大燕。',luoyang(161)],
      [757,758,'唐','757年安庆绪北撤，郭子仪等收复洛阳。',luoyang(162)],
      [759,760,'大燕（史思明）','759年唐军退守河阳，史思明占领洛阳。',luoyang(163)],
      [761,761,'大燕（史朝义）','史朝义杀史思明，在洛阳即位。',luoyang(164)],
      [762,762,'唐','唐军与回纥军击败史朝义，收复东都洛阳。',luoyang(164)],
      [880,880,'黄巢军','黄巢军攻下东都，留守刘允章迎黄巢入城。',luoyang(170)],
      [881,883,'洛阳归属待考','黄巢西进后，尚缺逐年确认洛阳城内控制者的依据。',luoyang(170)],
      [884,884,'唐（李罕之）','诸葛爽上表以李罕之为河南尹、东都留守。',
        'https://zh.wikisource.org/wiki/舊五代史/卷15'],
      [885,886,'河洛诸军争夺','孙儒一度攻占洛阳，李罕之、刘经等先后争夺，年末控制者待考。',luoyang(170)],
      [887,887,'河南尹（张全义）','张全义占据洛阳，李克用上表请任他为河南尹。',luoyang(171)],
      [888,903,'佑国军（张全义）','888年唐廷在河南府设佑国军，由张全义任节度使。',
        'https://sites.lynu.edu.cn/hlwh/info/1026/1579.htm'],
      [904,906,'唐（朱温掌权）','904年朱温迫唐昭宗迁都洛阳。唐朝廷在此，实权在朱温手中。',luoyang(172)],
    ]],
    ['宝鸡', [
      [907,923,'岐（李茂贞）','李茂贞在凤翔开岐王府，沿用唐天祐年号。凤翔一带按当地记录标注，未据此推算岐地边界。',
        'https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/bjs_16199/201405/P020240923615293975588.pdf#page=54'],
    ]],
    ['敦煌', [
      [764,785,'唐','唐军民据守沙州。沙州陷落时间有异说，此处取786年。',dunhuang],
      [786,847,'吐蕃','沙州归吐蕃的时间有异说，此处取贞元二年（786年）。',dunhuang],
    ]],
    ['福州', [
      [909,924,'闽（王审知）','王审知受封闽王，地图简称“闽”。受封年份采用909年说。',fuzhou],
      [925,925,'闽','王审知于该年末去世，王延翰继掌军府。',fuzhou],
    ]],
    ['大同', [
      [1122,1124,'金','1122年金军取得辽西京大同府。宋朝预置云中府路，未据有大同。',
        'https://www.dt.gov.cn/dtszf/sqgllssy/202510/fdd071b890bb464c841cd2fb5449fe13.shtml'],
    ]],
  ]);
})();

function earlyControlAt(name,year) {
  const match = earlyCityControlPeriods.get(name)?.find(([from,to]) => year >= from && year <= to);
  if (!match) return null;
  const [,,title,note,source] = match;
  return {title,source,note};
}
// city-control-late.js
'use strict';

// 有独立纪年的城区控制记录，起止年均含在内。以年末为准，城内短暂易手写入说明。
// 记录只覆盖对应的现代城区参考点，不将一座城的更替年份套用到整个图幅。
const lateCitySources = {
  liaoyangJin: 'https://www.shidianguji.com/book/NA02037/chapter/1m536upwmkv0q',
  shangqiuJin: 'https://zh.wikisource.org/zh-hans/建炎以來繫年要錄_(四庫全書本)/卷028',
  shangqiuQi: 'https://zh.wikisource.org/zh-hans/宋史/卷475',
  shangqiuSong: 'https://zh.wikisource.org/zh-hans/宋史/卷029',
  quanzhouYuan: 'https://www.quanzhou.gov.cn/zfb/zjqz/jzyg/200808/t20080827_91181.htm',
  hangzhouYuan: 'https://www.shidianguji.com/book/NGJ89241199901360921981/chapter/1lwjdntjrshte',
  hangzhouWu: 'https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3095/site/attach/0/665d931f281b43779cf9124f5bf3ac8e.pdf#page=82',
  suzhouYuan: 'https://www.sipac.gov.cn/szdaglzx/yqfzrwls/202102/5730622c995f4724ac8066c601f8a72c.shtml',
  zhangYuan: 'https://dfz.nanjing.gov.cn/ztzl/njdqs/njszbnk/201411/P020181020769961626281.pdf#page=16',
  zhangWu: 'https://dfzb.suzhou.gov.cn/dfzb/gzdt/201111/de5fc7137a284cb78b27a08d71bf85bb.shtml',
  capitalYuan: 'https://dfz.nanjing.gov.cn/ztzl/njdqs/njszbnk/201411/P020181020769961626281.pdf#page=15',
  fuzhouMing: 'https://www.fuzhou.gov.cn/zgfzzt/zjrc/qhyg/202509/t20250925_5083026.htm',
  fuzhouQing: 'https://data.fjdsfzw.org.cn/upload/Annals/2011/%E4%B8%89%E6%98%8E%E5%B8%82%E5%BF%97/epub/ops/19.htm',
  guangzhouQing: 'https://www.gzjjjc.gov.cn/ljgzw/ljjy/qlkm/content/post_148378.html',
  guangzhouMing: 'https://szzy.7lue.cn/read/95097aa97c11b8afe16b2ba505ec7584/28f7c4c20153f8828ace9ee2018233f7.md',
  guangzhou1650: 'https://toaj.stpi.niar.org.tw/index/journal/volume/article/4b1141f9941790a101942b347a9c07fc',
  shangZhixin: 'https://www.jclshk.org/LLM/LLM41/5.%20%28p.41-57%29.pdf#page=13',
  nanjingTaiping: 'https://dfz.nanjing.gov.cn/gzdt/202501/t20250108_5050523.html',
  suzhouTaiping: 'https://www.sipac.gov.cn/szdaglzx/yqfzxtzz/202102/590028a1f2b741c6a050f2ac35d9d7f3.shtml',
  hangzhouTaiping: 'https://rwxy.hznu.edu.cn/upload/resources/file/2026/01/06/7922200.pdf#page=7',
  anqingTaiping: 'https://aqdzb.aqnews.com.cn/epaper/read.do?eid=1053&idate=2_2019-03-30_A15&iid=128&m=i&sid=6567',
  anqingQing: 'https://aqdzb.aqnews.com.cn/epaper/xml/aqrb/20231030/RB2023103003.pdf#page=1',
  dihuaTuo: 'https://www.xjtc.gov.cn/upload/history/main/_local/7/a8/0d/169cb274c4da2257ec2c8561535_e4510130_eb5013.pdf#page=65',
  dihuaQing: 'https://www.yueyang.gov.cn/yyskl/uploadfiles/202003/20200331171500925.pdf#page=99',
};

const lateCityControlPeriods = new Map([
  ['辽阳', [
    [1115,1115,'辽','liaoyangJin','金已立国，东京辽阳府仍属辽。'],
    [1116,1116,'金','liaoyangJin','高永昌一度占据东京辽阳府，金军于 1116 年攻取此地。'],
  ]],
  ['商丘', [
    [1127,1128,'南宋','shangqiuJin','宋高宗于 1127 年在南京应天府即位，朝廷南迁后此地仍由宋军守卫。'],
    [1129,1129,'金','shangqiuJin','建炎三年，金军攻下南京应天府，即今河南商丘。'],
    [1130,1136,'齐（刘豫）','shangqiuQi','金于 1130 年扶立刘豫，刘豫将宋南京改为归德府。'],
    [1137,1138,'金','shangqiuQi','金于 1137 年废刘豫，收回归德府。'],
    [1139,1139,'南宋','shangqiuSong','宋金议和后，南宋接收南京，任命路允迪为南京留守。'],
    [1140,1140,'金','shangqiuSong','金军再次攻取南京，留守路允迪降金。'],
  ]],
  ['泉州', [
    [1277,1277,'元','quanzhouYuan','元于 1277 年在泉州设置行宣慰司。'],
    [1278,1278,'元','quanzhouYuan','元于 1278 年升泉州为泉州路总管府。'],
  ]],
  ['杭州', [
    [1351,1357,'元','hangzhouYuan','1356 年张士诚部一度攻入杭州，元军当年收复。'],
    [1358,1362,'张士诚（奉元）','hangzhouYuan','1358 年杨完者死后，张士诚军据杭州，当时仍奉元朝正朔。'],
    [1363,1365,'吴（张士诚）','zhangWu','张士诚于 1363 年自称吴王，控制杭州。'],
    [1366,1367,'吴（朱元璋）','hangzhouWu','朱元璋军于 1366 年攻下杭州，改杭州路为杭州府。'],
    [1860,1860,'清','hangzhouTaiping','太平军一度攻入杭州，随后撤出，年末仍由清廷控制。'],
    [1861,1863,'太平天国','hangzhouTaiping','太平军于 1861 年末再次攻占杭州。'],
    [1864,1864,'清','hangzhouTaiping','清军于 1864 年收复杭州。'],
  ]],
  ['苏州', [
    [1351,1355,'元','suzhouYuan','当时为元代平江路，张士诚尚未占领此城。'],
    [1356,1356,'周（张士诚）','suzhouYuan','张士诚于 1356 年占领平江。'],
    [1357,1362,'张士诚（奉元）','zhangYuan','1357 年张士诚降元，仍掌握平江。'],
    [1363,1366,'吴（张士诚）','zhangWu','1363 年张士诚在苏州自称吴王。'],
    [1367,1367,'吴（朱元璋）','suzhouYuan','1367 年朱元璋军攻克平江，张士诚败亡。'],
    [1860,1862,'太平天国','suzhouTaiping','1860 年太平军攻克苏州，设苏福省。'],
    [1863,1863,'清','suzhouTaiping','清军于 1863 年攻下苏州。'],
  ]],
  ['南京', [
    [1351,1355,'元','capitalYuan','当时为元代集庆路，朱元璋尚未入城。'],
    [1356,1363,'朱元璋（应天）','capitalYuan','1356 年朱元璋攻克集庆，改为应天府。'],
    [1364,1367,'吴（朱元璋）','capitalYuan','朱元璋于 1364 年称吴王，1368 年建立明朝。'],
    [1851,1852,'清','nanjingTaiping','太平军尚未占领江宁府。'],
    [1853,1863,'太平天国','nanjingTaiping','1853 年太平军攻克江宁，定都于此，改称天京。'],
    [1864,1864,'清','nanjingTaiping','1864 年清军攻陷天京。'],
  ]],
  ['福州', [
    [1645,1645,'南明','fuzhouMing','1645 年隆武帝在此即位，升福州为天兴府，号福京。'],
    [1646,1646,'清','fuzhouMing','1646 年清军入福州，复称福州府。'],
    [1673,1673,'清','fuzhouQing','耿精忠此时尚未起兵反清。'],
    [1674,1675,'耿精忠','fuzhouQing','1674 年耿精忠据福建起兵反清。'],
    [1676,1680,'清','fuzhouQing','耿精忠于 1676 年降清。'],
  ]],
  ['广州', [
    [1647,1647,'清','guangzhouQing','清军攻入广州，南明绍武政权覆亡。'],
    [1648,1649,'南明','guangzhouMing','李成栋于 1648 年在广东反清归明，奉永历年号。'],
    [1650,1660,'清','guangzhou1650','1650 年清军再次攻占广州。'],
    [1673,1675,'清','shangZhixin','三藩之乱已起，广州尚由清廷的平南藩驻守。'],
    [1676,1676,'尚之信','shangZhixin','1676 年尚之信在广州响应吴三桂，起兵反清。'],
    [1677,1680,'清','shangZhixin','尚之信于 1677 年归顺清廷。'],
  ]],
  ['安庆', [
    [1851,1852,'清','anqingTaiping','太平军尚未占领安庆城。'],
    [1853,1860,'太平天国','anqingTaiping','1853 年太平军占领安庆，1860 年城池被围，尚未失守。'],
    [1861,1861,'清','anqingQing','1861 年 9 月湘军攻陷安庆。'],
  ]],
  ['乌鲁木齐', [
    [1864,1869,'妥明部','dihuaTuo','1864 年起，妥明部控制迪化一带。'],
    [1870,1875,'阿古柏（哲德沙尔）','dihuaTuo','1870 年阿古柏部进入乌鲁木齐，图示为其势力范围。'],
    [1876,1880,'清','dihuaQing','1876 年清军收复迪化。'],
  ]],
]);

function lateControlAt(name, year) {
  const period = lateCityControlPeriods.get(name)?.find(([from,to]) => from <= year && year <= to);
  if (!period) return null;
  const [,,title,key,note] = period;
  return {title,source:lateCitySources[key],note};
}
// heritage-menu.js
'use strict';

// Manifest regenerated by node scripts/build-heritage.cjs.
const heritagePacks = [{"name":"古遗址","file":"heritage-packs/0.a2d99bc7c34eae24.json","count":1199},{"name":"古墓葬","file":"heritage-packs/1.c71f030bd68e0332.json","count":425},{"name":"古建筑","file":"heritage-packs/2.5c3ac46deae10f83.json","count":2149},{"name":"石窟寺及石刻","file":"heritage-packs/3.4010fd526c7a079c.json","count":325},{"name":"近现代史迹及建筑","file":"heritage-packs/4.5f4891b28e0a4913.json","count":975},{"name":"其他","file":"heritage-packs/5.2a46a1e8568d5bb9.json","count":35}];

function decodeHeritagePack(pack, category) {
  if (pack?.category !== category || pack.rows.length !== heritagePacks[category].count ||
      pack.provinces.length !== 31 || !Array.isArray(pack.photos) ||
      !Number.isInteger(pack.pageSize) || pack.pageSize < 1 ||
      !Array.isArray(pack.details) || pack.details.length !== Math.ceil(pack.rows.length / pack.pageSize) ||
      pack.details.some(file => !/^heritage-details\/\d+-\d+\.[a-f0-9]{16}\.json$/.test(file))) throw new Error('Invalid heritage category');
  const sites = pack.rows.map(([nationalId,unit,province,area,era,from,lon,lat,source,regional,detail],index) => {
    const provinceName = pack.provinces[province][0];
    const location = area && !area.startsWith(provinceName) ? provinceName + ' · ' + area : area || provinceName;
    if (source && !/^Q\d+$|^https:\/\//.test(source)) throw new Error('Invalid location source');
    return {
      id:nationalId, nationalId, name:unit, unit, category, province, area, location, era, from, lon, lat,
      album:pack.albums?.[nationalId],
      profileFile:pack.details[Math.floor(index/pack.pageSize)],
      coordinateSource: source?.startsWith('Q') ? 'https://www.wikidata.org/wiki/' + source : source,
      regionalSource: Boolean(regional), events:[], sources:[], ...detail,
      search: [unit,detail?.name,provinceName,area,era,nationalId].filter(Boolean).join(' ').normalize('NFKC').toLowerCase(),
    };
  });
  const photos = pack.photos.slice();
  if (pack.covers) {
    if (pack.covers.length !== sites.length) throw new Error('Invalid heritage photo index');
    pack.covers.forEach((cover,index) => {
      if (!cover) return;
      const [page,author,license,caption = null,link] = cover;
      photos.push([sites[index].id,page,caption,author,license,link]);
    });
  }
  return {sites, provinces:pack.provinces, photos};
}

// Pack URLs include their content hash. Reuse unchanged packs on repeat visits,
// but bypass a cached invalid response when the user explicitly retries.
const heritageDownloads = new Map();
const retryHeritageDownload = new Set();
function loadHeritageCategory(category) {
  if (!heritageDownloads.has(category)) {
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const cache = retryHeritageDownload.delete(category) ? 'reload' : 'force-cache';
    // Cover both the request and the response body, including browsers without AbortSignal.timeout.
    let timer;
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(() => {
        reject(new Error('Heritage catalogue timed out'));
        controller?.abort();
      }, 12000);
    });
    const request = fetch(heritagePacks[category].file,{signal:controller?.signal,cache})
      .then(response => {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      });
    const pending = Promise.race([request,timeout])
      .then(data => decodeHeritagePack(data,category))
      .finally(() => clearTimeout(timer))
      .catch(error => {
        heritageDownloads.delete(category);
        retryHeritageDownload.add(category);
        throw error;
      });
    heritageDownloads.set(category,pending);
  }
  return heritageDownloads.get(category);
}

const pinColors = ['#855721','#694261','#21645d','#36588b','#8f4033','#4f5e60'];

function createHeritageMenu(getCategory,setCategory) {
  const heritageCategories = heritagePacks.map(pack => pack.name);
  const categoryControl = $('heritage-layer-control');
  const categoryMenu = $('heritage-category-menu');
  const categoryOptions = [...heritageCategories,'全选','关闭国保文物'].map((name,index) => {
    const category = index < heritageCategories.length ? index : index === heritageCategories.length ? 'all' : null;
    const option = create('button','heritage-category-option');
    option.type = 'button';
    option.tabIndex = -1;
    option.setAttribute('role',typeof category === 'number' ? 'menuitemcheckbox' : 'menuitem');
    if (typeof category === 'number') option.setAttribute('aria-checked','false');
    option.setAttribute('data-heritage-category',String(category ?? ''));
    const swatch = create('span','heritage-category-swatch');
    swatch.setAttribute('aria-hidden','true');
    swatch.style.backgroundColor = pinColors[index] ?? 'transparent';
    option.append(swatch,create('span','',name));
    option.addEventListener('click', () => {
      setCategory(category);
      if (category === null) closeCategoryMenu(true);
    });
    categoryMenu.append(option);
    return option;
  });

  function focusCategoryOption(option) {
    option.focus({preventScroll:true});
    if (option.offsetTop < categoryMenu.scrollTop) categoryMenu.scrollTop = option.offsetTop;
    const bottom = option.offsetTop + option.offsetHeight;
    if (bottom > categoryMenu.scrollTop + categoryMenu.clientHeight) categoryMenu.scrollTop = bottom - categoryMenu.clientHeight;
  }

  function openCategoryMenu(option = categoryOptions[getCategory() ?? 0]) {
    const edge = 8;
    const gap = 7;
    const {clientWidth,clientHeight} = document.documentElement;
    const anchor = categoryControl.getBoundingClientRect();
    categoryMenu.style.maxHeight = '';
    categoryMenu.hidden = false;
    categoryMenu.scrollTop = 0;
    const {width,height} = categoryMenu.getBoundingClientRect();
    const viewportLimit = Math.max(0,clientHeight - 2 * edge);
    let left = anchor.left - width - gap;
    let maxHeight = viewportLimit;
    let top = anchor.bottom - height;
    if (narrowLayout.matches || left < edge) {
      left = clamp(anchor.right - width,edge,Math.max(edge,clientWidth - width - edge));
      const above = anchor.top - gap - edge;
      const below = clientHeight - anchor.bottom - gap - edge;
      const opensAbove = height <= above || above >= below;
      maxHeight = clamp(opensAbove ? above : below,0,viewportLimit);
      top = opensAbove ? anchor.top - gap - Math.min(height,maxHeight) : anchor.bottom + gap;
    }
    top = clamp(top,edge,Math.max(edge,clientHeight - Math.min(height,maxHeight) - edge));
    categoryMenu.style.left = left + 'px';
    categoryMenu.style.top = top + 'px';
    categoryMenu.style.maxHeight = maxHeight + 'px';
    categoryControl.setAttribute('aria-expanded','true');
    hideTooltip();
    focusCategoryOption(option);
  }

  function closeCategoryMenu(restoreFocus = false) {
    if (categoryMenu.hidden) return;
    categoryMenu.hidden = true;
    categoryControl.setAttribute('aria-expanded','false');
    if (restoreFocus) categoryControl.focus({preventScroll:true});
  }

  function openMenu(key) {
    if (key === 'ArrowDown') openCategoryMenu(categoryOptions[0]);
    else if (key === 'ArrowUp') openCategoryMenu(categoryOptions.at(-1));
    else openCategoryMenu();
  }

  categoryControl.addEventListener('click', () => {
    if (categoryMenu.hidden) openMenu();
    else closeCategoryMenu(true);
  });
  categoryControl.addEventListener('keydown', event => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    openMenu(event.key);
  });
  categoryMenu.addEventListener('keydown', event => {
    const length = categoryOptions.length;
    const index = categoryOptions.indexOf(document.activeElement);
    let next;
    switch (event.key) {
      case 'ArrowDown': next = (index+1) % length; break;
      case 'ArrowUp': next = (index+length-1) % length; break;
      case 'Home': next = 0; break;
      case 'End': next = length-1; break;
      case 'Escape': event.preventDefault(); closeCategoryMenu(true); return;
      case 'Tab': closeCategoryMenu(true); return;
      default: return;
    }
    event.preventDefault();
    focusCategoryOption(categoryOptions[next]);
  });
  document.addEventListener('pointerdown', event => {
    if (!categoryMenu.contains(event.target) && !categoryControl.contains(event.target)) closeCategoryMenu();
  });
  window.addEventListener('scroll', () => closeCategoryMenu(), {passive:true});
  window.addEventListener('resize', () => closeCategoryMenu());
  return {categoryOptions,openMenu};
}
// heritage.js
'use strict';

function createHeritageLayer(load = loadHeritageCategory,menu) {
  const heritageCategories = heritagePacks.map(pack => pack.name);
  let heritageProvinces;
  let requestId = 0;
  let loading = false;

  const categoryControl = $('heritage-layer-control');
  const categoryLabel = $('heritage-category-label');
  const ticks = $('heritage-ticks');
  const eventList = $('heritage-events');
  const nearby = $('heritage-nearby');
  const search = $('heritage-search');
  const province = $('heritage-province');
  const photoFilter = $('heritage-photo-filter');
  const photosBySite = new Map();
  const list = $('heritage-list');
  const pageSize = 12;
  const compactCategoryLabels = {'石窟寺及石刻':'石窟石刻','近现代史迹及建筑':'近现代'};
  const sourceLink = (label, url) => {
    const link = create('a', '', label);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  };
  const dateOf = event => event.until ?? event.year;
  const dateLabel = event => event.until ? event.year + '–' + event.until + '年' : shortYear(event.year);
  const latestAt = (site, year) => {
    let latest;
    for (const event of site.events) {
      if (dateOf(event) > year) break;
      latest = event;
    }
    return latest;
  };
  let catalogue;
  // The catalogue is readable even with its markers switched off.
  let activeCategories = [], catalogueYear, failures = [];
  const packs = new Map();
  let onMap = false;
  const panel = $('heritage-panel');
  const chooser = $('m-catalogue-category');
  const mapSwitch = $('m-catalogue-map');
  let selected = null;
  let introRequest = 0;
  let matched = [];
  let active = [];
  let drawn = [];
  let exact = [];
  let regionCounts = [];
  let regionScope;
  let listOrigin;
  let page = 0;
  let onlyWithPhotos = false;
  let photoIndex = 0;
  let photos = [];

  function addOptions(select, labels) {
    labels.forEach((label,index) => {
      const option = create('option','',label);
      option.value = String(index);
      select.append(option);
    });
  }

  const browse = $('heritage-browse');
  const count = $('heritage-count');
  const mode = create('div','heritage-mode');
  const allButton = create('button','','全部名录');
  const currentButton = create('button','','当年可见');
  const priority = create('p','heritage-priority');
  const note = create('div','heritage-notice');
  const jump = create('button','heritage-secondary');
  const retry = create('button','heritage-secondary','重新加载');
  const peek = create('button','heritage-peek');
  const peekStatus = create('span');
  peek.append(peekStatus,'查看名录 ›');
  mode.setAttribute('role','group');
  mode.setAttribute('aria-label','名录范围');
  for (const button of [allButton,currentButton,retry,jump,peek]) button.type = 'button';
  allButton.id = 'heritage-all';
  currentButton.id = 'heritage-current';
  jump.id = 'heritage-jump';
  retry.id = 'heritage-retry';
  peek.id = 'heritage-peek';
  retry.hidden = jump.hidden = peek.hidden = note.hidden = priority.hidden = true;
  mode.append(allButton,currentButton);
  browse.prepend(mode,note,priority);
  count.after(retry);
  $('heritage-status').after(jump);
  // Cached documents from before the shared action row only have #map.
  ($('map-prompts') || $('map')).append(peek);
  let currentOnly = false;
  let localCount = 0;
  let jumpYear;
  let savedRestore;
  let visible = new Set();
  let listChanged = true;
  function chooseScope(onlyCurrent) {
    if (regionScope && onlyCurrent && narrowLayout.matches) return;
    currentOnly = onlyCurrent;
    regionScope = undefined;
    refreshMatches();
  }
  allButton.addEventListener('click', () => chooseScope(false));
  currentButton.addEventListener('click', () => chooseScope(true));
  retry.addEventListener('click', () => setCategory(activeCategories,savedRestore,undefined,onMap));
  peek.addEventListener('click', () => {
    $('heritage-panel').scrollIntoView({block:'start'});
    $('heritage-heading').tabIndex = -1;
    $('heritage-heading').focus({preventScroll:true});
  });
  function jumpToMap(year) {
    jumpTo(year);
    if (narrowLayout.matches) $('map').scrollIntoView({block:'start'});
  }
  jump.addEventListener('click', () => jumpToMap(jumpYear));
  function availableAt(site, year) {
    if (!site.events.length) return site.from !== null && site.from <= year;
    const event = latestAt(site,year);
    return Boolean(event && event.type !== '毁失');
  }
  function nextVisibleYear(site) {
    if (!site.events.length) return site.from;
    const next = site.events.find(event => dateOf(event) > state.year && event.type !== '毁失');
    return next ? dateOf(next) : null;
  }
  // Match only unambiguous administrative area text in the correct province.
  // A site name or a nearby point alone does not establish city membership.
  function localSite(site) {
    const city = state.selectedCity;
    if (!city || city.province !== heritageProvinces[site.province][0]) return false;
    if (city.province === city.fullName) return true;
    const name = city.fullName.endsWith('市') ? city.fullName : city.fullName + '市';
    return site.area.split(/[、，,]/).some(part => {
      const area = part.replace(/[\s·]/g,'');
      return area.startsWith(name) || area.startsWith(city.province + name);
    });
  }
  function updateCity() {
    if (!catalogue || !activeCategories.length) return;
    refreshMatches();
  }
  function renderNotice() {
    note.hidden = Boolean(active.length || !matched.length || regionScope);
    if (note.hidden) return;
    const text = create('span','','本年暂无可标注文物');
    // A few modern monuments are much older buildings. When browsing
    // the category, offer the latest map rather than the first medieval exception.
    const modernOverview = activeCategories.length === 1 && activeCategories[0] === 4 && !search.value.trim() &&
      matched.some(site => availableAt(site,MAX_YEAR));
    const future = modernOverview ? MAX_YEAR : matched.reduce((min,site) => {
      const y = nextVisibleYear(site);
      return y > state.year && y <= MAX_YEAR ? Math.min(min,y) : min;
    },Infinity);
    note.replaceChildren(text);
    if (future !== Infinity) {
      const go = create('button','','查看 ' + shortYear(future) + ' →');
      go.type = 'button';
      go.addEventListener('click', () => jumpToMap(future));
      note.append(go);
    } else if (currentOnly) {
      const show = create('button','','查看全部名录');
      show.type = 'button';
      show.addEventListener('click', () => chooseScope(false));
      note.append(show);
    }
  }
  function updatePeek() {
    peek.hidden = !onMap || !!selected;
    if (peek.hidden) return;
    let msg = active.length ? '当年可见 ' + active.length.toLocaleString('zh-CN') + ' 条' :
      matched.length ? '本年暂无标注' : '无匹配结果';
    if (loading) msg = '加载中…';
    if (!retry.hidden) msg = catalogue ? '部分未加载' : '未能加载';
    peekStatus.textContent = msg + ' · ';
    peek.setAttribute('aria-label',msg + '，查看名录');
  }

  function renderResults() {
    const scoped = Boolean(regionScope || currentOnly);
    const results = regionScope ? active.filter(site => !site.coordinateSource) : currentOnly ? active : matched;
    allButton.setAttribute('aria-pressed',String(!scoped));
    currentButton.setAttribute('aria-pressed',String(scoped));
    allButton.textContent = '全部名录 ' + matched.length.toLocaleString('zh-CN');
    currentButton.textContent = regionScope && narrowLayout.matches
      ? '地区索引 ' + results.length.toLocaleString('zh-CN')
      : '当年可见 ' + active.length.toLocaleString('zh-CN');
    const locals = scoped ? active.filter(localSite).length : localCount;
    priority.hidden = !locals || !!regionScope;
    if (!priority.hidden) priority.textContent = '优先显示' + state.selectedCity.fullName + '的 ' + locals + ' 条记录';
    renderNotice();
    const totalPages = Math.ceil(results.length / pageSize);
    page = Math.min(page, Math.max(0,totalPages - 1));
    const entries = results.slice(page * pageSize, (page + 1) * pageSize);
    $('heritage-results').textContent = results.length
      ? '找到 ' + results.length.toLocaleString('zh-CN') + ' 条'
      : currentOnly && matched.length ? '本年可见 0 条' : onlyWithPhotos ? '没有符合条件的配图项目' : '没有匹配的国保项目';
    list.replaceChildren(...entries.map((site,index) => {
      const row = create('li');
      const button = create('button','heritage-result',site.name);
      button.type = 'button';
      const yearNote = !scoped && !visible.has(site) ? ' · 当年未标注' : '';
      button.append(create('small','',heritageProvinces[site.province][0] + ' · ' + site.era + (activeCategories.length > 1 ? ' · ' + heritageCategories[site.category] : '') + yearNote));
      button.addEventListener('click', () => {
        listOrigin={site,index,top:$('atlas-panel').scrollTop};
        select(site,true);
      });
      row.append(button);
      return row;
    }));
    $('heritage-pages').hidden = totalPages <= 1;
    $('heritage-page-number').textContent = (page + 1) + ' / ' + totalPages;
    $('heritage-prev').disabled = page === 0;
    $('heritage-next').disabled = page + 1 >= totalPages;
    $('heritage-clear-region').hidden = !regionScope;
    if (regionScope) {
      const names = [...regionScope].map(index => heritageProvinces[index][0]);
      $('heritage-clear-region').textContent = shortYear(state.year) + ' · ' + names.join('、') + ' ×';
    }
  }

  function refreshMatches() {
    if (!catalogue) return;
    const words = search.value.normalize('NFKC').trim().toLowerCase().split(/\s+/).filter(Boolean);
    matched = catalogue.filter(site =>
      (!onlyWithPhotos || photosBySite.has(site.id)) &&
      (province.value === '' || site.province === Number(province.value)) &&
      (!regionScope || regionScope.has(site.province)) &&
      words.every(word => site.search.includes(word))
    );
    localCount = 0;
    if (state.selectedCity && !regionScope) {
      const local = [], other = [];
      for (const site of matched) (localSite(site) ? local : other).push(site);
      localCount = local.length;
      matched = local.concat(other);
    }
    page = 0;
    listChanged = true;
    updateYear();
    hideTooltip();
    scheduleMap();
  }

  function updateYear() {
    if (!catalogue) return;
    catalogueYear = state.year;
    active = matched.filter(site => availableAt(site,state.year));
    if (active.length !== visible.size || active.some(site => !visible.has(site))) {
      visible = new Set(active);
      listChanged = true;
    }
    if (listChanged) {
      exact = active.filter(site => site.coordinateSource);
      const counts = new Map();
      for (const site of active) {
        if (!site.coordinateSource) counts.set(site.province,(counts.get(site.province) ?? 0)+1);
      }
      regionCounts = [...counts].sort((a,b) => b[1]-a[1]);
    }
    const pointCount = exact.length;
    $('heritage-count').textContent = shortYear(state.year) + ' · ' + pointCount + ' 处参考点位 · ' + (active.length - pointCount).toLocaleString('zh-CN') + ' 条地区记录' +
      (loading ? ' · 加载中…' : failures.length ? ' · ' + names(failures) + '加载失败' : '');
    drawn = [];
    nearby.hidden = true;
    updatePeek();
    if (regionScope || listChanged) {
      renderResults();
      listChanged = false;
    }
    if (!selected) return;
    const current = latestAt(selected, state.year);
    const next = selected.events.find(event => dateOf(event) > state.year);
    jumpYear = nextVisibleYear(selected);
    jump.hidden = visible.has(selected) || !(jumpYear > state.year && jumpYear <= MAX_YEAR);
    if (!jump.hidden) jump.textContent = '跳至 ' + shortYear(jumpYear) + ' · ' + (next?.type ?? '开始标注') + ' →';
    let status;
    if (current) {
      status = (current.type === '毁失' ? '旧建筑已毁。' : '最近记载：') + dateLabel(current) + '，' + current.description;
    } else if (next?.until && state.year >= next.year) {
      status = '处于推定的营建时段，地图从' + shortYear(next.until) + '起标注。';
    } else if (next) {
      status = '此时尚未到最早的营建记录。';
    } else {
      status = '名录年代为' + selected.era + '。';
      if (selected.from === null) status += '确切年代待考，可在名录中查看。';
      else if (state.year < selected.from) status += '图幅从' + shortYear(selected.from) + '起计入。';
    }
    $('heritage-status').textContent = shortYear(state.year) + ' · ' + status;
    Array.from(eventList.children).forEach((row,index) => {
      const event = selected.events[index];
      row.classList.toggle('future', dateOf(event) > state.year);
      row.classList.toggle('latest', event === current);
      if (dateOf(event) === state.year) row.setAttribute('aria-current','date');
      else row.removeAttribute('aria-current');
    });
  }

  const viewer = $('heritage-viewer');
  const thumbnails = $('heritage-thumbnails');
  const imageNote = create('span','heritage-image-note','暂未获得图片授权，');
  imageNote.hidden = true;
  const findImages = sourceLink('查找相关图片 ↗', '');
  findImages.className = 'heritage-image-search';
  findImages.hidden = true;
  $('heritage-photo').after(imageNote);
  imageNote.after(findImages);
  const photoImage = $('heritage-photo-image');
  const photoFallback = $('heritage-photo-fallback');
  photoImage.addEventListener('load', () => {
    photoImage.hidden = false;
    photoFallback.hidden = true;
  });
  photoImage.addEventListener('error', () => {
    photoImage.hidden = true;
    photoFallback.textContent = '图片暂时无法显示，可查看原图';
    photoFallback.hidden = false;
  });

  function renderPhoto() {
    const row = photos[photoIndex];
    if (!row) return;
    const [,file,description,author,license,link] = row;
    const caption = description || selected.unit;
    const webp = typeof file === 'number';
    const filename = encodeURIComponent(file);
    const original = link ?? (webp ? 'https://commons.wikimedia.org/?curid=' + file :
      'https://commons.wikimedia.org/wiki/File:' + filename);
    $('heritage-photo-caption').textContent = caption;
    $('heritage-photo-number').textContent = (photoIndex + 1) + ' / ' + photos.length;
    $('heritage-photo-nav').hidden = photos.length < 2;
    const credit = [sourceLink(author,original)];
    const cc = license.match(/^CC (BY(?:-SA)?) (\d\.\d)(?: ([a-z]{2}))?$/);
    const licenseUrl = cc ? 'https://creativecommons.org/licenses/' + cc[1].toLowerCase() + '/' + cc[2] + '/' + (cc[3] ? cc[3] + '/' : '') :
      license === 'CC0 1.0' ? 'https://creativecommons.org/publicdomain/zero/1.0/' : '';
    credit.push(licenseUrl ? sourceLink(license,licenseUrl) : create('span','',license));
    credit.push(sourceLink('查看原图', original));
    credit.push(create('span','','本站已缩放压缩'));
    $('heritage-photo-credit').replaceChildren(...credit);
    photoImage.hidden = true;
    photoFallback.textContent = '正在加载大图…';
    photoFallback.hidden = false;
    photoImage.alt = caption;
    photoImage.src = webp ? 'heritage-photos/full/' + filename + '.webp' : 'heritage-photos/' + filename;
  }

  function renderThumbnails(site) {
    photos = photosBySite.get(site.id) ?? [];
    $('heritage-photo').hidden = photos.length === 0;
    const caption = photos[0]?.[2] || '';
    // Identify related material before the user opens the full-size image.
    $('heritage-photo-label').textContent = caption.startsWith('相关人物') ? '相关人物' :
      /出土|遗址采集|标本/.test(caption) ? '出土文物' :
      /国保碑|文保碑|文保标志|保护标志|保护单位标志/.test(caption) ? '保护标志' :
      /历史照片|档案卡/.test(caption) ? '历史照片' : '图片';
    imageNote.hidden = photos.length > 0 || !site.album;
    findImages.hidden = photos.length > 0 && !site.album;
    if (!findImages.hidden) {
      const query = site.location.replaceAll(' · ',' ') + ' ' + site.unit + ' 文保';
      findImages.textContent = site.album ? '查看站外图文 ↗' : '查找相关图片 ↗';
      findImages.href = site.album ? 'https://www.iwenbo.fun/index.php/index/heritage/' + site.album + '.html' :
        'https://image.baidu.com/search/index?tn=baiduimage&word=' + encodeURIComponent(query);
    }
    thumbnails.replaceChildren(...photos.map(([,file,description], index) => {
      const caption = description || site.unit;
      const button = create('button','photo-thumb');
      button.type = 'button';
      button.setAttribute('aria-label', '查看图片：' + caption);
      button.setAttribute('aria-haspopup','dialog');
      button.title = caption;
      const img = create('img');
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', () => { button.textContent = '图片 ' + (index + 1); });
      img.src = 'heritage-photos/thumbs/' + encodeURIComponent(file) + '.webp';
      button.append(img);
      button.addEventListener('click', () => {
        photoIndex = index;
        renderPhoto();
        $('heritage-viewer-title').textContent = site.name + ' · 图片';
        button.focus({preventScroll:true});
        viewer.showModal();
      });
      return button;
    }));
  }

  function stepPhoto(step) {
    if (photos.length < 2) return;
    photoIndex = (photoIndex + step + photos.length) % photos.length;
    renderPhoto();
  }

  viewer.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    stepPhoto(event.key === 'ArrowLeft' ? -1 : 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) viewer.close();
  });

  // Only link to a reviewed article. A Wikidata point, a page listing sites in
  // a province, or an unverified search for a name is not an article match.
  function renderIntro(site,links,profile) {
    const [text,article,revision,sources] = profile;
    const intro = $('heritage-intro');
    const reading = $('heritage-reading');
    if (!intro || !reading) return;
    intro.textContent = text || '';
    intro.hidden = !text;
    reading.replaceChildren();
    reading.hidden = true;
    for (const [i,url] of (sources ?? []).entries()) {
      if (/^https?:\/\//.test(url)) links.push(sourceLink('简介资料' + (sources.length > 1 ? ' ' + (i+1) : ''),url));
    }
    const languages = {zh:'',en:'英文',ja:'日文',de:'德文','zh-yue':'粤语',fr:'法文',ru:'俄文',th:'泰文'};
    const match = article?.match(/^([a-z-]+):(.+)$/);
    if (!match || !Object.hasOwn(languages,match[1])) return;
    const [,lang,title] = match;
    const origin = 'https://' + lang + '.wikipedia.org';
    const path = encodeURIComponent(title.replace(/ /g,'_'));
    const label = '维基百科' + (languages[lang] ? '（' + languages[lang] + '）' : '');
    const titleName = title.replace(/_/g,' ').replace(/ [（(].+[）)]$/,'');
    const subject = titleName === site.unit ? '' : ' · ' + titleName;
    const link = sourceLink(label + subject + ' ↗',origin + '/wiki/' + path);
    link.setAttribute('aria-label',label + '，' + title + '，在新标签页打开');
    reading.append(link);
    reading.hidden = false;
    if (revision) {
      const credit = create('span','','节编 · ');
      credit.append(sourceLink('CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans'));
      reading.append(credit);
      links.push(sourceLink('维基百科原文',origin + '/w/index.php?oldid=' + revision),
        sourceLink('条目贡献者',origin + '/w/index.php?title=' + path + '&action=history'));
    }
  }

  // Load the text and credit links only after a site is opened. A slow response
  // must never replace the current site's introduction or its references.
  async function loadIntro(site) {
    const request = ++introRequest;
    const intro = $('heritage-intro');
    const reading = $('heritage-reading');
    reading.replaceChildren();
    reading.hidden = true;
    intro.hidden = false;
    intro.textContent = '正在加载简介…';
    let data;
    try {
      data = await loadAtlasJSON(site.profileFile, rows => {
        if (!rows?.[site.nationalId] || Object.values(rows).some(row =>
          !Array.isArray(row) || typeof row[0] !== 'string' || !row[0])) throw new Error('Invalid heritage profile');
      });
      if (!data[site.nationalId]) throw new Error('Missing heritage profile');
    } catch {
      if (selected !== site || request !== introRequest) return;
      intro.textContent = '简介暂时无法加载';
      const reload = create('button','heritage-secondary','重试');
      reload.type = 'button';
      reload.addEventListener('click', () => loadIntro(site));
      reading.replaceChildren(reload);
      reading.hidden = false;
      return;
    }
    if (selected !== site || request !== introRequest) return;
    const links = [];
    renderIntro(site,links,data[site.nationalId]);
    $('heritage-links').append(...links);
  }

  function renderHistory(site) {
    eventList.replaceChildren();
    ticks.replaceChildren();
    let showedRangeNote = false;
    for (const event of site.events) {
      const year = dateOf(event);
      const row = create('li');
      const inRange = year >= MIN_YEAR && year <= MAX_YEAR;
      const date = create(inRange ? 'button' : 'span', 'event-date', dateLabel(event));
      if (inRange) {
        date.type = 'button';
        date.setAttribute('aria-label','跳至' + shortYear(year) + '，' + event.type);
        date.addEventListener('click', () => jumpToMap(year));
        const tick = create('i');
        tick.style.left = (100 * indexFor(year) / numberOfSteps) + '%';
        ticks.append(tick);
      } else {
        date.title = '超出地图时间轴范围';
      }
      const info = create('div');
      info.append(create('strong','',event.type), create('p','',event.description));
      if (!inRange && !showedRangeNote) {
        showedRangeNote = true;
        info.append(create('small','','超出地图时间轴范围'));
      }
      row.append(date,info);
      eventList.append(row);
    }
    $('heritage-name').textContent = site.name;
    $('heritage-location').textContent = site.location;
    const batch = site.nationalId.split('-')[0];
    const addition = site.nationalId.startsWith('8-0000-');
    $('heritage-unit').textContent = [
      site.unit !== site.name ? site.unit : null, heritageCategories[site.category],
      addition ? '第八批合并项目' : '第' + batch + '批', site.nationalId
    ].filter(Boolean).join(' · ');
    $('heritage-references').open = false;
    const links = site.sources.map(([label,url]) => sourceLink(label,url));
    links.push(sourceLink('国家文物局名录','https://app.gjzwfw.gov.cn/jmopen/webapp/html5/gjwwjqgzdwwbhdwmlcx/index.html'));
    if (site.coordinateSource) {
      links.push(
        sourceLink('位置出处',site.coordinateSource),
        sourceLink('查看点位（OpenStreetMap）','https://www.openstreetmap.org/?mlat=' + site.lat + '&mlon=' + site.lon + '#map=18/' + site.lat + '/' + site.lon)
      );
    }
    $('heritage-links').replaceChildren(...links);
    const locationNote = $('heritage-location-note');
    locationNote.hidden = Boolean(site.coordinateSource) && !site.regionalSource;
    locationNote.textContent = site.regionalSource
      ? '地图标出参考位置。建筑群和遗址的保护范围可查阅原始资料。'
      : '地图定位到所在省区，遗产本体坐标待核对。';
    renderThumbnails(site);
    loadIntro(site);
  }

  function select(site, center = false, restoring = false) {
    if (!site || listOrigin?.site!==site) listOrigin=undefined;
    selected = site;
    $('heritage-detail').hidden = !site;
    $('heritage-browse').hidden = Boolean(site);
    ticks.hidden = !onMap || !site?.events.length;
    nearby.hidden = true;
    if (site) {
      expandChoices(false);
      stopPlaying();
      if (center && onMap) {
        const [,regionLon,regionLat] = heritageProvinces[site.province];
        const zoom = narrowLayout.matches ? view.zoom : site.coordinateSource ? Math.max(view.zoom,4) : 2;
        Object.assign(view,{lon:site.lon ?? regionLon,lat:site.lat ?? regionLat,zoom});
      }
      renderHistory(site);
      if (!restoring) {
        $('heritage-name').focus({preventScroll:true});
        $('heritage-panel').scrollIntoView({block:'nearest'});
      }
    }
    if (activeCategories.length) updateYear();
    hideTooltip();
    scheduleMap();
  }

  function markers() {
    drawn = [];
    if (!onMap || !catalogue) return drawn;
    // Only the selected point has precedence when assigning cluster anchors.
    const priority = selected?.coordinateSource && visible.has(selected) ? selected : null;
    const onScreen = (x,y,r) => x >= r && y >= r && x <= view.width-r && y <= view.height-r;
    const spacing = view.zoom < 2 ? 34 : 21;
    const columns = Math.ceil(view.width / spacing) + 2;
    const neighborCells = [0,-1,1,-columns,columns,-columns-1,-columns+1,columns-1,columns+1];
    const buckets = new Map();
    for (let i = priority ? -1 : 0; i < exact.length; i++) {
      const site = i === -1 ? priority : exact[i];
      if (i >= 0 && site === priority) continue;
      const [x,y] = project(site.lon,site.lat);
      if (!onScreen(x,y,9)) continue;
      const cell = Math.floor(y / spacing) * columns + Math.floor(x / spacing);
      let group;
      for (const offset of neighborCells) {
        group = buckets.get(cell+offset)?.find(marker =>
          (marker.x-x)**2 + (marker.y-y)**2 < spacing**2);
        if (group) break;
      }
      if (group) {
        group.sites.push(site);
        continue;
      }
      const marker = {x,y,radius:10,sites:[site]};
      drawn.push(marker);
      if (!buckets.has(cell)) buckets.set(cell,[]);
      buckets.get(cell).push(marker);
    }

    const regions = [];
    for (const [index,count] of regionCounts) {
      const [,lon,lat] = heritageProvinces[index];
      const [x,y] = project(lon,lat);
      if (!onScreen(x,y,16)) continue;
      const near = regions.find(marker => Math.hypot(marker.x-x,marker.y-y) < 35);
      if (near) {
        near.count += count;
        near.provinces.add(index);
      } else {
        regions.push({x,y,radius:15,count,provinces:new Set([index]),lon,lat});
      }
    }
    const offsets = [[0,0], [28,0], [-28,0], [0,28], [0,-28], [24,24], [-24,24], [24,-24], [-24,-24],
      [42,0], [-42,0], [0,42], [0,-42], [32,32], [-32,32], [32,-32], [-32,-32]];
    for (const region of regions) {
      let placement;
      let bestClearance = -Infinity;
      for (const [dx,dy] of offsets) {
        const x = region.x + dx;
        const y = region.y + dy;
        if (!onScreen(x,y,16)) continue;
        let clearance = Infinity;
        for (const marker of drawn) {
          const gap = Math.hypot(marker.x-x,marker.y-y) - marker.radius - region.radius;
          if (gap < 2 && (marker.provinces || selected && marker.sites?.[0] === selected)) {
            clearance = -Infinity;
            break;
          }
          clearance = Math.min(clearance,gap);
        }
        if (clearance <= bestClearance) continue;
        bestClearance = clearance;
        placement = {...region,x,y,anchorX:region.x,anchorY:region.y};
        if (clearance >= 2) break;
      }
      if (placement) drawn.push(placement);
    }
    return drawn;
  }

  function caption(marker) {
    if (marker.provinces) return [...marker.provinces].map(index => heritageProvinces[index][0]).join('、') + ' · ' + marker.count + ' 条地区记录' +
      (loading ? ' · 加载中…' : failures.length ? ' · ' + names(failures) + '加载失败' : '');
    return marker.sites.length === 1 ? marker.sites[0].name : marker.sites.length + ' 处国保文物';
  }

  function draw(markers, claim, wide) {
    for (const marker of markers) {
      const {x,y,sites,provinces} = marker;
      ctx.save();
      ctx.translate(x,y);
      ctx.textAlign = 'center';
      if (provinces) {
        if (x !== marker.anchorX || y !== marker.anchorY) {
          ctx.beginPath();
          ctx.moveTo(0,0);
          ctx.lineTo(marker.anchorX-x,marker.anchorY-y);
          ctx.strokeStyle = '#407165';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(0,0,14,0,Math.PI*2);
        ctx.fillStyle = '#f7faf5';
        ctx.fill();
        ctx.lineWidth = 1.45;
        ctx.strokeStyle = '#407165';
        ctx.stroke();
        ctx.fillStyle = '#245c54';
        ctx.font = '600 10px sans-serif';
        ctx.fillText(String(marker.count),0,.5);
        ctx.restore();
        continue;
      }
      const site = sites[0];
      const chosen = site === selected;
      const color = chosen ? '#113e3e' : pinColors[site.category];
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(0,-8); ctx.lineTo(5,-3); ctx.lineTo(9,-2); ctx.lineTo(7,0);
      ctx.lineTo(6,0); ctx.lineTo(6,6); ctx.lineTo(-6,6); ctx.lineTo(-6,0);
      ctx.lineTo(-7,0); ctx.lineTo(-9,-2); ctx.lineTo(-5,-3); ctx.closePath();
      ctx.strokeStyle = '#fffbed';
      ctx.lineWidth = 2.7;
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.fillStyle = '#fffbed';
      if (sites.length > 1) {
        ctx.font = 'bold 9px sans-serif';
        ctx.fillText(String(sites.length),0,1.2);
      } else {
        ctx.fillRect(-3,0,1.5,4);
        ctx.fillRect(1.5,0,1.5,4);
      }
      ctx.restore();
      if (!chosen && sites.length > 1) continue;
      ctx.font = (chosen ? '700 ' : '600 ') + (wide ? '12px' : '11px') + ' sans-serif';
      ctx.textAlign = 'left';
      const width = ctx.measureText(site.name).width + 6;
      for (const [left,top] of [[x+11,y-8],[x-11-width,y-8],[x-width/2,y+11],[x-width/2,y-26]]) {
        if (!claim(left,top,width,15)) continue;
        paintLabel(site.name,left+3,top+7.5,color,'#fffaeb',3.5);
        marker.label = {left,top,width};
        break;
      }
    }
  }

  function hit(x,y,radius = 11) {
    if (!onMap) return;
    let nearest;
    let distance = Infinity;
    for (const marker of drawn) {
      const box = marker.label;
      if (box && x >= box.left && x <= box.left+box.width && y >= box.top && y <= box.top+15) return marker;
      const d = Math.hypot(marker.x-x, marker.y-y);
      if (d < distance && d <= Math.max(radius,marker.radius)) {
        nearest = marker;
        distance = d;
      }
    }
    return nearest;
  }

  function openMarker(marker) {
    if (marker.provinces) {
      select(null);
      regionScope = new Set(marker.provinces);
      refreshMatches();
      $('heritage-results').scrollIntoView({block:'nearest'});
      return;
    }
    if (marker.sites.length === 1) {
      select(marker.sites[0]);
      return;
    }
    stopPlaying();
    const anchor = marker.sites[0];
    const reachedLimit = view.zoom >= maximumZoom();
    Object.assign(view,{lon:anchor.lon,lat:anchor.lat});
    if (!narrowLayout.matches) view.zoom=Math.min(maximumZoom(),view.zoom*2.5);
    nearby.replaceChildren(create('span','','相邻国保点位'));
    for (const site of marker.sites) {
      const button = create('button','',site.name);
      button.type = 'button';
      button.addEventListener('click', () => select(site,true));
      nearby.append(button);
    }
    nearby.hidden = false;
    if (reachedLimit) nearby.scrollIntoView({block:'nearest'});
    hideTooltip();
    scheduleMap();
  }

  const allCategories = heritageCategories.map((_,i) => i);
  const choices = $('catalogue-choices');
  const catalogueOptions = [];
  const all = $('catalogue-all');
  const names = categories => categories.map(index => heritageCategories[index]).join('、');
  const categoryValue = () => activeCategories.length > 1 ? activeCategories.join(',') : activeCategories[0] ?? null;

  function syncLayer() {
    const size = activeCategories.length;
    const summary = size === 0 ? '选择类别' : size === 1 ? names(activeCategories) :
      size === heritageCategories.length ? '全部类别' : '已选 ' + size + ' 类';
    const status = loading ? '，加载中' : failures.length ? '，' + names(failures) + '加载失败' : '';
    categoryLabel.textContent = onMap ? compactCategoryLabels[summary] || summary : '国保文物';
    categoryControl.setAttribute('aria-label',onMap ? '国保文物类别，' + names(activeCategories) + status : '国保文物类别');
    categoryControl.setAttribute('data-active',String(onMap));
    if (onMap && loading) categoryControl.setAttribute('aria-busy','true');
    else categoryControl.removeAttribute('aria-busy');
    for (const index of allCategories) {
      const option = categoryOptions[index];
      const checked = activeCategories.includes(index);
      option.setAttribute('aria-checked',String(onMap && checked));
      if (onMap && failures.includes(index)) option.setAttribute('data-retry','重试');
      else option.removeAttribute('data-retry');
      catalogueOptions[index]?.setAttribute('aria-pressed',String(checked));
    }
    categoryOptions.at(-2).setAttribute('aria-disabled',String(onMap && size === allCategories.length));
    // Cached desktop pages may still have a mobile-only tab bar.
    panel.hidden = !onMap && !(chooser && (atlasHandheld.matches || panel.parentElement?.hasAttribute('data-tab')));
    if (chooser) {
      const label = $('m-catalogue-label');
      if (label) label.textContent = summary;
      chooser.setAttribute('aria-label','文物类别，可多选，' + (names(activeCategories) || '未选择'));
      if (all) all.disabled = size === allCategories.length;
      mapSwitch.disabled = !size;
      mapSwitch.setAttribute('aria-checked',String(onMap));
    }
    ticks.hidden = !onMap || !selected?.events.length;
    updatePeek();
  }

  function showOnMap(show) {
    onMap = show && activeCategories.length > 0;
    drawn = [];
    if (!onMap) view.zoom = Math.min(view.zoom,maximumZoom());
    else if (catalogueYear !== state.year) updateYear();
    syncLayer();
    hideTooltip();
    scheduleMap();
  }

  // Filter a union of the requested packs, keeping already available sites visible
  // while the rest arrive. A failed pack can be retried without clearing the rest.
  function mergePacks() {
    const available = activeCategories.map(i => packs.get(i)).filter(Boolean);
    catalogue = available.length ? available.flatMap(pack => pack.sites) : null;
    photosBySite.clear();
    for (const pack of available) {
      if (!heritageProvinces) {
        heritageProvinces = pack.provinces;
        addOptions(province,heritageProvinces.map(([label]) => label));
      }
      for (const photo of pack.photos) {
        const [id] = photo;
        if (!photosBySite.has(id)) photosBySite.set(id,[]);
        photosBySite.get(id).push(photo);
      }
    }
    retry.hidden = !failures.length;
    browse.hidden = !catalogue || Boolean(selected);
    if (catalogue) refreshMatches();
    else {
      matched = active = exact = regionCounts = drawn = [];
      visible.clear();
      list.replaceChildren();
      count.textContent = loading ? '正在加载' + names(activeCategories) + '…' :
        failures.length ? names(failures) + '加载失败，请重试。' : '请选择文物类别';
    }
    const live = $('heritage-load-status');
    if (live) live.textContent = count.textContent;
    syncLayer();
    scheduleMap();
  }

  async function setCategory(category, restore, preloaded, show = true) {
    if (category === null) {
      showOnMap(false);
      return true;
    }
    const next = [...new Set(Array.isArray(category) ? category : [category])].sort((a,b) => a-b);
    if (next.some(index => !allCategories.includes(index))) return false;
    if (next.join() === activeCategories.join() && !restore && retry.hidden) {
      if (show !== onMap) showOnMap(show);
      return !loading;
    }
    const ticket = ++requestId;
    savedRestore = restore;
    activeCategories = next;
    onMap = Boolean(show && next.length);
    if (!onMap) view.zoom = Math.min(view.zoom,maximumZoom());
    if (panel.parentElement?.dataset.tab === 'heritage') panel.parentElement.scrollTop = 0;
    regionScope = undefined;
    if (restore) {
      search.value = province.value = '';
      onlyWithPhotos = currentOnly = false;
      photoFilter.setAttribute('aria-pressed','false');
    }
    catalogue = null;
    failures = [];
    const missing = next.filter(index => !packs.has(index));
    loading = Boolean(missing.length);
    select(null);
    mergePacks();
    if (loading) {
      const results = await Promise.allSettled(missing.map(async index =>
        next.length === 1 && preloaded ? preloaded : load(index)));
      if (ticket !== requestId) return false;
      results.forEach((result,i) => {
        if (result.status === 'fulfilled') packs.set(missing[i],result.value);
        else failures.push(missing[i]);
      });
      loading = false;
      mergePacks();
    }
    if (ticket !== requestId || show !== onMap) return false;
    if (restore?.nationalId && onMap) {
      const site = catalogue?.find(item => item.nationalId === restore.nationalId);
      if (!site) return false;
      select(site,false,true);
    }
    return !failures.length;
  }

  function toggleCategory(index, fromMap) {
    if (index === null) return setCategory(null);
    const current = fromMap && !onMap ? [] : activeCategories;
    if (index === 'all') return setCategory(allCategories,undefined,undefined,fromMap || onMap);
    if (fromMap && onMap && failures.includes(index)) return setCategory(current,savedRestore);
    const next = current.includes(index) ? current.filter(i => i !== index) : [...current,index];
    if (!next.length && fromMap) return setCategory(null);
    return setCategory(next,undefined,undefined,fromMap || onMap);
  }

  const {categoryOptions,openMenu} = menu ?? createHeritageMenu(() => onMap ? activeCategories[0] : null,
    index => toggleCategory(index,true));
  function expandChoices(open) {
    if (!choices) return;
    choices.hidden = !open;
    chooser.setAttribute('aria-expanded',String(open));
  }
  if (chooser) {
    for (const index of allCategories) {
      const button = create('button','',heritageCategories[index]);
      button.type = 'button';
      button.style.setProperty?.('--category-color',pinColors[index]);
      button.addEventListener('click',() => toggleCategory(index,false));
      catalogueOptions.push(button);
      $('catalogue-options')?.append(button);
    }
    chooser.addEventListener('click',() => expandChoices(choices?.hidden));
    all?.addEventListener('click',() => toggleCategory('all',false));
    panel.addEventListener('keydown',event => {
      if (event.key !== 'Escape' || choices?.hidden) return;
      event.stopPropagation();
      expandChoices(false);
      chooser.focus({preventScroll:true});
    });
    mapSwitch.addEventListener('click', () => showOnMap(!onMap));
    atlasHandheld.addEventListener('change',syncLayer);
    syncLayer();
  }
  for (const [control,event] of [[search,'input'],[province,'change']]) {
    control.addEventListener(event, () => {
      regionScope = undefined;
      refreshMatches();
    });
  }
  photoFilter.addEventListener('click', () => {
    onlyWithPhotos = !onlyWithPhotos;
    photoFilter.setAttribute('aria-pressed', String(onlyWithPhotos));
    regionScope = undefined;
    refreshMatches();
  });
  $('heritage-clear-region').addEventListener('click', () => {
    regionScope = undefined;
    refreshMatches();
  });
  $('heritage-back').addEventListener('click', () => {
    const origin=listOrigin;
    select(null);
    // Return to the record without bringing up the software keyboard.
    $('atlas-panel').scrollTop=origin?.top ?? 0;
    const row=origin && list.children[origin.index]?.querySelector('button');
    (row || (currentOnly || regionScope ? currentButton : allButton)).focus({preventScroll:true});
  });
  for (const [id,step] of [['heritage-prev',-1],['heritage-next',1]]) {
    $(id).addEventListener('click', () => {
      page += step;
      renderResults();
      $('heritage-results').scrollIntoView({block:'start'});
      list.querySelector('button')?.focus({preventScroll:true});
    });
  }
  for (const [id,step] of [['heritage-photo-prev',-1],['heritage-photo-next',1]]) {
    $(id).addEventListener('click', () => stepPhoto(step));
  }

  return {
    get enabled(){return onMap;},
    get category(){return onMap ? categoryValue() : null;},
    get catalogueCategory(){return categoryValue();},
    get categories(){return onMap ? [...activeCategories] : [];},
    get catalogueCategories(){return [...activeCategories];},
    openCatalogue(){
      if (!activeCategories.length) return setCategory(heritageCategories.indexOf('古建筑'),undefined,undefined,false);
      // Skip per-year list work while both the layer and the drawer are closed.
      if (catalogueYear !== state.year) updateYear();
    },
    get selected(){return onMap ? selected : null;},
    get pending(){return onMap && loading;},
    restore(category,nationalId,show=true){return setCategory(category,{nationalId},undefined,show);},
    setCategory, updateYear, updateCity, markers, draw, hit, openMarker, caption, openMenu,
  };
}
// share-view.js
'use strict';

// Keep the map in the fragment so shared views reuse the same cached document.
function createMapSharing(startup = {}) {
  const button = $('share-map');
  const status = $('share-status');
  let noticeTimer, writeTimer, restoring = true;

  function notice(message) {
    clearTimeout(noticeTimer);
    status.textContent = message;
    noticeTimer = setTimeout(() => { status.textContent = ''; },3200);
  }

  function snapshot() {
    const params = new URLSearchParams({year:String(state.year)});
    if (globalThis.chronicle) globalThis.chronicle.appendSelection(params);
    else if (typeof storyLink !== 'undefined') {
      // The map tools can finish before the streamed event index. Keep a shared
      // same-year selection intact, unless the visitor already moved elsewhere.
      if (storyLink.get('story')==='0') params.set('story','0');
      if (storyLink.get('events')==='1' || storyPinsDefault) params.set('events','1');
      if (Number(storyLink.get('year'))===state.year && /^[\w-]+$/.test(storyLink.get('chapter') || '') &&
          /^[1-9]\d*$/.test(storyLink.get('step'))) {
        params.set('chapter',storyLink.get('chapter'));
        params.set('step',storyLink.get('step'));
      }
    }
    if (state.selectedCity) {
      params.set('city',state.selectedCity.name);
      if (state.cityMode) params.set('mode','changes');
    }
    if (!state.showCities) params.set('modern','0');
    if (!state.showModernBoundaries) params.set('boundaries','0');
    if (state.showHistoricalCities) params.set('history','1');
    if (state.highlighted) params.set('focus',state.highlighted);
    if (heritage?.category != null) {
      params.set('category',String(heritage.category));
      if (heritage.selected) params.set('site',heritage.selected.nationalId);
    } else if (heritage?.catalogueCategory != null) params.set('catalogue',String(heritage.catalogueCategory));
    const coords = [view.lon,view.lat,view.zoom].map(number => +number.toFixed(5)).join(',');
    if ((typeof atlasHandheld!=='undefined' && atlasHandheld.matches) || coords !== '105.5,35.7,1' || state.selectedCity) params.set('map',coords);
    return params.toString();
  }

  function write() {
    if (restoring || heritage?.pending) return;
    const hash = '#' + snapshot();
    if (location.hash === hash) return;
    try {
      // The root page uses <base href="./china/"> for assets only.
      history.replaceState(history.state,'',new URL(hash,location.href).href);
    } catch {
      // Some embedded browsers restrict history updates. Sharing still works.
    }
  }
  function sync() {
    if (restoring) return;
    clearTimeout(writeTimer);
    writeTimer = setTimeout(write,250);
  }
  window.addEventListener('pagehide',() => { if (writeTimer) write(); });

  async function restore() {
    const hash = new URLSearchParams(location.hash.slice(1));
    const query = new URLSearchParams(location.search);
    const params = hash.has('year') ? hash : query;
    const rawYear = params.get('year');
    if (!/^-?[1-9]\d{0,3}$/.test(rawYear)) return;
    const year = Number(rawYear);
    if (year < MIN_YEAR || year > MAX_YEAR) return;

    // Apply synchronous selections now. A user pan or city change must always
    // win while remote geometry or the heritage catalogue is being fetched.
    let modeReady;
    const cityName = params.get('city');
    const city = typeof cities !== 'undefined' && cities.find(c => c.name === cityName || c.fullName === cityName);
    if (params.get('modern') === '0') showModernCities(false);
    else if (city) {
      selectModernCity(city);
      if (params.get('mode') === 'changes' && typeof setCityMode === 'function') modeReady = setCityMode(true);
      if (!startup.moved) {
        Object.assign(view,{lon:city.lon,lat:city.lat});
        if (typeof atlasHandheld==='undefined' || !atlasHandheld.matches) view.zoom=2.1;
      }
    }
    if (params.get('boundaries') === '0') $('modern-boundary-toggle').click();
    if (params.get('history') === '1') $('historical-city-toggle').click();

    const category = params.get('category') ?? params.get('catalogue');
    const site = params.get('site');
    const valid = heritage && /^[0-5](?:,[0-5]){0,5}$/.test(category);
    const hasCategory = valid && params.has('category');
    const choices = valid ? [...new Set(category.split(',').map(Number))].sort() : [];
    const detail = valid && heritage.restore(choices.length === 1 ? choices[0] : choices,
      hasCategory && /^\d-\d{4}-\d-\d{3}$/.test(site) ? site : undefined, hasCategory);
    const map = startup.moved ? '' : params.get('map') || '';
    if (/^\d{1,3}(?:\.\d{1,6})?(?:,\d{1,3}(?:\.\d{1,6})?){2}$/.test(map)) {
      const [lon,lat,zoom] = map.split(',').map(Number);
      if (lon >= mapLimits.west && lon <= mapLimits.east && lat >= mapLimits.south && lat <= mapLimits.north &&
          zoom >= .78 && zoom <= (hasCategory ? 64 : 12)) {
        // Older mobile pages automatically put their cropped starting view
        // into the URL. Migrate that preset and keep deliberately shared views.
        const oldPreset = typeof atlasHandheld!=='undefined' && atlasHandheld.matches &&
          lon===112.5 && lat===34.5 && (zoom===2.66 || zoom===1.25 ||
            zoom===+((view.height-78)/Math.max(1,view.width)*1.9).toFixed(5));
        if (!oldPreset) {
          Object.assign(view,{lon,lat,zoom});
          // Old links and links from a different aspect ratio may expose
          // the clipped basemap. Preserve an intentional city lookup.
          if (!city || lon!==city.lon || lat!==city.lat) limitPan();
        }
      }
    }
    scheduleMap();

    const focus = !startup.changedYear && params.get('focus');
    const initialYear = state.year;
    // An incoming URL may have started loading before these tools arrived.
    // Reuse that request. A newer timeline selection always wins.
    const target = startup.changedYear ? Promise.resolve(true) :
      startup.initialChange || (year === initialYear ? Promise.resolve(true) : changeYear(year));
    const [committed,loaded] = await Promise.all([target.then(ok => {
      if (ok && state.year === year && !state.highlighted && focus &&
        state.activeFeatures.concat(state.cityControlMarkers).some(f => f.title === focus)) {
        state.highlighted = focus;
        renderLegend();
        renderPeriodSelection();
        scheduleMap();
      }
      return ok;
    }),detail,modeReady]);
    const yearReady = committed || state.year !== initialYear;
    const detailReady = !valid || loaded || String(hasCategory ? heritage.category : heritage.catalogueCategory) !== choices.join(',');
    if (yearReady && detailReady) {
      // Synchronize successful restores and newer choices. Keep failed links for retry.
      restoring = false;
      sync();
    }
  }

  function manualCopy(url) {
    let dialog = $('share-link-dialog');
    if (!dialog) {
      dialog = create('dialog');
      dialog.id = 'share-link-dialog';
      dialog.setAttribute('aria-labelledby','share-link-title');
      const heading = create('div','dialog-title');
      const title = create('h2','','复制地图链接');
      title.id = 'share-link-title';
      const close = create('button','','×');
      close.type = 'button';
      close.setAttribute('aria-label','关闭');
      close.addEventListener('click',() => dialog.close());
      heading.append(title,close);
      const field = create('input');
      field.type = 'text';
      field.readOnly = true;
      field.setAttribute('aria-label','地图链接');
      field.style.cssText = 'width:100%;min-height:44px;padding:8px;border:1px solid var(--line);border-radius:6px';
      field.addEventListener('click',() => field.select());
      dialog.append(heading,create('p','','请复制下方链接，分享当前年份和地图视野。'),field);
      document.body.append(dialog);
    }
    const field = dialog.querySelector('input');
    field.value = url;
    dialog.showModal();
    field.select();
  }

  button.addEventListener('click',async () => {
    if (restoring || heritage?.pending || (typeof yearPending !== 'undefined' && yearPending)) {
      notice('地图正在加载，请稍后分享');
      return;
    }
    write();
    const url = new URL(location.href);
    url.search = '';
    url.hash = snapshot();
    const title = ['山河纪',shortYear(state.year),state.selectedCity?.name,heritage?.selected?.name].filter(Boolean).join(' · ');
    if (navigator.share) {
      try {
        await navigator.share({title,url:url.href});
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url.href);
      notice('已复制当前地图链接');
    } catch {
      manualCopy(url.href);
    }
  });

  const ready = restore().catch(() => notice('未能完整恢复地图，请刷新重试'))
    .finally(() => { restoring = false; });
  return {sync,ready,snapshot,get restoring() { return restoring; }};
}
// end tools
/* Additional modern city coordinates from China_City_Geolocation_List.
MIT License

Copyright (c) 2017 ZhuYifan

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
// Selected capitals, seats of government, and major cities. Years are inclusive.
// The coordinates locate the historical site approximately, with the present-day location for reference.
// Years describe the display span supported by the corresponding map snapshots.
// Priority 1 appears in the overview; priorities 2 and 3 require progressively closer zoom.
const historicalCitiesByPolity = new Map(Object.entries({
  '周': [
    ['都城','洛邑',112.46,34.67,-403,-257,'今河南洛阳'],
  ],
  '东周国': [
    ['治所','巩',112.98,34.76,-256,-250,'今河南巩义一带，东周君居此'],
  ],
  '秦': [
    ['都城','雍城',107.39,34.50,-403,-384,'今陕西宝鸡凤翔'],
    ['都城','栎阳',109.24,34.60,-383,-351,'今陕西西安阎良一带'],
    ['都城','咸阳',108.83,34.42,-350,-207,'今陕西西咸新区一带'],
    ['重镇','上邽',105.73,34.58,-403,-207,'今甘肃天水一带'],
    ['重镇','番禺',113.27,23.13,-214,-208,'今广东广州'],
    ['治所','成都',104.07,30.67,-316,-207,'今四川成都，蜀郡治',1],
    ['治所','晋阳',112.47,37.72,-247,-210,'今山西太原晋源，太原郡治',2],
    ['重镇','南郑',107.03,33.07,-312,-207,'今陕西汉中',2],
    ['治所','宛',112.53,32.99,-272,-207,'今河南南阳，南阳郡治',2],
    ['治所','临淄',118.35,36.82,-221,-210,'今山东淄博临淄',2],
  ],
  '齐': [
    ['都城','临淄',118.35,36.82,-403,-221,'今山东淄博临淄'],
    ['重镇','即墨',120.01,36.68,-403,-221,'今山东平度一带'],
  ],
  '魏': [
    ['都城','安邑',111.25,35.15,-403,-365,'今山西夏县'],
    ['都城','大梁',114.35,34.80,-364,-226,'今河南开封'],
  ],
  '赵': [
    ['都城','中牟',114.30,35.71,-403,-387,'传统地望在今河南鹤壁一带'],
    ['都城','邯郸',114.47,36.59,-386,-228,'今河北邯郸'],
    ['重镇','晋阳',112.47,37.72,-403,-248,'今山西太原晋源'],
  ],
  '韩': [
    ['都城','阳翟',113.48,34.16,-403,-376,'今河南禹州'],
    ['都城','新郑',113.74,34.40,-375,-230,'今河南新郑'],
  ],
  '燕': [
    ['都城','蓟',116.34,39.88,-403,-227,'今北京城区西南'],
    ['重镇','下都',115.49,39.34,-311,-226,'今河北易县燕下都遗址'],
  ],
  '楚': [
    ['都城','郢',112.24,30.42,-403,-279,'今湖北荆州纪南城'],
    ['都城','陈',114.89,33.74,-278,-242,'今河南周口淮阳'],
    ['都城','寿春',116.79,32.58,-241,-223,'今安徽寿县'],
    ['重镇','鄂',114.90,30.38,-403,-223,'今湖北鄂州一带'],
  ],
  '宋': [
    ['都城','商丘',115.65,34.41,-403,-287,'今河南商丘'],
    ['都城','建康',118.80,32.05,420,478,'今江苏南京'],
    ['重镇','襄阳',112.15,32.01,420,478,'今湖北襄阳'],
  ],
  '鲁': [
    ['都城','曲阜',116.99,35.61,-403,-250,'今山东曲阜'],
  ],
  '中山': [
    ['都城','灵寿',114.21,38.33,-380,-296,'今河北平山中山国都城遗址'],
  ],
  '蜀': [
    ['都城','成都',104.07,30.67,-403,-316,'今四川成都'],
  ],
  '西楚（项羽）': [
    ['都城','彭城',117.18,34.27,-206,-202,'今江苏徐州'],
  ],
  '汉（刘邦）': [
    ['都城','南郑',107.03,33.07,-206,-206,'今陕西汉中'],
  ],
  '汉': [
    ['都城','长安',108.87,34.30,-202,8,'今陕西西安汉长安城遗址'],
    ['重镇','雒阳',112.69,34.73,-202,8,'今河南洛阳汉魏故城一带'],
    ['重镇','彭城',117.18,34.27,-202,8,'今江苏徐州'],
    ['重镇','敦煌',94.66,40.14,-111,8,'今甘肃敦煌一带'],
    ['治所','成都',104.07,30.67,-202,8,'今四川成都，蜀郡治',1],
    ['治所','临淄',118.35,36.82,-180,8,'今山东淄博临淄',2],
    ['治所','蓟',116.34,39.88,-128,8,'今北京城区西南',2],
    ['治所','临湘',112.98,28.20,-202,8,'今湖南长沙，长沙国治',2],
    ['治所','江陵',112.19,30.36,-202,8,'今湖北荆州，南郡治',1],
    ['治所','番禺',113.27,23.13,-110,8,'今广东广州，南海郡治',1],
    ['治所','吴县',120.62,31.31,-202,8,'今江苏苏州',2],
    ['治所','南昌',115.89,28.68,-202,8,'今江西南昌，豫章郡治',2],
  ],
  '南越': [
    ['都城','番禺',113.27,23.13,-204,-111,'今广东广州'],
  ],
  '新（王莽）': [
    ['都城','常安',108.87,34.30,9,22,'今陕西西安汉长安城遗址'],
    ['重镇','雒阳',112.69,34.73,9,22,'今河南洛阳汉魏故城一带'],
  ],
  '更始（汉）': [
    ['都城','雒阳',112.69,34.73,23,23,'今河南洛阳汉魏故城一带'],
    ['都城','长安',108.87,34.30,24,24,'今陕西西安汉长安城遗址'],
  ],
  '成家（公孙述）': [
    ['都城','成都',104.07,30.67,25,35,'今四川成都'],
  ],
  '东汉': [
    ['都城','雒阳',112.69,34.73,25,189,'今河南洛阳汉魏故城一带'],
    ['重镇','长安',108.87,34.30,25,189,'今陕西西安汉长安城遗址'],
    ['重镇','宛',112.53,32.99,25,189,'今河南南阳'],
    ['治所','吴县',120.62,31.31,129,188,'今江苏苏州，吴郡治',2],
    ['治所','山阴',120.58,30.00,129,188,'今浙江绍兴，会稽郡治',2],
    ['治所','南昌',115.89,28.68,25,188,'今江西南昌，豫章郡治',2],
    ['治所','番禺',113.27,23.13,25,188,'今广东广州，南海郡治',1],
  ],
  '曹操': [
    ['重镇','许都',114.00971,33.99189,196,219,'今河南许昌一带'],
    ['重镇','邺',114.41,36.29,204,219,'今河北临漳邺城遗址'],
  ],
  '曹魏': [
    ['都城','洛阳',112.69,34.73,220,264,'今河南洛阳汉魏故城一带'],
    ['重镇','邺',114.41,36.29,220,264,'今河北临漳邺城遗址'],
    ['重镇','长安',108.87,34.30,220,264,'今陕西西安汉长安城遗址'],
  ],
  // 《三国志》卷三十二、四十七。成都、武昌在蜀汉、孙吴建国之前已是治所。
  '刘备': [
    ['治所','成都',104.07,30.67,214,220,'今四川成都，刘备领益州牧后治此'],
  ],
  '孙权': [
    ['治所','秣陵',118.80,32.05,211,211,'今江苏南京，次年改称建业'],
    ['治所','建业',118.80,32.05,212,218,'今江苏南京'],
    ['重镇','建业',118.80,32.05,219,221,'今江苏南京'],
    ['治所','武昌',114.90,30.40,221,221,'今湖北鄂州，孙权于此年改鄂为武昌'],
  ],
  '蜀汉': [
    ['都城','成都',104.07,30.67,221,263,'今四川成都'],
    ['重镇','汉中',107.03,33.07,221,262,'今陕西汉中'],
    ['重镇','江州',106.58,29.56,221,263,'今重庆渝中'],
  ],
  '孙吴': [
    ['都城','武昌',114.90,30.40,222,228,'今湖北鄂州'],
    ['重镇','建业',118.80,32.05,222,228,'今江苏南京'],
    ['都城','建业',118.80,32.05,229,264,'今江苏南京'],
    ['都城','武昌',114.90,30.40,265,266,'今湖北鄂州'],
    ['都城','建业',118.80,32.05,267,279,'今江苏南京'],
    ['重镇','武昌',114.90,30.40,229,264,'今湖北鄂州'],
    ['重镇','夏口',114.33,30.55,223,279,'今湖北武汉武昌一带'],
    ['治所','吴县',120.62,31.31,222,279,'今江苏苏州，吴郡治',2],
    ['治所','山阴',120.58,30.00,222,279,'今浙江绍兴，会稽郡治',2],
    ['治所','南昌',115.89,28.68,222,279,'今江西南昌，豫章郡治',2],
    ['治所','番禺',113.27,23.13,226,279,'今广东广州，南海郡治',1],
  ],
  '公孙氏（辽东）': [
    ['治所','襄平',123.18,41.27,189,237,'今辽宁辽阳'],
  ],
  '晋': [
    ['都城','洛阳',112.69,34.73,265,310,'今河南洛阳汉魏故城一带'],
    ['都城','长安',108.87,34.30,313,316,'今陕西西安汉长安城遗址'],
    ['重镇','长安',108.87,34.30,265,310,'今陕西西安汉长安城遗址'],
    ['治所','晋阳',112.47,37.72,907,922,'今山西太原晋源'],
  ],
  '东晋': [
    ['都城','建康',118.80,32.05,317,419,'今江苏南京'],
    ['重镇','京口',119.46,32.21,317,419,'今江苏镇江'],
    ['重镇','襄阳',112.15,32.01,317,378,'今湖北襄阳'],
    ['重镇','江陵',112.19,30.36,317,419,'今湖北荆州',1],
    ['治所','山阴',120.58,30.00,317,419,'今浙江绍兴，会稽郡治',2],
  ],
  '成汉': [
    ['都城','成都',104.07,30.67,304,346,'今四川成都'],
  ],
  '汉赵': [
    ['都城','平阳',111.41473,36.05806,309,318,'今山西临汾一带'],
  ],
  '前赵': [
    ['都城','长安',108.87,34.30,319,328,'今陕西西安汉长安城遗址'],
  ],
  '后赵': [
    ['都城','襄国',114.50,37.07,319,334,'今河北邢台'],
    ['都城','邺',114.41,36.29,335,348,'今河北临漳邺城遗址'],
  ],
  '冉魏': [
    ['都城','邺',114.41,36.29,350,351,'今河北临漳邺城遗址'],
  ],
  '前凉': [
    ['都城','姑臧',102.64,37.93,317,375,'今甘肃武威'],
    ['重镇','敦煌',94.66,40.14,317,375,'今甘肃敦煌一带'],
  ],
  '前燕': [
    ['都城','龙城',120.45,41.57,342,349,'今辽宁朝阳'],
    ['都城','蓟',116.34,39.88,350,356,'今北京城区西南'],
    ['都城','邺',114.41,36.29,357,369,'今河北临漳邺城遗址'],
  ],
  '前秦': [
    ['都城','长安',108.87,34.30,351,384,'今陕西西安汉长安城遗址'],
    ['重镇','洛阳',112.69,34.73,365,383,'今河南洛阳汉魏故城一带'],
    ['重镇','邺',114.41,36.29,370,383,'今河北临漳邺城遗址'],
    ['重镇','襄阳',112.15,32.01,379,383,'今湖北襄阳'],
  ],
  '后秦': [
    ['都城','长安',108.87,34.30,386,416,'今陕西西安汉长安城遗址'],
  ],
  '后燕': [
    ['都城','中山',114.99,38.52,386,396,'今河北定州'],
    ['都城','龙城',120.45,41.57,397,406,'今辽宁朝阳'],
  ],
  '后凉': [
    ['都城','姑臧',102.64,37.93,386,402,'今甘肃武威'],
  ],
  '北凉': [
    ['都城','张掖',100.45,38.93,401,411,'今甘肃张掖'],
    ['都城','姑臧',102.64,37.93,412,438,'今甘肃武威'],
  ],
  '西凉': [
    ['都城','敦煌',94.66,40.14,400,404,'今甘肃敦煌一带'],
    ['都城','酒泉',98.50,39.74,405,419,'今甘肃酒泉'],
  ],
  '南燕': [
    ['都城','广固',118.44,36.70,400,409,'今山东青州'],
  ],
  '北燕': [
    ['都城','龙城',120.45,41.57,407,435,'今辽宁朝阳'],
  ],
  '胡夏': [
    ['都城','统万城',108.86,37.99,413,426,'今陕西靖边统万城遗址'],
  ],
  '北魏': [
    ['都城','盛乐',111.85,40.42,386,397,'今内蒙古和林格尔一带'],
    ['都城','平城',113.30,40.10,398,493,'今山西大同'],
    ['都城','洛阳',112.69,34.73,494,533,'今河南洛阳汉魏故城一带'],
    ['重镇','平城',113.30,40.10,494,523,'今山西大同'],
    ['重镇','云中',111.15,40.27,398,523,'今内蒙古托克托一带'],
    ['重镇','怀朔镇',110.14,41.21,450,522,'今内蒙古固阳北，北魏六镇之一',2],
  ],
  '南齐': [
    ['都城','建康',118.80,32.05,479,501,'今江苏南京'],
    ['重镇','江陵',112.19,30.36,479,501,'今湖北荆州'],
  ],
  '梁': [
    ['都城','建康',118.80,32.05,502,548,'今江苏南京'],
    ['都城','江陵',112.19,30.36,552,553,'今湖北荆州'],
    ['都城','建康',118.80,32.05,555,556,'今江苏南京'],
    ['重镇','江陵',112.19,30.36,502,548,'今湖北荆州'],
  ],
  '西梁': [
    ['都城','江陵',112.19,30.36,555,586,'今湖北荆州'],
  ],
  '东魏': [
    ['都城','邺',114.41,36.29,534,549,'今河北临漳邺城遗址'],
  ],
  '北齐': [
    ['都城','邺',114.41,36.29,550,576,'今河北临漳邺城遗址'],
    ['重镇','晋阳',112.47,37.72,550,576,'今山西太原晋源'],
  ],
  '西魏': [
    ['都城','长安',108.87,34.30,535,556,'今陕西西安汉长安城遗址'],
  ],
  '北周': [
    ['都城','长安',108.87,34.30,557,580,'今陕西西安汉长安城遗址'],
    ['重镇','洛阳',112.69,34.73,577,580,'今河南洛阳汉魏故城一带'],
  ],
  '陈': [
    ['都城','建康',118.80,32.05,557,588,'今江苏南京'],
    ['重镇','京口',119.46,32.21,557,588,'今江苏镇江'],
  ],
  '隋': [
    ['都城','大兴',108.94,34.25,582,604,'今陕西西安城区'],
    ['都城','东都洛阳',112.46,34.65,605,617,'今河南洛阳隋唐洛阳城'],
    ['重镇','大兴',108.94,34.25,605,616,'今陕西西安城区'],
    ['重镇','江都',119.44,32.40,589,617,'今江苏扬州'],
    ['治所','洪州',115.89,28.68,589,606,'今江西南昌',2],
    ['治所','豫章郡',115.89,28.68,607,617,'今江西南昌',2],
  ],
  '隋（李渊掌权）': [
    ['都城','大兴',108.94,34.25,617,617,'今陕西西安城区，李渊在此拥立杨侑'],
  ],
  '隋（杨侗）': [
    ['都城','洛阳',112.46,34.65,618,618,'今河南洛阳隋唐洛阳城，杨侗在此即位'],
  ],
  '郑（王世充）': [
    ['都城','洛阳',112.46,34.65,619,620,'今河南洛阳隋唐洛阳城'],
  ],
  '唐': [
    ['都城','长安',108.94,34.25,618,689,'今陕西西安城区'],
    ['都城','长安',108.94,34.25,705,903,'今陕西西安城区'],
    ['重镇','洛阳',112.46,34.65,621,689,'今河南洛阳隋唐洛阳城'],
    ['重镇','洛阳',112.46,34.65,705,903,'今河南洛阳隋唐洛阳城'],
    ['重镇','扬州',119.44,32.40,626,741,'今江苏扬州'],
    ['重镇','广陵郡',119.44,32.40,742,757,'今江苏扬州'],
    ['重镇','扬州',119.44,32.40,758,884,'今江苏扬州'],
    ['重镇','广州',113.27,23.13,621,741,'今广东广州'],
    ['重镇','南海郡',113.27,23.13,742,757,'今广东广州'],
    ['重镇','广州',113.27,23.13,758,884,'今广东广州'],
    ['重镇','成都',104.07,30.67,618,903,'今四川成都'],
    ['治所','越州',120.58,30.00,621,741,'今浙江绍兴',2],
    ['治所','会稽郡',120.58,30.00,742,757,'今浙江绍兴',2],
    ['治所','越州',120.58,30.00,758,884,'今浙江绍兴',2],
    ['治所','苏州',120.62,31.31,624,741,'今江苏苏州',2],
    ['治所','吴郡',120.62,31.31,742,757,'今江苏苏州',2],
    ['治所','苏州',120.62,31.31,758,884,'今江苏苏州',2],
    ['治所','明州',121.55,29.88,821,884,'今浙江宁波三江口',3],
    ['治所','洪州',115.89,28.68,622,741,'今江西南昌',2],
    ['治所','豫章郡',115.89,28.68,742,757,'今江西南昌',2],
    ['治所','洪州',115.89,28.68,758,884,'今江西南昌',2],
    ['治所','鄂州',114.31,30.55,621,741,'今湖北武汉武昌',2],
    ['治所','江夏郡',114.31,30.55,742,757,'今湖北武汉武昌',2],
    ['治所','鄂州',114.31,30.55,758,884,'今湖北武汉武昌',2],
    ['治所','福州',119.29,26.08,725,741,'今福建福州',2],
    ['治所','长乐郡',119.29,26.08,742,757,'今福建福州',2],
    ['治所','福州',119.29,26.08,758,884,'今福建福州',2],
    ['治所','沙州',94.61,40.15,633,741,'今甘肃敦煌',1],
    ['治所','敦煌郡',94.61,40.15,742,757,'今甘肃敦煌',1],
    ['治所','沙州',94.61,40.15,758,785,'今甘肃敦煌',1],
    ['治所','兴元府',107.03,33.07,784,884,'今陕西汉中，山南西道治所',2],
  ],
  '武周': [
    ['都城','神都洛阳',112.46,34.65,690,704,'今河南洛阳隋唐洛阳城'],
    ['重镇','长安',108.94,34.25,690,704,'今陕西西安城区'],
    ['重镇','扬州',119.44,32.40,690,704,'今江苏扬州'],
    ['治所','越州',120.58,30.00,690,704,'今浙江绍兴',2],
    ['治所','洪州',115.89,28.68,690,704,'今江西南昌',2],
    ['治所','鄂州',114.31,30.55,690,704,'今湖北武汉武昌',2],
  ],
  '关中诸镇与唐廷': [
    ['都城','长安',108.94,34.25,885,903,'今陕西西安城区'],
    ['都城','洛阳',112.46,34.65,904,906,'今河南洛阳隋唐洛阳城'],
  ],
  // 《资治通鉴》卷二五五至二六六、《新五代史》各世家。
  // 同一军镇更名或受封时，治所的位置不随之改变。
  '宣武（朱温）': [
    ['治所','汴州',114.35,34.80,885,906,'今河南开封，宣武军治所'],
  ],
  '河东（李克用）': [
    ['治所','晋阳',112.47,37.72,885,906,'今山西太原晋源，河东军治所'],
  ],
  '西川': [
    ['治所','成都',104.07,30.67,885,890,'今四川成都，西川节度使治所'],
  ],
  '西川（王建）': [
    ['治所','成都',104.07,30.67,891,906,'今四川成都，王建据此经营西川'],
  ],
  '淮南（杨行密）': [
    ['治所','广陵',119.44,32.40,892,904,'今江苏扬州，淮南军治所'],
  ],
  '淮南（杨渥）': [
    ['治所','广陵',119.44,32.40,905,907,'今江苏扬州，淮南军治所'],
  ],
  '淮南（杨隆演）': [
    ['治所','广陵',119.44,32.40,908,909,'今江苏扬州，淮南军治所'],
  ],
  '湖南（马殷）': [
    ['治所','潭州',112.98,28.20,896,897,'今湖南长沙，湖南军府治所'],
  ],
  '武安军（马殷）': [
    ['治所','潭州',112.98,28.20,898,906,'今湖南长沙，武安军治所'],
  ],
  '两浙（钱镠）': [
    ['治所','杭州',120.16,30.23,896,906,'今浙江杭州吴山一带，钱镠治两浙于此'],
    ['重镇','越州',120.58,30.00,896,906,'今浙江绍兴，镇东军治所'],
    ['重镇','婺州',119.65,29.09,906,906,'今浙江金华',3],
  ],
  '荆南（成汭）': [
    ['治所','江陵',112.19,30.36,888,902,'今湖北荆州，荆南军治所'],
  ],
  '荆南': [
    ['治所','江陵',112.19,30.36,903,905,'今湖北荆州，荆南军治所'],
  ],
  '荆南（高季昌）': [
    ['治所','江陵',112.19,30.36,906,922,'今湖北荆州，荆南军治所'],
  ],
  '荆南（高季兴）': [
    ['治所','江陵',112.19,30.36,923,923,'今湖北荆州，荆南军治所'],
  ],
  '清海军（刘隐）': [
    ['治所','广州',113.27,23.13,901,910,'今广东广州，清海军治所'],
  ],
  '清海军（刘岩）': [
    ['治所','广州',113.27,23.13,911,916,'今广东广州，清海军治所'],
  ],
  '福建诸州': [
    ['治所','福州',119.29,26.08,885,892,'今福建福州，唐代福建观察使治所',1],
  ],
  '福建（王潮）': [
    ['治所','福州',119.29,26.08,893,895,'今福建福州，福建观察使王潮治所',1],
  ],
  '威武军（王潮）': [
    ['治所','福州',119.29,26.08,896,897,'今福建福州，威武军治所',1],
  ],
  '威武军（王审知）': [
    ['治所','福州',119.29,26.08,898,908,'今福建福州，威武军治所',1],
  ],
  '安西都护府': [
    ['治所','龟兹',82.98,41.72,658,763,'今新疆库车一带'],
  ],
  '安西都护府（孤悬坚守）': [
    ['治所','龟兹',82.98,41.72,764,789,'今新疆库车一带'],
  ],
  '北庭都护府': [
    ['治所','庭州',89.22,44.08,702,763,'今新疆吉木萨尔北庭故城'],
  ],
  '西域都护府': [
    ['治所','乌垒',84.18,41.78,-60,8,'今新疆轮台一带'],
  ],
  '吐蕃': [
    ['都城','逻些',91.13,29.66,633,842,'今西藏拉萨'],
    ['重镇','沙州',94.66,40.14,786,847,'今甘肃敦煌'],
  ],
  '南诏': [
    ['都城','太和城',100.20,25.63,739,778,'今云南大理太和城遗址'],
    ['都城','羊苴咩城',100.15,25.69,779,901,'今云南大理古城一带'],
  ],
  '大长和': [
    ['都城','羊苴咩城',100.15,25.69,902,927,'今云南大理古城一带'],
  ],
  '大天兴': [
    ['都城','羊苴咩城',100.15,25.69,928,928,'今云南大理古城一带'],
  ],
  '大义宁': [
    ['都城','羊苴咩城',100.15,25.69,929,936,'今云南大理古城一带'],
  ],
  '后梁': [
    ['都城','开封府',114.35,34.80,907,908,'今河南开封，朱温即位后改汴州为开封府，称东都'],
    ['重镇','洛阳',112.46,34.65,907,908,'今河南洛阳，唐末东都，后梁西都'],
    ['都城','洛阳',112.46,34.65,909,912,'今河南洛阳'],
    ['重镇','开封府',114.35,34.80,909,912,'今河南开封'],
    ['都城','开封府',114.35,34.80,913,922,'今河南开封'],
    ['重镇','洛阳',112.46,34.65,913,922,'今河南洛阳'],
  ],
  '后唐': [
    ['都城','洛阳',112.46,34.65,923,935,'今河南洛阳'],
    ['重镇','晋阳',112.47,37.72,923,935,'今山西太原晋源'],
  ],
  '后晋': [
    ['都城','洛阳',112.46,34.65,936,936,'今河南洛阳'],
    ['都城','开封府',114.35,34.80,937,946,'今河南开封'],
  ],
  '后汉': [
    ['都城','开封府',114.35,34.80,947,950,'今河南开封'],
  ],
  '后周': [
    ['都城','开封府',114.35,34.80,951,959,'今河南开封'],
  ],
  '吴': [
    ['都城','广陵',119.44,32.40,910,919,'今江苏扬州'],
    ['都城','江都府',119.44,32.40,920,936,'今江苏扬州'],
  ],
  '吴越': [
    ['都城','杭州',120.16,30.23,907,977,'今浙江杭州吴山一带'],
    ['重镇','越州',120.58,30.00,907,977,'今浙江绍兴'],
    ['治所','明州',121.55,29.88,907,977,'今浙江宁波',2],
    ['治所','温州',120.65,28.02,907,977,'今浙江温州',2],
    ['治所','婺州',119.65,29.09,907,977,'今浙江金华',3],
  ],
  '前蜀': [
    ['都城','成都',104.07,30.67,907,924,'今四川成都'],
  ],
  '后蜀': [
    ['都城','成都',104.07,30.67,934,964,'今四川成都'],
  ],
  '楚（马楚）': [
    // 《新五代史·楚世家》天成二年，马殷以潭州为长沙府。
    ['治所','潭州',112.98,28.20,907,926,'今湖南长沙，马殷受封楚王后仍治潭州'],
    ['都城','长沙府',112.98,28.20,927,950,'今湖南长沙'],
  ],
  '闽': [
    ['都城','福州',119.29,26.08,909,932,'今福建福州'],
    ['都城','长乐府',119.29,26.08,933,944,'今福建福州'],
    ['重镇','泉州',118.60,24.91,909,944,'今福建泉州'],
  ],
  '大越（刘岩）': [
    ['都城','兴王府',113.27,23.13,917,917,'今广东广州，刘岩称帝后改广州为兴王府'],
  ],
  '南汉': [
    ['都城','兴王府',113.27,23.13,918,970,'今广东广州'],
  ],
  '荆南（南平）': [
    ['都城','江陵',112.19,30.36,924,962,'今湖北荆州'],
  ],
  '齐（徐知诰）': [
    ['都城','金陵',118.80,32.04,937,938,'今江苏南京'],
    ['重镇','洪州',115.89,28.68,937,938,'今江西南昌'],
  ],
  '南唐': [
    ['都城','金陵',118.80,32.04,939,960,'今江苏南京'],
    ['都城','南昌府',115.89,28.68,961,961,'今江西南昌'],
    ['都城','金陵',118.80,32.04,962,974,'今江苏南京'],
    ['重镇','洪州',115.89,28.68,939,958,'今江西南昌'],
  ],
  '北汉': [
    ['都城','太原府',112.47,37.72,951,978,'今山西太原晋源'],
  ],
  '清源军': [
    ['治所','泉州',118.60,24.91,949,977,'今福建泉州'],
  ],
  '北宋': [
    ['都城','东京开封府',114.35,34.80,960,1126,'今河南开封'],
    ['重镇','西京河南府',112.46,34.65,960,1126,'今河南洛阳'],
    ['重镇','杭州',120.16,30.25,978,1126,'今浙江杭州'],
    ['重镇','泉州',118.60,24.91,978,1126,'今福建泉州'],
    ['重镇','成都府',104.07,30.67,1059,1126,'今四川成都'],
    ['重镇','太原府',112.55,37.88,1059,1125,'今山西太原'],
    ['重镇','苏州',120.62,31.31,978,1112,'今江苏苏州'],
    ['重镇','平江府',120.62,31.31,1113,1126,'今江苏苏州，又称平江城'],
    ['治所','越州',120.58,30.00,978,1126,'今浙江绍兴',2],
    ['治所','明州',121.55,29.88,978,1126,'今浙江宁波',2],
    ['治所','福州',119.29,26.08,978,1126,'今福建福州',2],
    ['治所','江陵府',112.19,30.36,963,1126,'今湖北荆州',1],
    ['重镇','广州',113.27,23.13,971,1126,'今广东广州',1],
    ['治所','真定府',114.57,38.14,1048,1126,'今河北正定',2],
  ],
  '契丹': [
    ['都城','皇都',119.36,43.96,918,937,'今内蒙古巴林左旗辽上京遗址'],
    ['都城','上京临潢府',119.36,43.96,938,946,'今内蒙古巴林左旗辽上京遗址'],
    ['重镇','南京幽都府',116.34,39.88,938,946,'今北京城区西南'],
  ],
  '辽': [
    ['都城','上京临潢府',119.36,43.96,947,1119,'今内蒙古巴林左旗辽上京遗址'],
    ['重镇','中京大定府',119.29,41.57,1007,1121,'今内蒙古宁城辽中京遗址'],
    ['重镇','南京析津府',116.34,39.88,1012,1122,'今北京城区西南'],
    ['重镇','南京幽都府',116.34,39.88,947,1011,'今北京城区西南'],
    ['重镇','东京辽阳府',123.18,41.27,947,1115,'今辽宁辽阳'],
    ['重镇','西京大同府',113.30,40.10,1044,1121,'今山西大同'],
  ],
  '西夏': [
    ['都城','兴庆府',106.27,38.47,1038,1204,'今宁夏银川'],
    ['都城','中兴府',106.27,38.47,1205,1226,'今宁夏银川'],
    ['重镇','甘州',100.45,38.93,1038,1226,'今甘肃张掖'],
    ['重镇','凉州',102.64,37.93,1038,1226,'今甘肃武威'],
    ['重镇','沙州',94.61,40.15,1053,1225,'今甘肃敦煌',2],
  ],
  '大理': [
    ['都城','羊苴咩城',100.15,25.69,937,1252,'今云南大理古城一带'],
    ['重镇','鄯阐',102.71,25.04,937,1252,'今云南昆明一带'],
  ],
  '金': [
    ['都城','会宁',126.96,45.52,1115,1137,'今黑龙江哈尔滨阿城金上京遗址'],
    ['都城','上京会宁府',126.96,45.52,1138,1152,'今黑龙江哈尔滨阿城金上京遗址'],
    ['都城','中都',116.32,39.88,1153,1213,'今北京金中都遗址一带'],
    ['都城','南京开封府',114.35,34.80,1214,1232,'今河南开封'],
    ['行在','蔡州',114.36,33.01,1233,1233,'今河南汝南，金末朝廷驻地'],
    ['重镇','汴京',114.35,34.80,1128,1152,'今河南开封'],
    ['重镇','南京开封府',114.35,34.80,1153,1213,'今河南开封'],
    ['重镇','东京辽阳府',123.18,41.27,1116,1214,'今辽宁辽阳'],
    ['重镇','西京大同府',113.30,40.10,1122,1209,'今山西大同'],
    ['治所','北京大定府',119.29,41.57,1153,1214,'今内蒙古宁城辽中京遗址',2],
    ['治所','济南府',117.02,36.67,1137,1212,'今山东济南',2],
  ],
  '南宋': [
    ['都城','南京应天府',115.65,34.39,1127,1127,'今河南商丘，宋高宗在此即位，年内移驻扬州'],
    ['行在','扬州',119.44,32.40,1128,1128,'今江苏扬州'],
    ['行在','越州',120.58,30.00,1130,1130,'今浙江绍兴，高宗行在'],
    ['行在','临安府',120.17,30.23,1132,1136,'今浙江杭州，高宗行在'],
    ['行在','建康府',118.80,32.05,1137,1137,'今江苏南京，高宗行在'],
    ['行在','临安府',120.17,30.23,1138,1275,'今浙江杭州凤凰山宋城一带'],
    ['重镇','建康府',118.80,32.05,1129,1136,'今江苏南京'],
    ['重镇','建康府',118.80,32.05,1138,1274,'今江苏南京'],
    ['重镇','泉州',118.60,24.91,1127,1275,'今福建泉州'],
    ['重镇','平江府',120.62,31.31,1127,1275,'今江苏苏州'],
    ['重镇','襄阳府',112.15,32.01,1127,1272,'今湖北襄阳'],
    ['行在','绍兴府',120.58,30.00,1131,1131,'今浙江绍兴，高宗行在'],
    ['治所','绍兴府',120.58,30.00,1132,1275,'今浙江绍兴',2],
    ['治所','明州',121.55,29.88,1127,1193,'今浙江宁波',2],
    ['治所','庆元府',121.55,29.88,1194,1275,'今浙江宁波',2],
    ['治所','鄂州',114.31,30.55,1127,1273,'今湖北武汉武昌',2],
    ['治所','潭州',112.98,28.20,1127,1274,'今湖南长沙',2],
    ['治所','福州',119.29,26.08,1127,1275,'今福建福州',1],
    ['重镇','广州',113.27,23.13,1127,1275,'今广东广州',1],
    ['治所','隆兴府',115.89,28.68,1165,1274,'今江西南昌',2],
    ['治所','重庆府',106.58,29.56,1189,1275,'今重庆渝中',2],
    ['治所','成都府',104.07,30.67,1127,1235,'今四川成都',1],
  ],
  '南宋（闽广行朝）': [
    ['行在','福安府',119.29,26.08,1276,1276,'今福建福州，端宗在此即位'],
    ['行在','碙洲',110.60,20.91,1278,1278,'通常认为在今广东湛江硇洲岛'],
  ],
  '大蒙古国': [
    ['都城','哈剌和林',102.84,47.20,1235,1259,'今蒙古国哈拉和林'],
    ['都城','开平府',116.19,42.36,1260,1262,'今内蒙古正蓝旗元上都遗址'],
    ['都城','上都',116.19,42.36,1263,1263,'今内蒙古正蓝旗元上都遗址'],
    ['都城','中都',116.38,39.95,1264,1270,'今北京元大都一带'],
  ],
  '元': [
    ['都城','中都',116.38,39.95,1271,1271,'今北京，次年改称大都'],
    ['都城','大都',116.40,39.93,1272,1367,'今北京城区'],
    ['重镇','上都',116.19,42.36,1271,1357,'今内蒙古正蓝旗元上都遗址'],
    ['重镇','杭州路',120.16,30.25,1278,1357,'今浙江杭州'],
    ['重镇','泉州路',118.60,24.91,1278,1356,'今福建泉州'],
    ['重镇','平江路',120.62,31.31,1276,1355,'今江苏苏州'],
    ['治所','庆元路',121.55,29.88,1277,1347,'今浙江宁波',2],
    ['治所','绍兴路',120.58,30.00,1276,1350,'今浙江绍兴',2],
    ['治所','婺州路',119.65,29.09,1276,1350,'今浙江金华',3],
    ['治所','中庆路',102.71,25.04,1276,1362,'今云南昆明，云南行省治所',1],
    ['治所','武昌路',114.31,30.55,1301,1350,'今湖北武汉武昌',2],
    ['治所','福州路',119.29,26.08,1279,1356,'今福建福州',2],
  ],
  '元梁王': [
    ['治所','中庆路',102.71,25.04,1363,1367,'今云南昆明，元梁王驻地',1],
  ],
  '明': [
    ['都城','应天府',118.83,32.04,1368,1420,'今江苏南京明故宫一带'],
    ['都城','京师',116.40,39.92,1421,1643,'今北京故宫一带'],
    ['重镇','南京',118.83,32.04,1421,1643,'今江苏南京明故宫一带'],
    ['重镇','苏州府',120.62,31.31,1368,1643,'今江苏苏州'],
    ['重镇','杭州府',120.16,30.25,1368,1643,'今浙江杭州'],
    ['重镇','广州府',113.27,23.13,1368,1643,'今广东广州'],
    ['重镇','西安府',108.94,34.26,1369,1642,'今陕西西安'],
    ['治所','宁波府',121.55,29.88,1381,1643,'今浙江宁波',2],
    ['治所','绍兴府',120.58,30.00,1368,1643,'今浙江绍兴',2],
    ['治所','开封府',114.35,34.80,1368,1641,'今河南开封',2],
    ['治所','武昌府',114.31,30.55,1368,1642,'今湖北武汉武昌',1],
    ['治所','济南府',117.02,36.67,1368,1643,'今山东济南',2],
    ['治所','太原府',112.55,37.88,1368,1643,'今山西太原',2],
    ['治所','成都府',104.07,30.67,1371,1643,'今四川成都',1],
    ['治所','云南府',102.71,25.04,1382,1643,'今云南昆明',1],
    ['治所','福州府',119.29,26.08,1368,1643,'今福建福州',2],
  ],
  '后金': [
    ['都城','赫图阿拉',124.85,41.71,1616,1620,'今辽宁新宾赫图阿拉城'],
    ['都城','辽阳',123.18,41.27,1621,1624,'今辽宁辽阳'],
    ['都城','沈阳',123.46,41.80,1625,1633,'今辽宁沈阳'],
    ['都城','盛京',123.46,41.80,1634,1635,'今辽宁沈阳'],
  ],
  '清': [
    ['都城','盛京',123.46,41.80,1636,1643,'今辽宁沈阳'],
    ['都城','京师',116.40,39.92,1644,1911,'今北京故宫一带'],
    ['重镇','盛京',123.46,41.80,1644,1911,'今辽宁沈阳'],
    ['重镇','江宁府',118.80,32.05,1645,1852,'今江苏南京'],
    ['重镇','江宁府',118.80,32.05,1864,1911,'今江苏南京'],
    ['重镇','苏州府',120.62,31.31,1645,1911,'今江苏苏州'],
    ['重镇','广州府',113.27,23.13,1650,1911,'今广东广州'],
    ['重镇','杭州府',120.16,30.25,1645,1911,'今浙江杭州'],
    ['重镇','迪化',87.62,43.80,1763,1911,'今新疆乌鲁木齐'],
    ['治所','台湾府',120.20,23.00,1684,1886,'今台湾台南',2],
    ['治所','台南府',120.20,23.00,1887,1894,'今台湾台南',2],
    ['治所','台北府',121.51,25.04,1879,1894,'今台湾台北',2],
    ['治所','惠远城',80.91,43.93,1763,1863,'今新疆霍城，伊犁将军驻地',1],
    ['治所','惠远城',80.91,43.98,1894,1911,'今新疆霍城，伊犁将军驻地',1],
    ['重镇','上海县',121.49,31.23,1843,1911,'今上海，开埠后的上海县城',2],
    ['治所','天津府',117.19,39.14,1731,1911,'今天津',2],
    ['治所','福州府',119.29,26.08,1646,1673,'今福建福州',2],
    ['治所','福州府',119.29,26.08,1676,1911,'今福建福州',2],
    ['治所','成都府',104.07,30.67,1660,1672,'今四川成都',1],
    ['治所','成都府',104.07,30.67,1681,1911,'今四川成都',1],
    ['治所','云南府',102.71,25.04,1661,1672,'今云南昆明',1],
    ['治所','云南府',102.71,25.04,1682,1911,'今云南昆明',1],
    ['治所','济南府',117.02,36.67,1645,1911,'今山东济南',2],
  ],
  '大顺（李自成）': [
    ['都城','西京',108.94,34.26,1644,1644,'今陕西西安，李自成在此建立大顺政权'],
  ],
  '大西（张献忠）': [
    ['都城','西京',104.07,30.67,1644,1644,'今四川成都'],
  ],
  '南明': [
    ['都城','南京',118.83,32.04,1644,1644,'今江苏南京'],
    ['行在','福京',119.30,26.07,1645,1645,'今福建福州，隆武政权'],
    ['行在','肇庆',112.46,23.05,1646,1646,'今广东肇庆，永历帝在此即位'],
    ['行在','安龙',105.49,25.11,1652,1655,'今贵州安龙，永历政权'],
    ['行在','昆明',102.71,25.04,1656,1658,'今云南昆明，永历政权'],
  ],
  '南明（明郑）': [
    ['治所','安平',120.16,23.00,1662,1682,'今台湾台南安平'],
  ],
  '太平天国': [
    ['都城','天京',118.80,32.05,1853,1863,'今江苏南京'],
    ['重镇','安庆',117.05,30.52,1853,1860,'今安徽安庆'],
  ],
  '中华民国': [
    ['首都','北京',116.40,39.92,1912,1915,'今北京，1912年临时政府迁入'],
    ['首都','南京',118.80,32.05,1928,1936,'今江苏南京'],
    ['战时首都','重庆',106.58,29.56,1937,1945,'今重庆渝中，国民政府战时驻地'],
    ['重镇','上海',121.49,31.23,1912,1936,'今上海'],
    ['重镇','广州',113.27,23.13,1928,1937,'今广东广州'],
    ['重镇','成都',104.07,30.67,1928,1945,'今四川成都'],
    ['重镇','北平',116.40,39.92,1928,1936,'今北京',2],
    ['重镇','汉口',114.28,30.59,1929,1937,'今湖北武汉汉口',2],
    ['重镇','昆明',102.71,25.04,1938,1945,'今云南昆明，抗战时期西南联大所在地',1],
    ['重镇','西安',108.94,34.26,1936,1945,'今陕西西安',2],
    ['重镇','长沙',112.98,28.20,1937,1943,'今湖南长沙',2],
  ],
  '北洋政府 · 皖系（段祺瑞）': [
    ['首都','北京',116.40,39.92,1916,1919,'今北京'],
  ],
  '北洋政府 · 直系（曹锟 · 吴佩孚）': [
    ['首都','北京',116.40,39.92,1920,1923,'今北京'],
  ],
  '北洋政府 · 奉系（张作霖）': [
    ['首都','北京',116.40,39.92,1924,1925,'今北京'],
  ],
  '安国军政府 · 奉系（张作霖）': [
    ['治所','北京',116.40,39.92,1927,1927,'今北京'],
  ],
  '国民政府': [
    ['治所','广州',113.27,23.13,1926,1926,'今广东广州'],
    ['首都','南京',118.80,32.05,1927,1927,'今江苏南京'],
    ['重镇','武汉',114.28,30.59,1927,1927,'今湖北武汉，武汉国民政府驻地'],
  ],
  '伪满洲国（日占）': [
    ['都城','新京',125.32,43.89,1932,1944,'今吉林长春'],
    ['重镇','奉天',123.46,41.80,1932,1944,'今辽宁沈阳'],
  ],
  '台湾（日占）': [
    ['治所','台北',121.51,25.04,1895,1944,'今台湾台北'],
  ],
  '高句丽': [
    ['都城','国内城',126.19,41.12,9,426,'今吉林集安国内城遗址'],
    ['都城','平壤',125.75,39.03,427,667,'今朝鲜平壤一带'],
  ],
  '百济': [
    ['都城','汉城',127.11,37.53,25,474,'今韩国首尔东部一带'],
    ['都城','熊津',127.13,36.46,475,537,'今韩国公州'],
    ['都城','泗沘',126.92,36.28,538,659,'今韩国扶余'],
  ],
  '新罗': [
    ['都城','金城',129.22,35.83,9,935,'今韩国庆州'],
  ],
  '高丽': [
    ['都城','开京',126.56,37.97,936,1231,'今朝鲜开城'],
    ['都城','江都',126.49,37.75,1232,1269,'今韩国江华岛'],
    ['都城','开京',126.56,37.97,1270,1387,'今朝鲜开城'],
  ],
  '朝鲜': [
    ['都城','汉城',126.98,37.57,1394,1896,'今韩国首尔'],
    ['重镇','平壤',125.75,39.03,1392,1896,'今朝鲜平壤'],
  ],
  '渤海': [
    ['都城','上京龙泉府',129.17,44.12,755,784,'今黑龙江宁安渤海上京遗址'],
    ['都城','上京龙泉府',129.17,44.12,794,924,'今黑龙江宁安渤海上京遗址'],
  ],
  '大瞿越': [
    ['都城','华闾',105.91,20.28,979,1009,'今越南宁平华闾古都'],
    ['都城','升龙',105.84,21.04,1010,1053,'今越南河内升龙皇城'],
  ],
  '大越（安南）': [
    ['都城','升龙',105.84,21.04,1054,1396,'今越南河内升龙皇城'],
  ],
  '西藏': [
    ['治所','拉萨',91.13,29.66,1642,1726,'今西藏拉萨，甘丹颇章政权驻地'],
  ],
  '西藏（驻藏大臣）': [
    ['治所','拉萨',91.13,29.66,1727,1758,'今西藏拉萨'],
  ],
  '高昌回鹘': [
    ['都城','高昌',89.53,42.85,960,1126,'今新疆吐鲁番高昌故城'],
  ],
  '喀喇汗王朝': [
    ['重镇','喀什噶尔',75.99,39.47,960,1126,'今新疆喀什'],
  ],
  '蒙古人民共和国': [
    ['首都','乌兰巴托',106.92,47.92,1924,1945,'今蒙古国乌兰巴托'],
  ],
}).map(([polity, places]) => [
  polity,
  places.map(([kind, name, lon, lat, from, to, modern, priority = 1]) => ({
    kind, name, lon, lat, from, to, modern, polity, priority,
  })),
]));

function isCapital(city) {
  return city.kind === '都城' || city.kind === '行在' || city.kind.endsWith('首都');
}
// generate place periods
const historicPeriods = {"洛阳":[[-256,-203,"洛阳",112.69,34.73],[24,24,"雒阳",112.69,34.73],[189,219,"雒阳",112.69,34.73],[311,364,"洛阳",112.69,34.73],[384,493,"洛阳",112.69,34.73],[534,576,"洛阳",112.69,34.73],[581,604,"洛阳",112.69,34.73],[885,903,"洛阳",112.46,34.65],[937,959,"洛阳",112.46,34.65],[1127,1945,"洛阳",112.46,34.65]],"天水":[[-206,435,"上邽"],[436,556,"上封"],[557,848,"上邽"],[849,929,"上邽镇"],[930,1040,"上邽"],[1041,1912,"秦州"],[1913,1945,"天水"]],"广州":[[-214,279,"番禺"],[280,600,"广州"],[601,605,"番州"],[606,606,"广州"],[607,620,"南海郡"],[621,741,"广州"],[742,757,"南海郡"],[758,916,"广州"],[917,970,"兴王府"],[971,1277,"广州"],[1278,1367,"广州路"],[1368,1911,"广州府"],[1912,1945,"广州"]],"成都":[[-403,756,"成都"],[757,980,"成都府"],[981,987,"益州"],[988,993,"成都府"],[994,1058,"益州"],[1059,1235,"成都府"],[1236,1275,"成都"],[1276,1370,"成都路"],[1371,1643,"成都府"],[1644,1646,"西京"],[1647,1911,"成都府"],[1912,1945,"成都"]],"太原":[[-209,950,"晋阳",112.47,37.72],[979,981,"唐明镇",112.55,37.88],[982,1058,"并州",112.55,37.88],[1126,1217,"太原府",112.55,37.88],[1218,1304,"太原路",112.55,37.88],[1305,1367,"冀宁路",112.55,37.88],[1644,1911,"太原府",112.55,37.88],[1912,1945,"太原",112.55,37.88]],"汉中":[[-312,553,"南郑"],[554,580,"梁州"],[581,617,"南郑"],[618,741,"梁州"],[742,757,"汉中郡"],[758,783,"梁州"],[784,1235,"兴元府"],[1236,1264,"南郑"],[1265,1369,"兴元路"],[1370,1912,"汉中府"],[1913,1945,"南郑"]],"南阳":[[-206,13,"宛"],[14,22,"南阳"],[23,576,"宛"],[577,582,"上宛"],[583,697,"南阳"],[698,704,"武台"],[705,1945,"南阳"]],"*118.35,36.82":[[-209,-181,"临淄"]],"开封":[[-225,620,"浚仪"],[621,741,"汴州"],[742,757,"陈留郡"],[758,884,"汴州"],[923,936,"汴州"],[1127,1127,"汴京"],[1233,1287,"汴京"],[1288,1367,"汴梁路"],[1642,1642,"开封"],[1662,1911,"开封府"],[1912,1945,"开封"]],"邯郸":[[-228,1945,"邯郸"]],"北京":[[-226,617,"蓟",116.34,39.88],[618,741,"幽州",116.34,39.88],[742,757,"范阳郡",116.34,39.88],[758,937,"幽州",116.34,39.88],[1123,1124,"燕山府",116.34,39.88],[1125,1152,"燕京",116.34,39.88],[1214,1214,"中都",116.32,39.88],[1215,1263,"燕京",116.32,39.88],[1368,1402,"北平府",116.4,39.92],[1403,1420,"北京",116.4,39.92],[1926,1926,"北京",116.4,39.92],[1937,1944,"北京",116.4,39.92],[1945,1945,"北平",116.4,39.92]],"荆州":[[-278,13,"江陵",112.19,30.36],[14,22,"江陆",112.19,30.36],[23,759,"江陵",112.19,30.36],[760,1173,"江陵府",112.19,30.36],[1174,1176,"荆南府",112.19,30.36],[1177,1275,"江陵府",112.19,30.36],[1276,1328,"江陵路",112.19,30.36],[1329,1363,"中兴路",112.19,30.36],[1364,1911,"荆州府",112.19,30.36],[1912,1945,"江陵",112.19,30.36]],"鄂州":[[-223,-222,"鄂",114.9,30.38],[-221,220,"鄂县",114.9,30.38],[221,266,"武昌",114.9,30.4],[267,1220,"武昌县",114.9,30.4],[1221,1300,"寿昌",114.9,30.4],[1301,1912,"武昌县",114.9,30.4],[1913,1913,"寿昌县",114.9,30.4],[1914,1945,"鄂城县",114.9,30.4]],"商丘":[[-296,-287,"商丘",115.65,34.41],[-286,597,"睢阳",115.65,34.39],[598,620,"宋城",115.65,34.39],[621,741,"宋州",115.65,34.39],[742,757,"睢阳郡",115.65,34.39],[758,1005,"宋州",115.65,34.39],[1006,1013,"应天府",115.65,34.39],[1014,1126,"南京应天府",115.65,34.39],[1128,1129,"应天府",115.65,34.39],[1130,1367,"归德府",115.65,34.39],[1368,1502,"归德州",115.65,34.39],[1511,1544,"归德州",115.65,34.41],[1545,1912,"归德府",115.65,34.41],[1913,1945,"商丘",115.65,34.41]],"南京":[[211,211,"秣陵",118.8,32.05],[212,279,"建业",118.8,32.05],[280,280,"秣陵",118.8,32.05],[281,281,"建业",118.8,32.05],[282,312,"建邺",118.8,32.05],[313,588,"建康",118.8,32.05],[589,589,"蒋州",118.7347,32.08527],[590,619,"江宁县",118.76899,32.05256],[620,624,"归化县",118.76899,32.05256],[625,625,"金陵县",118.76899,32.05256],[626,632,"白下县",118.76,32.1],[633,634,"白下县",118.76899,32.05256],[635,760,"江宁县",118.76899,32.05256],[761,886,"上元县",118.76899,32.05256],[887,919,"升州",118.8,32.05],[920,936,"金陵府",118.8,32.05],[937,974,"金陵",118.8,32.05],[975,1017,"升州",118.8,32.05],[1018,1128,"江宁府",118.8,32.05],[1129,1276,"建康府",118.8,32.05],[1277,1328,"建康路",118.8,32.05],[1329,1355,"集庆路",118.8,32.05],[1356,1420,"应天府",118.8,32.05],[1421,1644,"南京",118.8,32.05],[1645,1852,"江宁府",118.8,32.05],[1853,1863,"天京",118.8,32.05],[1864,1911,"江宁府",118.8,32.05],[1912,1945,"南京",118.8,32.05]],"襄阳":[[208,620,"襄阳"],[621,741,"襄州"],[742,757,"襄阳郡"],[758,1118,"襄州"],[1119,1272,"襄阳府"],[1273,1363,"襄阳路"],[1364,1911,"襄阳府"],[1912,1945,"襄阳"]],"徐州":[[-223,-1,"彭城"],[1,582,"彭城"],[583,606,"徐州"],[607,620,"彭城郡"],[621,741,"徐州"],[742,757,"彭城郡"],[758,1732,"徐州"],[1733,1911,"徐州府"],[1912,1945,"徐州"]],"西安":[[23,581,"长安",108.87,34.3],[904,1278,"京兆府",108.94,34.26],[1279,1311,"安西路",108.94,34.26],[1312,1368,"奉元路",108.94,34.26],[1643,1643,"西安",108.94,34.26],[1645,1911,"西安府",108.94,34.26],[1912,1935,"西安",108.94,34.26]],"敦煌":[[9,514,"敦煌",94.66,40.14],[515,606,"瓜州",94.66,40.14],[607,621,"敦煌郡",94.61,40.15],[622,632,"西沙州",94.61,40.15],[633,741,"沙州",94.61,40.15],[758,1279,"沙州",94.61,40.15],[1280,1404,"沙州路",94.61,40.15],[1405,1527,"沙州卫",94.61,40.15],[1723,1759,"沙州",94.61,40.15],[1760,1945,"敦煌县",94.61,40.15]],"长沙":[[-202,13,"临湘"],[14,22,"抚睦"],[23,588,"临湘"],[589,606,"潭州"],[607,620,"长沙郡"],[621,741,"潭州"],[742,757,"长沙郡"],[758,926,"潭州"],[927,950,"长沙府"],[951,1276,"潭州"],[1277,1328,"潭州路"],[1329,1363,"天临路"],[1364,1371,"潭州府"],[1372,1911,"长沙府"],[1912,1945,"长沙"]],"苏州":[[-222,-1,"吴县"],[1,8,"吴县"],[9,22,"泰德县"],[23,588,"吴县"],[589,590,"苏州"],[591,623,"吴县",120.58842,31.27687],[624,741,"苏州"],[742,757,"吴郡"],[758,1112,"苏州",120.62,31.31,"重镇"],[1113,1275,"平江府",120.62,31.31,"重镇"],[1276,1355,"平江路",120.62,31.31,"重镇"],[1356,1356,"隆平府",120.62,31.31,"重镇"],[1357,1366,"平江路",120.62,31.31,"重镇"],[1367,1911,"苏州府",120.62,31.31,"重镇"],[1912,1945,"苏州",120.62,31.31,"重镇"]],"南昌":[[-202,13,"南昌"],[14,22,"宜善"],[23,588,"南昌"],[589,606,"洪州"],[607,617,"豫章郡"],[618,741,"洪州"],[742,757,"豫章郡"],[758,958,"洪州"],[959,974,"南昌府"],[975,1162,"洪州"],[1163,1276,"隆兴府"],[1277,1283,"隆兴路"],[1284,1361,"龙兴路"],[1362,1362,"洪都府"],[1363,1911,"南昌府"],[1912,1945,"南昌"]],"绍兴":[[-222,-1,"山阴"],[1,588,"山阴"],[589,604,"吴州"],[605,606,"越州"],[607,620,"会稽郡"],[621,741,"越州"],[742,757,"会稽郡"],[758,1130,"越州"],[1131,1275,"绍兴府"],[1276,1366,"绍兴路"],[1367,1911,"绍兴府"],[1912,1945,"绍兴"]],"许昌":[[-230,-1,"许县",114.00971,33.99189],[1,195,"许县",114.00971,33.99189],[196,219,"许都",114.00971,33.99189],[220,220,"许县",114.00971,33.99189],[221,422,"许昌",114.00971,33.99189],[423,445,"颍阴县",113.81975,34.03139],[539,548,"颍阴县",113.81975,34.03139],[549,580,"颍川郡",113.81975,34.03139],[581,606,"许州",113.81975,34.03139],[607,620,"颍川郡",113.81975,34.03139],[621,741,"许州",113.81975,34.03139],[742,757,"颍川郡",113.81975,34.03139],[758,1079,"许州",113.81975,34.03139],[1080,1127,"颍昌府",113.81975,34.03139],[1128,1733,"许州",113.81975,34.03139],[1734,1740,"许州府",113.81975,34.03139],[1741,1912,"许州",113.81975,34.03139],[1913,1945,"许昌县",113.81975,34.03139]],"*114.41,36.29":[[191,579,"邺"]],"重庆":[[201,486,"江州"],[487,560,"垫江"],[561,582,"巴县"],[583,606,"渝州"],[607,617,"巴郡"],[618,741,"渝州"],[742,757,"南平郡"],[758,1101,"渝州"],[1102,1188,"恭州"],[1189,1278,"重庆府"],[1279,1362,"重庆路"],[1363,1370,"重庆"],[1371,1911,"重庆府"],[1912,1945,"重庆"]],"武汉":[[223,453,"夏口",114.31,30.55],[454,588,"郢州",114.31,30.55],[589,606,"鄂州",114.31,30.55],[607,620,"江夏郡",114.31,30.55],[621,741,"鄂州",114.31,30.55],[742,757,"江夏郡",114.31,30.55],[758,1276,"鄂州",114.31,30.55],[1277,1300,"鄂州路",114.31,30.55],[1301,1363,"武昌路",114.31,30.55],[1364,1911,"武昌府",114.31,30.55],[1912,1926,"武昌",114.31,30.55],[1927,1928,"武汉",114.28,30.59],[1929,1945,"汉口",114.28,30.59]],"辽阳":[[238,403,"襄平"],[404,668,"辽东城"],[669,697,"辽城"],[919,928,"东平郡"],[929,937,"南京"],[938,946,"东京辽阳府"],[1215,1620,"辽阳"],[1625,1945,"辽阳"]],"镇江":[[317,588,"京口"],[589,619,"延陵县"],[620,623,"丹徒县"],[624,741,"润州"],[742,757,"丹阳郡"],[758,1112,"润州"],[1113,1275,"镇江府"],[1276,1355,"镇江路"],[1356,1356,"江淮府"],[1357,1911,"镇江府"],[1912,1927,"丹徒县"],[1928,1945,"镇江"]],"临汾":[[-206,-1,"平阳",111.41473,36.05806],[1,13,"平阳",111.41473,36.05806],[14,22,"香平",111.41473,36.05806],[23,444,"平阳",111.41473,36.05806],[487,580,"平阳",111.41473,36.05806],[581,582,"平河县",111.51543,36.07804],[583,606,"临汾县",111.51543,36.07804],[607,617,"临汾郡",111.51543,36.07804],[618,741,"晋州",111.51543,36.07804],[742,757,"平阳郡",111.51543,36.07804],[758,909,"晋州",111.51543,36.07804],[910,935,"临汾县",111.51543,36.07804],[936,1115,"晋州",111.51543,36.07804],[1116,1233,"平阳府",111.51543,36.07804],[1234,1304,"平阳路",111.51543,36.07804],[1305,1367,"晋宁路",111.51543,36.07804],[1368,1911,"平阳府",111.51543,36.07804],[1912,1945,"临汾县",111.51543,36.07804]],"邢台":[[319,351,"襄国"],[496,588,"襄国"],[589,595,"龙冈县"],[596,606,"邢州"],[607,617,"襄国郡"],[618,741,"邢州"],[742,757,"巨鹿郡"],[758,1117,"邢州"],[1118,1128,"信德府"],[1129,1261,"邢州"],[1262,1264,"顺德府"],[1265,1367,"顺德路"],[1368,1911,"顺德府"],[1912,1945,"邢台"]],"武威":[[376,580,"姑臧"],[581,606,"凉州"],[607,617,"武威郡"],[618,741,"凉州"],[742,757,"武威郡"],[758,1037,"凉州"],[1227,1375,"凉州"],[1376,1723,"凉州卫"],[1724,1912,"凉州府"],[1913,1945,"武威"]],"朝阳":[[350,396,"龙城"],[436,580,"营州"],[581,606,"龙城"],[607,617,"柳城"],[618,695,"营州"],[723,741,"营州"],[742,757,"柳城郡"],[758,760,"营州"],[761,915,"柳城"],[916,1040,"霸州"],[1041,1269,"兴中府"],[1270,1371,"兴中州"],[1774,1777,"三座塔厅"],[1778,1903,"朝阳县"],[1904,1912,"朝阳府"],[1913,1945,"朝阳"]],"张掖":[[412,553,"张掖"],[554,606,"甘州"],[607,618,"张掖郡"],[619,741,"甘州"],[742,757,"张掖郡"],[758,1724,"甘州"],[1725,1912,"甘州府"],[1913,1945,"张掖"]],"酒泉":[[-121,8,"禄福"],[9,24,"显德"],[25,264,"禄福"],[265,404,"福禄"],[420,438,"福禄"],[439,525,"酒泉"],[526,601,"福禄"],[602,604,"肃州"],[605,617,"福禄"],[618,618,"酒泉"],[619,741,"肃州"],[742,757,"酒泉郡"],[758,1270,"肃州"],[1271,1371,"肃州路"],[1372,1393,"肃州"],[1394,1723,"肃州卫"],[1724,1912,"肃州"],[1913,1945,"酒泉"]],"大同":[[730,741,"云州"],[742,757,"云中郡"],[758,1043,"云州"],[1210,1287,"大同府"],[1288,1373,"大同路"],[1374,1648,"大同府"],[1649,1651,"大同"],[1652,1911,"大同府"],[1912,1945,"大同"]],"扬州":[[589,617,"江都"],[618,619,"江都郡"],[620,623,"南兖州"],[624,625,"邗州"],[626,741,"扬州"],[742,757,"广陵郡"],[758,919,"扬州"],[920,955,"江都府"],[956,1276,"扬州"],[1277,1356,"扬州路"],[1357,1360,"淮海府"],[1361,1365,"维扬府"],[1366,1911,"扬州府"],[1912,1945,"扬州"]],"宁波":[[821,1193,"明州"],[1194,1276,"庆元府"],[1277,1366,"庆元路"],[1367,1380,"明州府"],[1381,1911,"宁波府"],[1912,1945,"宁波"]],"福州":[[725,741,"福州"],[742,757,"长乐郡"],[758,932,"福州"],[933,944,"长乐府"],[945,1275,"福州"],[1276,1276,"福安府"],[1277,1277,"福州"],[1278,1367,"福州路"],[1368,1644,"福州府"],[1645,1645,"福京"],[1646,1911,"福州府"],[1912,1945,"福州"]],"杭州":[[589,589,"钱唐县"],[590,606,"杭州"],[607,620,"余杭郡"],[621,741,"杭州"],[742,757,"余杭郡"],[758,1128,"杭州"],[1129,1277,"临安府"],[1278,1365,"杭州路"],[1366,1911,"杭州府"],[1912,1926,"杭县"],[1927,1945,"杭州"]],"金华":[[589,606,"婺州"],[607,620,"东阳郡"],[621,741,"婺州"],[742,757,"东阳郡"],[758,1275,"婺州"],[1276,1358,"婺州路"],[1359,1359,"宁越府"],[1360,1911,"金华府"],[1912,1945,"金华"]],"拉萨":[[843,1643,"拉萨"],[1759,1945,"拉萨"]],"大理":[[1253,1269,"羊苴咩城",100.15,25.69],[1270,1381,"大理路",100.15,25.69],[1382,1912,"大理府",100.15,25.69],[1913,1945,"大理县",100.15,25.69]],"温州":[[323,588,"永嘉郡"],[589,620,"永嘉"],[621,621,"嘉州"],[622,626,"东嘉州"],[627,674,"永嘉"],[675,741,"温州"],[742,757,"永嘉郡"],[758,1264,"温州"],[1265,1275,"瑞安府"],[1276,1367,"温州路"],[1368,1911,"温州府"],[1912,1945,"温州"]],"泉州":[[909,948,"泉州"],[949,963,"清源军"],[964,977,"平海军"],[978,1277,"泉州"],[1278,1368,"泉州路"],[1369,1911,"泉州府"],[1912,1945,"泉州"]],"*114.57,38.14":[[1127,1233,"真定府"],[1234,1367,"真定"],[1368,1722,"真定府"],[1723,1912,"正定府"],[1913,1945,"正定"]],"*119.29,41.57":[[1122,1152,"中京大定府",null,null,"重镇","金"]],"银川":[[678,1019,"怀远"],[1020,1037,"兴州"],[1227,1287,"中兴"],[1288,1369,"宁夏府路"],[1370,1724,"宁夏城"],[1725,1912,"宁夏府"],[1913,1943,"宁夏城"],[1944,1945,"银川"]],"昆明":[[937,1275,"鄯阐"],[1276,1380,"中庆路"],[1381,1643,"云南府"],[1644,1681,"昆明"],[1682,1911,"云南府"],[1912,1945,"昆明"]],"济南":[[-153,1115,"历城"],[1116,1264,"济南府"],[1265,1366,"济南路"],[1367,1911,"济南府"],[1912,1945,"济南"]],"*116.19,42.36":[[1264,1270,"上都",null,null,"重镇","大蒙古国"]],"沈阳":[[1296,1624,"沈阳"],[1912,1928,"奉天"],[1929,1930,"沈阳"],[1931,1931,"奉天"],[1945,1945,"沈阳"]],"乌鲁木齐":[[1912,1945,"迪化"]],"台北":[[1879,1894,"台北府"],[1895,1945,"台北"]],"*80.91,43.98":[[1882,1893,"惠远城"]],"上海":[[1292,1911,"上海县"],[1912,1945,"上海"]],"天津":[[1316,1403,"海津镇"],[1404,1724,"天津卫"],[1725,1730,"天津州"],[1731,1911,"天津府"],[1912,1945,"天津"]],"肇庆":[[622,741,"端州"],[742,757,"高要郡"],[758,1099,"端州"],[1100,1112,"兴庆军"],[1113,1117,"兴庆府"],[1118,1279,"肇庆府"],[1280,1367,"肇庆路"],[1368,1911,"肇庆府"],[1912,1945,"高要"]],"安庆":[[1260,1276,"安庆府"],[1277,1360,"安庆路"],[1361,1361,"宁江府"],[1362,1911,"安庆府"],[1912,1945,"安庆"]],"长春":[[1825,1888,"长春厅"],[1889,1912,"长春府"],[1913,1931,"长春县"],[1932,1944,"新京"],[1945,1945,"长春"]],"*125.75,39.03":[[668,675,"平壤",null,null,"治所","唐"],[918,1268,"平壤",null,null,"城邑","高丽"],[1269,1269,"平壤",null,null,"城邑","大蒙古国"],[1270,1270,"东宁府",null,null,"治所","大蒙古国"],[1271,1289,"东宁府",null,null,"治所","元"],[1290,1391,"平壤",null,null,"城邑","高丽"]],"*126.56,37.97":[[1232,1269,"开京",null,null,"城邑","高丽"],[1279,1350,"开京",null,null,"都城","高丽"]],"*129.17,44.12":[[785,793,"上京龙泉府",null,null,"城邑","渤海"]],"*105.84,21.04":[[1368,1396,"升龙",null,null,"都城","大越（安南）"]],"*89.53,42.85":[[979,1037,"高昌",null,null,"都城","高昌回鹘"]],"喀什":[[675,959,"疏勒"],[1127,1270,"喀什噶尔"],[1271,1367,"可失哈耳"],[1368,1643,"哈实哈儿"],[1644,1928,"喀什噶尔"],[1929,1945,"喀什"]]};
const historicBreaks = {"开封":[[1643,1661,"黄河决口毁城后，至府治回迁前暂不标注。"]],"商丘":[[1503,1510,"黄河决口后旧城被淹，归德新城尚未建成。"]],"敦煌":[[1528,1722,"闭关后建置中断，至清代复设前暂不标注。"]],"许昌":[[446,538,"颍阴县并入临颍，暂不沿用旧县治。"]],"辽阳":[[698,918,"渤海时期旧城的存续与称谓待考。"]],"临汾":[[445,486,"平阳县并入禽昌，暂不沿用旧县治。"]],"邢台":[[352,495,"襄国被焚、居民迁出，至复置前暂不标注。"]],"朝阳":[[696,722,"营州内迁，复治年份有不同记载，按重新稳定设治的时间恢复标注。"],[1372,1773,"兴中州废，明代诸卫与旧城的对应关系尚不能确定。"]],"大同":[[524,729,"平城衰废，恒安镇、定襄县曾在别处设治，原址暂不标注。"]],"*125.75,39.03":[[676,917,"安东都护府迁走后，至高丽重建前缺少持续设治的证据。"]]};
// end place periods

// A city can outlive a dynasty, a capital designation or the region on a
// particular plate. Index its dated names separately from offices and rulers.
const historicSites = new Map();
let historicNamesIndex;
function linkCityRecords() {
  const records = availableCities();
  historicSites.clear();
  historicNamesIndex = undefined;
  for (const places of historicalCitiesByPolity.values()) {
    for (const place of places) {
      // The Han–Wei site lies east of the Sui–Tang city. Preserve both points.
      const key = '*' + place.lon + ',' + place.lat;
      place.linkedCity = key === '*112.69,34.73' ? records.find(c => c.name === '洛阳') :
        matchModernCity(place,records);
      const id = place.linkedCity?.name ?? key;
      let site = historicSites.get(id);
      if (!site) {
        site = {id,city:place.linkedCity,records:[],periods:historicPeriods[id] ?? []};
        historicSites.set(id,site);
      }
      site.records.push(place);
    }
  }
  for (const site of historicSites.values()) {
    // A renamed town should not disappear just because its new record
    // came from a different source. Keep capitals at overview priority.
    const ordinary = site.records.filter(p => !isCapital(p));
    site.priority = ordinary.length ? Math.min(...ordinary.map(p => p.priority)) : 2;
    for (const place of ordinary) place.priority = site.priority;
    site.records.sort((a,b) => Number(isCapital(b))-Number(isCapital(a)) || b.from-a.from);
  }
}
function historicEntry(site,year,titles) {
  const record = site.records.find(p => p.from<=year && year<=p.to && (!titles || titles.has(p.polity)));
  if (record) return record;
  const period = site.periods.find(([from,to]) => from<=year && year<=to);
  if (!period) return;
  const first = site.records[0];
  const [from,to,name,lon,lat,kind,polity] = period;
  const city = site.city;
  return {from,to,name,lon:lon ?? first.lon,lat:lat ?? first.lat,kind:kind ?? '城邑',polity,
    linkedCity:city,modern:city ? '今' + city.fullName + '一带' : first.modern.split('，')[0],
    priority:kind === '都城' ? 1 : site.priority, supplemental:true};
}
function placeAtSite(site,titles) {
  const place = historicEntry(site,state.year,titles);
  if (!place) return;
  if (!place.supplemental) return historicalAtYear(place,state.year);
  const area = place.polity ? null : regimeAt(site.city ?? {lon:place.lon,lat:place.lat});
  return {...place,polity:place.polity ?? area?.title ?? '图幅未标注归属'};
}
function currentHistoricPlaces() {
  const titles = new Set(state.activeFeatures.map(feature => feature.title));
  const places = [];
  for (const site of historicSites.values()) {
    const place = placeAtSite(site,titles);
    if (place) places.push(place);
  }
  return places;
}
function placeFor(city) {
  const site = city && historicSites.get(city.name);
  if (site) return placeAtSite(site,new Set(state.activeFeatures.map(f => f.title)));
}
function historicSearchNames() {
  if (historicNamesIndex?.year === state.year) return historicNamesIndex.names;
  const names = new Map();
  for (const site of historicSites.values()) {
    if (!site.city) continue;
    const name = historicEntry(site,state.year)?.name;
    if (!name || name===site.city.name) continue;
    const aliases = [name];
    if (name === '平江府') aliases.push('平江城');
    names.set(site.city,aliases);
  }
  historicNamesIndex = {year:state.year,names};
  return names;
}
function refreshHistoricalCities() {
  state.historicalCities = state.showHistoricalCities ? currentHistoricPlaces() : [];
  if (!state.showHistoricalCities) return;
  // Seats absent from the general city gazetteer remain inspectable even
  // with the event layer hidden. Reuse the existing marker at a known site.
  for(const seat of seatsByYear.get(state.year) ?? []) {
    const place=state.historicalCities.find(p=>(seat.modern && p.linkedCity?.name===seat.modern) ||
      (p.name===seat.name && Math.hypot(p.lon-seat.lon,p.lat-seat.lat)<.09));
    if(place) {
      const i=state.historicalCities.indexOf(place);
      state.historicalCities[i]={...place,polity:seat.title,localRecord:seat};
    } else {
      state.historicalCities.push({...seat,kind:'地点',polity:seat.title,priority:2,localRecord:seat,
        linkedCity:seat.modern ? cities.find(c=>c.name===seat.modern) : null,
        modern:seat.modern ? '今'+seat.modern+'一带' : ''});
    }
  }
}
function showAncientPlace(place) {
  stopPlaying();
  const panel = $('ancient-info');
  const city = place.linkedCity;
  $('ancient-title').textContent = place.name;
  panel.replaceChildren(create('strong','',shortYear(state.year) + ' · ' + place.polity + ' · ' + place.kind),
    create('p','guide',place.modern));
  if(place.localRecord) {
    const {note,book,source}=place.localRecord;
    panel.append(create('p','',note));
    if(book) panel.append(create('small','',book));
    if(source) {
      const link=create('a','','核对出处 ↗');
      link.href=source; link.target='_blank'; link.rel='noopener noreferrer';
      panel.append(link);
    }
  }
  if (city) {
    const button = create('button','action','查看' + city.fullName + '沿革');
    button.type = 'button';
    button.addEventListener('click',() => {
      $('ancient-dialog').close();
      showModernCities(true);
      selectModernCity(city);
      openHistory();
    });
    panel.append(button);
  }
  $('ancient-dialog').showModal();
}
$('compare-regimes').addEventListener('click',openComparison);
// A local record can be more specific than the region, e.g. 杭州 under 两浙.
// A captured capital no longer represents its former ruler. Luoyang in
// 904–906 is still the Tang court, with Zhu Wen exercising control.
function placeInPolity(place,title) {
  if (place.polity === title) return true;
  if (place.nominal !== title) return false;
  return !isCapital(place) || (title === '关中诸镇与唐廷' && place.polity === '唐（朱温掌权）');
}
function openComparison() {
  stopPlaying();
  const places = currentHistoricPlaces();
  const group = $('period-comparison');
  const entries = legendEntries(state.activeFeatures.concat(state.cityControlMarkers))
    .filter(f => !outsidePeriod(f.title,state.year));
  $('period-title').textContent = shortYear(state.year) + ' · 同期对照';
  group.replaceChildren();
  for (const f of entries) {
    const own = places.filter(place => placeInPolity(place,f.title));
    const capital = own.filter(isCapital);
    const seats = capital.length ? capital : own.filter(place => place.kind === '治所');
    const button = create('button','compare-row');
    button.type = 'button';
    button.setAttribute('aria-pressed',String(state.highlighted === f.title));
    const summary = create('span','');
    summary.append(create('strong','',f.title),create('small','',formatLegendChronology(legendChronology(f.title,state.year))));
    const label = seats.length ? seats.map(place => place.name + ' · ' + place.kind).join('、') :
      f.pointOnly ? '部分城市' : f.role === 0 ? '周边政权或区域' : '暂无都城资料';
    button.append(swatch(displayPolityColor(f)),summary,create('span','seat',label));
    button.addEventListener('click',() => {
      $('period-dialog').close();
      clearOrFocus(f.title);
      $('map').scrollIntoView({block:'nearest'});
    });
    group.append(button);
  }
  if (!$('period-dialog').open) $('period-dialog').showModal();
}

function visibleHistoricalMarkers() {
  const maxPriority = view.zoom >= 1.8 ? 3 : view.zoom >= 1.3 ? 2 : 1;
  const candidates = [];
  for (const city of state.historicalCities) {
    if (state.highlighted && !placeInPolity(city,state.highlighted)) continue;
    if (state.selectedCity && city.linkedCity === state.selectedCity) continue;
    if (city.priority > maxPriority) continue;
    const [x,y] = project(city.lon,city.lat);
    if (x < 8 || y < 8 || x > view.width - 8 || y > view.height - 8) continue;
    const compact = typeof atlasHandheld!=='undefined' && atlasHandheld.matches;
    const marker = {x,y,city,radius:compact ? (isCapital(city)?4.5:3.2) : (isCapital(city) ? 7 : 5)};
    candidates.push(marker);
  }
  candidates.sort((a,b) => b.radius - a.radius || a.city.priority - b.city.priority);
  const markers = [];
  for (const candidate of candidates) {
    const crowded = markers.some(other => Math.hypot(candidate.x - other.x,candidate.y - other.y) < candidate.radius + other.radius + 1);
    if (!crowded) markers.push(candidate);
  }
  return markers;
}
function drawHistoricalCities(markers, claim, wide) {
  for (const marker of markers) {
    const {x,y,city} = marker;
    const capital = isCapital(city);
    const compact = typeof atlasHandheld!=='undefined' && atlasHandheld.matches;
    const radius = capital ? 6.5 : 4.4;
    const color = compact ? '#263f35' : capital ? '#70490c' : '#5f334d';
    const local=city.localRecord;
    const ink=local ? (state.activeFeatures.find(f=>f.title===local.title)?.color ?? local.color) : null;
    if (compact) {
      ctx.fillStyle=ink ?? '#fffcf0';
      ctx.strokeStyle=color;
      ctx.lineWidth=1.25;
      if (capital) {
        ctx.fillRect(x-3.5,y-3.5,7,7);
        ctx.strokeRect(x-3.5,y-3.5,7,7);
        ctx.fillStyle=color;
        ctx.fillRect(x-1.5,y-1.5,3,3);
      } else {
        ctx.beginPath();
        ctx.arc(x,y,2.65,0,2*Math.PI);
        ctx.fill(); ctx.stroke();
      }
    } else {
      ctx.beginPath();
      const vertices = capital ? 10 : 4;
      for (let i = 0; i < vertices; i++) {
        const angle = -Math.PI / 2 + i * 2 * Math.PI / vertices;
        const length = capital && i % 2 ? radius * .46 : radius;
        const px = x + Math.cos(angle) * length;
        const py = y + Math.sin(angle) * length;
        if (i === 0) ctx.moveTo(px,py);
        else ctx.lineTo(px,py);
      }
      ctx.closePath();
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#fff9e8';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = ink ?? (capital ? '#f5d77c' : '#8a5474');
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.textAlign = 'left';
    ctx.font = compact ? '500 12px "PingFang SC", "Noto Sans CJK SC", sans-serif' : `${capital ? 700 : 600} ${wide ? 12 : 11}px -apple-system, "PingFang SC", sans-serif`;
    const showSeat=local && view.zoom>=2.4 && local.title.length<=8 &&
      featureAt(city.lon,city.lat,state.activeFeatures)?.title!==local.title;
    const caption=showSeat ? city.name+' · '+local.title : city.name;
    const width = ctx.measureText(caption).width + 6;
    const gap = marker.radius + 1;
    const options = [[x + gap,y - 8],[x - width - gap,y - 8],[x - width / 2,y + gap],[x - width / 2,y - gap - 15]];
    for (const [left,top] of options) {
      if (!claim(left,top,width,15)) continue;
      paintLabel(caption,left + 3,top + 7.5,color,'#fff9e8',3.4);
      marker.label = {left,top,width};
      break;
    }
  }
}
function regimeAt(location) {
  const record = independentControlAt(location,state.year);
  if (record) return record;
  const area = featureAt(location.lon,location.lat,state.activeFeatures);
  return area && outsidePeriod(area.title,state.year) ? {title:'当年归属待考'} : area;
}
function independentControlAt(location,year) {
  return seatAt(location,year) ?? controlAtCity(location,year) ?? earlyControlAt(location.name,year) ??
    lateControlAt(location.name,year) ?? lateTangCityAt(location.name,year);
}
// generate dated seats
const datedSeats = [["巩",113.01,34.75,-367,-250,"东周国","东周公受封于巩，韩国虽参与分治，这里仍是周室支系的封地。","https://szzy.7lue.cn/read/c7f1829f15be0f4e6721bac05e67f36d/091f494adcc276825f09dbff810c89d5.md"],["蓟",116.35,39.89,-314,-314,"齐军","燕国内乱，齐军乘机攻入燕都蓟，燕国后来复国。","https://zh.wikisource.org/zh-hant/%E5%8F%B2%E8%A8%98/%E5%8D%B7034","北京"],["睢阳",115.61,34.38,-286,-286,"齐","齐军攻灭宋国，在此次攻宋中取得睢阳，宋地随后又遭诸国争夺。","https://zh.wikisource.org/zh-hans/資治通鑑/卷004","商丘"],["临淄",118.35,36.83,-284,-280,"燕军","燕军攻入临淄，齐国王室依托莒城延续，即墨也仍在抵抗。","https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98_%28%E7%B6%AD%E5%9F%BA%E6%96%87%E5%BA%AB%E9%BB%9E%E6%A0%A1%E6%9C%AC%29/%E5%8D%B7080"],["辽东",123.17,41.27,-222,-222,"秦","燕王退守的辽东被王贲攻取，燕国亡，秦军随后又灭代。","https://wwj.beijing.gov.cn/bjww/resource/cms/article/bjww_362762/10872052/2020101016413536793.pdf#page=44","辽阳"],["临济",114.43,35.04,-209,-209,"魏（魏咎）","魏咎复国，以临济为都，秦将章邯次年攻破此城。","https://zh.wikisource.org/zh-hans/資治通鑑/卷007"],["轵道",108.99,34.36,-207,-207,"刘邦军","子婴在轵道向刘邦投降，秦廷停止运作，此时刘邦尚未受封汉王。","https://zh.wikisource.org/zh-hans/資治通鑑/卷008","西安"],["井陉口",114.14,38.03,-204,-204,"汉军","韩信、张耳攻破赵军，赵王歇被俘，赵地转入汉军阵营。","https://zh.wikisource.org/zh-hans/資治通鑑/卷010"],["潍水",119.42,36.24,-203,-203,"齐（韩信）","齐、楚联军战败，田氏失去齐地，韩信受汉王册封为齐王。","https://zh.wikisource.org/zh-hans/資治通鑑/卷010"],["东瓯",120.66,28.01,-192,-139,"东瓯","汉廷封摇为东海王，都东瓯，与闽越分立。","https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2069/site/picture/0/UploadFile/201507/20150720031545023.pdf#page=111","温州"],["昆阳",113.35,33.62,23,23,"更始（汉）","昆阳由更始军镇守，刘秀率援兵击败围城的新军，赤眉军未据此城。","https://zh.wikisource.org/zh-hans/資治通鑑/卷039"],["邯郸",114.47,36.6,23,23,"王郎","王郎在邯郸称帝，奉更始帝命巡行河北的刘秀此时被迫北走。","https://zh.wikisource.org/zh-hans/資治通鑑/卷039","邯郸"],["睢阳",115.61,34.38,25,25,"刘永","刘永在睢阳称帝，与洛阳的刘秀抗衡。次年汉军曾攻下此城。","https://zh.wikisource.org/zh-hans/%E5%BE%8C%E6%BC%A2%E6%9B%B8_%28%E7%B6%AD%E5%9F%BA%E6%96%87%E5%BA%AB%E9%BB%9E%E6%A0%A1%E6%9C%AC%29/%E5%8D%B718","商丘"],["长安",108.87,34.34,25,25,"赤眉军","赤眉军进入长安，更始帝刘玄出降，刘秀的东汉朝廷另在洛阳。","https://zh.wikisource.org/zh-hans/%E5%BE%8C%E6%BC%A2%E6%9B%B8_%28%E7%B6%AD%E5%9F%BA%E6%96%87%E5%BA%AB%E9%BB%9E%E6%A0%A1%E6%9C%AC%29/%E5%8D%B716","西安"],["舒",117.2,31.16,27,29,"李宪","李宪据舒城称帝，东汉军围攻至30年才攻破城池。","https://zh.wikisource.org/wiki/%E5%BE%8C%E6%BC%A2%E6%9B%B8/%E5%8D%B712"],["蓟",116.35,39.89,27,28,"彭宠","彭宠围攻蓟城，朱浮撤走后彭宠据城称燕王，至29年败亡。","https://zh.wikisource.org/wiki/%E5%BE%8C%E6%BC%A2%E6%9B%B8/%E5%8D%B712","北京"],["落门聚",105,34.75,34,35,"东汉","落门聚被汉军攻克，隗纯出降，隗氏失去陇右。","https://zh.wikisource.org/zh-hans/資治通鑑/卷042"],["濮阳",115.03,35.76,194,194,"吕布","吕布据濮阳，曹操回军与之交战，次年逐步夺回兖州。","https://zh.wikisource.org/zh-hans/資治通鑑/卷061","濮阳"],["下邳",117.94,34.29,198,198,"曹操","曹操攻下下邳，吕布败亡。","https://zh.wikisource.org/zh-hans/資治通鑑/卷062"],["下邳",117.94,34.29,199,199,"刘备（徐州）","刘备袭杀车胄，留关羽守下邳，次年曹操再取徐州。","https://zh.wikisource.org/zh-hans/資治通鑑考異/卷03"],["江陵",112.19,30.35,209,209,"孙权","周瑜攻取江陵并领南郡太守，刘备同期取得荆南四郡。","https://chu.yangtzeu.edu.cn/info/1002/1003.htm","荆州"],["寿春",116.79,32.57,257,257,"诸葛诞（附吴）","诸葛诞据寿春向吴求援，吴军入城协守，魏军在城外包围至次年。","https://zh.wikisource.org/zh-hans/資治通鑑/卷077"],["交趾",105.86,21.03,263,263,"吕兴等（附魏）","吕兴杀吴太守，请求内附曹魏，交趾随后由魏、晋经营。","https://zh.wikisource.org/zh-hans/%E6%99%89%E6%9B%B8%E6%96%A0%E6%B3%A8/%E5%8D%B7057"],["交趾",105.86,21.03,264,264,"曹魏","吕兴请降，曹魏授官。吕兴遇害后，由南中方面派官接管。","https://zh.wikisource.org/zh-hans/%E6%99%89%E6%9B%B8_%28%E7%B6%AD%E5%9F%BA%E6%96%87%E5%BA%AB%E9%BB%9E%E6%A0%A1%E6%9C%AC%29/%E5%8D%B7057"],["交趾",105.86,21.03,265,270,"晋","晋继承魏在交趾的据点，杨稷等领兵驻守，271年吴军夺回。","https://zh.wikisource.org/zh-hans/%E6%99%89%E6%9B%B8_%28%E7%B6%AD%E5%9F%BA%E6%96%87%E5%BA%AB%E9%BB%9E%E6%A0%A1%E6%9C%AC%29/%E5%8D%B7057"],["长安",108.9,34.29,316,316,"汉赵","刘曜攻下长安，晋愍帝出降，西晋朝廷终结。","https://zh.wikisource.org/zh-hans/資治通鑑/卷089","西安"],["上邽",105.72,34.58,319,319,"晋王司马保","司马保在上邽另称晋王，与建康的司马睿分立。","https://zh.wikisource.org/zh-hans/資治通鑑/卷091","天水"],["上邽",105.72,34.58,322,322,"陈安","陈安在上邽自称凉王，次年前赵出兵平定。","https://zh.wikisource.org/zh-hans/資治通鑑/卷092","天水"],["建康",118.79,32.05,328,328,"苏峻部众","苏峻军攻陷建康，晋帝被移往石头城，次年晋军才收复。","https://zh.wikisource.org/zh-hans/資治通鑑/卷094","南京"],["令支",118.7,40.01,338,338,"后赵","段部退出令支，后赵得其城，前燕另取得附近部众。","《晋书·段匹磾传》《晋书·慕容皝载记》"],["襄国",114.5,37.07,351,351,"刘显","刘显杀石祗后据襄国自立，次年冉闵才攻下襄国。","https://zh.wikisource.org/zh-hans/資治通鑑/卷099","邢台"],["洛阳",112.64,34.74,384,398,"东晋","淝水之战后晋军再度驻守洛阳，数次击退燕、秦等军。","https://ygx.sxu.edu.cn/db/%E5%AD%A6%E4%BD%8D/D01923213.pdf#page=22","洛阳"],["长子",112.88,36.12,386,393,"西燕","慕容永定都长子，另与慕容垂建立的后燕分立，直至394年后燕攻破长子。","https://www.jcgov.gov.cn/mljc/lswh/whys/whdy/202507/t20250723_2172218.shtml"],["滑台",114.52,35.59,398,398,"南燕","慕容德在滑台称燕王，次年转入青州。","https://zh.wikisource.org/zh-hans/資治通鑑/卷110"],["洛阳",112.64,34.74,399,415,"后秦","后秦攻下洛阳，至416年才由晋军收复。","https://ygx.sxu.edu.cn/db/%E5%AD%A6%E4%BD%8D/D01923213.pdf#page=22","洛阳"],["苑川",104.11,35.97,400,408,"后秦（乞伏氏部众）","乞伏乾归降后秦后保有部分旧部，409年才复国。","https://ygx.sxu.edu.cn/db/%E6%9C%9F%E5%88%8A/heiljsz/heil2016/1603pdf/160303.pdf#page=5"],["姑臧",102.64,37.93,403,405,"后秦","吕隆以姑臧降后秦，后凉灭亡，406年南凉才接管姑臧。","https://www.gsdfszw.org.cn/gsxz/wws_271/mqx/201708/P020171013370237811404.pdf#page=54","武威"],["番禺",113.27,23.13,404,409,"卢循","卢循攻入番禺，东晋一度承认其广州刺史名号，番禺由卢循实际掌握。","https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2476/site/attach/0/14hykp/%E4%B8%AD%E5%9B%BD%E5%8F%A4%E4%BB%A3%E7%9A%84%E9%80%A0%E8%88%B9%E4%B8%8E%E8%88%AA%E6%B5%B7.pdf#page=102","广州"],["姑臧",102.64,37.93,406,409,"南凉","后秦将姑臧交给秃发傉檀，南凉据此。","https://www.gsdfszw.org.cn/gsxz/wws_271/mqx/201708/P020171013370237811404.pdf#page=54","武威"],["姑臧",102.64,37.93,410,410,"焦朗","南凉退往乐都，焦朗据姑臧，次年北凉攻克。","https://zh.wikisource.org/zh/%E8%B3%87%E6%B2%BB%E9%80%9A%E9%91%92_%28%E8%83%A1%E4%B8%89%E7%9C%81%E9%9F%B3%E6%B3%A8%29/%E5%8D%B7116","武威"],["姑臧",102.64,37.93,411,438,"北凉","沮渠蒙逊攻克姑臧，次年迁都于此，439年北魏攻取。","https://zh.wikisource.org/zh/%E8%B3%87%E6%B2%BB%E9%80%9A%E9%91%92_%28%E8%83%A1%E4%B8%89%E7%9C%81%E9%9F%B3%E6%B3%A8%29/%E5%8D%B7116","武威"],["洛阳",112.64,34.74,416,419,"东晋","晋军攻至洛阳，后秦守将姚洸献城。","https://szzy.7lue.cn/read/84641c3974edb7e9b6ad1a968f4ede07/dc7b8c59b7f91615e135c3b1ee357939.md","洛阳"],["长安",108.9,34.29,418,425,"胡夏","赫连勃勃部攻取长安，晋军撤离，关中转入夏国之手。","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xys_16200/201405/P020240923609703350740.pdf#page=45","西安"],["洛阳",112.64,34.74,420,422,"宋","刘裕代晋后洛阳由刘宋驻守，423年失守。","https://ygx.sxu.edu.cn/db/%E5%AD%A6%E4%BD%8D/D01923213.pdf#page=23","洛阳"],["洛阳",112.64,34.74,423,429,"北魏","北魏取洛阳，430年宋魏军又在此争夺。","https://ygx.sxu.edu.cn/db/%E5%AD%A6%E4%BD%8D/D01923213.pdf#page=26","洛阳"],["高昌城",89.53,42.85,442,459,"高昌北凉","沮渠无讳据高昌，沮渠氏在河西失地后仍于此延续统治。","https://www.zhangye.gov.cn/szb/dzdt/njbz/201605/t20160524_51901_ghb.html"],["高昌城",89.53,42.85,496,580,"麹氏高昌","马儒被杀，麹嘉受拥立，继位年份有异说。","https://zh.wikisource.org/zh-hans/資治通鑑/卷140"],["台城",118.81,32.06,549,550,"梁（侯景掌权）","侯景攻陷台城，梁帝受制，江陵等地仍由梁朝宗室各自统兵。","https://fzg.changzhou.gov.cn/html/fzg/2016/POBKOFQN_0627/31001.html","南京"],["建康",118.79,32.05,551,551,"汉（侯景）","侯景在建康篡梁称汉，江陵萧绎等继续奉梁，次年联军收复建康。","https://zh.wikisource.org/zh-hans/資治通鑑/卷164","南京"],["江陵",112.19,30.35,554,554,"西魏","西魏军攻取江陵，萧詧参与攻城，次年才在西魏支持下建立西梁。","https://zh.wikisource.org/zh-hans/資治通鑑/卷165","荆州"],["郢州",114.3,30.55,558,559,"梁（王琳拥立萧庄）","王琳在郢州奉萧庄为帝，与建康的陈朝相抗，560年兵败。","https://www.whzx.gov.cn/zxzl/wsl/whwszl/202301/P020240129678207194872.pdf#page=53","武汉"],["寿阳",116.79,32.57,573,578,"陈","陈军攻占北齐守卫的寿阳，王琳被俘，579年北周再夺此城。","https://zh.wikisource.org/zh-hans/資治通鑑/卷171"],["晋州",111.41473,36.05806,576,576,"北周","周军攻取北齐晋州并击退援军，次年再攻晋阳、邺城。","https://zh.wikisource.org/zh-hans/資治通鑑/卷172","临汾"],["豫章",115.89,28.68,616,616,"楚（林士弘）","操师乞攻取豫章后，林士弘继领其众。","https://zh.wikisource.org/zh-hans/資治通鑑/卷183","南昌"],["朔方郡",108.86,37.99,617,627,"梁（梁师都）","梁师都在朔方称帝，至628年城降唐。","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/yls_16204/201405/P020240923614896477450.pdf#page=19"],["马邑郡",112.43,39.32,617,619,"刘武周","刘武周起兵于马邑，620年败走突厥。","https://zh.wikisource.org/zh-hans/資治通鑑/卷183","朔州"],["渔阳",117.41,40.04,618,623,"高开道部","高开道据渔阳，曾受唐封，624年其部降唐。","https://zh.wikisource.org/zh-hans/%E6%96%B0%E5%94%90%E6%9B%B8/%E5%8D%B7086"],["晋阳",112.45,37.72,619,619,"刘武周","刘武周攻取晋阳，次年唐军收复。","https://zh.wikisource.org/zh-hans/資治通鑑/卷187","太原"],["毗陵",119.97,31.78,619,619,"梁（沈法兴）","沈法兴据毗陵称王，620年李子通攻入。","https://zh.wikisource.org/zh-hans/資治通鑑/卷187","常州"],["江都",119.42,32.4,619,619,"吴（李子通）","李子通夺江都称帝，次年败退。","https://zh.wikisource.org/zh-hans/資治通鑑/卷187","扬州"],["聊城",115.98,36.46,619,619,"夏（窦建德）","窦建德取聊城，宇文化及败亡。","https://zh.wikisource.org/zh-hans/資治通鑑/卷187","聊城"],["丹阳",118.79,32.06,623,623,"宋（辅公祏）","辅公祏据丹阳，次年唐军收复。","https://zh.wikisource.org/zh-hans/資治通鑑/卷190","南京"],["青海湖畔",100.2,36.91,663,669,"吐蕃","吐谷浑王室迁出，唐至670年仍未收回故地。","https://zh.wikisource.org/zh-hans/資治通鑑/卷201"],["东牟山",128.23,43.36,698,712,"震（大祚荣）","大祚荣在东牟山一带立国，713年受封渤海郡王。","https://zh.wikisource.org/zh-hans/資治通鑑/卷206"],["漠北",102.7,47.4,745,745,"回纥","回纥击败后突厥，取得漠北主导权。","https://zh.wikisource.org/zh-hans/資治通鑑/卷215"],["潼关",110.31,34.6,756,756,"大燕（安禄山）","燕军取潼关，攻入长安。","https://oss0.changxianggu.com/book/chapter/269_9787040355710.pdf#page=7"],["长安",108.95,34.26,783,783,"秦（朱泚）","朱泚据长安称帝，次年唐军收复。","https://zh.wikisource.org/zh-hans/資治通鑑/卷228","西安"],["庭州",89.21,44.1,790,790,"吐蕃","北庭陷落，守军撤往西州。此处只标北庭城。","https://zh.wikisource.org/zh-hans/唐會要/卷073"],["交趾",105.86,21.03,863,865,"南诏","南诏占领交趾府城，866年唐军收复。","https://www.cambridge.org/core/journals/journal-of-the-royal-asiatic-society/article/annan-protectorate-in-northern-vietnam-during-the-tang-period-679907/0330A3F32086B5B1AEFC262A54FBF023"],["西州",89.53,42.85,866,959,"高昌回鹘","回鹘仆固俊取西州，回鹘部众在此立足。","https://www.nopss.gov.cn/n/2013/0422/c362362-21233214.html"],["同州",109.94,34.8,882,882,"唐（朱温部）","朱温据同州归唐。","https://zh.wikisource.org/zh-hans/資治通鑑/卷254"],["汴州",114.35,34.8,883,884,"宣武（朱温）","朱温受命为宣武军节度使，镇守汴州。","https://zh.wikisource.org/zh-hans/資治通鑑/卷255","开封"],["蔡州",114.36,33,885,887,"秦宗权","秦宗权以蔡州为据点称帝，888年被部将拘捕。","https://zh.wikisource.org/zh-hans/資治通鑑/卷256"],["泉州",118.59,24.91,886,892,"王潮部","王潮攻占泉州，后由此进攻福州。","https://zh.wikisource.org/zh-hans/資治通鑑/卷256","泉州"],["凤翔",107.4,34.52,907,923,"岐（李茂贞）","李茂贞在凤翔拒奉后梁，后唐建立后才称臣。","https://zh.wikisource.org/zh-hans/資治通鑑/卷266"],["幽州",116.35,39.89,911,912,"燕（刘守光）","刘守光称燕帝，913年晋军攻破幽州。","https://wwj.beijing.gov.cn/bjww/resource/cms/article/bjww_362762/10828734/2020071316573265799.pdf#page=78","北京"],["魏州",115.16,36.32,915,922,"晋","李存勖接收魏博，923年在魏州建立后唐。","https://www.bjmy.gov.cn/stmy/zjmy/szzz/202307/P020250228376404875945.pdf#page=95"],["建州",118.3,27.03,943,944,"殷（王延政）","王延政在建州另立殷国，945年复称闽。","https://zh.wikisource.org/wiki/新五代史_(維基文庫點校本)/卷68"],["福州",119.3,26.08,945,946,"李仁达部","李仁达掌福州军府，吴越至947年才直接接管。","https://fz.fjdsfzw.org.cn/wap/2020-11-26/content_98300.html","福州"],["潭州",112.97,28.19,951,951,"南唐","马氏降唐，次年武平军逐南唐守军。","https://zh.wikisource.org/wiki/新五代史_(維基文庫點校本)/卷66","长沙"],["夏州",108.85,37.99,979,981,"党项（定难军）","夏州为党项李氏世守的定难军治所。","https://zh.wikisource.org/zh-hans/%E5%AE%8B%E5%8F%B2_%28%E7%B6%AD%E5%9F%BA%E6%96%87%E5%BA%AB%E9%BB%9E%E6%A0%A1%E6%9C%AC%29/%E5%8D%B7485"],["灵州",106.2,37.99,979,1001,"北宋","灵州由北宋驻守，至1002年才被李继迁攻取。","https://gansu.gansudaily.com.cn/system/2026/09/24/031437641.shtml","吴忠"],["夏州",108.85,37.99,982,987,"北宋","李继捧入朝纳土，宋廷派官守夏州。985年银州遇袭，夏州仍由宋方据守。","https://zh.wikisource.org/zh-hans/%E5%AE%8B%E5%8F%B2_%28%E7%B6%AD%E5%9F%BA%E6%96%87%E5%BA%AB%E9%BB%9E%E6%A0%A1%E6%9C%AC%29/%E5%8D%B7485"],["夏州",108.85,37.99,988,993,"北宋（李继捧镇守）","宋廷遣李继捧回镇夏州，与李继迁争夺当地部众。","https://www.wsq.gov.cn/qqgk/qy/lsyg/201705/t20170504_1762487.html"],["西平府",106.2,37.99,1002,1037,"党项（定难军）","李继迁攻克灵州，改为西平府。","https://gansu.gansudaily.com.cn/system/2026/09/24/031437641.shtml","吴忠"],["甘州",100.45,38.93,1028,1037,"党项（定难军）","元昊攻克甘州，党项势力进入河西中段。","https://www.zhangye.gov.cn/szb/dzdt/gjzy/202510/t20251031_1471736_ghb.html","张掖"],["凉州",102.63,37.93,1032,1037,"党项（定难军）","此处依武威地方沿革取1032年，区别于1003年短暂入城。","https://manage.gsei.com.cn/index.php/cms/item-view-id-210026-page-1","武威"],["瓜州",96.21,40.25,1036,1037,"党项（定难军）","元昊攻取瓜州，沙州仍有争夺。","https://ygx.sxu.edu.cn/db/%E5%AD%A6%E4%BD%8D/D01032990.pdf#page=27"],["沙州",94.66,40.14,1037,1052,"沙州回鹘","据沙州回鹘与瓜州分治之说，沙州易手年代仍有不同考订。","https://ygx.sxu.edu.cn/db/%E5%AD%A6%E4%BD%8D/D01032990.pdf#page=27","敦煌"],["邕州",108.32,22.82,1052,1052,"大南（侬智高）","侬智高据邕州，次年宋军收复。","《宋史·广源州蛮传》《宋史纪事本末》卷三十一","南宁"],["羊苴咩城",100.16,25.69,1094,1095,"大中（高氏）","高升泰代段氏称王，1096年段氏复国。","https://zh.wikisource.org/zh-hans/南詔野史_(胡蔚本)","大理"],["宁江州",124.95,45.19,1114,1114,"女真（完颜部）","阿骨打攻下宁江州，次年建金。","https://zh.wikisource.org/zh-hans/金史/卷2"],["上京临潢府",119.38,43.96,1115,1119,"辽","金军至1120年才攻破辽上京。","https://zh.wikisource.org/zh-hans/金史/卷2"],["东京辽阳府",123.17,41.27,1115,1115,"辽","辽东京于1116年被金军攻陷。","https://zh.wikisource.org/zh-hans/金史/卷2","辽阳"],["中京大定府",119.33,41.55,1122,1124,"金","金军攻占辽中京，辽朝尚未覆亡。","https://zh.wikisource.org/zh-hans/金史/卷2"],["燕京",116.35,39.89,1122,1122,"金","年内先立北辽，随后金军入燕京。次年宋接收并改称燕山府。","https://www.bjrd.gov.cn/fwhd/bjrdzz/2025n/d2q/202503/P020250318412940801933.pdf#page=63","北京"],["燕山府",116.35,39.89,1123,1124,"北宋","金将燕京交宋，宋置燕山府。","https://wwj.beijing.gov.cn/bjww/resource/cms/article/bjww_362762/10872042/2020101016390547075.pdf#page=30","北京"],["汴京",114.35,34.8,1127,1129,"南宋","张邦昌还政后宗泽等继守汴京，金军至建炎四年二月才攻陷。","https://zh.wikisource.org/zh-hans/%E5%AE%8B%E5%8F%B2/%E5%8D%B7026","开封"],["大名府",115.15,36.28,1130,1136,"齐（刘豫）","刘豫建齐于大名，迁都后仍领河北。","https://zh.wikisource.org/zh-hans/%E5%AE%8B%E5%8F%B2_%28%E7%B6%AD%E5%9F%BA%E6%96%87%E5%BA%AB%E9%BB%9E%E6%A0%A1%E6%9C%AC%29/%E5%8D%B7475"],["汴京",114.35,34.8,1130,1136,"齐（刘豫）","金立刘豫，1132年迁都汴京，1137年废齐。","https://zh.wikisource.org/zh-hans/%E5%AE%8B%E5%8F%B2_%28%E7%B6%AD%E5%9F%BA%E6%96%87%E5%BA%AB%E9%BB%9E%E6%A0%A1%E6%9C%AC%29/%E5%8D%B7475","开封"],["开封",114.35,34.8,1139,1139,"南宋","宋接收河南，次年金军夺回开封。","《金史·宗弼传》《宋史·高宗纪》","开封"],["东京辽阳府",123.17,41.27,1215,1215,"大真（蒲鲜万奴）","蒲鲜万奴据辽阳，自称天王。","《金史·宣宗纪》《元史·耶律留哥传》","辽阳"],["和林",102.84,47.2,1260,1260,"蒙古（阿里不哥）","阿里不哥在和林一带被拥立，另立汗廷。","《元史·世祖纪一》、拉施特《史集》第二卷"],["襄阳",112.14,32.02,1273,1275,"元","吕文焕降元，元军控制襄阳。","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_34320","襄阳"],["钓鱼城",106.31,30,1276,1278,"南宋","钓鱼城守军继续抵抗，1279年方降元。","https://dfz.cq.gov.cn/zqlswh/fjms_417821/202411/t20241126_13833431.html"],["汴梁",114.35,34.8,1351,1357,"元","刘福通至1358年才攻入汴梁。","https://www.dpm.org.cn/lemmas/243198.html","开封"],["濠州",117.55,32.88,1352,1352,"濠州红巾军","郭子兴等攻占濠州，朱元璋在此投军。","https://zh.wikisource.org/zh-hans/明史/卷1"],["高邮",119.44,32.79,1353,1353,"张士诚部","张士诚攻取高邮，次年在此建周。","https://www.sipac.gov.cn/szdaglzx/yqfzktzz/202102/23fc26775c36487bba573c3c1f2654e5.shtml"],["高邮",119.44,32.79,1354,1356,"周（张士诚）","张士诚以高邮为都，此后迁入平江。","https://www.sipac.gov.cn/szdaglzx/yqfzrwls/202102/095f13814a744b3896293597813350dd.shtml"],["汴梁",114.35,34.8,1358,1358,"宋（韩林儿）","刘福通入汴梁，韩林儿迁都。","https://www.dpm.org.cn/lemmas/243198.html","开封"],["汴梁",114.35,34.8,1359,1367,"元","元军1359年收复汴梁，韩宋朝廷退守安丰。","https://www.dpm.org.cn/lemmas/243198.html","开封"],["江州",116,29.73,1361,1363,"朱元璋（应天）","1361年朱军攻取陈汉都城江州。","https://wlt.hubei.gov.cn/bmdt/ztzl/zshb/201912/t20191226_1799553.shtml","九江"],["江州",116,29.73,1364,1367,"吴（朱元璋）","朱军保有江州，1364年朱元璋称吴王。","https://zh.wikisource.org/zh-hans/明史/卷1","九江"],["庆元",121.55,29.88,1367,1367,"吴（朱元璋）","汤和攻占庆元，方国珍势力退出浙东。","https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2476/site/attach/0/%E4%B8%AD%E5%9B%BD%E8%BE%B9%E7%96%86%E9%80%9A%E5%8F%B2%E4%B8%9B%E4%B9%A6%C2%B7%E4%B8%AD%E5%9B%BD%E6%B5%B7%E7%96%86%E9%80%9A%E5%8F%B2.pdf#page=302","宁波"],["哈密",93.51,42.83,1406,1406,"哈密卫（明羁縻）","明朝设置哈密卫，由当地首领承袭卫职。","https://zh.wikisource.org/zh-hans/明史/卷329","哈密"],["叶尔羌",77.25,38.41,1514,1514,"叶尔羌汗国","赛德汗进入叶尔羌，建立汗国，以当地为中心。","米尔咱·马黑麻·海答儿《拉失德史》"],["重庆",106.57,29.56,1621,1621,"奢崇明部","奢崇明占领重庆，次年明军复城。","《明史·四川土司传》《明史·朱燮元传》","重庆"],["大员",120.16,23,1624,1661,"荷兰东印度公司","荷兰东印度公司据大员筑堡，至1662年才交出热兰遮城。","https://www.th.gov.tw/CP/104/176/"],["鸡笼",121.76,25.16,1626,1641,"西班牙据点","西班牙据鸡笼筑堡，至1642年为荷军攻取。","https://klctb-ws.klcg.gov.tw/Download.ashx?n=56S%2B5a%2Bu5Y6f5L2P5rCR5q235Y%2By5paH5YyW6Kq%2F5p%2Bl56CU56m26KiI55Wr5oiQ5p6c5aCx5ZGK5pu4LnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvNDQyL3JlbGZpbGUvMTI2MDcvODY5My82OWZkODcxOS1mMmVlLTRjYjQtYjAyNy1kYWU4NWYzYWZiZDcucGRm#page=31","基隆"],["松山",121.13,41.04,1642,1644,"清","松山失守，锦州守将祖大寿随后降清。","https://www.dpm.org.cn/lemmas/241599.html"],["鸡笼",121.76,25.16,1642,1661,"荷兰东印度公司","荷军夺取西班牙人的鸡笼据点，岛内各社仍有各自的活动范围。","https://www.th.gov.tw/CP/104/176/","基隆"],["绍兴",120.58,30,1645,1645,"南明（鲁王监国）","鲁王在绍兴监国，至次年清军渡江后撤离。","https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2476/site/attach/0/1-2jzzh-2/%E8%88%9F%E5%B1%B1%E5%B8%82%E5%BF%97%281989%E2%80%942005%EF%BC%89%E4%B8%8A%E5%8D%B7.pdf#page=124","绍兴"],["热兰遮城",120.16,23,1662,1682,"南明（明郑）","荷军交出热兰遮城后，大员由郑氏控制。","https://www.dpm.org.cn/lemmas/242403.html"],["昆明",102.71,25.04,1673,1677,"吴三桂部","吴三桂起兵反清，尚未称帝。","https://zh.wikisource.org/zh-hans/清史稿/卷474","昆明"],["昆明",102.71,25.04,1678,1680,"吴周","吴三桂在衡州称帝，吴世璠继位，1681年昆明失守。","https://zh.wikisource.org/zh-hans/清史稿/卷474","昆明"],["澎湖",119.56,23.56,1683,1683,"清","施琅率军取得澎湖，台湾郑氏随后归降。","《清史稿》卷二百二十四"],["拉萨",91.12,29.65,1705,1716,"和硕特部（拉藏汗）","拉藏汗掌握拉萨政局，至1717年被准噶尔军杀害。","https://zh.wikisource.org/zh-hans/清史稿/卷8","拉萨"],["拉萨",91.12,29.65,1717,1719,"准噶尔军占领","准噶尔军占据拉萨，1720年被清军驱逐。","https://www.zhuoni.gov.cn/info/1155/20243.htm","拉萨"],["鹿耳门",120.14,23.04,1721,1721,"清","清军从鹿耳门登陆，收复府城。","《清史稿·施世骠传》《平台纪略》"],["伊犁",81.3,43.9,1757,1758,"清军驻守","准噶尔政权瓦解，清军重返伊犁。","https://zh.wikisource.org/zh-hans/清史稿/卷12"],["喀什噶尔",75.99,39.47,1826,1826,"张格尔部","张格尔攻占喀什噶尔，次年清军收复。","《清史稿·宣宗本纪》道光六年","喀什"],["香港岛",114.15,22.29,1841,1841,"英军占领香港岛","占领限于香港岛，九龙南部尚属清。","https://www.chiculture.org.hk/sc/photo-story/1199","香港"],["香港岛",114.15,22.29,1842,1940,"香港岛（英国管治）","据《南京条约》香港岛割让英国。","《南京条约》第二、三条","香港"],["澳门",113.54,22.19,1849,1911,"澳门（葡萄牙管治）","葡方1849年逐出清廷关员，在澳门半岛实行实际管治。","https://www.gdtzb.gov.cn/llyj/tzll/content/mpost_82033.html","澳门"],["永安州",110.52,24.2,1851,1851,"太平天国","太平军据永安州，次年突围。","罗尔纲《太平天国史·洪秀全传》"],["上海县城",121.49,31.22,1853,1854,"小刀会","上海县城由小刀会控制，不含租界。","https://www.shanghai.gov.cn/shanghai/newshanghai/%E4%B8%8A%E6%B5%B7%E9%80%9A%E5%BF%97.pdf#page=469"],["浔州",110.08,23.39,1855,1860,"大成国","大成国以浔州为秀京，1861年为清军攻破。","《广西通志·大事记》《清史稿·蒋益澧传》"],["大理府",100.16,25.7,1856,1871,"大理（杜文秀）","杜文秀部控制大理府城，1872年底清军攻破。","https://mzzj.yn.gov.cn/html/2002/yunnanlishiminzurenwu_0101/8346.html","大理"],["九龙",114.17,22.31,1860,1940,"九龙南部（英国管治）","限九龙南部，不能外推至整个新安县。","《中英北京条约》第六款"],["喀什噶尔",75.99,39.47,1867,1876,"阿古柏政权","阿古柏以喀什为中心，清军于1877年收复。","https://www.zytzb.gov.cn/zytzb/2025-11/17/article_2025111709400091724.shtml","喀什"],["固勒扎",81.32,43.91,1871,1881,"俄军占领","1881年订约，1882年交接。","《中俄改订条约》第一条、第四条、第七条"],["旅顺口",121.26,38.8,1894,1894,"日军占领","日军在甲午战争中攻占旅顺口。","戚其章《甲午战争史》"],["刘公岛",122.19,37.5,1895,1897,"日军占领","甲午战争后日军暂占威海卫，1898年撤离。","https://shandong-chorography.org/database/f063/section/19/article/67/"],["台北府",121.51,25.04,1895,1944,"日本殖民统治","1895年日军进入台北，1945年台湾受降。","https://the.nmth.gov.tw/nmth/zh-TW/Location/0efd8ce3-ca00-4bcb-8e30-af9a7e9df4b6","台北"],["台南府",120.2,22.99,1895,1944,"日本殖民统治","日军于1895年10月进入台南。","https://www.th.gov.tw/News_Content/128/4197/","台南"],["青岛口",120.31,36.06,1897,1897,"德军占领","德军先占，次年订约。","https://qdtb.mofcom.gov.cn/sdsqsq/qdsqsq/art/2019/art_b7a4b477c12e4a2e8017d0b9ec54e99b.html"],["威海卫",122.12,37.51,1898,1929,"威海卫（英国租借）","英国租借威海卫，1930年交还。","《交收威海卫专约》及附件"],["旅顺口",121.26,38.8,1898,1904,"旅顺口（俄国租借）","俄方据租借条约管治旅顺口。","《旅大租地条约》第一至第四款"],["胶州湾",120.3,36.06,1898,1913,"胶澳（德国租借）","德方租借胶澳，1914年日军占领。","https://qdtb.mofcom.gov.cn/sdsqsq/qdsqsq/art/2019/art_b7a4b477c12e4a2e8017d0b9ec54e99b.html"],["广州湾",110.4,21.19,1899,1942,"广州湾（法国租借）","法国在今湛江一带管治广州湾租借地。","《中法互订广州湾租界条约》"],["新安县",114.16,22.45,1899,1940,"新界（英国租借）","英国按1898年租约接管新界。","《展拓香港界址专条》"],["北京",116.41,39.9,1900,1900,"联军占领","八国联军入城后分区管治北京。","《清史稿·德宗本纪》光绪二十六年","北京"],["天津",117.19,39.14,1900,1901,"联军都统衙门","联军接管天津市政，1902年交还。","《天津通志·大事记》1902年","天津"],["旅顺口",121.26,38.8,1905,1944,"旅顺口（日本租借）","日俄战争后旅大租借权转入日本手中。","《朴次茅斯和约》第五条、《中日会议东三省事宜条约》"],["上海",121.48,31.23,1911,1911,"沪军都督府","起义军控制上海华界主要官署，租界管治未变。","https://da.gd.gov.cn/portal_home/archives?archivesType=4&p=20","上海"],["九江",116,29.71,1911,1911,"九江军政府","九江先于南昌起义，两地各设军政府。","https://www.da.gd.gov.cn/portal_home/archives/viewImg/4302","九江"],["南昌",115.89,28.68,1911,1911,"江西军政府","南昌随后起义，与九江各有军政机构。","https://www.da.gd.gov.cn/portal_home/archives/viewImg/4302","南昌"],["太原",112.55,37.87,1911,1911,"山西军政府","太原起义，阎锡山任都督。","https://720.1911museum.cn/list_30.html","太原"],["安庆",117.04,30.51,1911,1911,"安徽军政府","安庆宣布独立，军政府接掌省政。","《安徽省志·大事记》宣统三年","安庆"],["广州",113.26,23.13,1911,1911,"广东军政府","广州宣布脱离清廷，广东军政府成立。","https://da.gd.gov.cn/portal_home/archives?archivesType=4&p=20","广州"],["库伦",106.92,47.92,1911,1914,"库伦政府","清朝办事大臣被逐，库伦另组政府，独立主张未获中国政府承认。","《中俄关系史料·外蒙古》宣统三年相关文件"],["成都",104.06,30.66,1911,1911,"大汉四川军政府","11月成都交接政权，与重庆各设军政府。","https://www.cppcc.gov.cn/2011/09/28/ARTI1317171539108172.shtml","成都"],["昆明",102.71,25.04,1911,1911,"云南军政府","昆明重九起义后组建军政府。","https://da.gd.gov.cn/portal_home/archives?archivesType=4&p=20","昆明"],["杭州",120.17,30.25,1911,1911,"浙江军政府","杭州光复，浙江军政府成立。","https://da.gd.gov.cn/portal_home/archives?archivesType=4&p=20","杭州"],["桂林",110.29,25.28,1911,1911,"广西军政府","桂林宣布独立，沈秉堃由巡抚改任都督。","《广西通志·大事记》宣统三年","桂林"],["武昌",114.31,30.54,1911,1911,"湖北军政府","起义军控制武昌，汉口和汉阳此后被清军夺回。","https://720.1911museum.cn/list_30.html"],["江宁",118.78,32.05,1911,1911,"江浙联军","12月联军攻取南京，次年临时政府在此成立。","https://www.cppcc.gov.cn/zxww/xinhai100/jlmg/index.shtml","南京"],["福州",119.3,26.08,1911,1911,"福建军政府","福州起义，清朝驻防机构失去控制。","https://da.gd.gov.cn/portal_home/archives?archivesType=4&p=20","福州"],["苏州",120.62,31.31,1911,1911,"江苏军政府","苏州由原巡抚宣布独立，南京仍有清军。","https://da.gd.gov.cn/portal_home/archives?archivesType=4&p=20","苏州"],["西安",108.94,34.26,1911,1911,"陕西军政府","西安起义军控制省城，省内仍有战事。","《陕西省志·大事记》宣统三年","西安"],["贵阳",106.71,26.58,1911,1911,"贵州军政府","贵阳脱离清廷，军政府成立。","《贵州省志·大事记》宣统三年","贵阳"],["重庆",106.57,29.56,1911,1911,"蜀军政府","重庆先成立蜀军政府，次年才与成都合并。","《重庆市志·大事记》宣统三年","重庆"],["长沙",112.98,28.2,1911,1911,"湖南军政府","长沙光复，湖南脱离清廷。","https://sdaj.hunan.gov.cn/dacy/qzjs/201512/t20151228_2792264.html","长沙"],["青岛",120.32,36.07,1914,1921,"日本占领青岛","日军攻占原德国租借地，1922年中国接收。","https://www.qingdao.gov.cn/yfqd/qdwl/cjfw/wyqtsjz/202009/t20200910_522366.shtml","青岛"],["库伦",106.92,47.92,1915,1918,"外蒙古自治","库伦政府继续处理内政。","《中俄蒙协约》第一、二、三、五条"],["库伦",106.92,47.92,1919,1920,"北京政府驻军","北京政府取消自治，1921年失去库伦。","《政府公报》1919年11月22日大总统令"],["库伦",106.92,47.92,1921,1923,"蒙古人民政府","库伦实际行政权转入人民政府。","https://www.fmprc.gov.cn/web/gjhdq_676201/gj_676203/yz_676205/1206_676740/1206x0_676742/"],["库伦",106.92,47.92,1924,1945,"蒙古人民共和国","库伦改名乌兰巴托，1945年举行独立公投。","https://www.mofcom.gov.cn/dl/gbdqzn/upload/mengguguo.pdf#page=9"],["南京",118.79,32.05,1925,1926,"孙传芳部","五省联军司令部设在南京。","《中华民国史大事记》1925年10月至11月","南京"],["南昌",115.89,28.68,1926,1926,"北伐军","北伐军于11月控制南昌。","《中华民国史大事记》1926年11月","南昌"],["武昌",114.31,30.54,1926,1926,"北伐军","北伐军于10月攻占武昌。","https://www.mem.gov.cn/xw/ztzl/2021/dsxxjy/xxfd/202103/t20210329_382246.shtml","武汉"],["柳条湖",123.46,41.84,1931,1931,"日军占领","九一八事变后日军攻占沈阳。","https://www.court.gov.cn/xinshidai/xiangqing/310941.html","沈阳"],["瑞金叶坪",116.05,25.91,1931,1933,"中央苏区","瑞金为中央苏区政权所在地，1934年红军主力转移。","https://www.court.gov.cn/xinshidai/xiangqing/310941.html"],["哈尔滨",126.63,45.76,1932,1944,"日占（伪满）","日军于1932年2月攻占哈尔滨。","https://www.yantian.gov.cn/ytdayszxxw/lsjt/content/post_11737378.html","哈尔滨"],["柳条湖",123.46,41.84,1932,1944,"日占（伪满）","沈阳在日军占领下由伪满政权管治。","https://www.yantian.gov.cn/ytdayszxxw/lsjt/content/post_11737265.html","沈阳"],["长春",125.35,43.91,1932,1944,"日占（伪满）","伪满政权设于长春，受日本关东军控制。","https://www.yantian.gov.cn/ytdayszxxw/lsjt/content/post_11737265.html","长春"],["喀什",75.99,39.47,1933,1933,"喀什新老城分治","地方政权据老城，马占仓部仍守新城。","《新疆简史》第三册、《新疆通志·大事记》","喀什"],["承德",117.94,40.98,1933,1944,"日占（伪满）","日军于1933年3月占领承德。","《中国抗日战争史》热河失陷与长城抗战","承德"],["福州",119.3,26.08,1933,1933,"福建人民政府","1933年11月福州另组政府，次年1月瓦解。","https://www.fjtb.gov.cn/intro/201306/t20130608_4295816.htm","福州"],["通州",116.66,39.91,1935,1937,"冀东伪政权","伪冀东政权以通州为驻地。","《中华民国史大事记》1935年11月至12月"],["上海",121.48,31.24,1937,1940,"上海华界日占","日军占领华界，公共租界和法租界仍另行管治。","《中国抗日战争史》淞沪会战","上海"],["北平",116.4,39.91,1937,1944,"日军占领","北平于1937年7月失守，此后伪政权几经改组。","https://www.shac.net.cn/mgdacs/mgsqjgsz/201505/t20150514_2926.html","北京"],["南京",118.79,32.05,1937,1937,"日军占领","12月南京沦陷。","《中国抗日战争史》南京保卫战与南京大屠杀","南京"],["大同",113.3,40.09,1937,1938,"日占（伪晋北）","日军占领大同，扶植伪晋北政权。","《大同市志·大事记》1937年","大同"],["延安",109.49,36.59,1937,1945,"陕甘宁边区","中共主持边区事务，延安为边区政府驻地。","https://www.court.gov.cn/xinshidai/xiangqing/310941.html","延安"],["张家口",114.89,40.81,1937,1938,"日占（伪察南）","日军占领张家口，扶植伪察南政权。","《张家口市志·大事记》1937年","张家口"],["归绥",111.66,40.82,1937,1938,"日占（伪蒙古联盟）","日军占领归绥，扶植伪蒙古联盟自治政府。","《内蒙古自治区志·大事记》1937年10月","呼和浩特"],["南京",118.79,32.05,1938,1939,"日占（伪维新政府）","伪维新政府设于南京。","https://www.shac.net.cn/mgdacs/mgsqjgsz/201505/t20150514_2926.html","南京"],["广州",113.26,23.13,1938,1944,"日军占领","日军于1938年10月攻占广州。","《中国抗日战争史》武汉会战与广州失守","广州"],["武汉",114.29,30.58,1938,1944,"日军占领","武汉三镇于1938年10月失守。","《中国抗日战争史》武汉会战与广州失守","武汉"],["青岛",120.32,36.07,1938,1944,"日军占领","日本于1938年1月再度占领青岛。","https://www.qingdao.gov.cn/ywdt/zwzl/ggqsydwgk/wsjk_208049/yy/qdsdlrmyy/jcxx/jbgk/index.shtml","青岛"],["南昌",115.89,28.68,1939,1944,"日军占领","南昌于1939年失守。","https://www.saac.gov.cn/zt/2014-08/28/content_64508_7.htm","南昌"],["大同",113.3,40.09,1939,1944,"日占（伪蒙疆）","伪晋北自治政府并入伪蒙疆政权。","https://www.shac.net.cn/mgdacs/mgsqjgsz/201505/t20150514_2926.html","大同"],["张家口",114.89,40.81,1939,1944,"日占（伪蒙疆）","张家口为伪蒙疆政权中心。","https://www.shac.net.cn/mgdacs/mgsqjgsz/201505/t20150514_2926.html","张家口"],["归绥",111.66,40.82,1939,1944,"日占（伪蒙疆）","伪蒙古联盟自治政府并入伪蒙疆政权。","https://www.shac.net.cn/mgdacs/mgsqjgsz/201505/t20150514_2926.html","呼和浩特"],["南京",118.79,32.05,1940,1944,"日占（汪伪政府）","汪伪政府设于日占南京。","https://www.shac.net.cn/mgdacs/mgsqjgsz/201505/t20150514_2926.html","南京"],["香港",114.17,22.3,1941,1944,"日军占领","香港于1941年12月失守，1945年英方复管。","https://hkne.org.hk/zh-hans/%E9%A6%99%E6%B8%AF%E6%B2%A6%E9%99%B7/","香港"],["赤坎",110.36,21.27,1943,1944,"日军占领","日军占领原属法国租借的广州湾。","https://cghzf.zhanjiang.gov.cn/attachment/0/40/40506/1150198.pdf#page=162"],["伊宁",81.32,43.92,1944,1945,"伊宁临时政府","起义军于1944年11月控制大部分市区。","《新疆三区革命史鉴》《新疆通志·大事记》"],["衡阳",112.6,26.89,1944,1944,"日军占领","衡阳于1944年8月失守。","https://www.yantian.gov.cn/ytdayszxxw/lsjt/content/post_11735453.html","衡阳"],["长沙",112.98,28.2,1944,1944,"日军占领","长沙在豫湘桂战役中先于衡阳失守。","《中国抗日战争史》豫湘桂战役","长沙"]];
// end dated seats
// A seat is an explicitly dated point, never a new territorial polygon. Map
// only reviewed modern identities. Never extend an occupation to a nearby city.
const seatsByCity=new Map(), seatsByYear=new Map(), seatsByPoint=new Map();
for (const [name,lon,lat,from,to,title,note,citation,modern] of datedSeats) {
  const web=citation.startsWith('https://');
  const seat={name,lon,lat,from,to,title,note,modern,pointOnly:true,role:1,
    source:web ? citation : null,book:web ? null : citation,
    color:/日占|日军占领/.test(title) ? '#a7483f' : colorFor(title,1)};
  if (modern) {
    if (!seatsByCity.has(modern)) seatsByCity.set(modern,[]);
    seatsByCity.get(modern).push(seat);
  }
  for (let y=from;y<=to;y++) {
    if(!y) continue;
    if (!seatsByYear.has(y)) seatsByYear.set(y,[]);
    seatsByYear.get(y).push(seat);
    seatsByPoint.set(y+'@'+lon+','+lat,seat);
  }
}
function seatAt(place,year) {
  return seatsByCity.get(place.name)?.find(s=>s.from<=year && year<=s.to) ??
    seatsByPoint.get(year+'@'+place.lon+','+place.lat);
}
function annualMarkers(year) {
  const marks=availableCities().map(c=>seatAt(c,year) ?? controlAtCity(c,year)).filter(Boolean);
  const grouped=new Map();
  for(const mark of new Set([...marks,...(seatsByYear.get(year) ?? [])])) {
    const row=grouped.get(mark.title) ?? {...mark,locations:[]};
    if(mark.name) row.locations.push(mark.name);
    grouped.set(mark.title,row);
  }
  return [...grouped.values()];
}
function matchModernCity(place,records) {
  const matches = records.filter(city => place.modern.includes(city.name) &&
    Math.hypot((place.lon-city.lon)*.82,place.lat-city.lat) < .2);
  return matches.length === 1 ? matches[0] : null;
}
function historicalAtYear(place,year) {
  const city = place.linkedCity;
  const rule = independentControlAt(city ?? {lon:place.lon,lat:place.lat},year);
  if (!rule || rule.title === place.polity || (place.polity === '闽' && rule.title === '闽（王审知）')) return place;
  // Overlapping records describe the same place. Keep the name and location,
  // while displaying the documented controller instead of the nominal dynasty.
  return {...place,polity:rule.title,nominal:place.polity};
}
function showModernCities(show) {
  state.showCities = show;
  $('city-toggle').setAttribute('aria-pressed',String(show));
  if (!show) selectModernCity(null);
  hideTooltip();
  scheduleMap();
}
let cityHistory, cityHistoryPending;
const historyURL = 'atlas-data/city-history.json?v=8a4b9f91b2533117';
function cityStops() {
  return cityHistory?.cities[state.selectedCity?.name];
}
async function fetchHistory() {
  if (cityHistory) return true;
  if (!cityHistoryPending) {
    cityHistoryPending = loadAtlasJSON(historyURL,data => {
      if (!Array.isArray(data?.titles) || !availableCities().every(city => {
        const spans = data?.cities?.[city.name];
        return spans?.[0]?.[0] === MIN_YEAR && spans.every(([y,i]) => Number.isInteger(y) && y && typeof data.titles[i] === 'string');
      })) throw new Error('Invalid city history');
    }).then(data => {
      cityHistory = data;
      return true;
    }).catch(() => false).finally(() => { cityHistoryPending = null; });
  }
  return cityHistoryPending;
}
let modeTicket = 0;
async function setCityMode(enabled) {
  const ticket = ++modeTicket;
  const button = $('city-mode');
  stopPlaying();
  if (enabled && state.selectedCity && !cityHistory) {
    button.textContent = '加载中…';
    button.setAttribute('aria-busy','true');
    const ok = await fetchHistory();
    if (ticket !== modeTicket) return;
    button.removeAttribute('aria-busy');
    if (!ok) {
      button.textContent = '点此重试';
      $('city-notice').textContent = '城市沿革加载失败，可重试';
      return;
    }
  }
  state.cityMode = Boolean(enabled && cityStops());
  button.removeAttribute('aria-busy');
  button.textContent = state.cityMode ? '✓ 只看本城' : '只看本城';
  button.setAttribute('aria-pressed',String(state.cityMode));
  $('city-notice').textContent = state.cityMode ? '按本城归属变化播放和跳转' : '按全国图幅播放和跳转';
  for (const [id,label] of [['prev-slice',state.cityMode ? '上一次本城变化' : '上一幅疆域图'],
      ['next-slice',state.cityMode ? '下一次本城变化' : '下一幅疆域图']]) {
    $(id).title = label;
    $(id).setAttribute('aria-label',label);
  }
  updatePlayButton(false);
  updateStepButtons();
  updateCitySummary();
  mapSharing?.sync();
}
$('city-mode').addEventListener('click',() => setCityMode(!state.cityMode));
function cityEvidence(city,year) {
  const record = independentControlAt(city,year);
  if (record?.note?.match(/年末控制者待考|尚缺/)) return '归属待考';
  if (record?.source || record?.book) return '有史料记录';
  if (record) return '城市记录';
  return '按图幅推断';
}
function updateCitySummary() {
  const city = state.selectedCity;
  $('city-summary').hidden = !city;
  const searchLabel = city ? '换城市' : '选城看沿革';
  $('city-search-label').textContent = searchLabel;
  $('open-city-search').setAttribute('aria-label',searchLabel);
  if (!city) return;
  const title = regimeAt(city)?.title ?? '图幅未标注归属';
  const place = placeFor(city);
  const subtitle = place ? [place.name,place.kind].join(' · ') : title === '当年归属待考' ? '跨年图幅' : cityEvidence(city,state.year);
  $('selected-city-name').textContent = city.fullName;
  $('selected-city-regime').textContent = title;
  $('city-historic').textContent = subtitle + ' · 查看沿革';
  $('city-details').title = [city.fullName,title,subtitle,'查看沿革'].join(' · ');
}
function selectModernCity(city) {
  const changed = city !== state.selectedCity;
  if (changed) stopPlaying();
  state.selectedCity = city;
  if (changed) setCityMode(Boolean(city && state.cityMode));
  else updateCitySummary();
  if (city) fetchHistory();
  if (changed) heritage?.updateCity();
  hideTooltip();
  scheduleMap();
}
function historyIntro(city) {
  const record = regimeAt(city);
  const title = record?.title ?? '图幅未标注归属';
  const info = $('history-intro');
  const place = placeFor(city);
  info.replaceChildren(create('strong','',shortYear(state.year) + ' · ' + title));
  if (place) info.append(create('p','',place.name + ' · ' + place.kind + '　' + place.modern));
  if (place?.name === '平江府') info.append(create('p','','北宋政和三年（1113 年），苏州升为平江府，府城又称平江城。'));
  const pause = historicBreaks[city.name]?.find(([from,to]) => from<=state.year && state.year<=to);
  if (pause) info.append(create('p','',pause[2]));
  if (record?.note) info.append(create('p','',record.note));
  if (record?.book) info.append(create('small','',record.book));
  const area = featureAt(city.lon,city.lat,state.activeFeatures);
  if (area && area.title !== title && independentControlAt(city,state.year)) {
    info.append(create('small','','所在区域的色块概括了这一时期的形势。这里按城区记录说明当年归属。'));
  }
  const note = create('small','',!record ? '缺少记录' : title === '当年归属待考' ? '跨年图幅 · 缺少当年记录' : cityEvidence(city,state.year));
  if (record?.source) {
    const link = create('a','','核对出处 ↗');
    link.href = record.source;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    note.append(' · ',link);
  }
  info.append(note);
}
// Playback follows political changes. The detailed list also separates
// city renamings and changes to the source of the attribution.
function evidenceSpans(city,stops) {
  const spans = [];
  const site = historicSites.get(city.name);
  for (const [i,[start,id]] of stops.entries()) {
    const end = stops[i+1]?.[0] ?? MAX_YEAR+1;
    let last;
    for (let year=start;year<end;year++) {
      if (year === 0) continue;
      const label = cityHistory.titles[id];
      const evidence = label === '当年归属待考' ? '归属待考' :
        label === '图幅未标注归属' ? '缺少记录' : cityEvidence(city,year);
      const name = site && historicEntry(site,year)?.name;
      if (last !== evidence || spans.at(-1)?.[3] !== name) spans.push([year,id,evidence,name]);
      last = evidence;
    }
  }
  return spans;
}
async function openHistory() {
  const city = state.selectedCity;
  if (!city) return;
  stopPlaying();
  const dialog = $('city-history-dialog');
  const list = $('city-stops');
  $('city-history-title').textContent = city.fullName + ' · 归属沿革';
  historyIntro(city);
  list.textContent = '正在加载沿革…';
  if (!dialog.open) dialog.showModal();
  const ok = await fetchHistory();
  if (!dialog.open || state.selectedCity !== city) return;
  if (!ok) {
    const retry = create('button','action','加载失败，点击重试');
    retry.addEventListener('click',openHistory);
    list.replaceChildren(retry);
    return;
  }
  const stops = evidenceSpans(city,cityStops());
  const rows = stops.map(([year,id,evidence,name],i) => {
    const next = stops[i+1]?.[0];
    const to = next === undefined ? MAX_YEAR : next === 1 ? -1 : next-1;
    const current = state.year >= year && state.year <= to;
    const button = create('button','history-row');
    button.type = 'button';
    const label = create('span','',cityHistory.titles[id]);
    if (name) label.append(create('small','',name));
    button.append(create('strong','',yearRange(year,to)),label,create('small','',evidence));
    if (current) button.setAttribute('aria-current','date');
    button.addEventListener('click',() => {
      dialog.close();
      jumpTo(year);
      $('map').scrollIntoView({block:'nearest'});
    });
    return button;
  });
  list.replaceChildren(...rows);
  const current = list.querySelector('[aria-current]');
  if (current) list.scrollTop = current.offsetTop - list.clientHeight / 3;
}
$('city-details').addEventListener('click',openHistory);

$('city-toggle').addEventListener('click',() => showModernCities(!state.showCities));
const boundaryToggle = $('modern-boundary-toggle');
boundaryToggle.addEventListener('click', () => {
  if (prefectureFailed) { retryPrefectureBoundaries(); return; }
  state.showModernBoundaries = !state.showModernBoundaries;
  boundaryToggle.setAttribute('aria-pressed',String(state.showModernBoundaries));
  scheduleMap();
});
$('clear-city').addEventListener('click',() => {
  selectModernCity(null);
  $('open-city-search').focus({preventScroll:true});
});

const historicalCityToggle = $('historical-city-toggle');
historicalCityToggle.addEventListener('click',() => {
  state.showHistoricalCities = !state.showHistoricalCities;
  historicalCityToggle.setAttribute('aria-pressed',String(state.showHistoricalCities));
  $('historical-city-key').hidden = !state.showHistoricalCities;
  refreshHistoricalCities();
  hideTooltip();
  scheduleMap();
});
$('open-sources').addEventListener('click',() => $('sources').showModal());
$('sources').addEventListener('click',(event) => {
  if (event.target === $('sources')) {
    const rect = event.target.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) event.target.close();
  }
});
// None of these optional resources blocks the first draw. If one fails,
// its own control retries only the missing script, without losing map state.
function attachOptional(ids,control,ready,init) {
  let pending = false;
  const button = $(control);
  if (ready()) { init(); return; }
  const original = button.getAttribute('title');
  const retry = create('span','retry-tag','重试');
  button.append(retry);
  button.title = '加载失败，点此重试';
  async function tryAgain(event) {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (pending) return;
    pending = true;
    retry.textContent = '…';
    button.setAttribute('aria-busy','true');
    await Promise.all(ids.filter(([id,missing]) => missing()).map(([id]) => new Promise(resolve => {
      const script = document.createElement('script');
      script.src = $(id).dataset.src || $(id).src;
      script.onload = script.onerror = resolve;
      document.head.append(script);
    })));
    button.removeAttribute('aria-busy');
    pending = false;
    if (!ready()) { retry.textContent = '重试'; return; }
    button.removeEventListener('click',tryAgain,true);
    retry.remove();
    if (original) button.title = original;
    else button.removeAttribute('title');
    init();
    scheduleMap();
  }
  button.addEventListener('click',tryAgain,true);
}
function refreshCityData() {
  state.cityControlMarkers = annualMarkers(state.year);
  linkCityRecords();
  refreshHistoricalCities();
  renderLegend();
  updateCitySummary();
  drawMap();
}
function attachExtras() {
  cityRecords = cities;
  createCitySearch(city => {
    showModernCities(true);
    Object.assign(view,{lon:city.lon,lat:city.lat});
    if (!narrowLayout.matches) view.zoom=Math.max(view.zoom,2.1);
    selectModernCity(city);
  });
  // Give the base canvas and city labels priority. Shared views with the
  // boundary layer turned off do not download any boundary files.
  let requested = false;
  function loadBaseBoundaries() {
    if (!state.showModernBoundaries || requested) return;
    requested = true;
    boundaryToggle.removeEventListener('click',loadBaseBoundaries);
    const script = document.createElement('script');
    script.src = $('boundary-data').dataset.src;
    script.fetchPriority = 'low';
    const missing = () => typeof modernBoundaryLines === 'undefined';
    script.onload = script.onerror = () => {
      attachOptional([['boundary-data',missing]],'modern-boundary-toggle',() => !missing(),scheduleMap);
    };
    document.head.append(script);
  }
  boundaryToggle.addEventListener('click',loadBaseBoundaries);
  setTimeout(loadBaseBoundaries,0);
  // Ship the panel and its controls together. Only the chosen data pack is fetched on demand.
  heritage = createHeritageLayer();
  mapOverlays.push($('heritage-peek'));
  // Mobile adds historical labels to the default layers. Shared views keep their own settings.
  if (typeof atlasHandheld!=='undefined' && atlasHandheld.matches && !['map','city','boundaries','modern','history','category'].some(key=>storyLink.has(key))) {
    if (!state.showHistoricalCities) historicalCityToggle.click();
  }
  refreshCityData();

  mapSharing = createMapSharing({
    moved: [view.lon,view.lat,view.zoom].some((value,i) => value !== initialView[i]),
    changedYear: yearRequest !== initialYearRequest,
    initialChange,
  });
}
$('tools-status').textContent = '';
for (const id of deferredControls) $(id).removeEventListener('click',deferClick);
attachExtras();
if (waitingControl) {
  waitingControl.removeAttribute('aria-busy');
  waitingAction();
  waitingAction = waitingControl = null;
}
performance.mark?.('atlas-tools-ready');
