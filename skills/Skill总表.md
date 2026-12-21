# 我的 Skill 总表（全量）

> 2026-12-21 更新。共 **184** 个：2026-12-20 的 178 个 + 新增 5 个代码动画风格库（已 fork 到 GitHub 并在本机安装）+ 新增 1 个自研 Skill `lauren-tan-agent-ops`（已开源到本仓库并安装）。
>
> - 范围：本机 Claude Code / Codex / Cursor / DSH 技能目录 + `ai-workspace` 仓库 + GitHub fork。DSH 内置/插件系统技能不算。
> - 「调用指令」是发给 AI 的话；「在哪用 / 状态」里的工具列表明装在哪。标「未装」的先按 [AI-Skill精选合集.md](AI-Skill精选合集.md) 安装；5 个风格库见 [风格库精选.md](风格库精选.md)。
> - 大多数 Skill 不需要命令，说清需求就会自动命中；带上 Skill 名命中更稳。
> - 同一份数据的可筛选版本：[Skill总表.xlsx](Skill总表.xlsx)

## 按类型统计

| 类型 | 数量 |
|---|---|
| 视频 / 脚本 | 12 |
| 视频 / 剪辑 | 5 |
| 视频 / 动效 | 7 |
| 视频 / 生成 | 3 |
| 视频 / 分析 | 5 |
| 视频 / 翻译 | 1 |
| 视频 / 口播 | 3 |
| 视频 / 广告 | 1 |
| 视频 / 录屏 | 1 |
| 视频 / 字幕 | 1 |
| 视频 / 调色 | 1 |
| 视频 / 特效 | 2 |
| 视频 / 数字人 | 1 |
| 音频 / 配音 | 1 |
| 音频 / 音乐 | 1 |
| 音频 / 音效 | 2 |
| 图片 / 生图 | 5 |
| 图片 / 编辑 | 2 |
| 设计 / 网页 | 1 |
| 设计 / 封面 | 6 |
| 设计 / 图表 | 3 |
| 设计 / 交付 | 1 |
| 文案 / 写作 | 9 |
| 文案 / 审核 | 14 |
| 文案 / 改写 | 3 |
| 营销 / 运营 | 7 |
| 营销 / 策略 | 6 |
| 商业 / 诊断 | 3 |
| 商业 / 策略 | 1 |
| 商业 / 思考 | 8 |
| 商业 / 效率 | 1 |
| 知识 / 管理 | 8 |
| 知识 / 学习 | 1 |
| 研究 / 搜索 | 6 |
| 研究 / 核查 | 2 |
| 办公 / PPT | 2 |
| 办公 / 文档 | 2 |
| 办公 / 套件 | 1 |
| 工程 / 元技能 | 19 |
| 工程 / 开发 | 14 |
| 工程 / 自动化 | 7 |
| 工程 / 效率 | 1 |
| 求职 / 效率 | 1 |
| 工具 / 帮助 | 3 |

## 全部 Skill

