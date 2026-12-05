export interface SeriesEpisode {
  seasonSlug: string;
  seasonTitle: string;
  seasonOrder: number;
  slug: string;
  number: number;
  title: string;
  logline: string;
  body: string;
}

export interface SeriesSeason {
  slug: string;
  title: string;
  order: number;
  dek: string;
  episodes: SeriesEpisode[];
}

const SEASON_META: Record<string, { title: string; order: number; dek: string }> = {
  intro: {
    title: 'The intro',
    order: 1,
    dek: 'Five episodes that map the kinds of government the world uses now, before the series goes back in time.',
  },
  origins: {
    title: 'Origins of the idea',
    order: 2,
    dek: 'From bands and villages to cities, law, empire, and the modern state — how the idea of government took shape.',
  },
  'the-forms': {
    title: 'The forms',
    order: 3,
    dek: 'The current forms of government in detail: parliamentary, presidential, semi-presidential, monarchy, federation, parties, and the rest.',
  },
};

const files = import.meta.glob('../../../seasons/{intro,origins,the-forms}/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function parseEpisode(filePath: string, raw: string): SeriesEpisode {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  const meta = match?.[1] ?? '';
  const body = (match?.[2] ?? raw).trim();
  const read = (key: string) => meta.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1]?.trim() ?? '';
  const parts = filePath.replace(/\\/g, '/').split('/');
  const seasonSlug = parts[parts.length - 2];
  const filename = parts[parts.length - 1] ?? filePath;
  const season = SEASON_META[seasonSlug];
  return {
    seasonSlug,
    seasonTitle: season?.title ?? seasonSlug,
    seasonOrder: season?.order ?? 99,
    slug: filename.replace(/^\d+-/, '').replace(/\.md$/, ''),
    number: Number(read('number') || 0),
    title: read('title'),
    logline: read('logline'),
    body,
  };
}

export function getSeriesSeasons(): SeriesSeason[] {
  const bySeason = new Map<string, SeriesEpisode[]>();
  for (const [path, raw] of Object.entries(files)) {
    const episode = parseEpisode(path, raw);
    const list = bySeason.get(episode.seasonSlug) ?? [];
    list.push(episode);
    bySeason.set(episode.seasonSlug, list);
  }
  return Object.entries(SEASON_META)
    .map(([slug, meta]) => ({
      slug,
      title: meta.title,
      order: meta.order,
      dek: meta.dek,
      episodes: (bySeason.get(slug) ?? []).sort((a, b) => a.number - b.number),
    }))
    .sort((a, b) => a.order - b.order);
}

export function getSeriesSeason(slug: string): SeriesSeason | undefined {
  return getSeriesSeasons().find((season) => season.slug === slug);
}

export function getSeriesEpisode(seasonSlug: string, slug: string): SeriesEpisode | undefined {
  return getSeriesSeason(seasonSlug)?.episodes.find((episode) => episode.slug === slug);
}

export function getAllSeriesEpisodes(): SeriesEpisode[] {
  return getSeriesSeasons().flatMap((season) => season.episodes);
}

/** @deprecated Use getSeriesSeason('the-forms') */
export function getFormEpisodes() {
  return getSeriesSeason('the-forms')?.episodes ?? [];
}

/** @deprecated Use getSeriesEpisode */
export function getFormEpisode(slug: string) {
  return getSeriesEpisode('the-forms', slug);
}
