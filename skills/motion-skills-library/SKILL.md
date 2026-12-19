---
name: motion-skills-library
description: >-
  动效设计资料库（2026-12-19 整理）。收录 motion-showreel 的 43 种动效风格与 24 张官方预览图、5 支成品样片、43 份风格规则，以及本机 DSH 里 4 个直接做动效的 Skill 和 4 个会用到动效的工作流。Use when the user mentions 动效 / 动画 / 动态设计 / MG / 风格参考 / 预览图 / 片头 / 动态排版 / UI 动效, or asks which motion skill or style to use, or wants to see preview examples before designing.
---

# 动效设计资料库

这是一份索引，不是教程。按下面的路径去读原文件，别凭记忆猜内容。所有路径相对 `skills/` 目录。

## 资料位置

| 资料 | 路径 | 用途 |
|---|---|---|
| 文字版总清单 | `motion-skills-index/README.md` | 先读这个：4 个直接做动效的 Skill + 4 个带 MG 的工作流 + 每个的预览状态 |
| 图鉴页（HTML） | `motion-skills-index/index.html` | 图文版，浏览器打开看动图 |
| 24 种有预览风格总览 | `motion-skills-index/style-previews-contact-sheet.png` | 一张图看完 24 种风格的关键帧，选方向时先看它 |
| 完整 43 种风格图鉴 | `motion-showreel-gallery/index.html` | 可搜索、按分组筛选，6 种循环动图 |
| 官方预览图 | `motion-showreel-gallery/preview/` | `style-<slug>.webp` 风格预览；`promo / afterglow / boink / last-stroke / umbra.webp` 是 5 支成品 |
| 43 份风格规则 | `motion-showreel-gallery/styles/<slug>.md` | 选中的风格才读，规则含材质、配色、运动、镜头语法、声音 |
| 风格索引表 | `motion-showreel/references/styles/INDEX.md` | 43 种风格的一句话说明、技术、用途、情绪 |
| motion-showreel 技能本体 | `motion-showreel/` | 想真正做视频时按它的 SKILL.md 流程走 |

## 什么时候读

- 用户说“做动效 / 做动画 / 做片头 / 动态排版 / 动效风格参考 / 不知道用哪种风格” → 先读文字版总清单，再看 24 种总览图。
- 用户点名某风格（如“水墨”“合成波”“动效作品集”）→ 读对应 `styles/<slug>.md`，只看选中的 1–2 个。
- 要判断“哪个 Skill 能干这件事” → 读文字版总清单的 A/B 两节。
- 要做真实视频 → 加载 `motion-showreel` 技能，按其工作流（需求确认 → brief → 风格帧 → 制作 → 预览 → 导出）。

## 怎么读（省 token）

1. 先读 `motion-skills-index/README.md`（几 KB），它是所有内容的入口。
2. 选风格时只打开 `style-previews-contact-sheet.png` + `motion-showreel/references/styles/INDEX.md`，不要一次读 43 份规则。
3. 选定风格后再读该风格 `.md` 和它的 `.webp` 预览。
4. 想看动画就浏览器打开 `motion-showreel-gallery/index.html`，不要试图把 webp 当文本读。

## 当前内容速览（截至 2026-12-19）

- 43 种风格：**24 种有官方预览**（6 段循环动图 + 18 张静帧），**19 种仅规则**。
- 6 段动图：`art-deco`、`kinetic-brutalist`、`hologram-hud`、`glass-material`、`particle-field`、`ukiyo-e`。
- 5 支成品：Motion Showreel 宣传片（80 秒，多风格）、AFTERGLOW（19 秒，synthwave-neon）、boink（18 秒，soft-3d-toy）、最后一笔 LAST STROKE（30 秒，自定义墨线火柴人）、UMBRA 本影（27 秒，cinematic-title）。
- 有预览的分组：图形与排版 5、界面与产品 4、复古与屏幕 3、3D 与材质 2、生成与抽象 3、插画与漫画 4、手作 3。
- 直接做动效的 Skill：`motion-showreel`（代码渲染 MP4+源码，最长 20 分钟）、`chatcut-create-motion-graphics`、`chatcut-caption-template-impl`、`chatcut-create-pixel-processor`。后三个在 ChatCut 里现做现看，**没有本地预览图**。
- 工作流里带动效：`chatcut-app-promo-guide`、`chatcut-talking-head-guide`、`chatcut-viral-video-cloner`、`chatcut-visual-analysis`。
- 磁盘上有但未装进 DSH：`vendor/open-design/skills/` 里的 `motion-design`、`motion-lab`、`animate`、`ui-animation`、`emilkowalski-motion`、`review-animations`、`shader-dev`、`remotion`、`threejs`、`gsap-*`、`chat-motion-overlay`、`huashu-art-motion`、`oil-motion` 等；需要时先确认再接入。

## 注意

- 预览图是 motion-showreel 官方样片/关键帧，版权归原作者（ConardLi/garden-skills）。可以拿来做风格参考，不要直接当成可商用素材。
- 资料会更新：以 `motion-skills-index/README.md` 顶部日期为准；重新生成用 `motion-skills-index/build-index.mjs` 和 `motion-showreel-gallery/build-gallery.mjs`（需要 Node，motion-showreel 的渲染依赖见其 README）。
