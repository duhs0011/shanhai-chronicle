# 山河纪 · 中国历史地图

[访问山河纪](https://duhs0011.github.io/shanhai-chronicle/)，或直接打开 [中国历史地图](https://duhs0011.github.io/shanhai-chronicle/china/)。

- **中国篇**覆盖公元前 403 年至公元 1945 年。打开「历史城市」可查看对应时期的都城、行在、名城与治所。点选政权图例可聚焦其疆域与所标城市。
- 「现代边界」默认显示浅色的当代轮廓及省级界线，地图放大后增加地级界，可随时关闭。
- 可搜索或点选现代城市，随时间轴查看所选城市城区参考点相应年份的政权归属。搜索覆盖 293 个地级市、4 个直辖市，以及地图原有的其他现代地点。
- 「国保文物」图层默认关闭。点地图上的「国保文物」可选一个类别，或在同一选择器中关闭图层。地图工具栏显示当前类别。名录覆盖前八批的 5,058 处国保及 50 条合并项目，可按省区、名称和编号查询。
- 地图实心图钉标记可核验的位置。空心圆按省区汇总尚未核实坐标的项目，数字依据当前年份计算。名录年代较宽时，索引从所列最早时期的末年起计。部分文物附有逐年沿革。在名录选「有实拍」可筛选有照片的条目。详情中的实拍以一行缩略图展示，点开可看大图、图注和来源。

快捷栏中的「辽宋夏金」跳到公元 1120 年。可通过图例查看同一时期的各个政权。

运行 `python3 -m http.server` 在本地预览。GitHub Pages 从 `main` 分支根目录部署。

## 数据来源与许可

- 中国篇疆域来自 [江山时序 Jiangshan Atlas](https://github.com/DeanChensj/jiangshan-map)（© 2026 DeanChensj）的 `polities` 数据，按 GPL-3.0 发布。山河纪对矢量数据做了裁剪、简化、名称整理和时间编排。
- 底图和现代陆地外缘参考使用公共领域的 [Natural Earth](https://www.naturalearthdata.com/) 数据。
- 现代省级和地级界线采用 Cheng, R.、Xiao, C.、Wang, Y. 与 Hu, Y. 的 [CTAmap v2](https://doi.org/10.5281/zenodo.22179207) 的 2026 年 1 月 1 日快照，遵循 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。山河纪提取共用边界并简化折线。
- 地级市和直辖市名称按[国家统计局 2023 年区划代码整理版](https://github.com/modood/Administrative-divisions-of-China/releases/tag/2.7.0)核对，数量与[2024 年末行政区划资料](https://www.xzqh.org/show/china/2024/2024.html)一致。新增和修正的现代城区参考点核对自 Wikimedia 地理坐标。三沙采用永兴岛的参考点。
- 国保名录根据[国家文物局名录](https://app.gjzwfw.gov.cn/jmopen/webapp/html5/gjwwjqgzdwwbhdwmlcx/index.html)收录，基础索引采用 [中国文物保护单位数据库](https://github.com/lingdian1226/china-cultural-heritage/tree/0dbd96e11d03fcecca2dfa7edeeb48a6e609afea) 的省级公开资料，依据其说明按 CC BY 4.0 标注来源。去掉重复的八宝山革命公墓记录，保留第八批单列的合并项目。各国保点位在详情页标注坐标出处。
- [Wikidata](https://www.wikidata.org/wiki/Q1188574) 的国保坐标采用[结构化数据 CC0 许可](https://www.wikidata.org/wiki/Wikidata:Licensing)。这些参考点须满足国保性质、中文名称或别名唯一匹配和坐标落在名录所列省区。已有单独核验出处的点位优先使用。
- 实拍图取自 Wikimedia Commons，缩放、压缩后随站点托管。每张照片的作者、许可和原图出处可在详情查阅，照片沿用各自的许可。

项目使用 GPL-3.0，详见 [LICENSE](LICENSE)。
