# Awesome AI Coding Projects You Better Know

[![Awesome](https://awesome.re/badge.svg)](https://github.com/sindresorhus/awesome)

别人用 AI coding 做出来、值得拆开学习的成品：游戏、网站、App、扩展和很窄的个人工具。

**[网页目录（推荐）](https://11010tianyi.github.io/awesome-ai-coding-projects/)** 可以按类型、证据、工具、源码和外链状态筛选。Markdown 清单保留学习路线和归档总表。

## Contents

- [网页目录](#网页目录)
- [这个清单收什么](#这个清单收什么)
- [数据与追踪](#数据与追踪)
- [相关清单](#相关清单)

## 网页目录

1.0 目录站把主榜放在第一屏：类型目录、学习路线、卡片和表格两种读法、按 Stars 或最近推送排序，以及「只看有源码」。

- [在线网站](https://11010tianyi.github.io/awesome-ai-coding-projects/)
- [AI Coding 优秀项目清单](./相关性资源集/AI_Coding优秀项目_全网高相关性项目清单.md)
- [项目数据源](./data/projects.json)
- [学习路线](./data/tracks.json)

## 这个清单收什么

1. 找到已经有人做出来、可体验、可学习的 AI coding 成品。
2. 区分「AI coding 做出来的项目」「AI 功能项目」「AI coding 工具/教程/清单」。
3. 用机器可读数据持续追踪有仓库项目的 star、fork 和更新时间。

## 网页体验

GitHub Pages 首页不是简单 Markdown 目录，而是一个可交互 dashboard：

- **精选目录**：卡片或表格。表格列出来源、证据、工具、Stars、外链和一句为什么。
- **学习路线**：做游戏、窄工具、生成式包装、业务闭环、上架形态。
- **每日候选**：自动发现的新线索，复核后再晋升。
- **图表**：类型、证据等级、外链健康、已追踪仓库的 Stars。
- **外链状态**：`可访问`、`维护中`、`疑似失效`、`无法确认`。GitHub 仓库 404 记为失效。

## 收录标准

优先收录：

- 作者或 README 明确说明使用 Claude Code、Cursor、Lovable、Bolt、Replit Agent、Codex、Copilot Agent 等 AI coding 工作流完成。
- 被 `awesome-vibecoded-apps`、`awesome-ai-built-games`、`AI Built Games`、`All AI Games` 等同类清单收录，且项目可体验。
- 项目形态完整，有明确用户场景，而不只是 demo、提示词或工具介绍。
- 有学习价值：产品切口小但完整、交互细节好、技术实现值得复刻、个人需求很鲜明。

暂不优先收录：

- 纯 AI coding 工具、课程、提示词库，除非它是同类资源入口。
- 只有一句宣传但无法访问的项目。
- 无法判断是否和 AI coding 相关的普通 AI 应用。

## 数据与追踪

本仓库使用 `data/projects.json` 作为精选主数据源，同时使用 `data/hot-candidates.json` 保存自动发现的新项目候选。

```bash
npm run update
npm run discover
npm run links
npm run daily
```

`npm run update` 会：

- 读取 `data/projects.json`
- 对 GitHub 项目拉取 star、fork、license、pushed_at 等信息
- 输出 `data/github-metadata.json`
- 生成 `相关性资源集/GitHub项目追踪快照.md`

`npm run discover` 会：

- 用 GitHub Search 自动检索 `vibe coded`、`vibe coded app`、`vibe coded game`、`built with Claude Code`、`built with Cursor`、`built with Lovable`、`bolt.new`、`Replit Agent`、`Copilot agent` 等线索
- 去重已收录项目
- 生成 `data/hot-candidates.json`
- 生成 `相关性资源集/AI_Coding新发现热门项目候选.md`

`npm run links` 会：

- 检查 `data/projects.json` 中的体验入口和 GitHub 仓库入口
- 对 GitHub 仓库优先使用 GitHub API 元数据，避免普通网页抓取误判
- 生成 `data/link-check.json`
- 在网页中显示外链健康状态

如果仓库发布到 GitHub，`.github/workflows/update-tracking.yml` 会每天自动运行。建议配置 `GH_TOKEN` 或使用默认 `GITHUB_TOKEN`，避免匿名 API 限流。

注意：自动发现的项目先进入候选池，不直接进入正式精选主榜。这样可以每天收纳新线索，同时避免搜索误判把普通工具、教程或 awesome list 混进主清单。

## 维护方式

新增项目时，先更新 `data/projects.json`，再视情况同步更新清单 Markdown。

推荐字段：

- `name`: 项目名
- `category`: 游戏 / Web App / Mobile App / Desktop App / Browser Extension / Special / Directory
- `url`: 主要体验入口
- `github`: GitHub 仓库，可为空
- `aiCodingEvidence`: AI coding 证据来源
- `learnFrom`: 最值得学习的点
- `confidence`: A / B / C

## 证据等级

| 等级 | 含义 |
|:---:|:---|
| A | 作者、README、应用商店或项目页明确说明 AI coding / vibe coding / Claude Code / Cursor 等参与开发 |
| B | 被可信同类清单收录，项目可体验，但原始作者证据仍建议复核 |
| C | 有较强线索或社区传播，但需要后续人工确认 |

## 相关清单

- https://github.com/11010tianyi/awesome-bioinformatics_youbetterknow
- https://github.com/levz0r/awesome-vibecoded-apps
- https://github.com/lappemic/awesome-ai-built-games
- https://github.com/filipecalegario/awesome-vibe-coding
- https://aibuiltgames.com/
- https://allaigames.com/

## 最后更新

2026-12-09，目录站 1.0.0。
