import type { GroupId, TournamentTeam } from '../types/geography';

export const TOURNAMENT_GROUPS: GroupId[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];

type ParticipantSeed = Omit<TournamentTeam, 'continent' | 'officialLanguages' | 'fifaRank'>;
type TeamContext = Pick<TournamentTeam, 'continent' | 'officialLanguages' | 'fifaRank'>;

const TEAM_CONTEXT: Record<string, TeamContext> = {
  mexico: { continent: '北美洲', officialLanguages: '西班牙语', fifaRank: 14 },
  'south-korea': { continent: '亚洲', officialLanguages: '韩语', fifaRank: 25 },
  czechia: { continent: '欧洲', officialLanguages: '捷克语', fifaRank: 40 },
  'south-africa': { continent: '非洲', officialLanguages: '英语等 11 种官方语言', fifaRank: 60 },
  switzerland: { continent: '欧洲', officialLanguages: '德语、法语、意大利语、罗曼什语', fifaRank: 19 },
  canada: { continent: '北美洲', officialLanguages: '英语、法语', fifaRank: 30 },
  qatar: { continent: '亚洲', officialLanguages: '阿拉伯语', fifaRank: 56 },
  bosnia: { continent: '欧洲', officialLanguages: '波斯尼亚语、克罗地亚语、塞尔维亚语', fifaRank: 64 },
  scotland: { continent: '欧洲', officialLanguages: '英语', fifaRank: 42 },
  morocco: { continent: '非洲', officialLanguages: '阿拉伯语、阿马齐格语', fifaRank: 7 },
  brazil: { continent: '南美洲', officialLanguages: '葡萄牙语', fifaRank: 6 },
  haiti: { continent: '北美洲', officialLanguages: '法语、海地克里奥尔语', fifaRank: 83 },
  'united-states': { continent: '北美洲', officialLanguages: '英语', fifaRank: 17 },
  australia: { continent: '大洋洲', officialLanguages: '英语', fifaRank: 27 },
  turkiye: { continent: '欧洲/亚洲', officialLanguages: '土耳其语', fifaRank: 22 },
  paraguay: { continent: '南美洲', officialLanguages: '西班牙语、瓜拉尼语', fifaRank: 41 },
  germany: { continent: '欧洲', officialLanguages: '德语', fifaRank: 10 },
  'ivory-coast': { continent: '非洲', officialLanguages: '法语', fifaRank: 33 },
  ecuador: { continent: '南美洲', officialLanguages: '西班牙语', fifaRank: 23 },
  curacao: { continent: '北美洲', officialLanguages: '荷兰语、帕皮阿门托语、英语', fifaRank: 82 },
  sweden: { continent: '欧洲', officialLanguages: '瑞典语', fifaRank: 38 },
  japan: { continent: '亚洲', officialLanguages: '日语', fifaRank: 18 },
  netherlands: { continent: '欧洲', officialLanguages: '荷兰语', fifaRank: 8 },
  tunisia: { continent: '非洲', officialLanguages: '阿拉伯语', fifaRank: 45 },
  'new-zealand': { continent: '大洋洲', officialLanguages: '英语、毛利语、新西兰手语', fifaRank: 85 },
  iran: { continent: '亚洲', officialLanguages: '波斯语', fifaRank: 20 },
  belgium: { continent: '欧洲', officialLanguages: '荷兰语、法语、德语', fifaRank: 9 },
  egypt: { continent: '非洲', officialLanguages: '阿拉伯语', fifaRank: 29 },
  uruguay: { continent: '南美洲', officialLanguages: '西班牙语', fifaRank: 16 },
  'saudi-arabia': { continent: '亚洲', officialLanguages: '阿拉伯语', fifaRank: 61 },
  spain: { continent: '欧洲', officialLanguages: '西班牙语', fifaRank: 2 },
  'cape-verde': { continent: '非洲', officialLanguages: '葡萄牙语', fifaRank: 67 },
  france: { continent: '欧洲', officialLanguages: '法语', fifaRank: 3 },
  senegal: { continent: '非洲', officialLanguages: '法语', fifaRank: 15 },
  iraq: { continent: '亚洲', officialLanguages: '阿拉伯语、库尔德语', fifaRank: 57 },
  norway: { continent: '欧洲', officialLanguages: '挪威语、萨米语', fifaRank: 31 },
  argentina: { continent: '南美洲', officialLanguages: '西班牙语', fifaRank: 1 },
  algeria: { continent: '非洲', officialLanguages: '阿拉伯语、阿马齐格语', fifaRank: 28 },
  austria: { continent: '欧洲', officialLanguages: '德语', fifaRank: 24 },
  jordan: { continent: '亚洲', officialLanguages: '阿拉伯语', fifaRank: 63 },
  portugal: { continent: '欧洲', officialLanguages: '葡萄牙语', fifaRank: 5 },
  'congo-dr': { continent: '非洲', officialLanguages: '法语', fifaRank: 46 },
  uzbekistan: { continent: '亚洲', officialLanguages: '乌兹别克语', fifaRank: 50 },
  colombia: { continent: '南美洲', officialLanguages: '西班牙语', fifaRank: 13 },
  england: { continent: '欧洲', officialLanguages: '英语', fifaRank: 4 },
  croatia: { continent: '欧洲', officialLanguages: '克罗地亚语', fifaRank: 11 },
  ghana: { continent: '非洲', officialLanguages: '英语', fifaRank: 73 },
  panama: { continent: '北美洲', officialLanguages: '西班牙语', fifaRank: 34 }
};

