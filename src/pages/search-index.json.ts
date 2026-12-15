import { getCollection } from 'astro:content';
import { siteMeta } from '@/data/site';
import { getPostReadingTime } from '@/utils/readingTime';

export async function GET() {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
  const projects = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);

  const items = [
    ...posts.map((post) => ({
      type: '文章',
      category: post.data.category,
      title: post.data.title,
      subtitle: `${post.data.category} · ${getPostReadingTime(post.body, post.data.readingTime)}`,
      description: post.data.description,
      tags: `${post.data.tags.join(' ')} ${post.data.category}`,
      url: `/blog/${post.id}/`,
    })),
    ...projects.map((proj) => ({
      type: '项目',
      category: proj.data.title,
      title: proj.data.title,
      subtitle: `${proj.data.category} · ${proj.data.status}`,
      description: proj.data.subtitle,
      tags: `${proj.data.stack.join(' ')} ${proj.data.category}`,
      url: `/projects/${proj.id}/`,
    })),
    {
      type: '页面',
      category: '实验室',
      title: '组件实验室 (/Lab)',
      subtitle: 'AI 与微交互现场',
      description: '可上手把玩的 Thinking Sphere、Prompt Box、Ghost Suggestion 与 Citation Chips',
      tags: 'lab motion ai interactive',
      url: '/lab/',
    },
    {
      type: '页面',
      category: '关于',
      title: '关于我 (About)',
      subtitle: '个人简介与经历',
      description: `${siteMeta.author}的工程背景、数字分身问答与联系方式`,
      tags: 'about contact',
      url: '/about/',
    },
    {
      type: '页面',
      category: '近况',
      title: '近况 (Now)',
      subtitle: '最近在做与在读',
      description: '当前专注的主线项目与阅读书单',
      tags: 'now status',
      url: '/now/',
    },
    {
      type: '页面',
      category: '工具箱',
      title: '工具箱 (Uses)',
      subtitle: '硬件与软件栈',
      description: '日常开发设备、终端配置与工具',
      tags: 'uses setup',
      url: '/uses/',
    },
    {
      type: '页面',
      category: '归档',
      title: '归档 (Archive)',
      subtitle: '按时间线浏览',
      description: '历年发布的技术文章与作品清单',
      tags: 'archive timeline',
      url: '/archive/',
    },
    {
      type: '页面',
      category: '友链',
      title: '友链 (Friends)',
      subtitle: '独立博客推荐',
      description: '值得订阅的创作者与朋友站点',
      tags: 'friends blogroll',
      url: '/friends/',
    },
  ];

  const activePostCategories = Array.from(new Set(posts.map((p) => p.data.category)));
  const mentions = [
    ...projects.map((p) => ({ label: p.data.title, kind: '项目', filterKey: p.data.title })),
    ...activePostCategories.map((cat) => ({ label: cat, kind: '专栏', filterKey: cat })),
    { label: '实验室', kind: '页面', filterKey: '实验室' },
  ];

  const ghosts = Array.from(
    new Set([
      'ResolveFlow',
      'VoiceGuard',
      'EvalFlywheel',
      'LangGraph',
      'Milvus',
      'LoRA',
      'Squircle',
      'Astro',
      ...posts.map((p) => p.data.title),
      ...projects.map((p) => p.data.title),
    ])
  );

  return new Response(JSON.stringify({ items, mentions, ghosts }), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
