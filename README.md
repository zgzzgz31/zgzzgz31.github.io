<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banner-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/banner-light.svg" />
  <img src="docs/assets/banner-light.svg" alt="静 · JING. — Quiet Digital Studio Banner" width="100%" />
</picture>

# 静 · JING.

**喧嚣信息流之外的一处数字自留地 — 个人技术博客、开源作品展台与 AI 微交互实验室**

<p>
  <a href="https://zgzzgz31.github.io"><b>在线访问（Live Site）</b></a>
  ·
  <a href="#视觉预览"><b>视觉预览</b></a>
  ·
  <a href="#核心特性"><b>核心特性</b></a>
  ·
  <a href="#设计令牌与色彩体系"><b>设计系统</b></a>
  ·
  <a href="#系统架构与站点导航"><b>系统架构</b></a>
  ·
  <a href="#快速开始"><b>快速开始</b></a>
</p>

[![Deploy to GitHub Pages](https://github.com/zgzzgz31/zgzzgz31.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/zgzzgz31/zgzzgz31.github.io/actions/workflows/deploy.yml)
[![Live Site](https://img.shields.io/badge/Live-zgzzgz31.github.io-1c1c1a?style=flat-square)](https://zgzzgz31.github.io)
[![Astro](https://img.shields.io/badge/Astro-7.5.0-6e67a8?style=flat-square&logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3d6d99?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Static Pages](https://img.shields.io/badge/Output-22_Static_Pages-b85d3b?style=flat-square)](https://zgzzgz31.github.io/sitemap.xml)
[![Zero Framework](https://img.shields.io/badge/Frontend-Zero_Runtime_Framework-b29349?style=flat-square)](https://zgzzgz31.github.io/lab)

</div>

---

## 视觉预览

> 灵感融合暖和纸瑞士极简排版与物理弹簧微交互：全局默认加载即完成无闪烁（Zero-FOUC）日/夜主题校准，所有插画舞台、实验室演示与阅读界面均具备完整双主题适配。

<p align="center">
  <img src="docs/assets/showcase-preview.svg" alt="静 · JING. Light and Dark Mode Preview" width="100%" />
</p>

---

## 核心特性

| 架构与性能底座 | 双主题与视觉秩序 | AI 伴读与交互实验室 | 可观测、订阅与扩展 |
| :--- | :--- | :--- | :--- |
| **Astro 7.5 + Content Layer**：零重型前端运行时框架，22 个静态路由、`/rss.xml` 与 `/sitemap.xml` 构建耗时 `< 2s` | **双主题完全适配**：暖和纸浅色（`#f6f5f0`）与暖炭深色（`#131312`），`ProjectVisual` 作用域 Token 隔离日夜画布 | **静读伴侣（AI Reader）**：零后端静态段落检索、`@章节` 提及器、`[§ 章节]` 溯源闪亮定位与 `Read along` 弹性导读 | **累计访问统计**：部署后自动走免配置 **Vercount v2**，本地开发自动切换 `localStorage` 计数，并预留自建 KV 接口 |
| **强类型内容校验**：Markdown / MDX 前置元数据经 `astro/zod` 严格校验，内置 CLI 脚手架一键生成文章与项目 | **物理触感微交互**：Squircle 超椭圆、等距菱形网格、全局大图灯箱（Lightbox）与无障碍 `prefers-reduced-motion` | **组件实验室 `/lab` & 技能星图**：Canvas 2D `720` 点 Fibonacci 3D 呼吸粒子球、Ghost `Tab` 补全与 `⌘K` 全站搜索 | **生态联动就绪**：内置免后端 **Giscus** 评论挂载器，支持按需启用仓库 Discussions 评论与主题同步 |

---

## 设计令牌与色彩体系

整站色彩收束于低饱和「暖和纸 + 暖石墨 + 矿物矿石色」系统，确保长篇技术阅读的视觉舒适度（定义位于 [`src/styles/tokens.css`](src/styles/tokens.css)）：

| 语义角色 | 浅色模式 Token（Warm Washi） | 深色模式 Token（Warm Charcoal） | 主要应用场景 |
| :--- | :--- | :--- | :--- |
| **主画布 Canvas** | ![#f6f5f0](https://img.shields.io/badge/-%23f6f5f0-f6f5f0?style=flat-square) `#f6f5f0` | ![#131312](https://img.shields.io/badge/-%23131312-131312?style=flat-square) `#131312` | 全局背景、等距网格底纹 |
| **卡片表面 Card** | ![#fcfbf8](https://img.shields.io/badge/-%23fcfbf8-fcfbf8?style=flat-square) `#fcfbf8` | ![#1b1b19](https://img.shields.io/badge/-%231b1b19-1b1b19?style=flat-square) `#1b1b19` | 文章卡片、代码/文章正文容器 |
| **主墨水墨色 Ink** | ![#1c1c1a](https://img.shields.io/badge/-%231c1c1a-1c1c1a?style=flat-square) `#1c1c1a` | ![#f1efe9](https://img.shields.io/badge/-%23f1efe9-f1efe9?style=flat-square) `#f1efe9` | 主标题、正文字体、反色主按钮 |
| **暮紫重点色 Purple** | ![#6e67a8](https://img.shields.io/badge/-%236e67a8-6e67a8?style=flat-square) `#6e67a8` | ![#9891d1](https://img.shields.io/badge/-%239891d1-9891d1?style=flat-square) `#9891d1` | 波浪下划线、`@章节` 徽章与引用竖线 |
| **陶土橙 Accent Orange** | ![#b85d3b](https://img.shields.io/badge/-%23b85d3b-b85d3b?style=flat-square) `#b85d3b` | ![#d47b59](https://img.shields.io/badge/-%23d47b59-d47b59?style=flat-square) `#d47b59` | 便利贴注解、光标标牌、状态强调 |
| **钢蓝选框 Steel Blue** | ![#3d6d99](https://img.shields.io/badge/-%233d6d99-3d6d99?style=flat-square) `#3d6d99` | ![#6c98c2](https://img.shields.io/badge/-%236c98c2-6c98c2?style=flat-square) `#6c98c2` | Figma 选中边框、控制角标与 `/Now` 卡片 |

---

## 系统架构与站点导航

```mermaid
flowchart LR
    C["Markdown Content Layer<br/>src/content/{blog,projects}"] --> B["Astro 7.5 + Shiki<br/>pnpm check &amp;&amp; pnpm build"]
    S["Site Config &amp; Tokens<br/>src/data/site.ts + tokens.css"] --> B
    B -->|"22 Static Pages + RSS + Sitemap"| A["GitHub Actions CI/CD<br/>.github/workflows/deploy.yml"]
    A -->|"actions/deploy-pages@v4"| P["GitHub Pages<br/>zgzzgz31.github.io"]
    P --> V["Client Telemetry<br/>Vercount v2 / Local Fallback"]
    P --> G["Discussions Comments<br/>Giscus Optional Mount"]
```

<details open>
<summary><b>站点路由一览（共 22 个静态路由 + Feed）</b></summary>

| 路由 | 页面名称 | 核心内容与交互 | 线上直达 |
| :--- | :--- | :--- | :--- |
| `/` | 首页 | 实时跑马灯、互动情绪板、项目展台、Quiet Sphere 星图与工程信条轮播 | [访问首页](https://zgzzgz31.github.io/) |
| `/projects` | 项目作品 | 按领域筛选的项目列表与精选实测对比卡片 | [浏览项目](https://zgzzgz31.github.io/projects) |
| `/blog` | 技术文章 | 列表 / 杂志网格双视图切换、标签筛选、全文搜索与 URL 状态同步 | [阅读长文](https://zgzzgz31.github.io/blog) |
| `/lab` | 组件实验室 | 4 个可独立切换日/夜舞台的 AI 与弹簧微交互原语 | [打开实验室](https://zgzzgz31.github.io/lab) |
| `/about` | 关于我 | 经历时间线、工程信条、AskMe 交互问答框与联系方式 | [关于作者](https://zgzzgz31.github.io/about) |
| `/archive` | 全站归档 | 按年份与标签汇总的全部文章与项目沉淀索引 | [查看归档](https://zgzzgz31.github.io/archive) |
| `/now` | 近况 /Now | 本月重点投入课题与「做 / 不做」边界清单 | [近期动态](https://zgzzgz31.github.io/now) |
| `/uses` | 工具箱 /Uses | AI 开发、编码环境与写作思考日常工具栈 | [工具清单](https://zgzzgz31.github.io/uses) |
| `/friends` | 友链与常读 | 精选优质技术博客与开放友链交换模板 | [友链页面](https://zgzzgz31.github.io/friends) |

</details>

---

## 代表开源项目联动

站点项目专栏已深度同步我的核心开源工程 —— **[`zgzzgz31/ecommerce-aftersales-agent`](https://github.com/zgzzgz31/ecommerce-aftersales-agent)**（电商售后智能客服 Agent & 混合 RAG 系统），站内 [ResolveFlow 架构拆解页](https://zgzzgz31.github.io/projects/rag-service-agent) 包含完整系统架构图、对话工作台预览、知识运营闭环以及开源实测基准（混合 `Recall@5 95.3%`、未知拒答率 `100%`、RoBERTa 17 类主题 `Micro-F1 97.25%`）。

---

## 快速开始

> **环境要求**：`Node.js >= 22.23.4`、`pnpm >= 10`

```bash
# 1. 安装依赖
pnpm install

# 2. 启动本地开发服务器 (http://localhost:4321)
pnpm dev

# 3. 执行类型与 Schema 校验
pnpm check

# 4. 构建静态站点输出至 ./dist
pnpm build

# 5. 一键新建博客文章或项目拆解模板
pnpm new:post "你的文章标题"
pnpm new:project "你的项目名称"
```

<details>
<summary><b>展开查看项目目录结构</b></summary>

```text
.
├── .github/workflows/
│   └── deploy.yml                  # GitHub Actions 自动校验、构建与 Pages 发布
├── docs/assets/                    # README 双主题 SVG 头图与视觉预览图
├── public/
│   ├── .nojekyll                   # 确保 _astro/ 静态资产不被 Jekyll 过滤
│   ├── favicon.svg / og-cover.png  # 品牌图标与 1200×630 Open Graph 分享封面
│   └── robots.txt                  # 搜索引擎与 Sitemap 指引
├── scripts/
│   └── new-content.mjs             # 文章与项目 Frontmatter 脚手架工具
├── src/
│   ├── assets/projects/            # 经 Astro Sharp 自动转 WebP 优化的项目高清配图
│   ├── components/                 # Navbar、CommandPalette、ArticleAiReader、SkillGalaxy 等
│   ├── content/
│   │   ├── blog/                   # 8 篇原创 AI / Agent / RAG / 前端长文
│   │   └── projects/               # 4 个深度项目架构拆解
│   ├── data/site.ts                # 站点信息、技能星图、Giscus 与访问统计配置中心
│   ├── layouts/BaseLayout.astro    # 全局 SEO、Zero-FOUC 主题、灯箱与访问计数挂载
│   ├── pages/                      # 静态路由、RSS (/rss.xml) 与 Sitemap (/sitemap.xml)
│   ├── styles/                     # tokens.css / global.css / prose.css / animations.css
│   └── utils/                      # 文章索引提取 (articleIndex) 与访问统计 (visitCounter)
├── astro.config.mjs                # Astro 站点与 Shiki 高亮配置
├── package.json
└── tsconfig.json
```

</details>

---

## 自动部署与进阶配置

| 扩展能力 | 配置位置 | 启用方式 |
| :--- | :--- | :--- |
| **GitHub Pages CI/CD** | [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) | 仓库 **Settings → Pages → Source** 选择 **`GitHub Actions`**，推送 `main` 即自动发布 |
| **访问量统计接口** | `src/data/site.ts` (`analyticsConfig`) | 默认上线走 **Vercount v2**、本地自动切 `localStorage`；将 `provider` 改为 `'custom'` 可接自有 KV |
| **文章评论区 (Giscus)** | `src/data/site.ts` (`giscusConfig`) | 仓库开启 Discussions 后填入 `repoId` / `categoryId` 并设 `enabled: true` 即可自动渲染 |

---

<div align="center">

<sub>© 2026 静 · JING. · Built with Astro 7.5 &amp; Quiet CSS Tokens · <a href="https://zgzzgz31.github.io">zgzzgz31.github.io</a> · <a href="https://github.com/zgzzgz31">@zgzzgz31</a> · <a href="mailto:zgzzgz524@gmail.com">zgzzgz524@gmail.com</a></sub>

</div>