const PARTICIPANT_SEEDS: ParticipantSeed[] = [
  { id: 'mexico', cnName: '墨西哥', enName: 'Mexico', isoA3: 'MEX', fifaCode: 'MEX', group: 'A', flagCode: 'mx' },
  { id: 'south-korea', cnName: '韩国', enName: 'South Korea', isoA3: 'KOR', fifaCode: 'KOR', group: 'A', flagCode: 'kr' },
  { id: 'czechia', cnName: '捷克', enName: 'Czechia', isoA3: 'CZE', fifaCode: 'CZE', group: 'A', flagCode: 'cz' },
  {
    id: 'south-africa',
    cnName: '南非',
    enName: 'South Africa',
    isoA3: 'ZAF',
    fifaCode: 'RSA',
    group: 'A',
    flagCode: 'za',
    seedNote: 'FIFA=RSA, ISO_A3=ZAF'
  },

  {
    id: 'switzerland',
    cnName: '瑞士',
    enName: 'Switzerland',
    isoA3: 'CHE',
    fifaCode: 'SUI',
    group: 'B',
    flagCode: 'ch',
    seedNote: 'FIFA=SUI, ISO_A3=CHE'
  },
  { id: 'canada', cnName: '加拿大', enName: 'Canada', isoA3: 'CAN', fifaCode: 'CAN', group: 'B', flagCode: 'ca' },
  { id: 'qatar', cnName: '卡塔尔', enName: 'Qatar', isoA3: 'QAT', fifaCode: 'QAT', group: 'B', flagCode: 'qa' },
  { id: 'bosnia', cnName: '波黑', enName: 'Bosnia and Herzegovina', isoA3: 'BIH', fifaCode: 'BIH', group: 'B', flagCode: 'ba' },

  {
    id: 'scotland',
    cnName: '苏格兰',
    enName: 'Scotland',
    isoA3: 'GBR',
    fifaCode: 'SCO',
    group: 'C',
    flagCode: 'gb-sct',
    mappingNote: '普通世界国家边界不拆分苏格兰，第一版先映射到 GBR。TODO: 后续接入英国地区边界。'
  },
  { id: 'morocco', cnName: '摩洛哥', enName: 'Morocco', isoA3: 'MAR', fifaCode: 'MAR', group: 'C', flagCode: 'ma' },
  { id: 'brazil', cnName: '巴西', enName: 'Brazil', isoA3: 'BRA', fifaCode: 'BRA', group: 'C', flagCode: 'br' },
  { id: 'haiti', cnName: '海地', enName: 'Haiti', isoA3: 'HTI', fifaCode: 'HAI', group: 'C', flagCode: 'ht', seedNote: 'FIFA=HAI, ISO_A3=HTI' },

  { id: 'united-states', cnName: '美国', enName: 'United States', isoA3: 'USA', fifaCode: 'USA', group: 'D', flagCode: 'us' },
  { id: 'australia', cnName: '澳大利亚', enName: 'Australia', isoA3: 'AUS', fifaCode: 'AUS', group: 'D', flagCode: 'au' },
  { id: 'turkiye', cnName: '土耳其', enName: 'Turkiye', isoA3: 'TUR', fifaCode: 'TUR', group: 'D', flagCode: 'tr' },
  { id: 'paraguay', cnName: '巴拉圭', enName: 'Paraguay', isoA3: 'PRY', fifaCode: 'PAR', group: 'D', flagCode: 'py', seedNote: 'FIFA=PAR, ISO_A3=PRY' },

  { id: 'germany', cnName: '德国', enName: 'Germany', isoA3: 'DEU', fifaCode: 'GER', group: 'E', flagCode: 'de', seedNote: 'FIFA=GER, ISO_A3=DEU' },
  { id: 'ivory-coast', cnName: '科特迪瓦', enName: 'Ivory Coast', isoA3: 'CIV', fifaCode: 'CIV', group: 'E', flagCode: 'ci' },
  { id: 'ecuador', cnName: '厄瓜多尔', enName: 'Ecuador', isoA3: 'ECU', fifaCode: 'ECU', group: 'E', flagCode: 'ec' },
  { id: 'curacao', cnName: '库拉索', enName: 'Curacao', isoA3: 'CUW', fifaCode: 'CUW', group: 'E', flagCode: 'cw' },

  { id: 'sweden', cnName: '瑞典', enName: 'Sweden', isoA3: 'SWE', fifaCode: 'SWE', group: 'F', flagCode: 'se' },
  { id: 'japan', cnName: '日本', enName: 'Japan', isoA3: 'JPN', fifaCode: 'JPN', group: 'F', flagCode: 'jp' },
  { id: 'netherlands', cnName: '荷兰', enName: 'Netherlands', isoA3: 'NLD', fifaCode: 'NED', group: 'F', flagCode: 'nl', seedNote: 'FIFA=NED, ISO_A3=NLD' },
  { id: 'tunisia', cnName: '突尼斯', enName: 'Tunisia', isoA3: 'TUN', fifaCode: 'TUN', group: 'F', flagCode: 'tn' },

  { id: 'new-zealand', cnName: '新西兰', enName: 'New Zealand', isoA3: 'NZL', fifaCode: 'NZL', group: 'G', flagCode: 'nz' },
  { id: 'iran', cnName: '伊朗', enName: 'Iran', isoA3: 'IRN', fifaCode: 'IRN', group: 'G', flagCode: 'ir' },
  { id: 'belgium', cnName: '比利时', enName: 'Belgium', isoA3: 'BEL', fifaCode: 'BEL', group: 'G', flagCode: 'be' },
  { id: 'egypt', cnName: '埃及', enName: 'Egypt', isoA3: 'EGY', fifaCode: 'EGY', group: 'G', flagCode: 'eg' },

  { id: 'uruguay', cnName: '乌拉圭', enName: 'Uruguay', isoA3: 'URY', fifaCode: 'URU', group: 'H', flagCode: 'uy', seedNote: 'FIFA=URU, ISO_A3=URY' },
  { id: 'saudi-arabia', cnName: '沙特阿拉伯', enName: 'Saudi Arabia', isoA3: 'SAU', fifaCode: 'KSA', group: 'H', flagCode: 'sa', seedNote: 'FIFA=KSA, ISO_A3=SAU' },
  { id: 'spain', cnName: '西班牙', enName: 'Spain', isoA3: 'ESP', fifaCode: 'ESP', group: 'H', flagCode: 'es' },
  { id: 'cape-verde', cnName: '佛得角', enName: 'Cape Verde', isoA3: 'CPV', fifaCode: 'CPV', group: 'H', flagCode: 'cv' },

  { id: 'france', cnName: '法国', enName: 'France', isoA3: 'FRA', fifaCode: 'FRA', group: 'I', flagCode: 'fr' },
  { id: 'senegal', cnName: '塞内加尔', enName: 'Senegal', isoA3: 'SEN', fifaCode: 'SEN', group: 'I', flagCode: 'sn' },
  { id: 'iraq', cnName: '伊拉克', enName: 'Iraq', isoA3: 'IRQ', fifaCode: 'IRQ', group: 'I', flagCode: 'iq' },
  { id: 'norway', cnName: '挪威', enName: 'Norway', isoA3: 'NOR', fifaCode: 'NOR', group: 'I', flagCode: 'no' },

  { id: 'argentina', cnName: '阿根廷', enName: 'Argentina', isoA3: 'ARG', fifaCode: 'ARG', group: 'J', flagCode: 'ar' },
  { id: 'algeria', cnName: '阿尔及利亚', enName: 'Algeria', isoA3: 'DZA', fifaCode: 'ALG', group: 'J', flagCode: 'dz', seedNote: 'FIFA=ALG, ISO_A3=DZA' },
  { id: 'austria', cnName: '奥地利', enName: 'Austria', isoA3: 'AUT', fifaCode: 'AUT', group: 'J', flagCode: 'at' },
  { id: 'jordan', cnName: '约旦', enName: 'Jordan', isoA3: 'JOR', fifaCode: 'JOR', group: 'J', flagCode: 'jo' },

  { id: 'portugal', cnName: '葡萄牙', enName: 'Portugal', isoA3: 'PRT', fifaCode: 'POR', group: 'K', flagCode: 'pt', seedNote: 'FIFA=POR, ISO_A3=PRT' },
  { id: 'congo-dr', cnName: '刚果（金）', enName: 'Congo DR', isoA3: 'COD', fifaCode: 'COD', group: 'K', flagCode: 'cd' },
  { id: 'uzbekistan', cnName: '乌兹别克斯坦', enName: 'Uzbekistan', isoA3: 'UZB', fifaCode: 'UZB', group: 'K', flagCode: 'uz' },
  { id: 'colombia', cnName: '哥伦比亚', enName: 'Colombia', isoA3: 'COL', fifaCode: 'COL', group: 'K', flagCode: 'co' },

  {
    id: 'england',
    cnName: '英格兰',
    enName: 'England',
    isoA3: 'GBR',
    fifaCode: 'ENG',
    group: 'L',
    flagCode: 'gb-eng',
    mappingNote: '普通世界国家边界不拆分英格兰，第一版先映射到 GBR。TODO: 后续接入英国地区边界。'
  },
  { id: 'croatia', cnName: '克罗地亚', enName: 'Croatia', isoA3: 'HRV', fifaCode: 'CRO', group: 'L', flagCode: 'hr', seedNote: 'FIFA=CRO, ISO_A3=HRV' },
  { id: 'ghana', cnName: '加纳', enName: 'Ghana', isoA3: 'GHA', fifaCode: 'GHA', group: 'L', flagCode: 'gh' },
  { id: 'panama', cnName: '巴拿马', enName: 'Panama', isoA3: 'PAN', fifaCode: 'PAN', group: 'L', flagCode: 'pa' }
];

