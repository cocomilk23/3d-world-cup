import type { Feature, Geometry } from 'geojson';

export type GroupId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' | 'K' | 'L';

export interface TournamentTeam {
  id: string;
  cnName: string;
  enName: string;
  isoA3: string;
  fifaCode: string;
  group: GroupId;
  flagCode: string;
  continent: string;
  officialLanguages: string;
  fifaRank: number;
  seedNote?: string;
  mappingNote?: string;
}

export interface CountryProperties {
  name: string;
  isoA3?: string;
  isoN3?: string;
  isoA2?: string;
  displayName: string;
  chineseName: string;
}

export type CountryFeature = Feature<Geometry, CountryProperties> & {
  id?: string | number;
};

export interface SelectedCountry {
  feature: CountryFeature;
  team: TournamentTeam;
  relatedTeams: TournamentTeam[];
}

export interface RingMarker {
  lat: number;
  lng: number;
  teamId: string;
}
