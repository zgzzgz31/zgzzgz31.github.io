export interface ArticleHeading {
  depth: number;
  slug: string;
  text: string;
}

export interface ArticleSection {
  slug: string;
  title: string;
  summary: string;
  excerpt: string;
  bullets: string[];
  quotes: string[];
  codeLangs: string[];
  hasCode: boolean;
}

export interface ArticleKnowledge {
  sections: ArticleSection[];
  takeaways: string[];
  allQuotes: string[];
  codeCount: number;
}

function stripMarkdown(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, '')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_~>#]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractArticleKnowledge(
  rawBody: string,
  headings: ArticleHeading[]
): ArticleKnowledge {
  const codeBlocks = rawBody.match(/```[\s\S]*?```/g) ?? [];
  const codeCount = codeBlocks.length;

  const lines = rawBody.split(/\r?\n/);
  const targetHeadings = headings.filter((h) => h.depth === 2 || h.depth === 3);

  interface Bucket {
    heading: ArticleHeading;
    lines: string[];
    proseLines: string[];
  }

  const buckets: Bucket[] = [];
  let activeBucket: Bucket | null = null;
  let headingCursor = 0;
  let inCodeFence = false;

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inCodeFence = !inCodeFence;
      if (activeBucket) activeBucket.lines.push(line);
      continue;
    }

    if (!inCodeFence) {
      const m = line.match(/^(#{2,3})\s+(.+)$/);
      if (m) {
        const depth = m[1].length;
        const rawTitle = m[2].trim();
        const cleanTitle = stripMarkdown(rawTitle);
        const matched =
          targetHeadings
            .slice(headingCursor)
            .find((h) => h.depth === depth && (h.text === rawTitle || h.text === cleanTitle)) ??
          targetHeadings[headingCursor] ?? {
            depth,
            slug: cleanTitle.toLowerCase().replace(/\s+/g, '-'),
            text: cleanTitle,
          };

        const idx = targetHeadings.indexOf(matched, headingCursor);
        if (idx >= 0) headingCursor = idx + 1;

        activeBucket = { heading: matched, lines: [], proseLines: [] };
        buckets.push(activeBucket);
        continue;
      }
    }

    if (activeBucket) {
      activeBucket.lines.push(line);
      if (!inCodeFence) {
        activeBucket.proseLines.push(line);
      }
    }
  }

  const allQuotes: string[] = [];

  const sections: ArticleSection[] = buckets.map((b) => {
    const chunk = b.lines.join('\n');
    const codeLangs = Array.from(
      new Set(
        Array.from(chunk.matchAll(/```([a-zA-Z0-9_-]+)/g))
          .map((m) => m[1].toUpperCase())
          .filter(Boolean)
      )
    );
    const hasCode = /```/.test(chunk);

    const bullets = b.proseLines
      .filter((l) => /^\s*(?:[-*]|\d+\.)\s+/.test(l))
      .map((l) => stripMarkdown(l.replace(/^\s*(?:[-*]|\d+\.)\s+/, '')))
      .filter(Boolean)
      .slice(0, 4);

    const quotes = b.proseLines
      .filter((l) => /^\s*>\s*/.test(l))
      .map((l) => stripMarkdown(l.replace(/^\s*>\s*/, '')))
      .filter((q) => q.length > 4)
      .slice(0, 2);

    quotes.forEach((q) => {
      if (!allQuotes.includes(q)) allQuotes.push(q);
    });

    const cleanedParagraph = stripMarkdown(
      b.proseLines
        .filter((l) => !/^\s*(?:[-*]|\d+\.)\s+/.test(l) && !/^\s*\|/.test(l) && !/^\s*>/.test(l))
        .join(' ')
    );

    const fullProse = stripMarkdown(
      b.proseLines.filter((l) => !/^\s*\|[-:\s|]+\|\s*$/.test(l)).join(' ')
    );

    const sentences = cleanedParagraph
      .split(/(?<=[。！？.!?])\s*/)
      .map((s) => s.trim())
      .filter((s) => s.length > 6);

    const summary =
      sentences.slice(0, 2).join(' ') ||
      bullets[0] ||
      quotes[0] ||
      `本节围绕「${b.heading.text}」展开实践解析与取舍说明。`;

    return {
      slug: b.heading.slug,
      title: b.heading.text,
      summary: summary.slice(0, 150) + (summary.length > 150 ? '…' : ''),
      excerpt: fullProse.slice(0, 320),
      bullets,
      quotes,
      codeLangs,
      hasCode,
    };
  });

  const takeaways: string[] = [];
  for (const sec of sections) {
    if (takeaways.length >= 4) break;
    const candidate = sec.bullets[0] || sec.quotes[0] || sec.summary;
    if (candidate) {
      takeaways.push(`${sec.title}：${candidate}`);
    }
  }

  return {
    sections,
    takeaways,
    allQuotes: allQuotes.slice(0, 3),
    codeCount,
  };
}