export const PARTICIPANTS: TournamentTeam[] = PARTICIPANT_SEEDS.map((team) => ({
  ...team,
  ...TEAM_CONTEXT[team.id]
}));

export const PARTICIPANT_COUNT = PARTICIPANTS.length;

export const participantsByIsoA3 = PARTICIPANTS.reduce<Map<string, TournamentTeam[]>>((map, team) => {
  const list = map.get(team.isoA3) ?? [];
  list.push(team);
  map.set(team.isoA3, list);
  return map;
}, new Map());

export const participantsByGroup = TOURNAMENT_GROUPS.reduce<Record<GroupId, TournamentTeam[]>>((groups, group) => {
  groups[group] = PARTICIPANTS.filter((team) => team.group === group);
  return groups;
}, {} as Record<GroupId, TournamentTeam[]>);

export function getParticipantsForIso(isoA3?: string): TournamentTeam[] {
  if (!isoA3) return [];
  return participantsByIsoA3.get(isoA3) ?? [];
}

export function chooseParticipantForIso(isoA3: string | undefined, focusedGroup: GroupId | null): TournamentTeam | null {
  const teams = getParticipantsForIso(isoA3);
  if (teams.length === 0) return null;
  if (!focusedGroup) return teams[0];
  return teams.find((team) => team.group === focusedGroup) ?? teams[0];
}

export function flagUrl(flagCode: string): string {
  return `https://flagcdn.com/${flagCode.toLowerCase()}.svg`;
}
