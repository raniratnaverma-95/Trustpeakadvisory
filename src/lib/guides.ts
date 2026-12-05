export type Guide = {
  slug: string;
  title: string;
  description: string;
  date: string;
  body: string;
  readingTime: number;
};

// Parse a frontmatter block of simple `key: "value"` lines.
function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { meta: {}, body: raw };
  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const m = line.match(/^(\w+):\s*"?([^"]*)"?$/);
    if (m) meta[m[1]] = m[2];
  }
  return { meta, body: raw.slice(match[0].length) };
}

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

const modules = import.meta.glob('../content/guides/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function buildGuides(): Guide[] {
  const list: Guide[] = [];
  for (const [path, raw] of Object.entries(modules)) {
    const slugMatch = path.match(/\/([^/]+)\.md$/);
    if (!slugMatch) continue;
    const { meta, body } = parseFrontmatter(raw);
    list.push({
      slug: meta.slug || slugMatch[1],
      title: meta.title || slugMatch[1],
      description: meta.description || '',
      date: meta.date || '1970-01-01',
      body,
      readingTime: Math.max(1, Math.round(wordCount(body) / 200)),
    });
  }
  return list.sort((a, b) => b.date.localeCompare(a.date));
}

export const allGuides: Guide[] = buildGuides();

export function getGuide(slug: string): Guide | undefined {
  return allGuides.find((g) => g.slug === slug);
}
