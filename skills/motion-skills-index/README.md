# 手上的动效设计 Skill（截至 2026-12-19）

> 本机 DSH 已装。**只有 `motion-showreel` 带预览图库**，其余 ChatCut 系技能为现做现看，无本地预览图。

## A. 直接做动效

| Skill | 做什么 | 预览 |
|---|---|---|
| `motion-showreel` | **代码渲染动效视频**：把想法做成以图形、文字、界面动画为主的视频：页面提供确定性 render(t)，逐帧截图后用 ffmpeg 合成 MP4，交付成片和可编辑源码。 用于：动效作品集 / 产品片 / UI 动效、动态排版 / Logo 片头 / 生成艺术、讲解视频，最长 20 分钟、BGM、音效、口播独立选择。 | 有预览图库：43 种风格 · 24 张官方预览（6 动图 + 18 静帧）+ 5 支成品 |
| `chatcut-create-motion-graphics` | **ChatCut 内的 MG 动画**：在 ChatCut 项目里创建或修改 Motion Graphics：动画、字卡、叠加层、整屏 MG，也能把 Remotion / HyperFrames / Manim 做好的动画导入，或把 MG 烘成视频。 用于：标题、字卡、数据板、叠层、探索风格与参考实例、TTS / 配音驱动 MG、MG → MP4。 | 本地无预览图（在 ChatCut 里现做现看） |
| `chatcut-caption-template-impl` | **动态字幕 / 动力学排版**：把自定义动态字幕和 kinetic typography 做成可复用的 caption source，绑在真实口播上，随语音逐词出字、高亮。 用于：口播动态字幕 / 花字、逐词高亮、关键词强调、复刻某条片子的字幕样式、独立动画仍用 create-motion-graphics。 | 本地无预览图 |
| `chatcut-create-pixel-processor` | **特效 / 转场 / 蒙版**：给已有画面加像素级处理：内置特效和转场，或写自定义 pixel code；也能做蒙版、抠像、去背景、物体替换。 用于：片头转场、故障、光效、抠像 / 去背景 / 换背景、遮罩、跟踪、物体移除、调色请用 color-grading。 | 本地无预览图 |

## B. 工作流里会用到动效

- `chatcut-app-promo-guide` — 软件 / App / 网站 / SaaS 宣传片：MG 或 AI 视频，带脚本、分镜和包装。
- `chatcut-talking-head-guide` — 口播 / 访谈剪辑与包装：去口癖、剪停顿、高光切片，加 MG、B-roll、字幕。
- `chatcut-viral-video-cloner` — 视频复刻 / 做同款：保留原片动作与镜头，换人、换商品、换背景。
- `chatcut-visual-analysis` — 视频拆解：逐帧看画面、找视觉变化、验证剪辑效果。

## C. motion-showreel 预览图效果

风格共 43 种，有官方预览 24 种（动图 6 · 静帧 18），仅规则 19 种。

### 成品样片（5）

- **Motion Showreel 宣传片**（80 秒 · 多种风格）— Skill 自己的宣传片。一个橙色的点每拍换一种媒介重画一遍（水墨、剪纸、孔版印刷、CRT、拼贴、玻璃、黏土……），最后炸成 22 种风格同时运行的一面墙；配乐的配器跟着媒介一起换。
- **AFTERGLOW**（19 秒 · synthwave-neon）— 虚构专辑的片头。镜头贴地穿过一道道霓虹门，穿过最后一道之后黑半拍，镀铬大字在 drop 上从地平线里弹起来。
- **boink**（18 秒 · soft-3d-toy）— 一镜到底的连锁反应（对标本田「Cog」广告）。每块多米诺骨牌是一个马林巴音；果冻砸地后，一圈挤压冲击波扫过整个世界，开场那颗小球最后落成字母 i 上的点。
- **最后一笔 LAST STROKE**（30 秒 · 自定义「墨线火柴人」）— 虚构小游戏预告：你画下的每一笔都会成真。主角一笔横穿 40 个敌人，全片唯一一拍完全静音，然后所有敌人炸成墨点，那一笔变成片名。
- **UMBRA 本影**（27 秒 · cinematic-title）— 虚构日全食电影的片头，2.39:1 黑边。一拍绝对静音之后，最后一颗贝利珠炸成钻石环，片名在月亮的黑盘里显影。

### 有预览的风格（24）