| # | Skill | 功能 | 类型 | 调用指令 | 在哪用 / 状态 |
|---|---|---|---|---|---|
| 1 | `ai-video-script` | 按主题生成视频脚本：分镜描述、画面提示词、配音文案 | 视频 / 脚本 | `用 ai-video-script 给「<主题>」写一条 60 秒视频脚本，含分镜、画面提示词和配音文案` | 已装：Codex |
| 2 | `benchmark-video-script-pipeline` | 对标视频取材→音频转写→字幕校对→原稿对齐→短视频改编 | 视频 / 脚本 | `用 benchmark-video-script-pipeline 把这条对标视频拆稿并改写成我的短视频：<链接>` | 已装：Codex |
| 3 | `chatcut-app-promo-guide` | 软件/App/网站/SaaS 宣传视频（MG 动效或 AI 视频） | 视频 / 脚本 | `在 ChatCut 里用 chatcut-app-promo-guide 给 <产品> 做一支宣传片：<卖点>` | 已装：Claude Code / DSH |
| 4 | `chatcut-short-film-guide` | 多场景 AI 短片：剧本、分镜、参考图、剪辑成片 | 视频 / 脚本 | `在 ChatCut 里用 chatcut-short-film-guide 把「<故事>」做成一支多场景短片` | 已装：Claude Code / DSH |
| 5 | `drama-skills` | 短剧/漫剧 12 技能：小说分析→改编→分集剧本→分镜→生图/生视频提示词→剪辑→审片 | 视频 / 脚本 | `用 drama-skills 把这部小说/点子拆成短剧：先大纲和剧本，再分镜和提示词：<路径>` | Fork（未装） |
| 6 | `duanshipin-agent` | 短视频全链路总控：选题痛点、素材分析、剪辑脚本、IP 策划 | 视频 / 脚本 | `用 duanshipin-agent 帮我从选题到剪辑脚本走一遍：<领域/素材>` | 已装：Claude Code |
| 7 | `duanshipin-xuanti` | 挖人群痛点、选题创意、爆款标题、开头 3 秒钩子 | 视频 / 脚本 | `用 duanshipin-xuanti 给 <行业/产品> 挖一批人群痛点和选题` | 已装：Claude Code |
| 8 | `high-retention-video-hook` | 设计高留存中文视频开头/钩子 | 视频 / 脚本 | `用 high-retention-video-hook 给这个选题写 5 个高留存开头：<选题>` | 已装：Codex |
| 9 | `huashu-douyin-script` | 抖音爆款脚本工作流：竞品拆解→公式提炼→脚本 + 分镜→AI 味审校 | 视频 / 脚本 | `用 huashu-douyin-script 把这条竞品视频拆了，写成我的抖音脚本：<链接>` | 已装：Codex |
| 10 | `huashu-topic-gen` | 快速生成 3-4 个选题方向（标题、大纲、优劣分析） | 视频 / 脚本 | `用 huashu-topic-gen 给 <领域> 出 3-4 个选题方向` | 已装：Codex |
| 11 | `huashu-video-outline` | 生成 2-3 个视频大纲方案（标题、封面建议、结构设计） | 视频 / 脚本 | `用 huashu-video-outline 给「<主题>」出 3 个视频大纲` | 已装：Codex |
| 12 | `video-topic-angle` | 给选题原石锤炼切入角度（四维评分 + 立场 + 钩子），不写完整脚本 | 视频 / 脚本 | `用 video-topic-angle 给「<选题原石>」出几个切入角度` | 已装：Claude Code |
| 13 | `chatcut-multicam-sync` | 多机位同步，生成可编辑的同步剪辑 | 视频 / 剪辑 | `在 ChatCut 里用 chatcut-multicam-sync 把这几段多机位素材同步成一条时间线` | 已装：Claude Code / DSH |
| 14 | `chatcut-talking-head-guide` | 口播/访谈剪辑：选高光、去口癖和停顿、精简节奏、加 MG/字幕/音乐 | 视频 / 剪辑 | `在 ChatCut 里用 chatcut-talking-head-guide 把这条口播剪成高光视频并包装` | 已装：Claude Code / DSH |
| 15 | `dbs-video-navigation` | 根据本地视频/时间戳字幕生成章节导航条 MP4、动态进度、时间表 | 视频 / 剪辑 | `用 dbs-video-navigation 给这条视频做章节导航条：<视频/字幕>` | 已装：Claude Code |
| 16 | `duanshipin-jianji` | 根据选题/口播稿出精确到秒的分镜剪辑脚本（画面、字幕、音乐、节奏、特效） | 视频 / 剪辑 | `用 duanshipin-jianji 把这份口播稿变成精确到秒的剪辑分镜` | 已装：Claude Code |
| 17 | `ffmpeg` | FFmpeg 命令与滤镜配方：转码、缩放、裁剪、混音等 | 视频 / 剪辑 | `用 ffmpeg 帮我把这个视频 <处理需求>：<文件>` | 已装：Codex |
| 18 | `anidoodle` | 32 种手绘风代码插画/动画：静态图、循环、带配乐短片、交互网页（确定性渲染） | 视频 / 动效 | `用 anidoodle 以「<风格，如 铅笔与水彩 / 水墨画>」给「<主题>」画一张插画并做成 10 秒动画` | 已装：Claude Code / Codex / DSH；Fork |
| 19 | `chatcut-create-motion-graphics` | 创建/编辑 MG 动画、字卡、转场、信息图 | 视频 / 动效 | `在 ChatCut 里用 chatcut-create-motion-graphics 做一组 <主题> MG 动画字卡` | 已装：Claude Code / DSH |
| 20 | `code-animation-prompts` | 341 种代码动画风格提示词 + 196 张参考静帧 + 离线挑选器，HTML/视频渲染 | 视频 / 动效 | `用 code-animation-prompts 的 <风格编号，如 B3 粒子聚形> 做一段 12 秒横屏动画，主题「<主题>」，带中文字幕` | 已装：Claude Code / Codex / DSH；Fork |
| 21 | `huashu-art-motion` | 艺术动画：36 种实做风格 + 16 种研究配方 + 9 种解说语法；拆解复刻动画、口播讲解片 | 视频 / 动效 | `用 huashu-art-motion 给「<主题>」做一支 <风格，如 梵高油画 / 白板 / 3b1b> 风格的动画` | 已装：Claude Code / Codex / DSH；Fork |
| 22 | `lemo-opuscar` | 99 种代码影片风格：按风格把主题做成完整短片（导演/分镜/渲染/配音/配乐） | 视频 / 动效 | `用 lemo-opuscar 的「<风格名，如 油画厚涂 / 霓虹灯管 / 浮世绘>」风格，做一支 <时长> 秒讲「<主题>」的片子` | 已装：Claude Code / Codex / DSH；Fork |
| 23 | `mg-styles-15` | 15 种 MG 动效风格的提示词 + 源码 + 渲染工具（扁平矢量、等轴 2.5D、HUD、综艺花字等） | 视频 / 动效 | `用 mg-styles-15 的「<风格，如 03-isometric 等轴 2.5D>」给「<主题>」做一支 10 秒代码动画` | 已装：Claude Code / Codex / DSH；Fork |
| 24 | `motion-showreel` | 代码生成动效/界面/文字动画视频，MP4 + 源码，最长 20 分钟；支持 BGM、口播、TTS | 视频 / 动效 | `用 motion-showreel 做一个 30 秒 <风格> 动效视频：<主题/口播稿>，先给我预览` | 已装：DSH；仓库 |
| 25 | `chatcut-video-gen` | 视频生成/编辑：文生视频、图生视频、多模型 | 视频 / 生成 | `在 ChatCut 里用 chatcut-video-gen 生成一条 <主题> 的 AI 视频` | 已装：Claude Code / DSH |
| 26 | `chatcut-viral-video-cloner` | 复刻参考视频动作，换人/产品/服装/场景 | 视频 / 生成 | `在 ChatCut 里用 chatcut-viral-video-cloner 按这条参考视频复刻一条，把 <人/产品/场景> 换掉` | 已装：Claude Code / DSH |
| 27 | `OpenMontage` | 开源 AI 视频制作系统：一句 prompt → 脚本、分镜、素材、配音、剪辑、成片 | 视频 / 生成 | `按 OpenMontage 的流程把「<题材>」做成一条 30 秒视频` | Fork（未装） |
| 28 | `chatcut-visual-analysis` | 逐场景分析视频：画面 + 文字稿，找视觉变化、核对剪辑 | 视频 / 分析 | `在 ChatCut 里用 chatcut-visual-analysis 逐场景拆解这条视频` | 已装：Claude Code / DSH |
| 29 | `dbs-video-extract` | 从抖音/小红书/视频号链接查作品/账号数据并提取文字稿，按作者标题归档 | 视频 / 分析 | `用 dbs-video-extract 把这个链接的视频数据和文字稿扒下来：<URL>` | 已装：Claude Code |
| 30 | `duanshipin-sucai` | 本地视频逐帧分析：爆点、废镜头、剪辑建议 | 视频 / 分析 | `用 duanshipin-sucai 逐帧分析这条视频的爆点和废镜头：<路径>` | 已装：Claude Code |
| 31 | `huashu-video-check` | 基于 MrBeast 策略检查标题、封面和开头钩子 | 视频 / 分析 | `用 huashu-video-check 检查这条视频的标题、封面和开头：<标题/链接>` | 已装：Codex |
| 32 | `video-distill-sop` | 爆款视频蒸馏 SOP：拆镜头、提 SOP、shot list、film strip | 视频 / 分析 | `用 video-distill-sop 蒸馏这条爆款视频的 SOP：<链接>` | 已装：Codex |
| 33 | `chatcut-video-translation` | 视频翻译/译制/多语言配音（可带口型） | 视频 / 翻译 | `在 ChatCut 里用 chatcut-video-translation 把这条视频翻译成 <语言> 并配音` | 已装：Claude Code / DSH |
| 34 | `an-xiansheng` | 安先生短视频创作人格：选题加工、口语化口播、爆款拆解；消息里出现「安先生」时自动加载 | 视频 / 口播 | `用安先生的方法，把「<选题/链接>」拆成一条口播视频` | 已装：Claude Code / Cursor |
| 35 | `chatcut-lipsync` | 口型同步/对口型（数字人、翻译） | 视频 / 口播 | `在 ChatCut 里用 chatcut-lipsync 给这条视频对口型：<视频>` | 已装：Claude Code / DSH |
| 36 | `huashu-speech-coach` | 基于 MIT「How to Speak」的演讲/分享教练 | 视频 / 口播 | `用 huashu-speech-coach 帮我准备一场 <主题> 的演讲/分享` | 已装：Codex |
| 37 | `chatcut-ugc-ad-guide` | 给实体产品做 UGC 风格广告（产品链接/图片） | 视频 / 广告 | `在 ChatCut 里用 chatcut-ugc-ad-guide 用这些产品图做一条 UGC 带货视频：<产品>` | 已装：Claude Code / DSH |
| 38 | `chatcut-auto-screen-recorder` | 在 ChatCut 录制演示/录屏，可带旁白 | 视频 / 录屏 | `在 ChatCut 里用 chatcut-auto-screen-recorder 录一段 <操作> 的演示，边操作边解说` | 已装：Claude Code / DSH |
| 39 | `chatcut-caption-template-impl` | 自定义动态字幕/花字，绑定真实语音时间 | 视频 / 字幕 | `在 ChatCut 里用 chatcut-caption-template-impl 给这条视频做一套 <风格> 动态字幕` | 已装：Claude Code / DSH |
| 40 | `chatcut-color-grading` | Log/HDR 还原、白平衡、调色、参考图匹配、肤色、多机位统一 | 视频 / 调色 | `在 ChatCut 里用 chatcut-color-grading 给这段素材做 <风格> 调色并统一多机位` | 已装：Claude Code / DSH |
| 41 | `chatcut-create-pixel-processor` | 特效、蒙版、抠像、去背景、转场（内置或自定义） | 视频 / 特效 | `在 ChatCut 里用 chatcut-create-pixel-processor 给这段素材抠像/换背景/加特效：<素材>` | 已装：Claude Code / DSH |
| 42 | `chatcut-replace-background` | 固定机位视频换背景，保留真实表演 | 视频 / 特效 | `在 ChatCut 里用 chatcut-replace-background 把这个视频的背景换成 <新背景>` | 已装：Claude Code / DSH |
| 43 | `chatcut-digital-human` | 数字人/数字分身/照片开口说话 | 视频 / 数字人 | `在 ChatCut 里用 chatcut-digital-human 用这张照片做一个数字人讲解视频：<文稿>` | 已装：Claude Code / DSH |
| 44 | `chatcut-audio` | 音频生成、分轨、换人声、改语气、降噪、提取人声 | 音频 / 配音 | `在 ChatCut 里用 chatcut-audio 把这条音频提取人声并降噪：<文件>` | 已装：Claude Code / DSH |
| 45 | `chatcut-music` | 生成配乐/歌曲（Suno 或自选服务） | 音频 / 音乐 | `在 ChatCut 里用 chatcut-music 给这条视频配一段 <风格> 的背景音乐` | 已装：DSH |
| 46 | `chatcut-audio-processing-gen` | 自定义音效与过渡（EQ / 混响 / 交叉淡化），可复用处理器 | 音频 / 音效 | `在 ChatCut 里用 chatcut-audio-processing-gen 做一个 <类型> 音效处理：<需求>` | 已装：Claude Code / DSH |
| 47 | `shouzhuo-sfx` | 固定时间轴动画/成片自动配同步音效（Click/Type/Select/Whoosh）→ WAV + 时间表，可合 MP4 | 音频 / 音效 | `读取 https://github.com/Kahoochen/ai-workspace/tree/main/skills/shouzhuo-sfx/SKILL.md 及 references，给这个动画配同步音效：<路径>` | 仓库（未装） |
| 48 | `baoyu-article-illustrator` | 给文章配图：分析结构找位置，按类型 × 风格 × 配色生成插画 | 图片 / 生图 | `用 baoyu-article-illustrator 给这篇文章配 3 张插图：<文章路径>` | 已装：Codex |
| 49 | `baoyu-comic` | 知识漫画创作：多画风/语调，带分镜的教育漫画 | 图片 / 生图 | `用 baoyu-comic 把「<知识点>」做成一张 4 格知识漫画` | 已装：Codex |
| 50 | `chatcut-image-gen` | 生成/编辑图片：封面、海报、GIF、SVG（多模型） | 图片 / 生图 | `在 ChatCut 里用 chatcut-image-gen 生成一张 <主题> 的 <海报/封面>` | 已装：Claude Code / DSH |
| 51 | `gpt-image-2-style-library` | GPT Image 2/2.5 选风格 + 工业级提示词模板（530+ 案例、20+ 模板） | 图片 / 生图 | `用 gpt-image-2-style-library 给「<主题>」选 3 种风格并写出可直接用的提示词` | Fork（未装） |
| 52 | `imagegen` | 生成/编辑位图：照片、插画、纹理、精灵图等 | 图片 / 生图 | `用 imagegen 生成一张 <画面描述>` | 已装：Codex |
| 53 | `baoyu-compress-image` | 压缩图片为 WebP/PNG，自动选格式 | 图片 / 编辑 | `用 baoyu-compress-image 压缩这些图片：<文件夹>` | 已装：Codex |
| 54 | `hatch-pet` | 创建、修复、校验、视觉 QA、打包 Codex 兼容的 v2 动画宠物 | 图片 / 编辑 | `用 hatch-pet 把这张角色图画成一只可用的 Codex 动画宠物` | 已装：Codex |
| 55 | `design-taste-frontend` | 网站/落地页/作品集/产品页/仪表板的设计、改版与评审；含风格方向、文案、浏览器实测 | 设计 / 网页 | `用 design-taste-frontend 帮我设计/改版一个 <产品> 落地页：<受众/素材>` | 已装：Claude Code / DSH |
| 56 | `baoyu-cover-image` | 文章封面：5 个维度（类型/配色/渲染/文字/情绪），11 色板 × 7 渲染 | 设计 / 封面 | `用 baoyu-cover-image 给这篇文章做一张封面：<标题/摘要>` | 已装：Codex |
| 57 | `cover-and-copy` | 生成短视频封面 + 小红书配套文案（固定人脸参考、3:4/16:9） | 设计 / 封面 | `用 cover-and-copy 给这条视频做封面和配套文案：<标题/脚本>` | 已装：Codex |
| 58 | `dbs-title-cover-intro` | 生成/修改标题、封面文字、视频开头（小红书/B站/抖音/视频号） | 设计 / 封面 | `用 dbs-title-cover-intro 给这条视频出一版标题、封面字和开头` | 已装：Claude Code |
| 59 | `guizang-social-card-skill` | 小红书轮播图文 + 公众号 21:9 与 1:1 封面对；28 布局、10 主题、Live Photo 动图卡 | 设计 / 封面 | `用 guizang-social-card-skill 把这篇文章做成小红书图文 + 公众号封面：<内容>` | Fork（未装） |
| 60 | `oh-my-cover-design` | 公众号/小红书封面设计：10 种构图、真人出镜、多参考图，出可直接生图的提示词 | 设计 / 封面 | `用 oh-my-cover-design 给我设计一个 <风格> 的 <公众号/小红书> 封面` | 已装：DSH |
| 61 | `poster-style-transfer` | 分析参考海报的设计系统，并迁移到新主题/新海报 | 设计 / 封面 | `用 poster-style-transfer 参考这张海报的风格，给我做一张 <新主题> 海报` | 已装：DSH |
| 62 | `archify` | 想法、计划或代码库 → 可交互 HTML 图表或单页答案；10 种图、架构诊断、PR 讲解 | 设计 / 图表 | `用 archify 把这个 <系统/流程/代码库> 画成一张可交互 HTML 图：<描述或路径>` | Fork（未装） |
| 63 | `baoyu-diagram` | 专业深色主题 SVG 图：架构图、流程图、时序图、结构图等 | 设计 / 图表 | `用 baoyu-diagram 把「<流程/架构>」画成一张深色 SVG 图` | 已装：Codex |
| 64 | `baoyu-infographic` | 专业信息图：21 种布局 × 22 种视觉风格 | 设计 / 图表 | `用 baoyu-infographic 把这份内容做成一张信息图：<内容>` | 已装：Codex |
| 65 | `huashu-design` | 整套设计交付：网页、App 原型、App Store 宣传图、小红书图文、可编辑 PPTX、动画、信息图；92 种风格库 | 设计 / 交付 | `用 huashu-design 帮我做一套 <网页/App 原型/PPT/图文/信息图>：<需求>` | Fork（未装） |
| 66 | `chatcut-media-offer` | 媒体文字稿摘要、媒体文案、音视频脚本、元数据检查 | 文案 / 写作 | `在 ChatCut 里用 chatcut-media-offer 把这条视频的文字稿总结成要点/改写成文案` | 已装：Claude Code / DSH |
| 67 | `copywriting` | 写/改营销文案：首页、落地页、定价页等 | 文案 / 写作 | `用 copywriting 写一个 <产品> 落地页的文案：<卖点/受众>` | 已装：Codex |
| 68 | `creator-style-distiller` | 从创作者样本提炼可复用表达特征，并应用到原创内容 | 文案 / 写作 | `用 creator-style-distiller 拆解 <创作者> 的表达风格并应用到我的文案` | 已装：Codex |
| 69 | `dbs-content` | 围绕已定选题诊断内容怎么组织、论证和表达，形成创作方案 | 文案 / 写作 | `用 dbs-content 帮我把 <选题> 组织成内容方案` | 已装：Claude Code |
| 70 | `dbs-plain-writing` | 按事实与功能写/改产品、工具、项目说明（ASD-STE100 清晰表达） | 文案 / 写作 | `用 dbs-plain-writing 把这段产品说明改清楚：<文案>` | 已装：Claude Code |
| 71 | `taste-copywriting` | 网站/界面文案：用平实语言写/改标题、按钮、导航、表单、错误提示 | 文案 / 写作 | `用 taste-copywriting 改写这页的标题、按钮和导航文案：<文案>` | 已装：Claude Code / DSH |
| 72 | `wenan-agent` | 文案写作总控：公众号/小红书/抖音/营销文章；采集→角度→写稿→多平台 | 文案 / 写作 | `用 wenan-agent 写一篇 <平台> 文案：<主题>` | 已装：Claude Code |
| 73 | `wenan-panduan` | 文案判断与角度：读者、核心论点、独特角度、文章大纲 | 文案 / 写作 | `用 wenan-panduan 给「<主题>」定读者、论点和写作大纲` | 已装：Claude Code |
| 74 | `wenan-xiezuo` | 根据大纲写母稿，具体场景、拒绝空话 | 文案 / 写作 | `用 wenan-xiezuo 按这个大纲写一篇母稿：<大纲>` | 已装：Claude Code |
| 75 | `chinese-copy-no-ai-tone` | 中文文案去 AI 腔，写成真人说话的断句、语气和细节 | 文案 / 审核 | `用 chinese-copy-no-ai-tone 把这段改成真人说话的感觉：<文案>` | 已装：DSH |
| 76 | `content-risk-detector` | 检查短视频逐字稿是否违反抖音/小红书/视频号社区规范 | 文案 / 审核 | `用 content-risk-detector 检查这份逐字稿的违规风险：<稿>` | 已装：Codex |
| 77 | `creator-asset-rights-check` | 发布前查图片/音乐/素材/字体/模板/AI 素材的版权、商用范围、署名和授权缺口 | 文案 / 审核 | `用 creator-asset-rights-check 检查这些素材能不能商用：<素材清单>` | 已装：Codex |
| 78 | `dbs-ai-check` | 扫描文案 AI 写作特征（默认只诊断不改写） | 文案 / 审核 | `用 dbs-ai-check 检查这段文案的 AI 味：<文案>` | 已装：Claude Code |
| 79 | `dbs-content-risk-check` | 逐句检查内容发布风险（标题/正文/图片/字幕/口播/评论/画面、平台识别 + 实质问题） | 文案 / 审核 | `用 dbs-content-risk-check 帮我逐句检查这条内容的发布风险：<稿/链接>` | 已装：Claude Code |
| 80 | `dbs-resonate` | 诊断稿件哪里没打中目标受众，并给具体删改建议 | 文案 / 审核 | `用 dbs-resonate 看看这篇稿子为什么没打中 <受众>` | 已装：Claude Code |
| 81 | `dbs-script-flow` | 检查短视频逐字稿的段落衔接、信息密度、口播流畅度和流失点 | 文案 / 审核 | `用 dbs-script-flow 检查这份口播稿哪里容易划走：<稿>` | 已装：Claude Code |
| 82 | `huashu-proofreading` | 三遍审校，降低 AI 检测率，让文章更像人写 | 文案 / 审核 | `用 huashu-proofreading 审校这篇文章，去掉 AI 味：<文件>` | 已装：Codex |
| 83 | `huashu-script-polish` | 视频脚本口语化审校，去书面腔 | 文案 / 审核 | `用 huashu-script-polish 把这份脚本改得更口语：<稿>` | 已装：Codex |
| 84 | `humanizer` | 把 AI 味文字改得像人写，不改原意 | 文案 / 审核 | `用 humanizer 把这段文字改得更像人写：<文本>` | 已装：Claude Code |
| 85 | `humanizer-zh` | 去除中文文本里的 AI 生成痕迹（维基百科 AI 写作特征指南） | 文案 / 审核 | `用 humanizer-zh 把这段中文去掉 AI 痕迹：<文本>` | 已装：Codex |
| 86 | `sepia` | 让 AI 写的文字更像人写（小说 + 专业文），修复叙事结构 | 文案 / 审核 | `用 sepia 把这段文字改得更像人写：<文本>` | 已装：Codex |
| 87 | `shuorenhua` | 中英文审稿/去 AI 味，保留事实、术语、责任主体，可只标问题 | 文案 / 审核 | `用 shuorenhua 审一下这段稿子，指出 AI 味：<稿>` | 已装：Claude Code |
| 88 | `wenan-self-check` | 中文短视频文案/口播稿/标题/开头的证据化自检 | 文案 / 审核 | `用 wenan-self-check 检查这份口播稿：<稿>` | 已装：Codex |
| 89 | `baoyu-translate` | 翻译/精翻文章（中英等） | 文案 / 改写 | `用 baoyu-translate 把这篇精翻成中文：<文件路径>` | 已装：Codex |
| 90 | `huashu-article-edit` | 标准化文章编辑流程：修改范围明确、进度可追踪、变更有记录 | 文案 / 改写 | `用 huashu-article-edit 帮我改这篇文章并记录变更：<文件>` | 已装：Codex |
| 91 | `wenan-gaixie` | 多平台文案适配：母稿 → 公众号/小红书/抖音口播/朋友圈 | 文案 / 改写 | `用 wenan-gaixie 把这篇文章改成 <平台> 版本` | 已装：Claude Code |
| 92 | `content-engine` | 为 X/LinkedIn/TikTok/YouTube/Newsletter 做平台原生内容系统 | 营销 / 运营 | `用 content-engine 把 <主题> 做成一整套平台原生内容：<平台/目标>` | 已装：Codex |
| 93 | `content-recycler` | 把内容二次分发/改写到多个平台 | 营销 / 运营 | `用 content-recycler 把这篇文章改写成 <平台> 版本` | 已装：Codex |
| 94 | `creator-comment-ops` | 把评论变成回复草稿、受众语言、常见问题、异议、选题线索 | 营销 / 运营 | `用 creator-comment-ops 分析这条视频的评论，出回复草稿和选题` | 已装：Codex |
| 95 | `creator-content-calendar` | 按账号定位/受众/栏目/产能做可执行发布日历 | 营销 / 运营 | `用 creator-content-calendar 给我排下个月的发布日历` | 已装：Codex |
| 96 | `creator-media-operating-system` | 自媒体账号全流程：诊断→调研→定位→栏目→选题→脚本→拍摄→字幕配音→剪辑→风控→发布→复盘 | 营销 / 运营 | `用 creator-media-operating-system 从零规划这个账号：<领域/资源>` | 已装：Codex |
| 97 | `jade-creator-gated-workflow` | 翡翠等消费赛道自媒体：抖音/快手/小红书调研→账号策划→选题→脚本→审核→复盘 | 营销 / 运营 | `用 jade-creator-gated-workflow 给这个翡翠账号做一期内容：<需求>` | 已装：Codex |
| 98 | `xuehui-shortvideo-full` | 薛辉短视频方法论全案：定位、选题、脚本、拍摄、口播、剪辑、发布、复盘、变现 | 营销 / 运营 | `用 xuehui-shortvideo-full 给这个 <抖音/珠宝> 账号做全案：<需求>` | 已装：Codex |
| 99 | `creator-review-memory` | 用数据/脚本结构/反馈复盘已发内容并维护证据记忆 | 营销 / 策略 | `用 creator-review-memory 复盘这条已发视频：<数据/链接>` | 已装：Codex |
| 100 | `dbs-content-value` | 评估内容会吸引谁、开头能否留人、流量与商业价值 | 营销 / 策略 | `用 dbs-content-value 评估这条内容的受众和商业价值：<内容>` | 已装：Claude Code |
| 101 | `dbs-spread` | 解释内容为何引发共鸣/情绪/分享，识别传播机制、立场、受众动机 | 营销 / 策略 | `用 dbs-spread 分析这条内容为什么会传播：<内容>` | 已装：Claude Code |
| 102 | `dingzhihao-growth-coach` | 基于安先生短视频课程的持续策略/教练，做账号定位 | 营销 / 策略 | `用 dingzhihao-growth-coach 帮我做抖音账号定位：<领域>` | 已装：Codex |
| 103 | `duanshipin-ip` | 从 0 到 1 设计账号定位/IP 人设：人设、内容矩阵、视觉锤、起号策略 | 营销 / 策略 | `用 duanshipin-ip 给我做一套账号 IP 策划：<人设/领域>` | 已装：Claude Code |
| 104 | `evidence-first-content-strategy` | 研究先行的账号运营、内容策略、市场趋势、品类选择、变现、竞品 | 营销 / 策略 | `用 evidence-first-content-strategy 做一份 <领域> 的内容策略调研` | 已装：Codex |
| 105 | `dbs` | dontbesilent 商业工具箱调度台：按问题选、组合、执行 Skill | 商业 / 诊断 | `用 dbs 帮我诊断 <业务问题>，看该用哪几个技能一起上` | 已装：Claude Code |
| 106 | `dbs-action` | 用阿德勒心理学框架诊断执行阻滞/拖延 | 商业 / 诊断 | `用 dbs-action 诊断我为什么一直拖着不做 <事>` | 已装：Claude Code |
| 107 | `dbs-diagnosis` | 判断是具体商业问题还是全面商业模式检查，并进入诊断流程 | 商业 / 诊断 | `用 dbs-diagnosis 帮我诊断一下 <业务/困境>` | 已装：Claude Code |
| 108 | `dbs-benchmark` | 五重过滤法找值得模仿的对标，排除主体差异噪音 | 商业 / 策略 | `用 dbs-benchmark 给我找 <领域> 的对标` | 已装：Claude Code |
| 109 | `dbs-chatroom` | 多角色专家对话并总结分歧 | 商业 / 思考 | `用 dbs-chatroom 开一个关于 <话题> 的专家讨论` | 已装：Claude Code |
| 110 | `dbs-chatroom-austrian` | 哈耶克/米塞斯/Claude 奥派经济学多角色讨论 | 商业 / 思考 | `用 dbs-chatroom-austrian 从奥派经济学聊一下 <问题>` | 已装：Claude Code |
| 111 | `dbs-deconstruct` | 用维特根斯坦 + 奥派方法拆解模糊的商业概念 | 商业 / 思考 | `用 dbs-deconstruct 帮我拆清「<概念>」到底指什么` | 已装：Claude Code |
| 112 | `dbs-goal` | 把模糊愿望整理成可行动、可检查的交付目标 | 商业 / 思考 | `用 dbs-goal 把我这个想法变成可交付、可验收的目标：<想法>` | 已装：Claude Code |
| 113 | `dbs-good-question` | 把模糊提问改写成 Agent 可推理、可验证的问题说明书 | 商业 / 思考 | `用 dbs-good-question 把我的问题改成更清楚的研究问题：<问题>` | 已装：Claude Code |
| 114 | `dbs-jtbd` | 用 JTBD 分析顾客任务、购买动机、替代方案 | 商业 / 思考 | `用 dbs-jtbd 分析 <产品> 的顾客到底想完成什么任务` | 已装：Claude Code |
| 115 | `dbs-standard-answer` | 找理论 + 历史比较，提炼带条件的标准答案 | 商业 / 思考 | `用 dbs-standard-answer 帮我找「<问题>」的标准解法` | 已装：Claude Code |
| 116 | `dbs-theory-grounding` | 给经验判断找可信理论依据，并用理论重释案例、标明边界 | 商业 / 思考 | `用 dbs-theory-grounding 给这个观点补理论依据：<观点>` | 已装：Claude Code |
| 117 | `dbs-human-dispatch` | 给员工/协作者派任务、协商工期、验收汇报（飞书 CLI 可派单） | 商业 / 效率 | `用 dbs-human-dispatch 把 <任务> 派给合适的人并跟进` | 已装：Claude Code |
| 118 | `dbs-content-system` | 把文稿/推文/选题/案例整理成可复用内容工程 | 知识 / 管理 | `用 dbs-content-system 把这些旧素材整理成内容资产库：<文件夹>` | 已装：Claude Code |
| 119 | `dbs-decision` | 把长期跟踪的业务/关系/健康/职业/学习/投资问题做成决策知识工程 | 知识 / 管理 | `用 dbs-decision 给我建一个关于 <问题> 的长期决策档案` | 已装：Claude Code |
| 120 | `dbs-knowledge` | 把本地文件夹建成可查找/可维护知识库（导航、版本、SOT 分层） | 知识 / 管理 | `用 dbs-knowledge 把我这个文件夹整理成知识库：<路径>` | 已装：Claude Code |
| 121 | `dbs-report` | 把多次 dbs-save 存档合并成 Markdown 报告 | 知识 / 管理 | `用 dbs-report 把之前的诊断存档汇总成一份报告` | 已装：Claude Code |
| 122 | `dbs-restore` | 恢复 dbs-save 保存的最近诊断状态 | 知识 / 管理 | `用 dbs-restore 接着上次的诊断继续` | 已装：Claude Code |
| 123 | `dbs-save` | 保存当前诊断状态到本地 / 查看 / 设置存档位置 | 知识 / 管理 | `用 dbs-save 把这次诊断结论存下来` | 已装：Claude Code |
| 124 | `hindsight-coding-agent` | 本机 Hindsight 编码 Agent 记忆插件的用法与配置 | 知识 / 管理 | `用 hindsight-coding-agent 把这条经验存进 Hindsight 记忆：<内容>` | 已装：DSH |
| 125 | `motion-skills-library` | 动效资料库索引：43 风格、24 预览、5 成品、43 规则；选风格/选技能 | 知识 / 管理 | `读取 skills/motion-skills-library/SKILL.md，帮我选一个适合 <主题> 的风格` | 仓库（未装） |
| 126 | `dbs-learning` | 把课题拆成连续学习文章，按反馈调整深度/角度/节奏 | 知识 / 学习 | `用 dbs-learning 帮我系统学习 <主题>，先出课程规划` | 已装：Claude Code |
| 127 | `agent-reach` | 只读搜索/读取全网与各大平台（小红书、B站、X、Reddit、YouTube、GitHub、V2EX、雪球、LinkedIn/Boss、播客等） | 研究 / 搜索 | `用 agent-reach 搜一下「<主题>」在小红书/全网的讨论，并整理结论` | 已装：Claude Code；Fork |
| 128 | `chatcut-web-browser` | 采集产品详情、品牌素材、网页截图、视频链接 | 研究 / 搜索 | `在 ChatCut 里用 chatcut-web-browser 从这个链接采集 <产品/品牌> 资料和截图：<URL>` | 已装：Claude Code / DSH |
| 129 | `creator-research-toolbox` | 内容研究工具路由：平台搜索、公开内容采集、视频解析、评论分析 | 研究 / 搜索 | `用 creator-research-toolbox 帮我调研 <主题> 的内容、竞品和评论` | 已装：Codex |
| 130 | `industry-consumer-radar` | 行业动态与消费者心智雷达：日报/周报、竞品、分析框架、仪表盘 | 研究 / 搜索 | `用 industry-consumer-radar 出一份 <行业> 的日报/周报` | 已装：DSH |
| 131 | `monid` | 发现更好的任务工具/API/数据源/抓取方式（monid discover） | 研究 / 搜索 | `用 monid discover 找一下做 <任务> 的更好工具/数据源` | 已装：DSH |
| 132 | `wenan-caiji` | 写稿前联网采集事实、数据、案例、竞品、用户问题 | 研究 / 搜索 | `用 wenan-caiji 给「<主题>」收集写稿素材和事实` | 已装：Claude Code |
| 133 | `fact-check` | 跨网页/学术来源核查具体说法 | 研究 / 核查 | `用 fact-check 核查「<说法>」是否属实` | 已装：Codex |
| 134 | `verify-claims` | 用专业事实核查服务验证说法、查声明 | 研究 / 核查 | `用 verify-claims 核查这些说法：<文本>` | 已装：Codex |
| 135 | `ppt-master` | 文档/主题 → 原生可编辑 PPTX：形状、转场、动画、图表、表格、讲稿语音、模板 | 办公 / PPT | `用 ppt-master 把这份材料做成一套 10 页可编辑 PPT：<文档>` | Fork（未装） |
| 136 | `pptx` | 任何 .pptx/.potx 文件的读取、创作、编辑、导出 | 办公 / PPT | `用 pptx 处理这个 PPT 文件：<文件/需求>` | 已装：Claude Code |
| 137 | `baoyu-format-markdown` | 格式化纯文本/Markdown：frontmatter、标题、摘要、列表、代码块 | 办公 / 文档 | `用 baoyu-format-markdown 整理这份 Markdown：<文件路径>` | 已装：Codex |
| 138 | `dbs-wechat-html` | Markdown → 可粘贴公众号 HTML（15 种内置风格） | 办公 / 文档 | `用 dbs-wechat-html 把这篇 Markdown 排成公众号 HTML：<文件>` | 已装：Claude Code |
| 139 | `genoffice` | AI Office：本地读写 .docx/.xlsx/.pptx；Docs/Sheets/Slides/PDF/Markdown/HTML + CLI + Skill + 29 个 MCP 工具 | 办公 / 套件 | `用 genoffice 把这份材料做成 Word 和 Excel：<路径>` | Fork（未装） |
| 140 | `chatcut-skill-creator` | 把验证过的 ChatCut 剪辑流程保存为可复用 Skill | 工程 / 元技能 | `在 ChatCut 里用 chatcut-skill-creator 把这个流程保存成可复用 Skill：<流程>` | 已装：Claude Code / DSH |
| 141 | `chatcut-widget-forms` | 给 ChatCut 技能显示文件输入、结构化提问、预览选择 | 工程 / 元技能 | `在 ChatCut 技能里用 chatcut-widget-forms 让用户上传文件/回答选项：<需求>` | 已装：Claude Code / DSH |
| 142 | `create-rule` | 创建 Cursor rules 持久规则/编码规范 | 工程 / 元技能 | `在 Cursor 里用 create-rule 加一条规则：<规范>` | 已装：Cursor 内置 |
| 143 | `create-skill` | 创建 Cursor Agent Skill（SKILL.md 结构） | 工程 / 元技能 | `在 Cursor 里用 create-skill 新建一个 Skill：<需求>` | 已装：Cursor 内置 |
| 144 | `create-subagent` | 创建自定义 Cursor 子代理 | 工程 / 元技能 | `在 Cursor 里用 create-subagent 建一个子代理，负责：<职责>` | 已装：Cursor 内置 |
| 145 | `dbs-install-skill` | 把单个/一组 Skill 装到 Claude Code、Codex、Cursor 等多种 Agent | 工程 / 元技能 | `用 dbs-install-skill 把这个 Skill 装到 <工具>：<仓库/路径>` | 已装：Claude Code |
| 146 | `dbs-skill-maker` | 制作或改进 Skill，按改动规模先方案、确认、再改，并用真实任务对比 | 工程 / 元技能 | `用 dbs-skill-maker 帮我把这个流程沉淀成 Skill：<流程>` | 已装：Claude Code |
| 147 | `dbs-update` | 更新官方 dbskill，保留其他 Skill 和用户存档 | 工程 / 元技能 | `用 dbs-update 更新 dbskill` | 已装：Claude Code |
| 148 | `dsh-plugins-off-c-drive` | 把 DSH 插件/profile/pnpm store 从 C 盘迁到其它盘（junction） | 工程 / 元技能 | `用 dsh-plugins-off-c-drive 帮我把 DSH 插件迁到 <盘>` | 已装：DSH |
| 149 | `evidence-learning-loop` | 从纠错/失败/工具异常/复盘中积累经验，并晋升为可复用规则或 Skill | 工程 / 元技能 | `用 evidence-learning-loop 把这次失败复盘成可复用规则` | 已装：Codex |
| 150 | `huashu-nuwa` | 输入人名/主题 → 深度调研、提炼思维框架、生成人物 Skill | 工程 / 元技能 | `用 huashu-nuwa 蒸馏「<人名/主题>」的思维方式，做成一个 Skill` | 已装：Claude Code |
| 151 | `lauren-tan-agent-ops` | Agent 工作法：先复述目标与验收 → 建验证 → 把错误变成硬规则 → 独立裁判 eval → 小规模建立信任后再并行 | 工程 / 元技能 | `用 lauren-tan-agent-ops 做「<任务>」：开工前先复述目标、列 5 条完成标准，交付时给真实证据` | 已装：Claude Code / Codex / Cursor / DSH；仓库 |
| 152 | `migrate-to-skills` | 把 Cursor rules（.mdc）和斜杠命令转成 Agent Skills | 工程 / 元技能 | `在 Cursor 里用 migrate-to-skills 把这些 rules/commands 转成 Skill：<路径>` | 已装：Cursor 内置 |
| 153 | `plugin-creator` | 创建/脚手架 Codex 插件目录（.codex-plugin/plugin.json） | 工程 / 元技能 | `用 plugin-creator 新建一个 Codex 插件：<功能>` | 已装：Codex |
| 154 | `runtime-skill-guard` | 运行高危/第三方 Skill 前后对比权限边界、工具调用、文件范围、网络与外部写入 | 工程 / 元技能 | `用 runtime-skill-guard 监控我运行这个 Skill 是否越权` | 已装：Codex |
| 155 | `safe-skill-discovery` | 为任务发现/比较候选 Skill/工具，安装前强制做安全审查 | 工程 / 元技能 | `用 safe-skill-discovery 帮我找做 <任务> 的 Skill，并先做安全审查` | 已装：Codex |
| 156 | `skill-creator` | 创建/更新有效 Skill 的指南 | 工程 / 元技能 | `用 skill-creator 帮我新建/改进一个 Skill：<需求>` | 已装：Codex |
| 157 | `skill-installer` | 从精选清单或 GitHub 仓库安装 Codex Skill | 工程 / 元技能 | `用 skill-installer 从 <仓库> 安装 Skill` | 已装：Codex |
| 158 | `skill-vetter` | 安装前安全审查 Skill：红线、权限、来源 | 工程 / 元技能 | `用 skill-vetter 审查这个 Skill 能不能装：<仓库>` | 已装：Codex |
| 159 | `babysit` | 盯 PR：处理评论、解决明确冲突、修 CI，保持可合并 | 工程 / 开发 | `在 Cursor 里用 babysit 让这个 PR 保持可合并：<PR 链接>` | 已装：Cursor 内置 |
| 160 | `canvas` | 在聊天旁生成可打开的实时 React Canvas 应用 | 工程 / 开发 | `在 Cursor 里用 canvas 把 <需求> 做成一个可交互的 React 小应用` | 已装：Cursor 内置 |
| 161 | `migrate-to-builds` | 验证 Cloud Agent 预构建环境迁移并给改动建议 | 工程 / 开发 | `在 Cursor 里用 migrate-to-builds 检查这个项目迁到预构建环境的改动` | 已装：Cursor 内置 |
| 162 | `origin` | 安装/登录/更新/修复 Cursor 的 origin CLI | 工程 / 开发 | `在 Cursor 里用 origin 登录/修复 origin CLI` | 已装：Cursor 内置 |
| 163 | `review` | 用 Bugbot 或 Security Review 子代理审查代码改动 | 工程 / 开发 | `在 Cursor 里用 review 审查这次代码改动` | 已装：Cursor 内置 |
| 164 | `review-agent` | 只读、缺陷优先的代码审查，返回可操作问题 | 工程 / 开发 | `用 review-agent 审查这次改动，按严重程度列出问题：<diff>` | 已装：Codex |
| 165 | `review-bugbot` | 用 Bugbot 审查代码改动 | 工程 / 开发 | `在 Cursor 里用 review-bugbot 审查这次改动` | 已装：Cursor 内置 |
| 166 | `review-security` | 用 Security Review 子代理审查安全 | 工程 / 开发 | `在 Cursor 里用 review-security 审查这次改动的安全` | 已装：Cursor 内置 |
| 167 | `sdk` | 用 Cursor SDK（TypeScript @cursor/sdk / Python）构建应用、脚本、CI、自动化 | 工程 / 开发 | `用 sdk 写一个基于 Cursor SDK 的 <脚本/自动化>` | 已装：Cursor 内置 |
| 168 | `shell` | 把 /shell 后面的内容当字面 shell 命令执行 | 工程 / 开发 | `在 Cursor 里 /shell <命令>` | 已装：Cursor 内置 |
| 169 | `split-to-prs` | 把当前改动拆成多个可审查的小 PR | 工程 / 开发 | `在 Cursor 里用 split-to-prs 把这次改动拆成几个 PR` | 已装：Cursor 内置 |
| 170 | `statusline` | 配置 Cursor CLI 自定义状态栏 | 工程 / 开发 | `在 Cursor 里用 statusline 配置自定义状态栏：<内容>` | 已装：Cursor 内置 |
| 171 | `update-cli-config` | 查看/修改 Cursor CLI 配置（~/.cursor/cli-config.json） | 工程 / 开发 | `在 Cursor 里用 update-cli-config 修改 <配置项>` | 已装：Cursor 内置 |
| 172 | `update-cursor-settings` | 修改 Cursor/VSCode 用户设置 settings.json | 工程 / 开发 | `在 Cursor 里用 update-cursor-settings 修改 <设置项>` | 已装：Cursor 内置 |
| 173 | `automate` | 创建 Cursor Automations | 工程 / 自动化 | `在 Cursor 里用 automate 创建一个自动化任务：<触发条件 → 动作>` | 已装：Cursor 内置 |
| 174 | `create-hook` | 创建 Cursor hooks / hooks.json / hook 脚本 | 工程 / 自动化 | `在 Cursor 里用 create-hook 创建一个 hook：<事件 → 执行什么>` | 已装：Cursor 内置 |
| 175 | `goal` | 给 Cursor 设一个坚持到完成的目标 | 工程 / 自动化 | `在 Cursor 里用 goal 设一个目标并做到完成：<目标>` | 已装：Cursor 内置 |
| 176 | `loop` | 按间隔重复运行提示/技能 | 工程 / 自动化 | `在 Cursor 里 /loop 5m <要做的事>` | 已装：Cursor 内置 |
| 177 | `new-repo` | 给当前项目创建 Cursor 托管仓库并推送 | 工程 / 自动化 | `在 Cursor 里用 new-repo 给当前项目建个仓并推送` | 已装：Cursor 内置 |
| 178 | `share` | 保存/备份/分享当前项目到 Cursor（创建非公开仓库） | 工程 / 自动化 | `在 Cursor 里用 share 保存/分享这个项目` | 已装：Cursor 内置 |
| 179 | `subscribe` | 订阅外部事件（GitHub CI、PR、Slack、Linear）并等待结果 | 工程 / 自动化 | `在 Cursor 里用 subscribe 等 <事件> 完成` | 已装：Cursor 内置 |
| 180 | `rename-chat` | 按当前话题重命名聊天 | 工程 / 效率 | `在 Cursor 里 /rename-chat <跟当前话题匹配的名字>` | 已装：Cursor 内置 |
| 181 | `career-ops` | AI 求职代理：搜职位、按画像打分、筛公司、简历/材料、投递跟踪 | 求职 / 效率 | `用 career-ops 按我的背景筛公司、给简历打分并改一版：<背景/岗位链接>` | Fork（未装） |
| 182 | `chatcut-doctor` | 诊断 ChatCut 故障：MCP 连接、更新、导出、项目打不开 | 工具 / 帮助 | `ChatCut 出问题了，用 chatcut-doctor 诊断：<症状>` | 已装：Claude Code / DSH |
| 183 | `chatcut-product-help` | ChatCut 功能/版本/排障/积分/订阅/安装/定价 | 工具 / 帮助 | `用 chatcut-product-help 查一下 ChatCut 的 <功能/积分/订阅>` | 已装：Claude Code / DSH |
| 184 | `openai-docs` | Codex 模型/定价/定时任务/技能/设置/排障/自动化/自定义文档 | 工具 / 帮助 | `用 openai-docs 查一下 Codex 的 <功能/定价/设置>` | 已装：Codex |

