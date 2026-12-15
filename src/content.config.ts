import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['前端工程', 'AI 应用', '系统架构', '设计思考']),
    tags: z.array(z.string()),
    readingTime: z.string().optional(),
    featured: z.boolean().default(false),
    accent: z.enum(['purple', 'orange', 'blue', 'yellow']).default('purple'),
    coverKey: z.string(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    description: z.string(),
    year: z.string(),
    category: z.enum(['开源工具', 'Web 应用', 'AI 实验', '设计系统']),
    status: z.enum(['已上线', '持续维护', '开源', '实验中']),
    featured: z.boolean().default(false),
    accent: z.enum(['orange', 'purple', 'blue', 'yellow']).default('orange'),
    stickyNote: z.string().optional(),
    metrics: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
      })
    ),
    stack: z.array(z.string()),
    visualKey: z.string(),
    demoUrl: z.string().optional(),
    repoUrl: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = { blog, projects };
