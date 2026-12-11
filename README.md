# 静 · JING.

> 喧嚣信息流之外的一处数字自留地。记录 AI 应用工程、混合 RAG、可控 Agent 与前端交互美学笔记，也陈列被反复打磨的开源作品。

- **线上地址（GitHub Pages）**：<https://zgzzgz31.github.io>
- **作者主页**：<https://github.com/zgzzgz31>

## 技术特性

- **零重型前端框架依赖**：基于 **Astro 7.5 + TypeScript + Content Layer + 原生 CSS Tokens** 构建，全站 22 个静态页面、`/rss.xml` 与 `/sitemap.xml` 极速直出。
- **日/夜双主题完整适配**：暖和纸浅色（`#f6f5f0`）与暖炭深色护眼模式（`#131312`），支持文章灯箱预览、Zen 静心阅读与全局 `⌘K` 搜索面板。
- **微交互与 AI 原语实验**：内置「静读伴侣」`Read along`、`/lab` 组件实验室与累计访问统计（部署后自动启用免配置 Vercount，本地预览自动切换本地计数）。

## 本地开发与写作命令

```bash
# 安装依赖
pnpm install

# 启动本地开发预览 (http://localhost:4321)
pnpm dev

# 类型与内容 Schema 检查
pnpm check

# 构建静态站点 (输出至 ./dist)
pnpm build

# 新建一篇博客文章或项目拆解
pnpm new:post "文章标题"
pnpm new:project "项目名称"
```

## GitHub Pages 自动部署说明

仓库已内置 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)：

1. 推送代码到 `main` 分支后，GitHub Actions 会自动执行 `pnpm check` 与 `pnpm build` 并发布至 GitHub Pages。
2. 首次创建 `zgzzgz31/zgzzgz31.github.io` 仓库并推送后，进入仓库 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions** 即可生效。

## 后续扩展

- **评论区（Giscus）**：仓库开启 GitHub Discussions 后，在 `src/data/site.ts` 中填入 `giscusConfig` 参数并将 `enabled` 改为 `true` 即可启用免后端评论。
- **自建访问统计接口**：`src/data/site.ts` 的 `analyticsConfig` 预留了 `customEndpoint` 适配接口，随时可切换至自有 Cloudflare / Vercel KV 或服务器统计接口。
