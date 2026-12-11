#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);

if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log(`
静 · JING. 内容脚手架工具

用法:
  pnpm new:post "文章标题" [--slug custom-slug] [--cat "AI 应用"] [--accent purple]
  pnpm new:project "项目名称" [--slug custom-slug] [--cat "AI 实验"] [--accent orange]

可用文章分类 (--cat): 前端工程 | AI 应用 | 系统架构 | 设计思考
可用项目分类 (--cat): 开源工具 | Web 应用 | AI 实验 | 设计系统
可用主色调 (--accent): purple | orange | blue | yellow
`);
  process.exit(0);
}

const kind = args[0] === 'project' ? 'project' : 'post';
const rest = args[0] === 'post' || args[0] === 'project' ? args.slice(1) : args;

let title = '';
let slug = '';
let cat = kind === 'post' ? 'AI 应用' : 'AI 实验';
let accent = kind === 'post' ? 'purple' : 'orange';

for (let i = 0; i < rest.length; i++) {
  const token = rest[i];
  if (token === '--slug' && rest[i + 1]) {
    slug = rest[++i];
  } else if (token === '--cat' && rest[i + 1]) {
    cat = rest[++i];
  } else if (token === '--accent' && rest[i + 1]) {
    accent = rest[++i];
  } else if (!token.startsWith('--') && !title) {
    title = token;
  }
}

if (!title) {
  console.error('错误：请提供文章或项目标题，例如：pnpm new:post "RAG 检索笔记"');
  process.exit(1);
}

const today = new Date().toISOString().split('T')[0];
const year = today.slice(0, 4);

if (!slug) {
  const ascii = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  slug = ascii || `${kind}-${today}`;
}

const targetDir =
  kind === 'post'
    ? path.resolve(process.cwd(), 'src/content/blog')
    : path.resolve(process.cwd(), 'src/content/projects');

const targetFile = path.join(targetDir, `${slug}.md`);

if (fs.existsSync(targetFile)) {
  console.error(`错误：文件已存在 (${targetFile})，请通过 --slug 指定其他文件名。`);
  process.exit(1);
}

const postTemplate = `---
title: "${title.replace(/"/g, '\\"')}"
description: "请在这里填写 1-2 句文章核心摘要。"
pubDate: ${today}
category: "${cat}"
tags: ["AI", "Engineering"]
readingTime: "8 分钟"
featured: false
accent: "${accent}"
coverKey: "rag-agent"
draft: false
---

## 背景与问题

在这里写下工程场景中遇到的核心问题。

## 核心方案与实现

\`\`\`python
def solve():
    pass
\`\`\`

> 经验总结：写下一句你最想留给读者（和未来的自己）的判断依据。
`;

const projectTemplate = `---
title: "${title.replace(/"/g, '\\"')}"
subtitle: "一句话描述项目定位"
description: "请在这里补充项目解决的核心痛点、技术选型与效果。"
year: "${year}"
category: "${cat}"
status: "实验中"
featured: false
accent: "${accent}"
stickyNote: "用一句便签总结这个项目的核心工程原则。"
metrics:
  - label: "核心指标"
    value: "TBD"
  - label: "架构栈"
    value: "Python / AI"
  - label: "状态"
    value: "WIP"
stack: ["Python", "TypeScript"]
visualKey: "rag-agent"
repoUrl: "https://github.com"
order: 5
---

## 项目背景

描述这个项目为什么诞生。

## 技术拆解

- 关键架构决策 1
- 关键架构决策 2
`;

fs.mkdirSync(targetDir, { recursive: true });
fs.writeFileSync(targetFile, kind === 'post' ? postTemplate : projectTemplate, 'utf8');
console.log(`已创建 ${kind === 'post' ? '文章草稿' : '项目拆解'}: ${targetFile}`);
