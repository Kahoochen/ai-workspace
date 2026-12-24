# skills/

存放可复用的工作流程。**一个子目录一个技能**，不允许平铺散文件。

## 目录约定

```
skills/
└── 技能名/
    ├── SKILL.md       # 必需：什么时候用、怎么做、检查清单
    ├── examples/      # 可选：输入输出示例
    └── scripts/       # 可选：能直接跑的小脚本
```

## SKILL.md 必须写清三件事

```markdown
# 技能名

## 什么时候用
（触发条件，写具体场景，不要写“需要时使用”）

## 怎么做
1. ...
2. ...

## 检查清单
- [ ] ...
```

## 为什么不一锅端

AI 一次性读太多内容会稀释重点。技能写成独立目录后，只有当次任务相关的那个才会被读进来，
既准确又省 token。

## 现有技能

| 技能 | 用途 |
|---|---|
| `motion-showreel/` | 用代码做动效视频：43 种风格、MP4 + 源码，最长 20 分钟 |
| `motion-showreel-gallery/` | 43 种风格图鉴：24 张官方预览（6 动图 + 18 静帧）+ 5 支成品 + 43 份规则 |
| `motion-skills-index/` | 动效 Skill 总清单与 24 种有预览风格总览图 |
| `motion-skills-library/` | 上述动效资料的 Agent 读取入口 |
| `shouzhuo-sfx/` | 给固定时间轴的代码动画 / 口播视频搭配同步动作音效：读取动画代码或成片时间轴，用 Click / Type / Select / Whoosh 四个合成引擎生成 WAV 与时间表，可合入成片（收录自 [Shouzhuo03/Shouzhuo-SFX-skill](https://github.com/Shouzhuo03/Shouzhuo-SFX-skill)，MIT） |
| `lauren-tan-agent-ops/` | 自研 Agent 工作法（蒸馏自 Lauren Tan 演讲）：先复述目标与验收 → 建验证 → 把错误变成硬规则 → 独立裁判 eval → 小规模建立信任后再并行。含 [README](lauren-tan-agent-ops/README.md) 与给其他模型用的 `PORTABLE_PROMPT.md`（MIT） |
| `xiaoye-kepu-packaging/` | **小野科普视频包装**：面向越南用户的 9:16 竖屏轻资讯科普视频全流程（事实锁洗稿去 AI 味 → 中越语境翻译回译 → MiniMax `TieuDaVN01` 配音 → Remotion 单台虚拟 3D 摄影机包装与防裁边安全区 → Studio 可视化微调导出） |

## 代码动画风格库（2026-12-21）

5 个「用代码做片」的风格库已 fork 到 Kahoochen（公开），并装进本机 DSH / Claude Code / Codex（`~/.dsh/skills/`，Claude Code / Codex 目录联接）。用途、调用指令、依赖和许可证见 [风格库精选.md](风格库精选.md)。

| 风格库 | 用途 |
|---|---|
| `lemo-opuscar` | 99 种影片风格，按风格把主题做成完整短片 |
| `huashu-art-motion` | 36 种艺术风格 + 9 种解说语法，艺术动画 / 拆解复刻 / 口播讲解片 |
| `mg-styles-15` | 15 种 MG 动效风格提示词 + 源码 |
| `anidoodle` | 32 种手绘风代码插画 / 动画 |
| `code-animation-prompts` | 341 种代码动画风格提示词 + 196 张参考静帧 |

## 给 AI 的使用指令（shouzhuo-sfx）

把下面这段直接发给支持 Skills 的 AI：

> 读取 https://github.com/Kahoochen/ai-workspace/tree/main/skills/shouzhuo-sfx/SKILL.md 以及它引用的 references/actions.md、references/motion-extraction.md，按这个 Skill 给我的动画视频配同步音效。工程/成片在：<填路径>。先分析动作与时间轴，再写 actions.json，用 scripts/render_sfx.py 渲染出 sfx.wav 和 sfx.cues.json；如果有 visual.mp4，再用 --video 合成成片。交付前校验 engine_summary 和 warnings。

## 外部 Skill 合集（2026-12-20）

2026 十大 AI Skill 已 fork 到 Kahoochen 账号；用途、许可证、依赖和安装命令见 [AI-Skill精选合集.md](AI-Skill精选合集.md)。
