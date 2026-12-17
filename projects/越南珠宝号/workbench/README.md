# 小野 · 内容工作台

本地网页：**http://127.0.0.1:8955**

## 启动

`powershell
cd E:\文档\deepseek-harness\default-workspace\ai-workspace\projects\越南珠宝号\workbench
python server.py
`

## 功能

| Tab | 干什么 |
|---|---|
| **对话** | 直接和反重力（Antigravity CLI，gemini-4-neon-high）聊。每次自动带上项目资料与规则 |
| **文件** | 看项目里所有 .md（brief / 母题 / 选题 / 文案 / 审校…） |
| **流程** | 0 母题 → 1 选题 → 2 文案 → 3 审校 → 4 配音 → 5 包装 |

- **新对话**：清空聊天记录
- 聊天记录存在 chat.json（本地，不提交）
- 一次只跑一个 agy 调用；每次回复可能要 1–2 分钟

## 备注

- 对话是 agy 的原始输出，不经人转述
- 模型：gemini-4-neon-high（在 server.py 顶部改）
