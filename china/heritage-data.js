// Dates are CE. An "until" bounds an uncertain date, not the duration of construction.
const heritageBuildings = [
  {
    id: "taishi",
    name: "太室阙",
    unit: "太室阙",
    location: "河南登封 · 中岳庙南，东、西石阙",
    lon: 113.0678,
    lat: 34.45187,
    coordinateSource: "https://zh.wikipedia.org/wiki/%E5%A4%AA%E5%AE%A4%E9%98%99",
    sources: [
      ["郑州市文物局","https://wwj.zhengzhou.gov.cn/country/3174894.jhtml"]
    ],
    events: [
      {"year":118,"type":"建造","description":"东汉阳城长吕常主持营造太室祠前的石阙。"}
    ]
  },
  {
    id: "songyue",
    name: "嵩岳寺塔",
    unit: "嵩岳寺塔",
    location: "河南登封 · 嵩岳寺院内",
    lon: 113.01593,
    lat: 34.50162,
    coordinateSource: "https://whc.unesco.org/en/list/1305/maps/",
    sources: [
      ["河南省情网","https://ytsc.rootinhenan.gov.cn/sitesources/ytsc/page_pc/hnly/zywh/article5892c3b8fa8148578e730259f7329c39.html"]
    ],
    events: [
      {"year":523,"type":"营建","description":"北魏正光四年建塔。塔顶在唐代重修，具体年份未详。"}
    ]
  },
  {
    id: "anji",
    name: "安济桥",
    unit: "安济桥",
    location: "河北赵县 · 洨河上的赵州桥",
    lon: 114.76325,
    lat: 37.72017,
    coordinateSource: "https://en.wikipedia.org/wiki/List_of_Major_National_Historical_and_Cultural_Sites_in_Hebei",
    sources: [
      ["赵县人民政府","https://www.zhaoxian.gov.cn/columns/7558c04f-250e-4c72-a91c-425e1b5a8a17/202306/26/9c718990-9c93-471a-9e27-20c31de59149.html"]
    ],
    events: [
      {"year":595,"until":605,"type":"约建","description":"隋开皇后期至大业初年，李春主持建造敞肩石拱桥。"}
    ]
  },
  {
    id: "small-goose",
    name: "小雁塔",
    unit: "小雁塔",
    location: "陕西西安 · 荐福寺内",
    lon: 108.93741,
    lat: 34.24073,
    coordinateSource: "https://authority.dila.edu.tw/place/search.php?code=PL000000058536",
    sources: [
      ["《陕西省志·建设志》","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsz/szdylpdf/201404/P020240923623109161543.pdf#page=155"],
      ["维修记载","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsz/szdylpdf/201404/P020240923623109161543.pdf#page=156"]
    ],
    events: [
      {"year":707,"type":"始建","description":"唐景龙元年始建砖塔。"},
      {"year":1487,"type":"震损","description":"关中地震使塔身产生纵向裂缝。"},
      {"year":1963,"type":"维修","description":"对塔体、基座及塔檐等进行加固维修。"}
    ]
  },
  {
    id: "nanchan",
    name: "南禅寺大殿",
    unit: "南禅寺大殿",
    location: "山西五台 · 李家庄村",
    lon: 113.11383,
    lat: 38.70126,
    coordinateSource: "https://zh.wikipedia.org/wiki/%E5%8D%97%E7%A6%85%E5%AF%BA_%28%E4%BA%94%E5%8F%B0%29",
    sources: [
      ["古建筑保护工程资料","https://icomoschina.org.cn/Upload/File/202108/20210804181048_6645.pdf#page=31"]
    ],
    events: [
      {"year":782,"type":"重建","description":"梁下墨书题记记载，唐建中三年重建佛殿。"}
    ]
  },
  {
    id: "qianxun",
    name: "千寻塔",
    unit: "崇圣寺三塔",
    location: "云南大理 · 三塔中东侧的大塔",
    lon: 100.1462,
    lat: 25.70853,
    coordinateSource: "https://zh.wikipedia.org/wiki/%E4%BA%91%E5%8D%97%E7%9C%81%E5%8F%A4%E5%A1%94%E5%88%97%E8%A1%A8",
    sources: [
      ["《大理三塔史话》引文","https://www.fjdh.cn/wumin/2009/04/07344052561.html"],
      ["修缮沿革","https://zh.wikipedia.org/wiki/%E5%B4%87%E5%9C%A3%E5%AF%BA%E4%B8%89%E5%A1%94"]
    ],
    events: [
      {"year":824,"until":859,"type":"约建","description":"南诏丰祐在位期间营建主塔。南、北两座小塔另有沿革。"},
      {"year":1978,"type":"维修","description":"三塔系统大修开始。"},
      {"year":1981,"type":"竣工","description":"本轮修缮结束。"}
    ]
  },
  {
    id: "foguang",
    name: "佛光寺东大殿",
    unit: "佛光寺",
    location: "山西五台 · 豆村镇佛光村",
    lon: 113.38778,
    lat: 38.86917,
    coordinateSource: "https://zh.wikipedia.org/wiki/%E4%BD%9B%E5%85%89%E5%AF%BA_%28%E4%BA%94%E5%8F%B0%29",
    sources: [
      ["山西省人民政府","https://dt.gov.cn/dtszf/sxyw/202611/b4dd84c3f7b34fb2b8b4e011243aee9e.shtml"]
    ],
    events: [
      {"year":857,"type":"建成","description":"唐大中十一年建成东大殿。寺院本身可追溯到北魏。"}
    ]
  },
  {
    id: "yunyan",
    name: "云岩寺塔",
    unit: "云岩寺塔",
    location: "江苏苏州 · 虎丘山顶",
    lon: 120.57639,
    lat: 31.33806,
    coordinateSource: "https://zh.wikipedia.org/wiki/%E4%BA%91%E5%B2%A9%E5%AF%BA%E5%A1%94",
    sources: [
      ["苏州市园林局","https://ylj.suzhou.gov.cn/szsylj/ylwh/201604/f3f52d3ee502486b8a4873c36b0d24e0.shtml"],
      ["《古塔瑰宝》","https://szzy.7lue.cn/read/15124d9ce99716c430eb3cff69aad31e/Text-chapter14.xhtml"],
      ["维修加固工程报告","https://icomoschina.org.cn/Upload/File/202108/20210804181048_6645.pdf#page=132"]
    ],
    events: [
      {"year":959,"type":"始建","description":"吴越在虎丘山顶营建砖塔。"},
      {"year":961,"type":"建成","description":"七层八面的塔身落成。"},
      {"year":1638,"type":"修缮","description":"明末修塔，本次工程延续到1640年，第七层有改建。"},
      {"year":1978,"type":"加固","description":"开始实施新一轮地基加固。"},
      {"year":1986,"type":"竣工","description":"地基加固工程完成。"}
    ]
  },
  {
    id: "liuhe",
    name: "六和塔",
    unit: "六和塔",
    location: "浙江杭州 · 钱塘江北岸月轮山",
    lon: 120.12658,
    lat: 30.19825,
    coordinateSource: "https://en.wikipedia.org/wiki/Liuhe_Pagoda",
    sources: [
      ["杭州市档案馆","https://www.hzarchives.org.cn/info/1551"],
      ["浙江省古塔保护资料","https://museum24h.com/guta/demo/basic_info.html?gt_mainDomain.id=9517c020487611e4bd987427ea197559"]
    ],
    events: [
      {"year":970,"type":"始建","description":"吴越时期在钱塘江边营建初塔。"},
      {"year":1121,"type":"毁失","description":"旧塔毁于兵火。"},
      {"year":1156,"type":"重建开工","description":"据杭州市档案馆，南宋在旧址开工重建。另有资料将起工记为1152年。"},
      {"year":1163,"type":"建成","description":"重建工程竣工，现存砖塔身出自这次营建。"},
      {"year":1861,"type":"受损","description":"兵火损坏外部木构檐廊，砖塔身留存。"},
      {"year":1899,"type":"重建檐廊","description":"在砖塔身外重建十三层木檐廊。"},
      {"year":1991,"type":"大修","description":"本轮修缮工程开始。"},
      {"year":1992,"type":"竣工","description":"本轮大修完成。"}
    ]
  },
  {
    id: "dule",
    name: "独乐寺观音阁",
    unit: "独乐寺",
    location: "天津蓟州 · 武定街独乐寺",
    lon: 117.39694,
    lat: 40.04417,
    coordinateSource: "https://zh.wikipedia.org/wiki/%E7%8E%B0%E5%AD%98%E5%85%83%E4%BB%A3%E4%BB%A5%E5%89%8D%E4%B8%AD%E5%9B%BD%E6%9C%A8%E6%9E%84%E5%BB%BA%E7%AD%91%E5%88%97%E8%A1%A8",
    sources: [
      ["天津市人民政府","https://www.tj.gov.cn/sq/yztj/jqjs/202005/t20200520_2467995.html"],
      ["古建维修工程资料","https://fs.duifene.com/res/r2/u6620344/%E5%BB%BA%E7%AD%91%E8%AE%BE%E8%AE%A1%E8%B5%84%E6%96%99%E9%9B%86%E7%AC%AC8%E5%88%86%E5%86%8C%E5%BB%BA%E7%AD%91%E4%B8%93%E9%A2%98%EF%BC%88%E7%AC%AC%E4%B8%89%E7%89%88%EF%BC%89_0aeed938ff5dd52533ea.pdf#page=25"]
    ],
    events: [
      {"year":984,"type":"重建","description":"辽统和二年重建，现存观音阁为辽代木构。"}
    ]
  },
  {
    id: "ruiguang",
    name: "瑞光塔",
    unit: "瑞光塔",
    location: "江苏苏州 · 盘门内瑞光塔",
    lon: 120.61443,
    lat: 31.29133,
    coordinateSource: "https://mapcarta.com/de/W608471429",
    sources: [
      ["苏州市人民政府","https://english.suzhou.gov.cn/szsenglish/szgt/201611/25048bf0a88a4507837ff93c7ca603e9.shtml"],
      ["苏州市地方志办公室","https://dfzb.suzhou.gov.cn/dfzb/szdq/201811/497a392651c54c2781bf1258f8b40d19.shtml"],
      ["早期塔史","https://dfzb.suzhou.gov.cn/dfzb/fzxh/200912/e8cdd1a6b75f4a6fa47fff8ac67d24b4.shtml"]
    ],
    events: [
      {"year":1004,"type":"始建现塔","description":"盘门一带三国时已有舍利塔。此处从北宋现塔的营建起记。"},
      {"year":1030,"type":"建成","description":"按苏州市政府所列纪年，北宋砖塔至此落成。"},
      {"year":1980,"type":"维修","description":"实施保护性维修。"}
    ]
  },
  {
    id: "baoguo",
    name: "保国寺大殿",
    unit: "保国寺",
    location: "浙江宁波 · 江北区灵山南麓",
    lon: 121.51611,
    lat: 29.9825,
    coordinateSource: "https://zh.wikipedia.org/wiki/%E4%BF%9D%E5%9B%BD%E5%AF%BA",
    sources: [
      ["《宁波日报》·大殿营建","https://news.cnnb.com.cn/system/2019/10/20/030094407.shtml"],
      ["历代修缮","https://news.cnnb.com.cn/system/2021/12/16/030313405.shtml"]
    ],
    events: [
      {"year":1013,"type":"重建","description":"北宋大中祥符六年重建大殿，宋构留存。"},
      {"year":1684,"type":"扩建","description":"清康熙年间增建重檐，改变了大殿的单檐外观。"},
      {"year":1745,"type":"修缮","description":"清乾隆年间整修梁柱。"}
    ]
  },
  {
    id: "fengguo",
    name: "奉国寺大雄殿",
    unit: "奉国寺",
    location: "辽宁义县 · 古城内奉国寺",
    lon: 121.24278,
    lat: 41.54278,
    coordinateSource: "https://zh.wikipedia.org/wiki/%E7%8E%B0%E5%AD%98%E5%85%83%E4%BB%A3%E4%BB%A5%E5%89%8D%E4%B8%AD%E5%9B%BD%E6%9C%A8%E6%9E%84%E5%BB%BA%E7%AD%91%E5%88%97%E8%A1%A8",
    sources: [
      ["辽宁省文化和旅游厅","https://whly.ln.gov.cn/whly/wlzt/lnww/zdwwbhdw/ACD2713E45A94C4F83CC43CF61F34AED/index.shtml"],
      ["古建筑保护工程资料","https://icomoschina.org.cn/Upload/File/202108/20210804181048_6645.pdf#page=51"]
    ],
    events: [
      {"year":1020,"type":"营建","description":"辽开泰九年营建。现存主体为辽代大雄殿。"}
    ]
  },
  {
    id: "iron",
    name: "祐国寺塔",
    unit: "祐国寺塔",
    location: "河南开封 · 铁塔公园夷山原址",
    lon: 114.36487,
    lat: 34.81663,
    coordinateSource: "https://mapcarta.com/W455884241",
    sources: [
      ["顺河回族区人民政府","https://www.shunhequ.gov.cn/kfsshhzqwz/c00173/pc/content/content_1876531828957724672.html"],
      ["《河南日报》","https://dzb.henandaily.cn/html5/2025-09/24/content_18_1759343.htm"]
    ],
    events: [
      {"year":1049,"type":"始建","description":"北宋在夷山营建琉璃砖塔，俗称铁塔。落成年份尚无定论。"}
    ]
  },
  {
    id: "chengtian",
    name: "承天寺塔",
    unit: "承天寺塔",
    location: "宁夏银川 · 兴庆区承天寺",
    lon: 106.26528,
    lat: 38.46306,
    coordinateSource: "https://zh.wikipedia.org/wiki/%E6%89%BF%E5%A4%A9%E5%AF%BA%E5%A1%94",
    sources: [
      ["人民网宁夏","https://nx.people.com.cn/n2/2025/0109/c192482-41102558.html"],
      ["银川地震公历纪年","https://mail.hendzj.gov.cn/sitesources/hnsdzj/upload/202507/20250714163729601.pdf#page=11"],
      ["《新民晚报》","https://paper.xinmin.cn/html/xmwb/2021-01-19/23/93646.html"]
    ],
    events: [
      {"year":1050,"type":"营建","description":"西夏毅宗时建塔。"},
      {"year":1739,"type":"毁失","description":"银川地震使塔体大部毁圮，仍留有残段。"},
      {"year":1820,"type":"重建","description":"清嘉庆年间依旧塔形制重建。"}
    ]
  },
  {
    id: "luoyang",
    name: "洛阳桥",
    unit: "洛阳桥",
    location: "福建泉州 · 洛阳江入海口桥身",
    lon: 118.67611,
    lat: 24.95444,
    coordinateSource: "https://whc.unesco.org/en/list/1561/maps/",
    sources: [
      ["泉州市人民政府","https://quanzhou.gov.cn/lyb/qzzz/200407/t20040726_3127.htm"]
    ],
    events: [
      {"year":1053,"type":"开工","description":"在万安渡兴建跨江石桥。"},
      {"year":1059,"type":"建成","description":"蔡襄主持续建，石桥落成。"},
      {"year":1604,"type":"震后修复","description":"地震损毁桥体，随后组织修复。"},
      {"year":1730,"type":"修复","description":"桥身部分坍塌后修复。"},
      {"year":1932,"type":"改建","description":"加筑钢筋混凝土桥面，以通汽车。"}
    ]
  },
  {
    id: "yingxian",
    name: "应县木塔",
    unit: "佛宫寺释迦塔",
    location: "山西应县 · 佛宫寺院内",
    lon: 113.185,
    lat: 39.56694,
    coordinateSource: "https://zh.wikipedia.org/wiki/%E7%8E%B0%E5%AD%98%E5%85%83%E4%BB%A3%E4%BB%A5%E5%89%8D%E4%B8%AD%E5%9B%BD%E6%9C%A8%E6%9E%84%E5%BB%BA%E7%AD%91%E5%88%97%E8%A1%A8",
    sources: [
      ["山西省人民政府","https://www.dt.gov.cn/dtszf/sxyw/202603/8661beb0756a4d27b5ae04b554cb5a13.shtml"],
      ["《建筑史学刊》","https://www.jgcm.ac.cn/jah/cn/article/pdf/preview/10.12329/20969368.2021.02009.pdf#page=2"]
    ],
    events: [
      {"year":1056,"type":"营建","description":"辽清宁二年营建木塔。"},
      {"year":1191,"type":"增修","description":"金明昌年间开始增修。"},
      {"year":1195,"type":"增修完工","description":"金代增修完成。"},
      {"year":1320,"type":"修整","description":"元代有较大规模修整。"},
      {"year":1508,"type":"修缮","description":"明正德三年修理。"},
      {"year":1722,"type":"大修","description":"清康熙末年大修。"},
      {"year":1866,"type":"大修","description":"清同治年间大修。"},
      {"year":1935,"type":"改动","description":"拆除部分明层泥墙和斜撑，改变塔体受力。"}
    ]
  },
  {
    id: "anping",
    name: "安平桥",
    unit: "安平桥",
    location: "福建泉州 · 晋江安海与南安水头之间",
    lon: 118.44416,
    lat: 24.71028,
    coordinateSource: "https://whc.unesco.org/en/list/1561/maps/",
    sources: [
      ["泉州市人民政府","https://www.quanzhou.gov.cn/lyb/lswh/zdww/201609/t20160913_372304.htm"],
      ["国保单位简介","https://www.quanzhou.gov.cn/lyb/lswh/zdww/qgzdwwbhdwjj/202311/t20231130_2974305.htm"]
    ],
    events: [
      {"year":1138,"type":"开工","description":"南宋绍兴年间兴建跨海石梁桥。"},
      {"year":1152,"type":"建成","description":"官民续建完成，连接安海和水头。"}
    ]
  },
  {
    id: "sanqing",
    name: "玄妙观三清殿",
    unit: "玄妙观三清殿",
    location: "江苏苏州 · 观前街玄妙观中轴",
    lon: 120.62222,
    lat: 31.31417,
    coordinateSource: "https://zh.wikipedia.org/wiki/%E7%8E%84%E5%A6%99%E8%A7%82_%28%E8%8B%8F%E5%B7%9E%E5%B8%82%29",
    sources: [
      ["宋代木构纪年","https://zh.wikipedia.org/wiki/%E7%8E%B0%E5%AD%98%E5%85%83%E4%BB%A3%E4%BB%A5%E5%89%8D%E4%B8%AD%E5%9B%BD%E6%9C%A8%E6%9E%84%E5%BB%BA%E7%AD%91%E5%88%97%E8%A1%A8"],
      ["苏州市城市管理局","https://cgj.suzhou.gov.cn/srsz/qxdt/202310/a2ba5fdd0a304f8ab03c246fbac2e776.shtml"]
    ],
    events: [
      {"year":1179,"type":"重建","description":"南宋淳熙六年重建三清殿。西晋创建的是道观前身。"}
    ]
  },
  {
    id: "lugou",
    name: "卢沟桥",
    unit: "卢沟桥",
    location: "北京丰台 · 宛平城西永定河上",
    lon: 116.21306,
    lat: 39.84917,
    coordinateSource: "https://en.wikipedia.org/wiki/Marco_Polo_Bridge",
    sources: [
      ["《丰台时报》","https://www.bjft.gov.cn/fengtaibao/html/2023-03/03/content_9505_15862436.htm"],
      ["北京市文物局","https://wwj.beijing.gov.cn/bjww/wwjzzcslm/1737418/1738088/1742737/523208/index.html"]
    ],
    events: [
      {"year":1189,"type":"开工","description":"金代开始修建石拱桥。"},
      {"year":1192,"type":"建成","description":"石桥竣工，初名广利桥。"},
      {"year":1444,"type":"重修","description":"明正统九年重修。"},
      {"year":1698,"type":"重修","description":"清康熙三十七年重修。"}
    ]
  },
  {
    id: "baitasi",
    name: "妙应寺白塔",
    unit: "妙应寺白塔",
    location: "北京西城 · 阜成门内妙应寺",
    lon: 116.35706,
    lat: 39.92424,
    coordinateSource: "https://zh.wikipedia.org/wiki/%E5%A6%99%E5%BA%94%E5%AF%BA%E7%99%BD%E5%A1%94",
    sources: [
      ["北京市文物局","https://wwj.beijing.gov.cn/bjww/wwjzzcslm/1730488/1730490/1730493/1730495/1730953/index.html"]
    ],
    events: [
      {"year":1271,"type":"开工","description":"阿尼哥主持建造藏式白塔。"},
      {"year":1279,"type":"建成","description":"白塔落成，随后在塔四周营建寺院。"}
    ]
  },
  {
    id: "observatory",
    name: "观星台",
    unit: "观星台",
    location: "河南登封 · 告成镇周公庙内",
    lon: 113.14684,
    lat: 34.40086,
    coordinateSource: "https://zh.wikipedia.org/wiki/%E7%99%BB%E5%B0%81%E8%A7%82%E6%98%9F%E5%8F%B0",
    sources: [
      ["郑州市文物局","https://wwj.zhengzhou.gov.cn/country/3175217.jhtml"]
    ],
    events: [
      {"year":1276,"type":"创建","description":"元代郭守敬创建砖石观星台，用于测量日影。"}
    ]
  },
  {
    id: "longnao",
    name: "龙脑桥",
    unit: "龙脑桥",
    location: "四川泸县 · 九曲河上",
    lon: 105.375,
    lat: 29.18889,
    coordinateSource: "https://zh.wikipedia.org/wiki/%E5%9B%9B%E5%B7%9D%E7%9C%81%E5%A2%83%E5%86%85%E7%9A%84%E5%85%A8%E5%9B%BD%E9%87%8D%E7%82%B9%E6%96%87%E7%89%A9%E4%BF%9D%E6%8A%A4%E5%8D%95%E4%BD%8D%E5%88%97%E8%A1%A8",
    sources: [
      ["国家发展改革委","https://cjjjd.ndrc.gov.cn/gongzuodongtai/yanjiangyaowen/sichuan/202108/t20210820_1294776.htm"],
      ["文化和旅游部","https://www.mct.gov.cn/whzx/qgwhxxlb/sc/201211/t20121128_790741.htm"]
    ],
    events: [
      {"year":1368,"until":1398,"type":"约建","description":"明洪武年间建石梁桥，确年未详。"}
    ]
  },
  {
    id: "wudang",
    name: "武当山金殿",
    unit: "武当山金殿",
    location: "湖北丹江口 · 武当山天柱峰顶",
    lon: 111.0043,
    lat: 32.40116,
    coordinateSource: "https://zh.wikipedia.org/wiki/%E6%AD%A6%E5%BD%93%E5%B1%B1%E9%87%91%E6%AE%BF",
    sources: [
      ["湖北省文化和旅游厅","https://wlt.hubei.gov.cn/bsfw/bmcxfw/wwbhdwml/202309/t20230928_4871978.shtml"],
      ["金殿建置沿革","https://zh.wikipedia.org/wiki/%E6%AD%A6%E5%BD%93%E5%B1%B1%E9%87%91%E6%AE%BF"]
    ],
    events: [
      {"year":1416,"type":"建成","description":"明永乐十四年，现存铜铸金殿建成。早期的元代小铜殿另有其址。"}
    ]
  },
  {
    id: "gugong",
    name: "故宫",
    unit: "故宫",
    location: "北京东城 · 紫禁城，取太和殿为代表点",
    lon: 116.39067,
    lat: 39.91589,
    coordinateSource: "https://en.wikipedia.org/wiki/Hall_of_Supreme_Harmony",
    sources: [
      ["故宫博物院·营建年表","https://www.dpm.org.cn/subject_600/index.html"],
      ["太和殿重建","https://www.dpm.org.cn/subject_600/buildingdetails/253792.html"]
    ],
    events: [
      {"year":1406,"type":"筹建","description":"明廷开始筹办北京宫殿营建工程。"},
      {"year":1420,"type":"建成","description":"北京宫殿竣工，奉天殿是前三殿的主殿。"},
      {"year":1679,"type":"局部焚毁","description":"太和殿遭火灾焚毁，宫城其他建筑仍存。"},
      {"year":1695,"type":"重建开工","description":"清廷在原址重建太和殿。"},
      {"year":1697,"type":"太和殿竣工","description":"重建工程完成，形成今日太和殿的形制。"}
    ]
  },
  {
    id: "xuguo",
    name: "许国石坊",
    unit: "许国石坊",
    location: "安徽歙县 · 徽州古城阳和门东",
    lon: 118.43056,
    lat: 29.86764,
    coordinateSource: "https://zh.wikipedia.org/wiki/许国石坊",
    sources: [
      ["深圳市政协","https://www.szzx.gov.cn/szzx/zwhdt/whwswyh/content/post_1222804.html"],
      ["石坊纪年","https://zh.wikipedia.org/wiki/许国石坊"]
    ],
    events: [
      {"year":1584,"type":"建成","description":"明万历十二年，为许国立八柱石坊。"}
    ]
  },
  {
    id: "potala",
    name: "布达拉宫",
    unit: "布达拉宫",
    location: "西藏拉萨 · 红山上的宫殿群",
    lon: 91.11842,
    lat: 29.65549,
    coordinateSource: "https://whc.unesco.org/en/list/707/maps/",
    sources: [
      ["国家民委","https://www.neac.gov.cn/seac/c103388/202312/1169456.shtml"],
      ["西藏自治区文化和旅游厅","https://wlt.xizang.gov.cn/xwzx_69/jdxw/201903/t20190326_120013.html"],
      ["维修记录","https://www.yantian.gov.cn/ytdayszxxw/lsjt/content/post_11735454.html"]
    ],
    events: [
      {"year":1645,"type":"重建开工","description":"现存宫群开始重建。吐蕃时代红山宫是其前身。"},
      {"year":1648,"type":"白宫基本建成","description":"以白宫为主体的建筑群基本建成。"},
      {"year":1694,"type":"红宫建成","description":"红宫完工，宫群继续发展。"},
      {"year":1994,"type":"大修竣工","description":"历时五年的维修工程完成。"}
    ]
  }
];
