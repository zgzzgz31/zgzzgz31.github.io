import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { siteMeta } from '@/data/site';

function escapeXml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export async function GET(context: APIContext) {
  const site = (context.site?.toString() ?? siteMeta.siteUrl).replace(/\/$/, '');
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const projects = await getCollection('projects');

  const staticPaths = [
    '/',
    '/blog/',
    '/projects/',
    '/about/',
    '/lab/',
    '/archive/',
    '/now/',
    '/uses/',
    '/friends/',
  ];

  const latestPostDate =
    posts
      .map((p) => (p.data.updatedDate ?? p.data.pubDate).valueOf())
      .sort((a, b) => b - a)[0] ?? Date.now();
  const siteLastMod = new Date(latestPostDate).toISOString().split('T')[0];

  const urls = [
    ...staticPaths.map((p) => ({
      loc: `${site}${p}`,
      lastmod: siteLastMod,
    })),
    ...posts.map((post) => ({
      loc: `${site}/blog/${post.id}/`,
      lastmod: (post.data.updatedDate ?? post.data.pubDate).toISOString().split('T')[0],
    })),
    ...projects.map((proj) => ({
      loc: `${site}/projects/${proj.id}/`,
      lastmod: siteLastMod,
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
