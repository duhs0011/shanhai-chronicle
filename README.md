# 山河纪 · 中国与世界历史地图

顶部「中国」和「世界」分别打开[中国篇](https://duhs0011.github.io/shanhai-chronicle/china/)和[世界篇](https://duhs0011.github.io/shanhai-chronicle/world/)，共用所选年份。两页分别记住本次浏览的地图视野、图层和城市。世界篇提供 45 个参考图幅，选中其他年份时，地图标注最近图幅的年份，时间轴保留选中年。中国篇范围外的日期暂时显示最近端点，在中国篇未改年时切回世界可返回原年。

联动脚本和样式在 `bridge.js` 和 `linked.css`，运行 `node tools/version-assets.cjs` 会内联到中国篇和根入口。世界篇的构建和校验见 [world/README.md](world/README.md)。

[访问山河纪](https://duhs0011.github.io/shanhai-chronicle/)，或直接打开 [中国历史地图](https://duhs0011.github.io/shanhai-chronicle/china/)。

- **中国篇**覆盖公元前 403 年至公元 1945 年。打开「历史城市」可查看对应时期的都城、行在、名城与治所。点选政权图例可聚焦其疆域与所标城市。
- 「现代边界」默认显示浅色的当代轮廓及省级界线，地图放大后增加地级界，可随时关闭。
- 可搜索或点选现代城市，随时间轴查看所选城市城区参考点相应年份的政权归属。搜索覆盖 293 个地级市、4 个直辖市，以及地图原有的其他现代地点。
- 「国保文物」图层默认关闭。点地图上的「国保文物」可多选类别或全选，名录和地图展示所选类别的并集。关闭地图标注后名录保留筛选，分享链接也会保留类别。名录覆盖前八批的 5,058 处国保及 50 条合并项目，可按省区、名称和编号查询。
- 地图实心图钉标记可核验的位置。空心圆按省区汇总尚未核实坐标的项目，数字依据当前年份计算。名录年代较宽时，索引从所列最早时期的末年起计。部分文物附有逐年沿革
- 选择「有配图」可筛选已收录图片的条目。打开详情才请求缩略图，点开可看大图、图注和来源。部分项目使用出土器物、相关人物肖像、历史资料或保护标志等相关图像，具体内容见图注。没有本地图片的条目可点「查看站外图文」打开忆起追迹对应页面，或点「查找相关图片」按地点和名称到百度图片搜索

## 读史和访古

- 点击页头「事件目录」或事件卡左上角的章节名，按时期浏览，或搜索「秦朝灭亡」「王莽篡汉」「清军入关」「辛亥革命」等常用说法。也可以输入人物、古今地名或年份，如「前209年」
- 首页从公元前 403 年开始，默认标记当年事件。用地图上的「历史事件」切换标记。点「同年」查看同年各地的事件，时间轴前后键按全局顺序浏览，卡片底部按本章继续阅读。试读 [1127 年汴京和应天府之间的权力交接](https://duhs0011.github.io/shanhai-chronicle/china/#year=1127&events=1) 或 [1945 年的各地受降](https://duhs0011.github.io/shanhai-chronicle/china/#year=1945&chapter=regional-surrenders&step=1&events=1)
- 收录范围包括中国王朝、地方和边疆政权的兴亡，影响实际统治的政变、分裂、复国、归附及战争，并交代前因与后续。一般的皇位继承、官员调动和短暂的城池得失不逐项列出。同年跨地区的顺序只供阅读，图幅概括一个时期，具体纪年、地点异说和出处见「史料与注记」
- 选中现代城市，点城市卡查看古今地名、历次归属及已有的史料出处。开启「只看本城」，前进、后退和播放会跳过归属文字没有变化的年份。拖动滑杆或输入年份仍可自由跳转。可试读 [889 年的福州](https://duhs0011.github.io/shanhai-chronicle/china/#year=889&city=福州&history=1&mode=changes)。
- 图幅概括一段时间的边界，按图幅推断的起年只供参考。城区有独立控制记录时优先显示当年记录，可能与周边区域的色块不同。列表还会按资料依据分段。称谓或职衔变化不一定意味着城市易手。
- 快捷栏中的「辽宋夏金」跳到公元 1120 年。点击「同期对照」可查看各政权起止年和已收录的都城、行在及治所。点选政权可聚焦其范围，再按地图左上角的聚焦按钮取消。若图幅所示政权的存续期与所选年份明显不符，该区域淡化，并从同期对照略去。
- 「国保文物」按类别加载。可浏览「全部名录」或仅看「当年可见」，选中城市后优先排列省市文字明确吻合的条目。选取文物后可跳往已收录的营建或重修年份。
- 点击「分享」保留年份、现代城市、播放模式、地图视野、各图层、聚焦政权以及当前文物。链接不会保存搜索词。

## 运行和校验

运行 `node tools/story-preview.cjs` 生成 `山河纪-政权更替.html` 后，可双击文件离线浏览地图和全部历史事件。文保图片取自相邻的 `china/heritage-photos/` 目录，站外链接需联网

按时期编辑 `tools/stories/01.json` 至 `06.json`。原有的「两宋之交」「宋元易代」两章保留在 `china/chronicles.js` 的生成区块之前。跨章节的同年顺序在 `sequence.json` 中，搜索别名在 `aliases.json` 中。改标题时同步检查这两处，避免打断旧链接。修改事件后依次运行

```sh
node tools/version-assets.cjs
node tools/story-preview.cjs
node tools/version-assets.cjs --check
node tools/story-preview.cjs --check
node --test
```

运行 `python3 -m http.server` 在本地预览。GitHub Pages 从 `main` 分支根目录部署。

首屏事件由 `china/opening-story.js` 绘制，首幅图覆盖的事件正文随页面传输。首图和第一条事件出现后，`china/story-loader.js` 并行加载带版本号和完整性校验的 `china/chronicles.js`，其余正文按时期加载。完整目录、标记和卡片交互在 `china/event-panel.js`，`china/chronicle.js` 和 `china/chronicle.css` 保留给升级前缓存的旧页面

首页和 `/china/` 共用中国地图。修改页面时编辑 `china/index.html` 中生成区块以外的内容，工具逻辑在 `china/map-tools.js`。生成区块取自同目录下的样式、脚本和 `tools/atlas.json`。运行 `node tools/version-assets.cjs` 会刷新两个入口和工具脚本的版本号。根目录的 `index.html` 由此生成。

首次访问时，`tools/opening-map.cjs` 从战国图幅生成精简轮廓，`china/first-paint.js` 在同一画布先绘制概览。首图和时间轴均不依赖外部请求。可用 `atlas-opening-map`、`atlas-opening-story`、`atlas-first-map`、`atlas-timeline-ready`、`atlas-events-ready` 和 `atlas-tools-ready` 分别测量概览、首篇、详细疆域、时间轴、目录和工具的就绪时间

支持 Service Worker 的 HTTPS 浏览器会保存页面和校验通过的工具及目录脚本，再次访问时优先显示缓存并在后台检查更新。普通刷新优先联网，网络慢时回退到已验证的缓存。带查询参数的页面跳过入口缓存

改动名录、地名、控制记录或地图数据后，从仓库根目录依次执行以下命令。分类包和沿革索引均为发布文件，需随源数据一并提交。

```sh
node scripts/build-heritage.cjs
node tools/city-history.cjs
node tools/version-assets.cjs
node tools/version-assets.cjs --check
node tools/city-history.cjs --audit
node --test
```

`--audit` 对照可与现代城市唯一匹配的历史标注与城区归属。使用 `--audit-raw` 可检查应用逐年控制记录前的差异。程序检查仅验证数据之间的一致性。

## 数据来源与许可

- 政权更替的纪年参照[中国历史纪年简表](https://www.locpg.gov.cn/zggq/2014-01/04/c_125956418.htm)，事件逐条列出史籍、地方志或档案出处。[《资治通鉴》](https://zh.wikisource.org/zh-hans/資治通鑑)的同期卷次供对读，具体史事以卡片所引篇目为准。近代资料包括[广东省档案馆辛亥革命档案](https://da.gd.gov.cn/portal_home/archives?archivesType=4&p=20)和[国家档案局中国受降档案](https://www.saac.gov.cn/zt/2014-08/25/content_63691.htm)
- 中国篇疆域来自 [江山时序 Jiangshan Atlas](https://github.com/DeanChensj/jiangshan-map)（© 2026 DeanChensj）的 `polities` 数据，按 GPL-3.0 发布。山河纪对矢量数据做了裁剪、简化、名称整理和时间编排。
- 底图和现代陆地外缘参考使用公共领域的 [Natural Earth](https://www.naturalearthdata.com/) 数据。
- 现代省级和地级界线采用 Cheng, R.、Xiao, C.、Wang, Y. 与 Hu, Y. 的 [CTAmap v2](https://doi.org/10.5281/zenodo.22179207) 的 2026 年 1 月 1 日快照，遵循 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。山河纪提取共用边界并简化折线。
- 地级市和直辖市名称按[国家统计局 2023 年区划代码整理版](https://github.com/modood/Administrative-divisions-of-China/releases/tag/2.7.0)核对，数量与[2024 年末行政区划资料](https://www.xzqh.org/show/china/2024/2024.html)一致。新增和修正的现代城区参考点核对自 Wikimedia 地理坐标。三沙采用永兴岛的参考点。
- 国保名录根据[国家文物局名录](https://app.gjzwfw.gov.cn/jmopen/webapp/html5/gjwwjqgzdwwbhdwmlcx/index.html)收录，基础索引采用 [中国文物保护单位数据库](https://github.com/lingdian1226/china-cultural-heritage/tree/0dbd96e11d03fcecca2dfa7edeeb48a6e609afea) 的省级公开资料，依据其说明按 CC BY 4.0 标注来源。去掉重复的八宝山革命公墓记录，保留第八批单列的合并项目。各国保点位在详情页标注坐标出处。
- [Wikidata](https://www.wikidata.org/wiki/Q1188574) 的国保坐标采用[结构化数据 CC0 许可](https://www.wikidata.org/wiki/Wikidata:Licensing)。这些参考点须满足国保性质、中文名称或别名唯一匹配和坐标落在名录所列省区。已有单独核验出处的点位优先使用。
- 文保配图取自 Wikimedia Commons、[华北交通档案](https://codh.rois.ac.jp/north-china-railway/)和开放许可的学术论文等来源，缩放、压缩后随站点托管。每张照片的作者、许可和原图出处可在详情查阅，照片沿用各自的许可。

项目使用 GPL-3.0，详见 [LICENSE](LICENSE)。

### 文保简介和延伸阅读

每项简介按国保编号收录在 `china/heritage-profiles.json`，每行依次为简介、可选的「语言代码:词条标题」、可选的维基百科版本号和其他参考链接。缺少已核实的对应条目时不提供跳转。中文优先，其他语种注明语言。部分合并项目链接到相关建筑、所在建筑群或词条内对应章节。

带版本号的文字由相应维基百科条目贡献者撰写，按 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans) 许可节编（简体转换、删节和标点整理），改编内容沿用该许可。各条目详情提供原文版本与贡献者链接。其他内容根据[国家文物局名录](https://app.gjzwfw.gov.cn/jmopen/webapp/html5/gjwwjqgzdwwbhdwmlcx/index.html)、国务院公布的合并项目与各条所列资料整理。名录中的地名与年代按公布时的记录保留，保护单位的年代可能与单体建筑的始建或重建时间不同。

更新简介后运行 `node scripts/build-heritage.cjs` 和 `node tools/version-assets.cjs`，再运行 `node --test tests/heritage.test.cjs tests/share-view.test.cjs tests/linked-tabs.test.cjs`。简介每 80 条一份，按国保编号查找。打开详情时才加载相应文件，浏览详情无需联网访问维基百科


### 文保图片维护

`china/heritage-images.json` 每行依次记录国保编号、图片编号、原文件名或图版、署名、许可、图注、匹配依据和可选的外部原图出处。维基共享资源使用其文件页 ID，其他来源使用单独的编号并指定 HTTPS 原图出处。图注为空时沿用名录名称。匹配依据包括 Wikidata 条目、维基百科名录修订版、维基共享资源分类或原图说明。原有图集保留在 `china/heritage-places.js`，同一条目只用一种记录方式

单张图片的大图和缩略图按图片编号命名，均为 WebP，分别放入 `china/heritage-photos/full/` 和 `china/heritage-photos/thumbs/`。分类包只记录显示所需的编号、署名、许可、可选图注和必要的外部出处，首页及名录列表都不下载照片。`china/heritage-albums.json` 单独保存国保编号对应的站外图文页编号，站外内容只在访客点击时打开，不计为本站有图

更新后运行 `node scripts/build-heritage.cjs`、`node tools/version-assets.cjs` 和 `node tools/story-preview.cjs`，发布时带上新生成的 `china/heritage-packs/`、`china/heritage-details/` 和图片文件
