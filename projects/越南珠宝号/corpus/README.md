# 翡翠语料积累与 GitHub 同步机制（`corpus/`）

> 目的：前期不做 AI 瞎编创作，而是通过**「用户喂对标/原稿 → AI 按事实锁洗稿润色 → 用户审改定稿 → 沉淀真实翡翠知识与口吻 → 同步到 GitHub」**的闭环，让 AI 在真实业务里逐步掌握地道的翡翠行话、市场逻辑和小野的说话语感。

---

## 一、四步工作闭环

1. **输入原片 / 原稿**
   - 用户提供对标视频链接、文字稿、或自己口述的真实市场要点，以及本条想突出的开头/暗语/CTA 方向。
2. **洗稿润色（严格守事实锁）**
   - AI 先过 `baokuan-fuke` + `chinese-copy-no-ai-tone` + `qu-ai-wei`。
   - **铁律**：原片和用户没给的数字、价格、厚度、档口规矩一律不编，缺的地方标 `[待补]`。
   - 初稿存入 `corpus/episodes/EPxx-主题/01-洗稿v1.md`。
3. **用户审改 & 纠偏（最核心的学习环节）**
   - 用户直接指出哪里翡翠知识不准、哪里太像机器说话、哪句话改成什么更地道。
   - AI 记录 **「原句 → 用户改后句 → 为什么这么改」**，把定稿存为 `02-定稿.md`。
4. **语料入库 + GitHub 同步**
   - 只把**用户已确认**的翡翠知识点写入 `翡翠真实术语与行话库.md`（状态标 `[已确认]`）。
   - 只把**用户已认可**的开头、暗语、CTA 和新踩过的雷写入 `小野口吻与表达库.md`。
   - 仅 `git add projects/越南珠宝号/corpus/` 后提交并推送到 `Kahoochen/ai-workspace`（不碰仓库里其他未提交文件）。

---

## 二、目录结构

```text
projects/越南珠宝号/corpus/
├── README.md                    # 本机制说明
├── 翡翠真实术语与行话库.md        # 持续沉淀已核实的翡翠术语、原话、误区
├── 小野口吻与表达库.md           # 沉淀用户认可的表达样本 + 禁用红线 + 纠偏记录
└── episodes/
    └── EP01-翡翠行话/
        └── 01-洗稿v1.md         # 每期原片信息、洗稿版本与待补清单
```

---

## 三、GitHub 同步命令（仅同步 `corpus/`）

每次定稿并更新语料库后，用户确认即可执行：

```powershell
cd "E:\文档\deepseek-harness\default-workspace\ai-workspace"
git add "projects/越南珠宝号/corpus/"
git commit -m "corpus: update EPxx jadeite terms and approved script"
git push origin main
```