## 说明

- `_shared`、`dbskill` 两个目录没有 `SKILL.md`，没算；`motion-showreel-gallery/`、`motion-skills-index/` 是图鉴/索引页，不是 Skill，也没算。
- `taste-skill` 已升级为 Taste Skill 2.6，按 frontmatter 名 `design-taste-frontend` 列出（Claude 目录名仍是 `taste-skill`）；`fact-check-papers` 的调用名是 `fact-check`；`nuwa-skill` 的调用名是 `huashu-nuwa`。
- 「未装」的 9 个 fork（ppt-master、OpenMontage、awesome-gpt-image-2、huashu-design、archify、drama-skills、guizang-social-card-skill、genoffice、career-ops）是完整仓库/应用，需按各自 README 安装；`agent-reach` 已装在 Claude Code，同时也有 fork。
- 仓库里的 15 个 Skill 总表与十大合集请看 [Skill总表.md](Skill总表.md)、[AI-Skill精选合集.md](AI-Skill精选合集.md)。
- 2026-12-21 新增 5 个代码动画风格库（anidoodle、code-animation-prompts、huashu-art-motion、lemo-opuscar、mg-styles-15）：已 fork 到 Kahoochen（公开）并装进 DSH / Claude Code / Codex；安装位置、调用指令和许可证见 [风格库精选.md](风格库精选.md)。
- 2026-12-21 新增自研 Skill `lauren-tan-agent-ops`（Agent 工程工作法，蒸馏自 Lauren Tan 演讲）：已开源到 `skills/lauren-tan-agent-ops/`，并安装到 DSH / Claude Code / Codex / Cursor；其他模型的用法见该目录 README。
