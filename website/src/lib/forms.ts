export interface FormEpisode {
  slug: string;
  number: number;
  title: string;
  logline: string;
  body: string;
}

const files = import.meta.glob('../../../seasons/the-forms/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function parseEpisode(filePath: string, raw: string): FormEpisode {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  const meta = match?.[1] ?? '';
  const body = (match?.[2] ?? raw).trim();
  const read = (key: string) => meta.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1]?.trim() ?? '';
  const filename = filePath.split('/').pop() ?? filePath;
  const slug = filename.replace(/^\d+-/, '').replace(/\.md$/, '');
  return {
    slug,
    number: Number(read('number') || 0),
    title: read('title'),
    logline: read('logline'),
    body,
  };
}

export function getFormEpisodes(): FormEpisode[] {
  return Object.entries(files)
    .map(([path, raw]) => parseEpisode(path, raw))
    .sort((a, b) => a.number - b.number);
}

export function getFormEpisode(slug: string): FormEpisode | undefined {
  return getFormEpisodes().find((episode) => episode.slug === slug);
}
