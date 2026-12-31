# 山河纪 · 世界历史地图

在中国篇和世界篇之间切换，年份来自当前页面的选择。图例、地图缩放和详情分别保存。中国篇的时间范围为公元前 403 年至公元 1945 年。

## 运行和校验

在仓库根目录执行 `python3 world/build.py` 生成并提交 `world/atlas-data.js` 和 `world/shapes/`，然后执行 `node world/verify.cjs`。使用 `python3 -m http.server 8080` 在本地预览，访问 `/world/`。原世界图幅基线见 [原世界篇](https://github.com/duhs0011/shanhai-chronicle/tree/a704b97c774cbb354aff32f17debb2440256b7bf/world)。

## 内容与限制

- 45 个图幅从公元前 3000 年延续到公元 1945 年。年份轴按图幅等距排列。任意纪年采用最邻近图幅，页面分别标出参考年和选中年。事件、路线、城市记录、遗址筛选使用选中年。没有公元 0 年。
- 仅将首幅轮廓连同海岸、城市位置索引和政权元数据内置，其余按需加载。城市沿革优先采用独立记录，如果缺失，用对应年份图幅参考点辅助阅读。图形遵循世界尺度，边界、城市附近的小区域及个别年份可能有误。不得用作现代国界或测绘依据。
- `content.js` 存放图幅概览、路线和参考链接。`names.js` 与 `extra-names.json` 包含中译名及部分跨年代校订。`cities.json` 和 `city-sources.json` 为古今地名与时段示例。`events.json` 和 `sites.json` 内逐条注明参考页面。
- 早期美洲、大洋洲等地区的色块包含族群活动与文化范围。原始数据在 700 年、1200 年、1400 年等存在沿用早期范围的情况，部分仅可标为合并区域。1492 年与 1500 年美洲采用不同分类。
- 可试读 `#year=400` 的莫切和东晋、`#year=800` 的长安和巴格达、`#year=1500` 的海路，或通过双城对照和图层选项保存带视野的链接。查看和分享地址不改变访问权限。

## 数据与许可

世界疆域以 [André Ourednik 等维护的 Historical Basemaps](https://github.com/aourednik/historical-basemaps/tree/2bc211ee968eef5706857a171e68c199ae47c80f) 为基础，经山河纪原世界篇及本版本抽稀、转换、翻译。共收录 45 份历史图幅。海岸线取自 [Natural Earth 1:50m Land](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_land.geojson)，为公共领域数据。本项目按 GPL-3.0 发布，见仓库 LICENSE。外部参考资料保留各自权利。
