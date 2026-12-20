# 我的 Skill 总表（2026-12-20）

> 按本次收集/安装的 Skill 整理：仓库内技能 + fork 到 Kahoochen 的 10 个仓库 + 装进 DSH 的 Taste Skill，共 15 个。
> 不算在内：ChatCut 平台自带的 26 个 Skill、DSH 内置/插件的系统技能，以及只在索引里做过外部链接、没有收藏进仓库的技能。
>
> - 「调用指令」是发给 AI 的自然语言提示，复制后把 `<…>` 换成你的内容即可。
> - 标「已装 DSH」的直接用；标「未装」的先按「准备 / 入口」装好再发指令。
> - 大多数 Skill 不需要写命令，说清需求就会自动命中；把 Skill 名写进去命中更稳。
> - 更详细的依赖、许可证、注意事项见 [AI-Skill精选合集.md](AI-Skill精选合集.md)。

| Skill | 功能 | 类型 | 调用指令 | 准备 / 入口 |
|---|---|---|---|---|
| `motion-showreel` | 用代码做图形/文字/界面动画视频，输出 MP4 + 可编辑源码（最长 20 分钟）；支持 BGM、口播稿 TTS | 视频 / 动效 | `用 motion-showreel 做一个 30 秒 <风格> 动效视频：<主题/口播稿>，先给我预览` | 已装 DSH；仓库 `skills/motion-showreel/` |
| `shouzhuo-sfx` | 按动画代码或成片时间轴自动配同步动作音效（Click / Type / Select / Whoosh），输出 WAV + 时间表，可合入 MP4 | 音频 / 音效 | `读取 https://github.com/Kahoochen/ai-workspace/tree/main/skills/shouzhuo-sfx/SKILL.md 及它引用的 references，给这个动画配同步音效：<工程/成片路径>` | 仓库 `skills/shouzhuo-sfx/`；未装 DSH |
| `drama-skills`（12 个 `short-drama-*`） | 短剧/漫剧：小说分析 → 改编 → 分集剧本 → 分镜 → 生图/生视频提示词 → 剪辑 → 审片 | 视频 / 剧本 | `用 drama-skills 这套短剧技能把这部小说/点子拆成短剧：先出分集大纲和剧本，再出分镜、生图/生视频提示词：<路径>` | fork；`npx skills add Kahoochen/drama-skills -y -g`（Python 3.9+；剪辑需 ffmpeg） |
| `OpenMontage` | 开源 AI 视频制作系统：一句 prompt → 脚本、分镜、素材、配音、剪辑、成片 | 视频 / 全流程 | `按 OpenMontage 的流程，把「<题材>」做成一条 30 秒视频` | fork；clone + `make setup`（FFmpeg、Node 22+、Python） |
| `design-taste-frontend`（Taste Skill 2.6） | 网站、落地页、作品集、产品页、仪表板的设计、改版与评审；含风格方向、文案与浏览器实测 | 设计 / 前端 | `用 design-taste-frontend 帮我设计或改版一个 <产品> 落地页：<受众、风格、素材>` | 已装 DSH + Claude Code（`F:\dsh-skills\design-taste-frontend`） |
| `taste-copywriting` | 界面文案：标题、按钮、导航、表单、错误提示、仪表板 | 文案 / 界面 | `用 taste-copywriting 改写这页的标题、按钮、导航和表单文案：<文案或页面路径>` | 已装 DSH + Claude Code（`F:\dsh-skills\taste-copywriting`） |
| `huashu-design` | 整套设计交付：网页、App 原型、App Store 宣传图、小红书图文、可编辑 PPTX、动画、信息图；92 种风格库 | 设计 / 多模态 | `用 huashu-design 帮我做一套 <网页/App 原型/PPT/小红书图文/信息图>：<需求>` | fork；`npx skills add Kahoochen/huashu-design` |
| `guizang-social-card-skill` | 小红书轮播图文 + 公众号 21:9 与 1:1 封面对；28 种布局、10 套主题、Live Photo 动图卡 | 图文 / 社媒 | `用 guizang-social-card-skill 把这篇文章做成一组小红书图文 + 公众号封面：<内容/路径>` | fork；`npx skills add https://github.com/Kahoochen/guizang-social-card-skill --skill guizang-social-card-skill` |
| `awesome-gpt-image-2`（skill：`gpt-image-2-style-library`） | GPT Image 2 / 2.5 提示词与案例库（530+ 案例、20+ 模板）+ 生图风格库 Skill | 图片 / 提示词 | `用 gpt-image-2-style-library 给「<主题>」选 3 种风格，写出可直接用于 GPT Image 的提示词` | fork；`npx skills add Kahoochen/awesome-gpt-image-2 --skill gpt-image-2-style-library --global --copy --yes` |
| `archify` | 想法/计划/代码库 → 可交互 HTML 图表或单页答案；10 种图、架构诊断、PR 讲解 | 图表 / 可视化 | `用 archify 把这个 <系统/流程/代码库> 画成一张可交互 HTML 图：<描述或路径>` | fork；按合集文档安装（读 fork 的 `llms.txt`，或 `npx -y skills@latest add https://archify.si --skill archify --skill archify-pr --global --copy --yes`） |
| `ppt-master` | 文档/主题 → 原生可编辑 PPTX：原生形状、转场、动画、图表、表格、讲稿语音、模板 | 办公 / PPT | `用 ppt-master 把这份材料做成一套 10 页可编辑 PPT：<文档路径>` | fork；clone + `pip install -r requirements.txt`（Python 3.10–3.14） |
| `genoffice` | AI Office：本地读写 .docx/.xlsx/.pptx；Docs / Sheets / Slides / PDF / Markdown / HTML 编辑器 + CLI + Skill（29 个 MCP 工具） | 办公 / 文档 | `用 genoffice 把这份材料做成 Word 文档和 Excel 表：<材料路径>` | fork；装 GenOffice 应用后在 Settings → Integrations 装 Skill；或 `npx skills add Kahoochen/genoffice` |
| `Agent-Reach`（skill：`agent-reach`） | 给 Agent 加只读搜索/读取：小红书、B站、X、Reddit、YouTube、GitHub、V2EX、雪球、LinkedIn/Boss直聘、播客等 | 搜索 / 采集 | `用 agent-reach 搜一下小红书上关于「<主题>」的帖子并总结：<链接或需求>` | fork；按 `https://raw.githubusercontent.com/Kahoochen/Agent-Reach/main/docs/install.md` 安装（需 uv，别从 PyPI 装） |
| `career-ops` | AI 求职代理：搜职位、按画像打分、筛公司、简历/材料、投递跟踪 | 求职 / Agent | `用 career-ops 按我的背景筛公司、给我的简历打分并改一版：<背景/岗位链接>` | fork；`npx @santifer/career-ops init` |
| `motion-skills-library` | 动效资料库索引：43 种风格、24 张预览、5 支成品、43 份规则；选风格 / 选技能 | 资料 / 索引 | `读取 skills/motion-skills-library/SKILL.md，帮我选一个适合 <主题> 的动效风格，并给出参考图和规则` | 仓库 `skills/motion-skills-library/`；未装 DSH |

## 说明

- 只有「准备 / 入口」列里的 `npx …`、`pip …`、`git clone …` 是终端命令，其余都是发给 AI 的话。
- `motion-showreel-gallery/` 和 `motion-skills-index/` 是图鉴与索引页，不是独立 Skill，所以没单列。
- 你的公开仓库：https://github.com/Kahoochen/ai-workspace
- 你的 fork 列表：https://github.com/Kahoochen?tab=repositories
