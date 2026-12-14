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
