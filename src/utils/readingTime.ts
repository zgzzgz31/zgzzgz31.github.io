export function estimateReadingMinutes(rawBody: string | undefined): number {
  if (!rawBody) return 2;

  const codeBlocks = rawBody.match(/```[\s\S]*?```/g) ?? [];
  const codeLines = codeBlocks.reduce((acc, block) => {
    const inner = block.replace(/^```[^\n]*\n?|\n?```$/g, '');
    return acc + inner.split(/\r?\n/).filter((l) => l.trim().length > 0).length;
  }, 0);

  const prose = rawBody
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[`*_~>#|=-]/g, ' ');

  const cjkChars = (prose.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const latinWords = (prose.match(/[A-Za-z0-9_]+/g) ?? []).length;

  const minutes = cjkChars / 320 + latinWords / 200 + codeLines / 25;
  return Math.max(2, Math.round(minutes));
}

export function getPostReadingTime(rawBody: string | undefined, fallback?: string): string {
  if (rawBody && rawBody.trim().length > 0) {
    return `${estimateReadingMinutes(rawBody)} 分钟`;
  }
  return fallback || '3 分钟';
}