| 风格 | 分组 | 一句话 | 预览 |
|---|---|---|---|
| `swiss-editorial` | 图形与排版 | 网格、一种字体、一个信号色，像印刷机一样精确 | 静帧 |
| `kinetic-brutalist` | 图形与排版 | 巨字、硬切、高对比，字就是画面 | 动图 |
| `risograph-print` | 图形与排版 | 孔版印刷：套色错位、半调网点、纸纹 | 静帧 |
| `editorial-collage` | 图形与排版 | 杂志拼贴：剪纸边、胶带、照片碎片、手写标注 | 静帧 |
| `art-deco` | 图形与排版 | 装饰艺术：阶梯、扇面、平行镶条，装饰组织构图与开合 | 动图 |
| `minimal-ui` | 界面与产品 | 浅色、干净、弹簧手感的界面动效 | 静帧 |
| `isometric-infographic` | 界面与产品 | 等距视角的小世界，信息层层搭起来 | 静帧 |
| `data-motion` | 界面与产品 | 数字和图表本身就是主角 | 静帧 |
| `hologram-hud` | 界面与产品 | 全息空间界面：有深度的线框、扫描切面、锚定对象的标注 | 动图 |
| `pixel-game` | 复古与屏幕 | 16-bit 像素：小画布放大、步进、调色板 | 静帧 |
| `glitch-digital` | 复古与屏幕 | 数字故障：块状错位、像素排序、乱码重排，故障落在拍上 | 静帧 |
| `synthwave-neon` | 复古与屏幕 | 合成波：80 年代想象的未来，夜色、霓虹、镀铬，信号按主题挑 | 静帧 |
| `glass-material` | 3D 与材质 | 玻璃、金属和光，镜头在空间里慢慢运动 | 动图 |
| `liquid-shader` | 3D 与材质 | 液态与流体：融球、金属液、噪声流动 | 静帧 |
| `generative-geometry` | 生成与抽象 | 规则生成的阵列、波、对称图形 | 静帧 |
| `particle-field` | 生成与抽象 | 成千上万的点：流动、聚合、组字、炸开 | 动图 |
| `soft-organic` | 生成与抽象 | 柔光有机：颗粒渐变、慢慢变形的形状、衬线斜体 | 静帧 |
| `comic-pop` | 插画与漫画 | 漫画分格：粗墨线、网点、速度线、拟声大字 | 静帧 |
| `flat-vector` | 插画与漫画 | 扁平插画：无描边色块的小世界，镜头在尺度之间穿行 | 静帧 |
| `guochao` | 插画与漫画 | 国潮纹样：传统纹样和色彩，现代的版式和节奏 | 静帧 |
| `painterly` | 插画与漫画 | 油画笔触：方向场笔触、区域色组，画是活的 | 静帧 |
| `ink-wash` | 手作 | 水墨：晕染、飞白、留白 | 静帧 |
| `paper-cut` | 手作 | 纸艺分层：剪纸、投影、纸纹、立体书 | 静帧 |
| `ukiyo-e` | 手作 | 浮世绘木版：主版墨线、分版套色、局部渐层与斜向截景 | 动图 |

### 仅规则的风格（19）

`one-line`、 `concept-morph`、 `dark-keynote`、 `blueprint`、 `pixel-diorama`、 `crt-vhs`、 `terminal-ascii`、 `soft-3d-toy`、 `stained-glass`、 `tilt-shift-miniature`、 `cel-anime-80s`、 `rubber-hose`、 `whiteboard-explainer`、 `crayon-storybook`、 `copperplate-engraving`、 `shadow-puppet`、 `illuminated-manuscript`、 `cinematic-title`、 `mixed-media-era`。

## D. 磁盘上有、未装进 DSH（vendor/open-design/skills）

- `motion-design` — 动效规划：brief、节拍表、视觉连续性、字体、节奏与时间轴落地
- `motion-lab` — 160 个 HTML/CSS/JS 动效案例与中英文索引（基础、文字、交互、高级）
- `animate` — 界面动效实现：缓动、弹簧、打断、退场、减少动态
- `emilkowalski-motion` — 产品级微交互与状态转场，讲究克制
- `ui-animation` — 从参考录屏量出时长、缓动、弹簧与手势，复刻界面动效
- `review-animations` — 按高工艺标准审查动画代码
- `shader-dev` — GLSL：光线步进、流体模拟、粒子、程序生成
- `remotion` — 用 React 做可复现的程序化视频
- `threejs` — Three.js 3D 场景、材质、后处理
- `gsap-core / timeline / scrolltrigger` — GSAP 基础补间、时间轴编排、滚动驱动动效
- `chat-motion-overlay` — 从逐字稿或截图生成聊天气泡动效，透明视频就绪
- `huashu-art-motion` — 35 种艺术风格配方 + 9 种解说语法，确定性 Canvas 绘制
- `oil-motion` — 把视频 / 序列帧编译成滚动、指针、拖动、状态驱动的网页动效

---

- 完整风格图鉴（可看动图）：`../motion-showreel-gallery/index.html`
- 官方预览图：`../motion-showreel-gallery/preview/`
- 规则文件：`../motion-showreel-gallery/styles/`
- 总览拼图：`style-previews-contact-sheet.png`
