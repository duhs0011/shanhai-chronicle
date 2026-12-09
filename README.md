# 山河纪 · 中国历史地图

[访问山河纪](https://duhs0011.github.io/shanhai-chronicle/)，或直接打开 [中国历史地图](https://duhs0011.github.io/shanhai-chronicle/china/)。

- **中国篇**覆盖公元前 403 年至公元 1945 年。打开「历史城市」可查看对应时期的都城、行在、名城与治所。点选政权图例可聚焦其疆域与所标城市。
- 中国篇的「古建筑」图层默认关闭。选择建筑可查看其国保单位、位置出处与营建修缮记录，点击年份可联动时间轴。首批收录 27 处，数据在 `china/heritage-data.js`。仅有年代范围的建筑从区间末年起标注，毁失后的空档隐藏点位。

快捷栏中的「辽宋夏金」跳到公元 1120 年。可通过图例查看同一时期的各个政权。

运行 `python3 -m http.server` 在本地预览。GitHub Pages 从 `main` 分支根目录部署。

## 数据来源与许可

- 中国篇疆域来自 [江山时序 Jiangshan Atlas](https://github.com/DeanChensj/jiangshan-map)（© 2026 DeanChensj）的 `polities` 数据，按 GPL-3.0 发布。山河纪对矢量数据做了裁剪、简化、名称整理和时间编排。
- 底图使用公共领域的 [Natural Earth](https://www.naturalearthdata.com/) 自然地理数据。

项目使用 GPL-3.0，详见 [LICENSE](LICENSE)。
