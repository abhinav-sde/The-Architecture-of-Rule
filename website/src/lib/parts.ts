export interface CountryRef {
  name: string;
  slug: string;
  standing?: string;
}

export interface WorldPart {
  number: number;
  slug: string;
  title: string;
  scope: string;
  countries: CountryRef[];
}

function country(name: string, standing?: string): CountryRef {
  const slug = name
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return standing ? { name, slug, standing } : { name, slug };
}

/**
 * Parts follow the UN geographic scheme for its 193 member states.
 * Iran sits with South Asia, Mexico with Central America, and Türkiye with West Asia
 * because that is where the scheme places them.
 * Four governments outside the member list are a final part, each with its status named.
 */
export const WORLD_PARTS: WorldPart[] = [
  {
    number: 2,
    slug: 'northern-america',
    title: 'Northern America',
    scope: 'Canada and the United States.',
    countries: [country('Canada'), country('United States')],
  },
  {
    number: 3,
    slug: 'central-america',
    title: 'Central America',
    scope: 'The isthmus from Mexico through Panama.',
    countries: ['Belize', 'Costa Rica', 'El Salvador', 'Guatemala', 'Honduras', 'Mexico', 'Nicaragua', 'Panama'].map((name) => country(name)),
  },
  {
    number: 4,
    slug: 'the-caribbean',
    title: 'The Caribbean',
    scope: 'The island states of the Caribbean Sea.',
    countries: [
      'Antigua and Barbuda',
      'Bahamas',
      'Barbados',
      'Cuba',
      'Dominica',
      'Dominican Republic',
      'Grenada',
      'Haiti',
      'Jamaica',
      'Saint Kitts and Nevis',
      'Saint Lucia',
      'Saint Vincent and the Grenadines',
      'Trinidad and Tobago',
    ].map((name) => country(name)),
  },
  {
    number: 5,
    slug: 'south-america',
    title: 'South America',
    scope: 'The twelve states of the South American continent.',
    countries: [
      'Argentina',
      'Bolivia',
      'Brazil',
      'Chile',
      'Colombia',
      'Ecuador',
      'Guyana',
      'Paraguay',
      'Peru',
      'Suriname',
      'Uruguay',
      'Venezuela',
    ].map((name) => country(name)),
  },
  {
    number: 6,
    slug: 'northern-europe',
    title: 'Northern Europe',
    scope: 'The Nordic states, the Baltic states, Ireland, and the United Kingdom.',
    countries: ['Denmark', 'Estonia', 'Finland', 'Iceland', 'Ireland', 'Latvia', 'Lithuania', 'Norway', 'Sweden', 'United Kingdom'].map((name) => country(name)),
  },
  {
    number: 7,
    slug: 'western-europe',
    title: 'Western Europe',
    scope: 'The Atlantic and Alpine states from France and the Low Countries to Austria and Switzerland.',
    countries: ['Austria', 'Belgium', 'France', 'Germany', 'Liechtenstein', 'Luxembourg', 'Monaco', 'Netherlands', 'Switzerland'].map((name) => country(name)),
  },
  {
    number: 8,
    slug: 'southern-europe',
    title: 'Southern Europe',
    scope: 'Iberia, Italy, Malta, Greece, and the states of the Balkans that the scheme places here.',
    countries: [
      'Albania',
      'Andorra',
      'Bosnia and Herzegovina',
      'Croatia',
      'Greece',
      'Italy',
      'Malta',
      'Montenegro',
      'North Macedonia',
      'Portugal',
      'San Marino',
      'Serbia',
      'Slovenia',
      'Spain',
    ].map((name) => country(name)),
  },
  {
    number: 9,
    slug: 'eastern-europe',
    title: 'Eastern Europe',
    scope: 'From Poland and the Danube states to Ukraine, Belarus, Moldova, and Russia.',
    countries: ['Belarus', 'Bulgaria', 'Czechia', 'Hungary', 'Moldova', 'Poland', 'Romania', 'Russia', 'Slovakia', 'Ukraine'].map((name) => country(name)),
  },
  {
    number: 10,
    slug: 'west-asia',
    title: 'West Asia',
    scope: 'The Arabian Peninsula, the Levant, Mesopotamia, Anatolia, and the Caucasus states placed here.',
    countries: [
      'Armenia',
      'Azerbaijan',
      'Bahrain',
      'Cyprus',
      'Georgia',
      'Iraq',
      'Israel',
      'Jordan',
      'Kuwait',
      'Lebanon',
      'Oman',
      'Qatar',
      'Saudi Arabia',
      'Syria',
      'Türkiye',
      'United Arab Emirates',
      'Yemen',
    ].map((name) => country(name)),
  },
  {
    number: 11,
    slug: 'central-asia',
    title: 'Central Asia',
    scope: 'The five states between the Caspian and China.',
    countries: ['Kazakhstan', 'Kyrgyzstan', 'Tajikistan', 'Turkmenistan', 'Uzbekistan'].map((name) => country(name)),
  },
  {
    number: 12,
    slug: 'south-asia',
    title: 'South Asia',
    scope: 'From Afghanistan and Pakistan through India to Sri Lanka, and Iran, which this scheme places here.',
    countries: ['Afghanistan', 'Bangladesh', 'Bhutan', 'India', 'Iran', 'Maldives', 'Nepal', 'Pakistan', 'Sri Lanka'].map((name) => country(name)),
  },
  {
    number: 13,
    slug: 'southeast-asia',
    title: 'Southeast Asia',
    scope: 'The mainland and the archipelagos from Myanmar to the Philippines and Timor-Leste.',
    countries: [
      'Brunei',
      'Cambodia',
      'Indonesia',
      'Laos',
      'Malaysia',
      'Myanmar',
      'Philippines',
      'Singapore',
      'Thailand',
      'Timor-Leste',
      'Vietnam',
    ].map((name) => country(name)),
  },
  {
    number: 14,
    slug: 'east-asia',
    title: 'East Asia',
    scope: 'China, Japan, Mongolia, and the two Korean states.',
    countries: ['China', 'Japan', 'Mongolia', 'North Korea', 'South Korea'].map((name) => country(name)),
  },
  {
    number: 15,
    slug: 'north-africa',
    title: 'North Africa',
    scope: 'The Mediterranean coast from Morocco to Egypt, and Sudan.',
    countries: ['Algeria', 'Egypt', 'Libya', 'Morocco', 'Sudan', 'Tunisia'].map((name) => country(name)),
  },
  {
    number: 16,
    slug: 'west-africa',
    title: 'West Africa',
    scope: 'The Atlantic coast and the Sahel from Mauritania and Senegal to Nigeria.',
    countries: [
      'Benin',
      'Burkina Faso',
      'Cabo Verde',
      'Cote d\'Ivoire',
      'Gambia',
      'Ghana',
      'Guinea',
      'Guinea-Bissau',
      'Liberia',
      'Mali',
      'Mauritania',
      'Niger',
      'Nigeria',
      'Senegal',
      'Sierra Leone',
      'Togo',
    ].map((name) => country(name)),
  },
  {
    number: 17,
    slug: 'central-africa',
    title: 'Central Africa',
    scope: 'The Congo basin and the states from Chad to Angola.',
    countries: [
      'Angola',
      'Cameroon',
      'Central African Republic',
      'Chad',
      'Congo',
      'Democratic Republic of the Congo',
      'Equatorial Guinea',
      'Gabon',
      'Sao Tome and Principe',
    ].map((name) => country(name)),
  },
  {
    number: 18,
    slug: 'east-africa',
    title: 'East Africa',
    scope: 'The Horn, the Great Lakes, the Swahili coast, and the Indian Ocean islands placed here.',
    countries: [
      'Burundi',
      'Comoros',
      'Djibouti',
      'Eritrea',
      'Ethiopia',
      'Kenya',
      'Madagascar',
      'Malawi',
      'Mauritius',
      'Mozambique',
      'Rwanda',
      'Seychelles',
      'Somalia',
      'South Sudan',
      'Tanzania',
      'Uganda',
      'Zambia',
      'Zimbabwe',
    ].map((name) => country(name)),
  },
  {
    number: 19,
    slug: 'southern-africa',
    title: 'Southern Africa',
    scope: 'The five states at the southern end of the continent.',
    countries: ['Botswana', 'Eswatini', 'Lesotho', 'Namibia', 'South Africa'].map((name) => country(name)),
  },
  {
    number: 20,
    slug: 'the-pacific',
    title: 'The Pacific',
    scope: 'Australia, New Zealand, and the Pacific island states.',
    countries: [
      'Australia',
      'Fiji',
      'Kiribati',
      'Marshall Islands',
      'Micronesia',
      'Nauru',
      'New Zealand',
      'Palau',
      'Papua New Guinea',
      'Samoa',
      'Solomon Islands',
      'Tonga',
      'Tuvalu',
      'Vanuatu',
    ].map((name) => country(name)),
  },
  {
    number: 21,
    slug: 'outside-the-member-list',
    title: 'Outside the member list',
    scope: 'Governments people ask about that are not among the 193 member states. Each episode names the dispute.',
    countries: [
      country('Taiwan', 'Not a UN member. Governed from Taipei.'),
      country('Kosovo', 'Declared independence in 2008. Recognition is divided, and it is not a UN member.'),
      country('Palestine', 'A UN non-member observer state.'),
      country('Holy See', 'A UN non-member observer state.'),
    ],
  },
];

export function memberCount(): number {
  return WORLD_PARTS.filter((part) => part.slug !== 'outside-the-member-list').reduce((sum, part) => sum + part.countries.length, 0);
}

export function getPart(slug: string): WorldPart | undefined {
  return WORLD_PARTS.find((part) => part.slug === slug);
}

export function getCountry(partSlug: string, countrySlug: string): { part: WorldPart; country: CountryRef } | undefined {
  const part = getPart(partSlug);
  const found = part?.countries.find((item) => item.slug === countrySlug);
  if (!part || !found) return undefined;
  return { part, country: found };
}
