# ai-workspace

我的 AI 工作台「共享记忆」仓库。

不是业务代码仓库，是**一个给所有 AI 助手共用的配置与经验库**：规则、技能、提示词、踩坑记录都放这里。
换机器、换工作台（Claude Code / Codex / Cursor / DSH）时，clone 一次就带着走。

---

## 目录结构

```
ai-workspace/
├── AGENTS.md          # 主规则：AI 每次开工前必读（保持简短）
├── CLAUDE.md          # Claude 系入口，指向 AGENTS.md
├── README.md          # 本文件：给人看的说明书
├── .gitignore         # 屏蔽密钥、依赖、系统垃圾文件
├── skills/            # 可复用流程，一个子目录一个技能
├── prompts/           # 常用提示词模板
└── notes/             # 踩坑记录、技术选型决策
```

---

## 怎么用

### 在一台新机器上

```powershell
git clone https://github.com/Kahoochen/ai-workspace.git $env:USERPROFILE\ai-workspace
```

之后让 AI 助手读 `AGENTS.md` 即可（多数工具会自动读仓库根目录的这个文件）。

### 日常同步

开工前拉一次，收工前推一次：

```powershell
cd $env:USERPROFILE\ai-workspace
git pull
# ...干活...
git add -A
git commit -m "docs(skills): 补充 xxx 流程"
git push
```

### 挂到某个业务项目里（可选）

把本仓库作为 submodule 挂到项目下，项目就自带这份记忆：

```powershell
cd 你的业务项目
git submodule add https://github.com/Kahoochen/ai-workspace.git .ai
```

---

## 三条纪律

1. **不放密钥**。`.env`、`*.key`、`*.pem` 已加入 `.gitignore`，别用 `git add -f` 强行提交。
2. **AGENTS.md 不写长文**。超过 4KB 就该拆分到 `skills/`。
3. **一个技能一个目录**，目录里必须有 `SKILL.md`，开头写清「什么时候用」。

---

## 更新记录

- 2026-12-13 初始化：建立目录骨架、AGENTS.md 主规则、.gitignore
