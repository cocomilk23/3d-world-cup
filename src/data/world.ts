import type { FeatureCollection, Geometry } from 'geojson';
import { feature } from 'topojson-client';
import countries110m from 'world-atlas/countries-110m.json';
import worldCountries from 'world-countries';
import type { CountryFeature, CountryProperties } from '../types/geography';

interface WorldCountryRecord {
  cca2: string;
  cca3: string;
  ccn3?: string;
  name: {
    common: string;
    official: string;
  };
  latlng?: [number, number];
}

const countryRows = worldCountries as WorldCountryRecord[];

export const countryByIsoA3 = new Map(countryRows.map((country) => [country.cca3, country]));

const countryByNumeric = countryRows.reduce<Map<string, WorldCountryRecord>>((map, country) => {
  if (country.ccn3) {
    map.set(country.ccn3.padStart(3, '0'), country);
  }
  return map;
}, new Map());

const countryByEnglishName = countryRows.reduce<Map<string, WorldCountryRecord>>((map, country) => {
  map.set(country.name.common.toLowerCase(), country);
  map.set(country.name.official.toLowerCase(), country);
  return map;
}, new Map());

const NAME_TO_ISO_A3: Record<string, string> = {
  'Bosnia and Herz.': 'BIH',
  'Bosnia and Herzegovina': 'BIH',
  'Cape Verde': 'CPV',
  Curacao: 'CUW',
  'Curaçao': 'CUW',
  'Czech Republic': 'CZE',
  Czechia: 'CZE',
  'Dem. Rep. Congo': 'COD',
  'Democratic Republic of the Congo': 'COD',
  England: 'GBR',
  'Ivory Coast': 'CIV',
  "Côte d'Ivoire": 'CIV',
  Scotland: 'GBR',
  'S. Korea': 'KOR',
  'South Korea': 'KOR',
  Turkey: 'TUR',
  Turkiye: 'TUR',
  Türkiye: 'TUR',
  'United States of America': 'USA',
  USA: 'USA'
};

const zhRegionNames =
  typeof Intl !== 'undefined' && 'DisplayNames' in Intl
    ? new Intl.DisplayNames(['zh-CN'], { type: 'region' })
    : null;

function toIsoN3(id: string | number | undefined): string | undefined {
  if (id === undefined || id === null) return undefined;
  return String(id).padStart(3, '0');
}

function inferCountryMeta(rawName: string, isoN3?: string): WorldCountryRecord | undefined {
  if (isoN3) {
    const numericMatch = countryByNumeric.get(isoN3);
    if (numericMatch) return numericMatch;
  }

  const directIso = NAME_TO_ISO_A3[rawName];
  if (directIso) return countryByIsoA3.get(directIso);

  return countryByEnglishName.get(rawName.toLowerCase());
}

function getChineseName(country: WorldCountryRecord | undefined, fallback: string): string {
  if (!country) return fallback;
  return zhRegionNames?.of(country.cca2) ?? country.name.common;
}

const collection = feature(
  countries110m as never,
  (countries110m as { objects: { countries: unknown } }).objects.countries as never
) as unknown as FeatureCollection<Geometry, Record<string, unknown>>;

export const countryFeatures: CountryFeature[] = collection.features.map((rawFeature) => {
  const featureId = rawFeature.id as string | number | undefined;
  const rawName = String(rawFeature.properties?.name ?? 'Unknown');
  const isoN3 = toIsoN3(featureId);
  const meta = inferCountryMeta(rawName, isoN3);
  const properties: CountryProperties = {
    name: rawName,
    isoA3: meta?.cca3 ?? NAME_TO_ISO_A3[rawName],
    isoA2: meta?.cca2,
    isoN3,
    displayName: meta?.name.common ?? rawName,
    chineseName: getChineseName(meta, rawName)
  };

  return {
    ...rawFeature,
    id: featureId,
    properties
  } as CountryFeature;
});

export function getCountryCentroidFallback(isoA3: string): [number, number] | null {
  const latlng = countryByIsoA3.get(isoA3)?.latlng;
  if (!latlng) return null;
  return latlng;
}
