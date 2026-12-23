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
