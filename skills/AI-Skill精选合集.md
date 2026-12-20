# AI Skill 精选合集（2026-12-20）

> 来自「2026 年最好用的十大 AI Skill」清单。
>
> 这 10 个上游仓库已全部 fork 到你的 GitHub 账号 **Kahoochen**（公开仓库，完整代码和历史）。本文件是用途、许可证、安装和使用的索引。
>
> - 你的 fork 列表：https://github.com/Kahoochen?tab=repositories
> - 下面安装命令来自各自 README（2026-12-20 核对），上游更新后以其 README 为准。通常把命令里的 `owner` 换成 `Kahoochen` 就能从你的 fork 装。
> - 注意：它们不都是「一个 SKILL.md」——有几个是完整应用 + Skill，需要先装依赖（Node / Python / FFmpeg 等）。

## 速查表

| # | Skill | 干什么 | 你的 fork | 上游 | 许可证 |
|---|---|---|---|---|---|
| 1 | ppt-master | 文档或主题 → 原生可编辑 PPTX | [Kahoochen/ppt-master](https://github.com/Kahoochen/ppt-master) | [hugohe3/ppt-master](https://github.com/hugohe3/ppt-master) | MIT |
| 2 | OpenMontage | 一句话生成完整 AI 视频 | [Kahoochen/OpenMontage](https://github.com/Kahoochen/OpenMontage) | [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | AGPL-3.0 |
| 3 | awesome-gpt-image-2 | GPT Image 生图提示词库 + 风格库 Skill | [Kahoochen/awesome-gpt-image-2](https://github.com/Kahoochen/awesome-gpt-image-2) | [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | MIT |
| 4 | huashu-design | 一句话交付整套设计 | [Kahoochen/huashu-design](https://github.com/Kahoochen/huashu-design) | [alchaincyf/huashu-design](https://github.com/alchaincyf/huashu-design) | MIT |
| 5 | archify | 想法 / 代码库 → 可交互图表或单页 HTML | [Kahoochen/archify](https://github.com/Kahoochen/archify) | [tt-a1i/archify](https://github.com/tt-a1i/archify) | Apache-2.0 |
| 6 | drama-skills | 小说 / 点子 → 短剧剧本、分镜、提示词、成片 | [Kahoochen/drama-skills](https://github.com/Kahoochen/drama-skills) | [zenstory-ai/drama-skills](https://github.com/zenstory-ai/drama-skills) | MIT |
| 7 | guizang-social-card-skill | 小红书图文 / 公众号封面对 | [Kahoochen/guizang-social-card-skill](https://github.com/Kahoochen/guizang-social-card-skill) | [op7418/guizang-social-card-skill](https://github.com/op7418/guizang-social-card-skill) | AGPL-3.0 |
| 8 | genoffice | AI Office：Word / Excel / PPT + CLI + Skill | [Kahoochen/genoffice](https://github.com/Kahoochen/genoffice) | [genspark-ai/genoffice](https://github.com/genspark-ai/genoffice) | Apache-2.0 |
| 9 | career-ops | AI 求职代理：筛公司、找工作 | [Kahoochen/career-ops](https://github.com/Kahoochen/career-ops) | [career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops) | MIT |
| 10 | Agent-Reach | 给 AI 装一双眼睛：搜 / 读各大平台 | [Kahoochen/Agent-Reach](https://github.com/Kahoochen/Agent-Reach) | [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | MIT |

---

## 1. ppt-master — 最强 AI 做 PPT

- **你的仓库**：[Kahoochen/ppt-master](https://github.com/Kahoochen/ppt-master)（默认分支 `main`）
- **Skill 位置**：`skills/ppt-master/`
- **作用**：把文档或主题做成**原生可编辑** PPTX：原生形状、转场、动画、数据图表/表格、讲稿转语音，支持使用自己的 `.pptx` 模板。
- **安装 / 使用**（需要 Python 3.10–3.14；Windows 额外步骤见仓库 `docs/windows-installation.md`）：

  ```powershell
  git clone https://github.com/Kahoochen/ppt-master.git
  cd ppt-master
  pip install -r requirements.txt
  ```

  克隆后让 Agent 读 `skills/ppt-master/SKILL.md`，或在 Agent 里直接说「用这份 PDF 做一套 PPT」。
- **注意**：仓库约 147MB，Skill 目录本身约 40MB（含模板/脚本）；不是只拷一个 md 就能用。

## 2. OpenMontage — 一句话出 AI 视频

- **你的仓库**：[Kahoochen/OpenMontage](https://github.com/Kahoochen/OpenMontage)
- **Skill 位置**：`skills/`（pipeline 阶段的导演技能）+ `.agents/skills/`（141 个技术知识包）
- **作用**：开源 AI 视频制作系统。自然语言描述 → 脚本、分镜、素材、配音、剪辑、成片；走 pipeline。
- **安装 / 使用**（需要 FFmpeg、Node ≥ 22、Python；Windows 无 `make` 时按 README 的手动命令执行）：

  ```powershell
  git clone https://github.com/Kahoochen/OpenMontage.git
  cd OpenMontage
  make setup
  ```

  用 AI 编码助手打开这个项目，直接说要做什么视频。
- **注意**：**AGPL-3.0**，二次分发/商用前看清许可证。它不是一个放进 `~/.dsh/skills` 就能单跑的纯 Skill，必须带项目环境。

## 3. awesome-gpt-image-2 — 生图提示词全拿走

- **你的仓库**：[Kahoochen/awesome-gpt-image-2](https://github.com/Kahoochen/awesome-gpt-image-2)
- **Skill 位置**：`agents/skills/gpt-image-2-style-library/`
- **作用**：GPT Image 2 / 2.5 提示词与案例库（530+ 案例、20+ 模板）+ 可复用 Skill「风格库」。
- **安装**：

  ```powershell
  npx skills add Kahoochen/awesome-gpt-image-2 --skill gpt-image-2-style-library --global --copy --yes
  ```

  README 的官方写法还带 `--agent claude-code codex`，按要装的 Agent 自行增删；也可用 `npx gpt-image-2-style-library install all`。
- **注意**：仓库约 250MB，大头是 `data/` 里的案例图；Skill 本身约 2MB。

## 4. huashu-design — 整套能交付的设计

- **你的仓库**：[Kahoochen/huashu-design](https://github.com/Kahoochen/huashu-design)（默认分支 `master`）
- **Skill 位置**：仓库根目录（`SKILL.md` + `references/`、`assets/`、`scripts/`、`demos/`）
- **作用**：花叔的设计 Skill：网页 / App 原型 / App Store 宣传图 / 小红书图文 / 可编辑 PPTX / 动画 / 信息图，带 92 种风格库。
- **安装**：

  ```powershell
  npx skills add Kahoochen/huashu-design
  ```

  也可以直接 `git clone` 整个仓库放进 skills 目录。
- **注意**：README 特别提醒，这个 Skill 不只是 `SKILL.md`，`references/`、`assets/`、`scripts/`、`demos/` 四个子目录被引用，缺一不可；装完检查目录里有这些子目录。

## 5. archify — 把流程变成一张能交互的图

- **你的仓库**：[Kahoochen/archify](https://github.com/Kahoochen/archify)
- **Skill 位置**：`archify/`（主 Skill，约 26MB）+ `archify-pr/` + `.agents/skills/`
- **作用**：把想法、计划或代码库变成可交互的 HTML 图表 / 单页答案；10 种图类型、架构诊断、Story video、PR walkthrough；支持 Claude Code、Codex、Cursor、OpenCode 等。
- **安装**：让 Agent 读 `https://raw.githubusercontent.com/Kahoochen/archify/main/llms.txt` 按文档安装；或按 README：

  ```powershell
  npx -y skills@latest add https://archify.si --skill archify --skill archify-pr --agent cursor --global --copy --yes
  ```

  把 `--agent cursor` 换成你用的 Agent（如 `claude-code`、`codex`）。
- **注意**：上游仓库约 1.7GB（docs、examples、website 占大头），克隆会慢；你的 fork 也是完整体积。

## 6. drama-skills — 把小说拆成能拍的

- **你的仓库**：[Kahoochen/drama-skills](https://github.com/Kahoochen/drama-skills)
- **Skill 位置**：`skills/`（12 个技能）
- **作用**：AI 短剧 / 漫剧工作流：从点子或原著做到分集剧本、角色/场景设定、分镜、图片/视频提示词、剪辑成片、审片。
- **安装 / 更新**：

  ```powershell
  npx skills add Kahoochen/drama-skills -y -g
  ```

- **注意**：7 个带脚本的技能需要 Python ≥ 3.9；`short-drama-edit` 与 `short-drama-breakdown` 还需要 ffmpeg / ffprobe；可选 Remotion 画面另需 Node / Remotion 环境。

## 7. guizang-social-card-skill — 自媒体图文成套出

- **你的仓库**：[Kahoochen/guizang-social-card-skill](https://github.com/Kahoochen/guizang-social-card-skill)
- **Skill 位置**：仓库根目录（`SKILL.md` + `assets/` + `references/` + `scripts/`）
- **作用**：生成小红书轮播图文、公众号 21:9 + 1:1 封面对；编辑 × 瑞士视觉系统、28 种布局、10 套主题，支持 Live Photo 动图卡片。
- **安装**：

  ```powershell
  npx skills add https://github.com/Kahoochen/guizang-social-card-skill --skill guizang-social-card-skill
  ```

  或者 clone 整个仓库到 `~/.claude/skills/guizang-social-card-skill`，装完确认有 `SKILL.md`、`assets/`、`references/`。
- **注意**：**AGPL-3.0**，仓库里有 `COMMERCIAL_LICENSING.md`，商用授权先看它。

## 8. genoffice — Word、Excel、PPT 一起干

- **你的仓库**：[Kahoochen/genoffice](https://github.com/Kahoochen/genoffice)
- **Skill 位置**：`skills/genoffice/`（主 Skill）+ `skills/recommended/`（42 个现成办公技能）
- **作用**：开源 AI Office 套件（Docs / Sheets / Slides / PDF / Markdown / HTML 编辑器 + 内置 AI Agent），带 `genoffice` CLI 和 Agent Skill；在本机读写真正 `.docx` / `.xlsx` / `.pptx`；同一批工具也暴露为 MCP（29 个工具）。
- **安装**：从 [Releases](https://github.com/Kahoochen/genoffice/releases) 装桌面应用，然后在应用里 **Settings → Integrations** 一键把 Skill 写进检测到的 coding agents；或：

  ```powershell
  npx skills add Kahoochen/genoffice
  ```

- **注意**：Skill 依赖 `genoffice` CLI / 应用；只装 Skill 不装应用用不了。无窗口 / headless 环境还需要虚拟显示。

## 9. career-ops — 让 AI 替你筛公司

- **你的仓库**：[Kahoochen/career-ops](https://github.com/Kahoochen/career-ops)
- **Skill 位置**：`.agents/skills/career-ops/SKILL.md`（`claude-directory/`、`cursor-directory/` 等也有入口）
- **作用**：开源 AI 求职代理：找职位、按画像打分、筛公司、准备简历材料、跟踪申请；在你的 AI CLI 里本地跑。
- **安装 / 使用**（需要 Node；PDF 生成另需 `npx playwright install chromium`）：

  ```powershell
  npx @santifer/career-ops init
  ```

  或 clone 后 `cd career-ops; npm install`。
- **注意**：仓库约 183MB；Skill 只是一个入口，实际依赖项目里的脚本/CLI。

## 10. Agent-Reach — 给 AI 装一双眼睛

- **你的仓库**：[Kahoochen/Agent-Reach](https://github.com/Kahoochen/Agent-Reach)
- **Skill 位置**：`agent_reach/skill/SKILL.md`
- **作用**：让 AI Agent 能读 / 搜 Twitter/X、Reddit、YouTube、GitHub、Bilibili、小红书等平台；一个 CLI，零 API 费用。
- **安装**：把这句话发给 Agent，让它按文档执行：

  ```text
  帮我安装 Agent Reach：https://raw.githubusercontent.com/Kahoochen/Agent-Reach/main/docs/install.md
  ```

  （上游 README 用的是 `Panniantong/Agent-Reach` 的同一份文档。）文档会先装 `uv`，然后装 CLI。
- **注意**：**不要**从 PyPI 安装 `agent-reach`，README 明确说那个包不是本项目；只用文档里的 GitHub 地址。

---

## 维护

- 这些 fork 是 2026-12-20 创建的快照。上游更新后，在 GitHub 上对每个 fork 点 **Sync fork** 即可同步。
- 已装到本机的 Skill，重新跑对应安装命令即可更新。
- 两个 AGPL-3.0（OpenMontage、guizang-social-card-skill）如果打算修改后对外提供服务，先确认许可证义务。
