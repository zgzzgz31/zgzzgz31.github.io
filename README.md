<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banner-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/banner-light.svg" />
  <img src="docs/assets/banner-light.svg" alt="静 · JING. — 日系建筑杂志风个人博客 Banner" width="100%" />
</picture>

# 静 · JING.

**静下来，写字、思考与造物。**

喧嚣信息流之外的一处数字自留地 —— 记录可控 Agent、混合 RAG、前端工程与界面美学笔记，也陈列被反复打磨的开源作品。

<p>
  <a href="https://zgzzgz31.github.io/"><b>在线访问（Live Site）</b></a>
  ·
  <a href="#视觉预览"><b>视觉预览</b></a>
  ·
  <a href="#核心设计语言与视觉亮点"><b>设计亮点</b></a>
  ·
  <a href="#设计令牌与色彩体系"><b>色彩体系</b></a>
  ·
  <a href="#内容版图与站点路由"><b>内容版图</b></a>
  ·
  <a href="#快速开始"><b>快速开始</b></a>
</p>

[![Deploy to GitHub Pages](https://github.com/zgzzgz31/zgzzgz31.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/zgzzgz31/zgzzgz31.github.io/actions/workflows/deploy.yml)
[![Live Site](https://img.shields.io/badge/Live-zgzzgz31.github.io-008ac8?style=flat-square)](https://zgzzgz31.github.io/)
[![Astro](https://img.shields.io/badge/Astro-7.5.0-0a0a0a?style=flat-square&logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-008ac8?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Static Pages](https://img.shields.io/badge/Static_Pages-23-5a5e66?style=flat-square)](https://zgzzgz31.github.io/sitemap.xml)
[![Essays & Works](https://img.shields.io/badge/Content-9_Essays_·_4_Works-1f2328?style=flat-square)](https://zgzzgz31.github.io/blog)

</div>

---

## 视觉预览

> 整站基于最新版真实构建画面实拍拼版：覆盖桌面浅色画廊白首页、深墨黑暗色模式与纸质画框底板、左栏粘性标目文章双栏与阅读进度环、低饱和分类色块文章详情页与左侧竖排目录，以及 `390px` 移动端响应式视图。

<p align="center">
  <img src="docs/assets/showcase-preview.png" alt="静 · JING. 桌面端亮暗主题、文章双栏、详情页与移动端实拍总览" width="100%" />
</p>

---

## 核心设计语言与视觉亮点

| 维度 | 设计与工程实现 |
| :--- | :--- |
| **日系建筑杂志极简风** | 灵感源自「旅と仕事と」的画廊式留白与精确网格秩序：纯白 `#FFFFFF` 画布、高对比墨黑 `#0A0A0A` 排版、旅途钴蓝 `#008AC8` 重点色，搭配四类低饱和建筑偏移色块（灰雾粉 / 青瓷绿 / 淡雾蓝 / 暖石灰）；全局零闪烁（Zero-FOUC）亮暗双主题切换。 |
| **原创蓝背包行走小人** | [`WalkingTraveler.astro`](src/components/WalkingTraveler.astro) 搭配 `public/images/walker/` 原创手绘动画 WebP：背景以无缝滚动的手绘线稿建筑天际线（含西安大雁塔与现代极简建筑剪影）缓缓掠过；暗色模式自动托以柔和纸质画框底板与四角细标线；自动遵循 `prefers-reduced-motion` 降级为高清静态 PNG。 |
| **极简钴蓝双肩包图标套件** | 全站采用统一识别的极简钴蓝双肩包品牌符号：含亮暗自适应矢量 [`favicon.svg`](public/favicon.svg)、多分辨率 `favicon.ico`、`favicon-16x16.png` / `32x32.png`、`apple-touch-icon.png`、`icon-192.png` / `512.png`、[`site.webmanifest`](public/site.webmanifest) 以及顶栏/页脚复用组件 [`BrandMark.astro`](src/components/BrandMark.astro)。 |
| **「一横一底」清晰信息架构** | 桌面端采用 5 项精简顶栏（文章 / 作品 / 实验室 / 近况 / 关于）+ `⌘K` 全站搜索 + 日夜切换；移动端自动收束为顶栏汉堡抽屉面板；滚屏超过 `360px` 后右下角优雅浮现 [`ScrollToTopRing.astro`](src/components/ScrollToTopRing.astro) 阅读进度环回顶钮。 |
| **杂志级阅读与检索体验** | 首页采用「左栏粘性标目 + 右栏齐整文章双栏」与精选作品指标卡片；`/blog` 支持分类筛选、全文检索、编号列表/双栏切换、可折叠标签抽屉与 `/archive` 时间线归档直达；文章详情页具备分类低饱和色块档案头、左侧粘性竖排 `CONTENTS` 目录条、字号调节、静心模式（ZEN）与零后端「静读伴侣（AI Reader）」。 |
| **零重型框架静态底座** | 基于 **Astro 7.5 Content Layer + TypeScript 5.9** 构建，零重型前端运行时框架；Markdown 内容经 `astro/zod` 强类型 Schema 校验；内置 **Vercount v2**（本地自动降级 `localStorage`）访问统计与可选 **Giscus** 评论挂载器。 |

---

## 设计令牌与色彩体系

整站色彩集中定义于 [`src/styles/tokens.css`](src/styles/tokens.css) 与 [`src/utils/categoryTheme.ts`](src/utils/categoryTheme.ts)，以纯白画廊与建筑冷灰为底，仅由旅途钴蓝与四类低饱和分类色块建立视觉层次：

| 语义角色 | 浅色模式（Gallery White） | 深色模式（Architectural Ink） | 主要应用场景 |
| :--- | :--- | :--- | :--- |
| **主画布 Surface** | ![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) `#ffffff` | ![#111315](https://img.shields.io/badge/-%23111315-111315?style=flat-square) `#111315` | 全局画布、纯净长文阅读区 |
| **次级表面 Subtle** | ![#f5f6f7](https://img.shields.io/badge/-%23f5f6f7-f5f6f7?style=flat-square) `#f5f6f7` | ![#171a1e](https://img.shields.io/badge/-%23171a1e-171a1e?style=flat-square) `#171a1e` | 页脚、次级卡片与工具栏表面 |
| **主墨色 Ink** | ![#0a0a0a](https://img.shields.io/badge/-%230a0a0a-0a0a0a?style=flat-square) `#0a0a0a` | ![#f2f4f7](https://img.shields.io/badge/-%23f2f4f7-f2f4f7?style=flat-square) `#f2f4f7` | 杂志大标题、正文排版与细线框 |
| **旅途钴蓝 Accent** | ![#008ac8](https://img.shields.io/badge/-%23008ac8-008ac8?style=flat-square) `#008ac8` | ![#38aee6](https://img.shields.io/badge/-%2338aee6-38aee6?style=flat-square) `#38aee6` | 蓝背包主色、导航激活线、进度环与当前目录 |
| **设计思考 `DESIGN`** | ![#e6d9da](https://img.shields.io/badge/-%23e6d9da-e6d9da?style=flat-square) `#e6d9da` 灰雾粉 | ![#2f2426](https://img.shields.io/badge/-%232f2426-2f2426?style=flat-square) `#2f2426` | 分类偏移色块、文章详情档案头底色 |
| **AI 应用 `AI APP`** | ![#dce4d7](https://img.shields.io/badge/-%23dce4d7-dce4d7?style=flat-square) `#dce4d7` 青瓷绿 | ![#222b23](https://img.shields.io/badge/-%23222b23-222b23?style=flat-square) `#222b23` | 分类偏移色块、文章详情档案头底色 |
| **系统架构 `ARCH`** | ![#d7e4ec](https://img.shields.io/badge/-%23d7e4ec-d7e4ec?style=flat-square) `#d7e4ec` 淡雾蓝 | ![#1e2a32](https://img.shields.io/badge/-%231e2a32-1e2a32?style=flat-square) `#1e2a32` | 分类偏移色块、文章详情档案头底色 |
| **前端工程 `FRONTEND`** | ![#eae3d7](https://img.shields.io/badge/-%23eae3d7-eae3d7?style=flat-square) `#eae3d7` 暖石灰 | ![#2c2720](https://img.shields.io/badge/-%232c2720-2c2720?style=flat-square) `#2c2720` | 分类偏移色块、文章详情档案头底色 |

---

## 内容版图与站点路由

当前仓库共沉淀 **9 篇原创长文**（覆盖 `设计思考` 1 篇、`AI 应用` 4 篇、`系统架构` 2 篇、`前端工程` 2 篇）与 **4 个代表工程作品**（ResolveFlow、VoiceGuard、EvalFlywheel、静 · JING. Site），全站构建产出 **23 个静态页面**（含 `/rss.xml`、`/sitemap.xml` 与 `/search-index.json`，构建耗时 `< 2s`）。

```mermaid
flowchart LR
    C["Markdown Content Layer<br/>9 Essays + 4 Works"] --> B["Astro 7.5 + Shiki<br/>pnpm check &amp;&amp; pnpm build"]
    S["Site Config &amp; Tokens<br/>src/data/site.ts + tokens.css"] --> B
    B -->|"23 Static Pages + RSS + Sitemap"| A["GitHub Actions CI/CD<br/>.github/workflows/deploy.yml"]
    A -->|"actions/deploy-pages@v4"| P["GitHub Pages<br/>zgzzgz31.github.io"]
    P --> V["Client Telemetry<br/>Vercount v2 / Local Fallback"]
    P --> G["Discussions Comments<br/>Giscus Optional Mount"]
```

<details open>
<summary><b>站点完整路由一览（共 23 个静态页面 + Feed &amp; 搜索索引）</b></summary>

| 路由 | 页面名称 | 核心内容与交互 | 线上直达 |
| :--- | :--- | :--- | :--- |
| `/` | 首页 | 行走旅人主舞台（无缝滚动建筑天际线）、左栏粘性标目文章双栏、精选作品指标网格与单行 `/now` 近况条 | [访问首页](https://zgzzgz31.github.io/) |
| `/blog` | 技术文章（9 篇） | 四大分类筛选、关键词过滤、编号列表 / 杂志双栏切换、可折叠标签抽屉与 `/archive` 归档入口 | [阅读文章](https://zgzzgz31.github.io/blog) |
| `/projects` | 项目作品（4 个） | 按领域筛选的项目造物目录、偏移色块视觉卡片与实测指标拆解详情页 | [查看作品](https://zgzzgz31.github.io/projects) |
| `/lab` | 组件实验室 | 4 个可独立切换日/夜画布的活体微交互原语（3D 呼吸粒子球、Prompt Box、来源胶囊、弹簧动效） | [打开实验室](https://zgzzgz31.github.io/lab) |
| `/now` | 近况 /Now | 当前重点投入课题与「做 / 不做」边界清单 | [近期动态](https://zgzzgz31.github.io/now) |
| `/about` | 关于 /About | 经历时间线、工程信条、能力栈、AskMe 交互问答与联系方式 | [关于作者](https://zgzzgz31.github.io/about) |
| `/archive` | 全站归档 | 按年份时间线聚合的全部文章与项目沉淀索引 | [查看归档](https://zgzzgz31.github.io/archive) |
| `/uses` | 工具箱 /Uses | AI 模型开发、编码工程环境与写作思考日常工具清单 | [工具清单](https://zgzzgz31.github.io/uses) |
| `/friends` | 友链与常读 | 精选优质独立技术博客推荐与友链交换说明 | [友链页面](https://zgzzgz31.github.io/friends) |

</details>

---

## 代表开源项目联动

站点项目专栏已深度联动核心开源工程 —— **[`zgzzgz31/ecommerce-aftersales-agent`](https://github.com/zgzzgz31/ecommerce-aftersales-agent)**（电商售后智能客服 Agent & 混合 RAG 系统），站内 [ResolveFlow 架构拆解页](https://zgzzgz31.github.io/projects/rag-service-agent) 完整记录了系统架构、对话工作台、知识运营飞轮与实测指标（混合检索 `Recall@5 95.3%`、未知问题拒答率 `100%`、RoBERTa 17 类主题 `Micro-F1 97.25%`）。

---

## 快速开始

> **环境要求**：`Node.js >= 22`（CI 使用 Node 24）、`pnpm >= 10`

```bash
# 1. 安装依赖
pnpm install

# 2. 启动本地开发服务器 (http://localhost:4321)
pnpm dev

# 3. 执行 Astro / TypeScript 类型与 Content Schema 校验
pnpm check

# 4. 构建静态站点输出至 ./dist
pnpm build

# 5. 本地预览构建产物
pnpm preview

# 6. 一键新建博客文章或项目拆解模板
pnpm new:post "你的文章标题"
pnpm new:project "你的项目名称"
```

<details>
<summary><b>展开查看项目目录结构</b></summary>

```text
.
├── .github/workflows/
│   └── deploy.yml                  # GitHub Actions 自动校验、构建与 Pages 发布
├── docs/assets/
│   ├── banner-light.svg            # GitHub 浅色主题建筑杂志风矢量 Banner
│   ├── banner-dark.svg             # GitHub 深色主题建筑杂志风矢量 Banner
│   └── showcase-preview.png        # 桌面亮/暗、文章双栏、详情页与移动端实拍总览图
├── public/
│   ├── images/walker/              # 原创蓝背包行走小人动画 WebP 与静态降级 PNG
│   ├── favicon.svg / favicon.ico   # 极简钴蓝双肩包多端图标套件（含 16/32/180/192/512 PNG）
│   ├── site.webmanifest            # PWA 清单与主题色声明
│   ├── og-cover.png / og-cover.svg # 1200×630 Open Graph 社交分享封面
│   ├── .nojekyll                   # 确保 _astro/ 静态资产不被 Jekyll 过滤
│   └── robots.txt                  # 搜索引擎抓取与 Sitemap 指引
├── scripts/
│   └── new-content.mjs             # 文章与项目 Frontmatter 脚手架脚本
├── src/
│   ├── assets/projects/            # 经 Astro Sharp 自动转 WebP 优化的项目高清配图
│   ├── components/                 # BrandMark、WalkingTraveler、Navbar、ScrollToTopRing、
│   │                               # ArticleAiReader、CommandPalette、ProjectVisual、Footer 等
│   ├── content/
│   │   ├── blog/                   # 9 篇原创长文（设计思考 / AI 应用 / 系统架构 / 前端工程）
│   │   └── projects/               # 4 个深度项目架构拆解
│   ├── data/site.ts                # 站点元信息、时间线、工具箱、Giscus 与访问统计配置中心
│   ├── layouts/BaseLayout.astro    # 全局 SEO、JSON-LD、Zero-FOUC 主题、灯箱与进度环挂载
│   ├── pages/                      # 23 个静态页面 + /rss.xml + /sitemap.xml + /search-index.json
│   ├── styles/                     # fonts.css / tokens.css / global.css / prose.css / animations.css
│   └── utils/                      # categoryTheme / articleIndex / readingTime / visitCounter
├── astro.config.mjs                # Astro 静态站点与 Shiki 代码高亮配置
├── package.json
└── tsconfig.json
```

</details>

---

## 自动部署与进阶配置

| 扩展能力 | 配置位置 | 启用方式 |
| :--- | :--- | :--- |
| **GitHub Pages CI/CD** | [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) | 仓库 **Settings → Pages → Source** 选择 **`GitHub Actions`**，推送 `main` 后自动执行 `pnpm check && pnpm build` 并通过 `actions/deploy-pages@v4` 发布 |
| **访问量统计接口** | [`src/data/site.ts`](src/data/site.ts) (`analyticsConfig`) | 线上默认免配置走 **Vercount v2**，本地开发自动切换 `localStorage`；将 `provider` 改为 `'custom'` 可接自有 KV 接口 |
| **文章评论区 (Giscus)** | [`src/data/site.ts`](src/data/site.ts) (`giscusConfig`) | 仓库开启 Discussions 后填入 `repo` / `repoId` / `categoryId` 并将 `enabled` 设为 `true` 即可自动渲染 |

---

<div align="center">

<sub>© 2025 — 2026 静 · JING. · Built with Astro 7.5 &amp; Architectural CSS Tokens · <a href="https://zgzzgz31.github.io/">zgzzgz31.github.io</a> · <a href="https://github.com/zgzzgz31">@zgzzgz31</a> · <a href="mailto:zgzzgz524@gmail.com">zgzzgz524@gmail.com</a></sub>

</div>
