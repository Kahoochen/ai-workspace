# lauren-tan-agent-ops

> 把 Lauren Tan（@poteto，SpaceXSI Grok Bot 核心工程师、pstack 作者）的 Agent 工程方法，蒸馏成一份可被 AI 读取并执行的 `SKILL.md`。
> 中文。不是金句合集，是一套工作约束：**先对齐 → 定验收 → 先验证 → 把错误变成硬规则 → 独立评审 → 小规模建立信任后再并行**。

English (short): A distilled agent-working-method skill based on Lauren Tan's talk *How a SpaceX AI Engineer Builds a Team of AI Agents*. Works with any model that can read text; native Agent Skills hosts can load `SKILL.md` directly.

## 它能为你做什么

- **少瞎干**：复杂任务开工前先复述目标、列 3–5 条可判定的完成标准；有歧义先问。
- **少假完成**：不接受「我觉得好了」「已完成」，要真实命令输出、页面/截图、文件、前后对比。
- **少重复犯错**：同一个错再出现时，把它变成检查表 / 测试 / lint / 模板，而不是再叮嘱一次。
- **更敢放手**：先用 eval / 独立评审 / 小规模验证建立信任，再考虑并行或自动化。
- **省 token**：先做最小可验证版本；一次只扩展一个动作。

不适合：改一个错字、查一个名词这类简单任务。别用大炮打蚊子。

## 文件

| 文件 | 用途 |
|---|---|
| `SKILL.md` | 技能本体。Claude Code / Codex / Cursor / DSH 等支持 Agent Skills 的工具直接读它 |
| `PORTABLE_PROMPT.md` | 不支持 skills 的模型（ChatGPT / Claude / Gemini / DeepSeek 网页、API 等）直接粘贴或上传的自包含版本 |
| `LICENSE` | MIT |

## 安装到支持 skills 的工具

把 `lauren-tan-agent-ops/` 整个目录放进对应工具的 skills 目录：

| 工具 | 目录 |
|---|---|
| Claude Code | `~/.claude/skills/lauren-tan-agent-ops/` |
| Codex | `~/.codex/skills/lauren-tan-agent-ops/` |
| Cursor | `~/.cursor/skills/lauren-tan-agent-ops/` |
| DSH | `~/.dsh/skills/lauren-tan-agent-ops/` |
| 跨 agent 标准目录 | `~/.agents/skills/lauren-tan-agent-ops/` |

Windows PowerShell（以 Claude Code 为例）：

```powershell
git clone https://github.com/Kahoochen/ai-workspace.git $env:USERPROFILE\ai-workspace
New-Item -ItemType Directory -Force "$env:USERPROFILE\.claude\skills" | Out-Null
Copy-Item -Recurse -Force "$env:USERPROFILE\ai-workspace\skills\lauren-tan-agent-ops" "$env:USERPROFILE\.claude\skills\"
```

macOS / Linux：

```bash
git clone https://github.com/Kahoochen/ai-workspace.git
mkdir -p ~/.claude/skills
cp -R ai-workspace/skills/lauren-tan-agent-ops ~/.claude/skills/
```

装好后新开一个会话，直接说：

> 用 lauren-tan-agent-ops 来做这件事：<任务>。先复述目标、列 5 条完成标准，再动手。

## 公开地址

- 仓库目录：https://github.com/Kahoochen/ai-workspace/tree/main/skills/lauren-tan-agent-ops
- 原始 SKILL.md：https://raw.githubusercontent.com/Kahoochen/ai-workspace/main/skills/lauren-tan-agent-ops/SKILL.md
- 原始便携版：https://raw.githubusercontent.com/Kahoochen/ai-workspace/main/skills/lauren-tan-agent-ops/PORTABLE_PROMPT.md

## 不支持 skills 的模型怎么用

### 方式 1：上传 / 粘贴 `SKILL.md`（完整版，推荐）

1. 新建对话（有 Projects / Gems 就新建一个项目）。
2. 上传 `SKILL.md`，或把全文粘贴为第一条消息。
3. 再发：

> 这是 lauren-tan-agent-ops 的工作法。请读完并照它工作。任务：<把你的任务写在这里>。开工前先复述目标，列出 5 条完成标准，然后开始；交付时给真实证据，不要只说完成了。

### 方式 2：粘贴 `PORTABLE_PROMPT.md`（轻量版）

把 `PORTABLE_PROMPT.md` 全文放进：

- ChatGPT / Gemini / Claude / DeepSeek 的自定义指令、项目指令、Gem 指令；或
- 对话的第一条消息。

然后说：

> 按上面的工作法，帮我做：<任务>。

### 方式 3：只发触发语（已经装好 / 模型已知这份 skill）

> 用 lauren-tan-agent-ops 来做：<任务>。

## 各模型速查

| 模型 / 工具 | 做法 | 可以这样说 |
|---|---|---|
| ChatGPT（网页/APP） | Project 指令或首条消息放 `PORTABLE_PROMPT.md`；需要完整版就上传 `SKILL.md` | `先读这份 SKILL.md，按 lauren-tan-agent-ops 的方法帮我做：<任务>。开工前先复述目标、列 5 条完成标准。` |
| Claude（网页） | Project instructions 粘贴便携版；或对话上传 `SKILL.md` | 同上 |
| Gemini | Gem 指令粘贴便携版；或对话上传 `SKILL.md` | 同上 |
| DeepSeek / 豆包 / Kimi / 通义 | 首条消息粘贴便携版或上传 `SKILL.md` | 同上 |
| Claude Code / Codex / Cursor / DSH | 装进对应 skills 目录 | `用 lauren-tan-agent-ops 来做：<任务>` |
| API（任意模型） | `PORTABLE_PROMPT.md` 放 system prompt | 用户消息里写任务即可 |

## 使用时最好一起给

- 任务背景、相关文件路径、报错、样例或链接；
- 你自己最在意的验收标准（没有的话让 AI 先列 5 条给你确认）；
- 哪些不能动、哪些必须保留；
- 允许 AI 说「不确定」「没验证」。

## 来源与许可

- 灵感来源：Lauren Tan 演讲 *How a SpaceX AI Engineer Builds a Team of AI Agents*：https://www.youtube.com/watch?v=7jeWwLvx0F0
- 资料整理：https://poteto.fyi/ ；官方开源工具包（更完整）：https://github.com/cursor/plugins/tree/main/pstack
- 本 skill 是中文方法论蒸馏与改写，不是演讲逐字稿；与 Lauren Tan 本人无隶属或背书关系。需要她官方维护的完整版本，请优先用 pstack。
- 本目录内容以 MIT 许可发布，版权归 Kahoochen；引用来源请保留上面的链接。
