import { WORLD_PARTS, type CountryRef, type WorldPart } from './parts';
import { countryDossier } from './markdown';

export interface CountryEpisode {
  part: WorldPart;
  country: CountryRef;
  title: string;
  logline: string;
  body: string;
  written: boolean;
}

const files = import.meta.glob(
  '../../../seasons/{northern-america,central-america,the-caribbean,south-america,northern-europe,western-europe,southern-europe,eastern-europe,north-africa,west-africa,central-africa,east-africa,southern-africa,west-asia,central-asia,south-asia,southeast-asia,east-asia,the-pacific,outside-the-member-list}/*.md',
  {
    query: '?raw',
    import: 'default',
    eager: true,
  },
) as Record<string, string>;

function parseCountryFile(raw: string): { title: string; logline: string; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  const meta = match?.[1] ?? '';
  const body = (match?.[2] ?? raw).trim();
  const read = (key: string) => meta.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1]?.trim() ?? '';
  return {
    title: read('title'),
    logline: read('logline'),
    body,
  };
}

function fileKey(partSlug: string, countrySlug: string): string | undefined {
  return Object.keys(files).find((path) => {
    const normalized = path.replace(/\\/g, '/');
    return normalized.includes(`/${partSlug}/`) && normalized.endsWith(`/${countrySlug}.md`);
  });
}

export function getCountryEpisode(partSlug: string, countrySlug: string): CountryEpisode | undefined {
  const placed = WORLD_PARTS.find((part) => part.slug === partSlug)?.countries.find((c) => c.slug === countrySlug);
  const part = WORLD_PARTS.find((item) => item.slug === partSlug);
  if (!part || !placed) return undefined;

  const key = fileKey(partSlug, countrySlug);
  if (key) {
    const parsed = parseCountryFile(files[key]);
    return {
      part,
      country: placed,
      title: parsed.title || placed.name,
      logline: parsed.logline || `${placed.name} is covered in ${part.title}.`,
      body: parsed.body,
      written: true,
    };
  }

  return {
    part,
    country: placed,
    title: placed.name,
    logline: `${placed.name} is covered in ${part.title}.`,
    body: countryDossier(placed.name, part.title, placed.standing),
    written: false,
  };
}

export const AMERICAS_PARTS = ['northern-america', 'central-america', 'the-caribbean', 'south-america'] as const;
export const EUROPE_PARTS = ['northern-europe', 'western-europe', 'southern-europe', 'eastern-europe'] as const;
export const AFRICA_PARTS = [
  'north-africa',
  'west-africa',
  'central-africa',
  'east-africa',
  'southern-africa',
] as const;
export const ASIA_PARTS = [
  'west-asia',
  'central-asia',
  'south-asia',
  'southeast-asia',
  'east-asia',
] as const;
export const PACIFIC_PARTS = ['the-pacific'] as const;
export const OUTSIDE_PARTS = ['outside-the-member-list'] as const;

export function isAmericasPart(slug: string): boolean {
  return (AMERICAS_PARTS as readonly string[]).includes(slug);
}

export function isEuropePart(slug: string): boolean {
  return (EUROPE_PARTS as readonly string[]).includes(slug);
}

export function isAfricaPart(slug: string): boolean {
  return (AFRICA_PARTS as readonly string[]).includes(slug);
}

export function isAsiaPart(slug: string): boolean {
  return (ASIA_PARTS as readonly string[]).includes(slug);
}

export function isPacificPart(slug: string): boolean {
  return (PACIFIC_PARTS as readonly string[]).includes(slug);
}

export function isOutsidePart(slug: string): boolean {
  return (OUTSIDE_PARTS as readonly string[]).includes(slug);
}
