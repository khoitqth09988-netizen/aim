export type CoverBlock = {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
};

export type MapId =
  | 'sector07'
  | 'neon_shibuya'
  | 'solar_foundry'
  | 'cryo_glacier'
  | 'desert_outpost'
  | 'orbital_station'
  | 'crimson_citadel'
  | 'emerald_jungle'
  | 'cargo_dock'
  | 'zenith_temple'
  | 'quantum_grid'
  | 'noel_village';

export type FloorPattern =
  | 'industrial_steel'
  | 'wet_asphalt'
  | 'glacial_ice'
  | 'desert_sandstone'
  | 'hull_titanium'
  | 'volcanic_obsidian'
  | 'mossy_stone'
  | 'royal_marble'
  | 'quantum_carbon'
  | 'snow_village';

export type CoverStyle = 'bunker' | 'crate' | 'crystal' | 'marble' | 'holo';
export type LiquidKind = 'none' | 'lava' | 'water' | 'puddle';

export type LandmarkKind =
  | 'reactor'
  | 'neon_spire'
  | 'lava_crucible'
  | 'ice_obelisk'
  | 'radar_dish'
  | 'warp_core'
  | 'obsidian_altar'
  | 'bio_tree'
  | 'crane_rig'
  | 'zen_pagoda'
  | 'quantum_cube'
  | 'noel_tree';

/**
 * Distinct per-map gameplay mechanic. Every map owns a unique mechanic so each
 * battlefield plays with its own rules — hazards, buffs, environmental effects
 * and tactical gimmicks. See MECHANIC_META for human-readable labels.
 */
export type MapMechanic =
  | 'power_core' // sector07 — central reactor charges & discharges a damage/fire-rate buff
  | 'neon_fog' // neon_shibuya — periodic neon fog that blinds long-range vision
  | 'lava_eruption' // solar_foundry — molten channels periodically erupt into hazard zones
  | 'frostbite' // cryo_glacier — slippery ice + frostbite slow zones
  | 'sandstorm' // desert_outpost — periodic sandstorm blinds & slows
  | 'low_gravity' // orbital_station — reduced gravity, floaty arcs
  | 'lava_moat' // crimson_citadel — magma moat hazard + brazier explosives
  | 'recon_glow' // emerald_jungle — bio-crystals periodically reveal nearby enemies
  | 'crane_lift' // cargo_dock — swinging crane gantry + elevated vantage
  | 'bell_blessing' // zenith_temple — ringing bells grant heal/score in sanctuary zone
  | 'overdrive' // quantum_grid — boost pads grant speed bursts
  | 'snow_blizzard'; // noel_village — blizzard visibility + gift powerup drops

export type MechanicZoneKind =
  | 'buff' // grants a positive effect while standing inside
  | 'hazard' // damages the player while standing inside
  | 'slow' // applies a movement slow while standing inside
  | 'overdrive' // grants a speed burst while standing inside
  | 'sanctuary'; // grants heal/score while standing inside

export type MechanicZone = {
  x: number;
  z: number;
  r: number;
  kind: MechanicZoneKind;
};

export type MechanicMeta = {
  id: MapMechanic;
  label: string;
  shortLabel: string;
  description: string;
};

/** Human-readable metadata for every distinct map mechanic. */
export const MECHANIC_META: Record<MapMechanic, MechanicMeta> = {
  power_core: {
    id: 'power_core',
    label: 'LÕI NĂNG LƯỢNG HÚT HỒI',
    shortLabel: 'POWER CORE',
    description:
      'Lõi phản ứng giữa sân periodically tích điện. Đứng trong vành đai khi lõi phóng điện để nhận bội tăng sát thương & tốc độ xả đạn trong vài giây.',
  },
  neon_fog: {
    id: 'neon_fog',
    label: 'SƯỜN MÙ NEON',
    shortLabel: 'NEON FOG',
    description:
      'Tầng sương neon periodically dày đặc, che mờ tầm nhìn xa. Bots chỉ hoạt động hiệu quả ở cự ly gần trong làn sương.',
  },
  lava_eruption: {
    id: 'lava_eruption',
    label: 'PHUN dung nham',
    shortLabel: 'LAVA ERUPTION',
    description:
      'Kênh dung nham periodically phun trào. Đứng trong vùng phun lửa chịu sát thương berterusan — hãy dùng cầu thép để di chuyển.',
  },
  frostbite: {
    id: 'frostbite',
    label: 'MUỐN BĂNG GIÁ',
    shortLabel: 'FROSTBITE',
    description:
      'Sàn băng trơn trượt làm bạn khó dừng bước. Các vùng băng giá periodically tràn lên, làm chậm và hút nhiệt.',
  },
  sandstorm: {
    id: 'sandstorm',
    label: 'MUA BỘT CÁT',
    shortLabel: 'SANDSTORM',
    description:
      'Bão cát periodically cuộn tới, che mờ tầm nhìn và làm chậm mọi chuyển động. Nấp sau tường HESCO để trú bão.',
  },
  low_gravity: {
    id: 'low_gravity',
    label: 'TRĂNG THÁI TRỌNG LỰC',
    shortLabel: 'LOW G-FORCE',
    description:
      'Trạm vũ trụ có trọng lực thấp: nhảy cao hơn, rơi chậm hơn — tận dụng quỹ đạo đạn để chiếm lợi thế cao độ.',
  },
  lava_moat: {
    id: 'lava_moat',
    label: 'RƯỢU LỬA MOAT',
    shortLabel: 'LAVA MOAT',
    description:
      'Vực magma quanh bàn thờ gây sát thương khi áp sát. Nhắm bắn các chậu lửa để gây nổ AOE làm tiêu hao địch.',
  },
  recon_glow: {
    id: 'recon_glow',
    label: 'TINH THỂ TINH TẠO',
    shortLabel: 'RECON GLOW',
    description:
      'Tinh thể sinh học periodically phát quang, soi sáng toàn bộ mục tiêu địch trong phạm vi — cơ hội phục kích hoàn hảo.',
  },
  crane_lift: {
    id: 'crane_lift',
    label: 'CẨU ĐÓNG QUAY',
    shortLabel: 'CRANE LIFT',
    description:
      'Cẩu container khổng lồ swing qua lại tạo lá chắn di động. Tận dụng cao độ trên cầu để áp đảo góc bắn.',
  },
  bell_blessing: {
    id: 'bell_blessing',
    label: 'CHUÔNG PHÚC LỌC',
    shortLabel: 'BELL BLESSING',
    description:
      'Chuông temple periodically rung lên. Đứng trong khuôn viên khi chuông reo để hồi máu & cộng điểm thử thách.',
  },
  overdrive: {
    id: 'overdrive',
    label: 'TẤN TỐC OVERDRIVE',
    shortLabel: 'OVERDRIVE',
    description:
      'Tấm boost Overdrive periodically kích hoạt. Đạp lên để nhận tốc độ di chuyển cực cao — kiểm soát sân đấu nhanh chóng.',
  },
  snow_blizzard: {
    id: 'snow_blizzard',
    label: 'BƠI TƯỞNG GIÁNG SINH',
    shortLabel: 'SNOW BLIZZARD',
    description:
      'Blizzard Giáng Sinh periodically cuốn tới, che mờ tầm nhìn. Hộp quà periodically xuất hiện — mở để nhận bội tăng sát thương & hồi máu.',
  },
};

export type ArenaMapSpec = {
  id: MapId;
  index: number;
  isNew: boolean;
  code: string;
  name: string;
  combatTag: string;
  description: string;
  halfSize: number;
  floorPattern: FloorPattern;
  coverStyle: CoverStyle;
  liquidKind: LiquidKind;
  landmark: LandmarkKind;
  mechanic: MapMechanic;
  mechanicZones: readonly MechanicZone[];
  skyTop: string;
  skyHorizon: string;
  fogColor: string;
  fogDensity: number;
  hemiSky: string;
  hemiGround: string;
  sunColor: string;
  sunIntensity: number;
  sunPos: readonly [number, number, number];
  starIntensity: number;
  auroraIntensity: number;
  cloudIntensity: number;
  cloudColor: string;
  floorBase: string;
  wallBase: string;
  coverBase: string;
  accentColor: string;
  secondaryAccent: string;
  particleColor: string;
  coverBlocks: readonly CoverBlock[];
  playerSpawn: readonly [number, number];
  botSpawns: readonly (readonly [number, number])[];
  respawnSpots: readonly (readonly [number, number])[];
};

export const MAP_ORDER: readonly MapId[] = [
  'sector07',
  'neon_shibuya',
  'solar_foundry',
  'cryo_glacier',
  'desert_outpost',
  'orbital_station',
  'crimson_citadel',
  'emerald_jungle',
  'cargo_dock',
  'zenith_temple',
  'quantum_grid',
  'noel_village',
];

export function isMapId(value: unknown): value is MapId {
  return typeof value === 'string' && (MAP_ORDER as readonly string[]).includes(value);
}

export const ARENA_MAPS: Record<MapId, ArenaMapSpec> = {
  sector07: {
    id: 'sector07',
    index: 1,
    isNew: false,
    code: 'SECTOR-07',
    name: 'LÕI HẠT NHÂN SECTOR 07',
    combatTag: 'CĂN CỨ QUÂN SỰ · CÂN BẰNG',
    description:
      'Khu thử nghiệm lò phản ứng ngầm với sàn thép dập nổi, rãnh dẫn năng lượng dưới lưới thép, cửa hầm thủy lực và lô cốt bọc giáp nghiêng.',
    halfSize: 27,
    floorPattern: 'industrial_steel',
    coverStyle: 'bunker',
    liquidKind: 'none',
    landmark: 'reactor',
    mechanic: 'power_core',
    mechanicZones: [{ x: 0, z: 0, r: 4.2, kind: 'buff' }],
    skyTop: '#061117',
    skyHorizon: '#1f4447',
    fogColor: '#122629',
    fogDensity: 0.0075,
    hemiSky: '#ccf9ec',
    hemiGround: '#1d2b2f',
    sunColor: '#e8fff5',
    sunIntensity: 3.2,
    sunPos: [-18, 38, 16],
    starIntensity: 0.85,
    auroraIntensity: 0.3,
    cloudIntensity: 0.25,
    cloudColor: '#3a6b6e',
    floorBase: '#3c4a49',
    wallBase: '#2c3b3b',
    coverBase: '#263436',
    accentColor: '#69f7c6',
    secondaryAccent: '#f5ad56',
    particleColor: '#69f7c6',
    coverBlocks: [
      { x: -9, z: -8, w: 5, d: 3, h: 2.5 },
      { x: 9, z: -10, w: 5, d: 3, h: 2.5 },
      { x: -15, z: -1, w: 3, d: 5, h: 2.8 },
      { x: 15, z: 1, w: 3, d: 5, h: 2.8 },
      { x: -7, z: 7, w: 4, d: 2.8, h: 1.45 },
      { x: 8, z: 8, w: 4, d: 2.8, h: 1.45 },
      { x: 0, z: -15, w: 5, d: 3, h: 2.0 },
      { x: 0, z: 17.5, w: 4.8, d: 2.4, h: 1.4 },
    ],
    playerSpawn: [0, 22.5],
    botSpawns: [
      [-11, -18],
      [0, -21],
      [11, -17],
      [-19, -12],
      [19, -5],
      [-19, 8],
      [20, 10],
      [-21, -21],
    ],
    respawnSpots: [
      [-20, -20],
      [20, -19],
      [-20, 10],
      [20, 10],
      [0, -22],
      [-12, -21],
      [12, -21],
      [-19, -4],
    ],
  },

  neon_shibuya: {
    id: 'neon_shibuya',
    index: 2,
    isNew: true,
    code: 'NEO-TOKYO',
    name: 'PHỐ ĐÊM NEO-TOKYO',
    combatTag: 'ĐÔ THỊ MƯA ĐÊM · CẬN CHIẾN',
    description:
      'Ngã tư nhựa đường ướt mưa phản chiếu biển hiệu chữ Nhật Neon, vạch sang đường trắng, máy bán hàng tự động, cột điện cáp treo và đèn đường.',
    halfSize: 25,
    floorPattern: 'wet_asphalt',
    coverStyle: 'crate',
    liquidKind: 'puddle',
    landmark: 'neon_spire',
    mechanic: 'neon_fog',
    mechanicZones: [],
    skyTop: '#090517',
    skyHorizon: '#3d1852',
    fogColor: '#1d0f2e',
    fogDensity: 0.008,
    hemiSky: '#f7c8ff',
    hemiGround: '#1b142b',
    sunColor: '#ffe0ff',
    sunIntensity: 2.95,
    sunPos: [20, 34, -14],
    starIntensity: 0.75,
    auroraIntensity: 0.55,
    cloudIntensity: 0.45,
    cloudColor: '#692a7d',
    floorBase: '#2d2b38',
    wallBase: '#252136',
    coverBase: '#302742',
    accentColor: '#ff5ef7',
    secondaryAccent: '#3cf2ff',
    particleColor: '#7beeff',
    coverBlocks: [
      { x: -7.5, z: -6, w: 3.6, d: 4.6, h: 3.1 },
      { x: 7.5, z: -6, w: 3.6, d: 4.6, h: 3.1 },
      { x: -15, z: -13, w: 4.2, d: 2.8, h: 2.4 },
      { x: 15, z: -13, w: 4.2, d: 2.8, h: 2.4 },
      { x: -14.5, z: 5, w: 3.2, d: 4.8, h: 2.7 },
      { x: 14.5, z: 5, w: 3.2, d: 4.8, h: 2.7 },
      { x: -5.5, z: 9.5, w: 3.8, d: 2.2, h: 1.4 },
      { x: 5.5, z: 9.5, w: 3.8, d: 2.2, h: 1.4 },
      { x: 0, z: -15.5, w: 5.2, d: 2.6, h: 1.8 },
    ],
    playerSpawn: [0, 21],
    botSpawns: [
      [-10, -19],
      [0, -21],
      [10, -19],
      [-19, -6],
      [19, -6],
      [-19, 13],
      [19, 13],
      [0, -10.5],
    ],
    respawnSpots: [
      [-19, -19],
      [19, -19],
      [-20, 0],
      [20, 0],
      [0, -21.5],
      [-10, -20],
      [10, -20],
      [0, -10.5],
    ],
  },

  solar_foundry: {
    id: 'solar_foundry',
    index: 3,
    isNew: true,
    code: 'SOLAR-FDY',
    name: 'LÒ ĐÚC NHIỆT HẠCH',
    combatTag: 'NHÀ MÁY GANG THÉP · HẠNG NẶNG',
    description:
      'Xưởng đúc kim loại nóng chảy với kênh dung nham sôi rực dưới sàn, gầu rót thép khổng lồ treo trên cầu trục, đường ống hơi áp lực và ống khói lửa.',
    halfSize: 28,
    floorPattern: 'industrial_steel',
    coverStyle: 'bunker',
    liquidKind: 'lava',
    landmark: 'lava_crucible',
    mechanic: 'lava_eruption',
    mechanicZones: [
      { x: -14.2, z: 0, r: 1.7, kind: 'hazard' },
      { x: 14.2, z: 0, r: 1.7, kind: 'hazard' },
    ],
    skyTop: '#1c0d10',
    skyHorizon: '#7d3918',
    fogColor: '#361b11',
    fogDensity: 0.0075,
    hemiSky: '#ffdcba',
    hemiGround: '#331d14',
    sunColor: '#ffc885',
    sunIntensity: 3.55,
    sunPos: [-24, 32, -18],
    starIntensity: 0.15,
    auroraIntensity: 0.15,
    cloudIntensity: 0.55,
    cloudColor: '#8c4420',
    floorBase: '#453833',
    wallBase: '#382c28',
    coverBase: '#302522',
    accentColor: '#ff9638',
    secondaryAccent: '#5ce6ff',
    particleColor: '#ffaa44',
    coverBlocks: [
      { x: -10, z: 0, w: 3.6, d: 3.6, h: 4.2 },
      { x: 10, z: 0, w: 3.6, d: 3.6, h: 4.2 },
      { x: -10, z: -12, w: 5.2, d: 2.8, h: 2.4 },
      { x: 10, z: -12, w: 5.2, d: 2.8, h: 2.4 },
      { x: -18, z: -4, w: 2.8, d: 5.5, h: 2.6 },
      { x: 18, z: -4, w: 2.8, d: 5.5, h: 2.6 },
      { x: -8, z: 11, w: 4.5, d: 2.4, h: 1.45 },
      { x: 8, z: 11, w: 4.5, d: 2.4, h: 1.45 },
      { x: 0, z: 16.5, w: 5.0, d: 2.2, h: 1.4 },
    ],
    playerSpawn: [0, 23.5],
    botSpawns: [
      [-14, -20],
      [0, -21],
      [14, -20],
      [-22, -12],
      [22, -12],
      [-22, 8],
      [22, 8],
      [0, -14],
    ],
    respawnSpots: [
      [-22, -21],
      [22, -21],
      [0, -23],
      [-15, -19],
      [15, -19],
      [-22, 5],
      [22, 5],
      [0, -14],
    ],
  },

  cryo_glacier: {
    id: 'cryo_glacier',
    index: 4,
    isNew: true,
    code: 'CRYO-ARC',
    name: 'TRẠM BĂNG BẮC CỰC',
    combatTag: 'CÁNH ĐỒNG BĂNG · BẮN TỈA RÕ NÉT',
    description:
      'Trạm khảo sát địa cực giữa dãy núi tuyết hùng vĩ, mặt băng nứt phản chiếu ánh sáng, mô-đun trạm nghiên cứu cách nhiệt và cực quang phương Bắc.',
    halfSize: 30,
    floorPattern: 'glacial_ice',
    coverStyle: 'crystal',
    liquidKind: 'none',
    landmark: 'ice_obelisk',
    mechanic: 'frostbite',
    mechanicZones: [
      { x: -6.5, z: -6.5, r: 3.8, kind: 'slow' },
      { x: 6.5, z: 6.5, r: 3.8, kind: 'slow' },
    ],
    skyTop: '#07192e',
    skyHorizon: '#35749c',
    fogColor: '#1f4763',
    fogDensity: 0.006,
    hemiSky: '#eefaff',
    hemiGround: '#324d66',
    sunColor: '#f5fcff',
    sunIntensity: 3.45,
    sunPos: [22, 40, 18],
    starIntensity: 0.8,
    auroraIntensity: 1.0,
    cloudIntensity: 0.3,
    cloudColor: '#75b8d9',
    floorBase: '#7896b0',
    wallBase: '#49627a',
    coverBase: '#3b556e',
    accentColor: '#56e2ff',
    secondaryAccent: '#ff8b3d',
    particleColor: '#ffffff',
    coverBlocks: [
      { x: -12, z: -9, w: 4.2, d: 3.4, h: 3.2 },
      { x: 12, z: -9, w: 4.2, d: 3.4, h: 3.2 },
      { x: -19, z: 2, w: 3.4, d: 5.2, h: 2.8 },
      { x: 19, z: 2, w: 3.4, d: 5.2, h: 2.8 },
      { x: 0, z: -17, w: 6.0, d: 2.8, h: 2.2 },
      { x: -9, z: 9, w: 4.4, d: 2.6, h: 1.45 },
      { x: 9, z: 9, w: 4.4, d: 2.6, h: 1.45 },
      { x: 0, z: 19, w: 5.2, d: 2.4, h: 1.4 },
    ],
    playerSpawn: [0, 25.5],
    botSpawns: [
      [-14, -23],
      [0, -24],
      [14, -23],
      [-23, -14],
      [23, -14],
      [-24, 11],
      [24, 11],
      [0, -11],
    ],
    respawnSpots: [
      [-24, -23],
      [24, -23],
      [0, -25],
      [-15, -22],
      [15, -22],
      [-24, 8],
      [24, 8],
      [-18, -5],
    ],
  },

  desert_outpost: {
    id: 'desert_outpost',
    index: 5,
    isNew: true,
    code: 'HELIOS-04',
    name: 'PHÁO ĐÀI SA MẠC HELIOS',
    combatTag: 'CĂN CỨ SA MẠC · NẮNG BAN NGÀY',
    description:
      'Căn cứ quân sự giữa thung lũng sa mạc nắng rực với tường rọ đá HESCO, bao cát chiến hào, tháp canh góc, chảo radar xoay, cây cọ và bãi đáp trực thăng.',
    halfSize: 29,
    floorPattern: 'desert_sandstone',
    coverStyle: 'bunker',
    liquidKind: 'none',
    landmark: 'radar_dish',
    mechanic: 'sandstorm',
    mechanicZones: [],
    skyTop: '#1c588c',
    skyHorizon: '#ebb27c',
    fogColor: '#9e7a58',
    fogDensity: 0.0052,
    hemiSky: '#fff4dc',
    hemiGround: '#6b5038',
    sunColor: '#fff3d6',
    sunIntensity: 3.75,
    sunPos: [-28, 44, 12],
    starIntensity: 0.0,
    auroraIntensity: 0.0,
    cloudIntensity: 0.35,
    cloudColor: '#fff2de',
    floorBase: '#ab8d6a',
    wallBase: '#7d6348',
    coverBase: '#6e573e',
    accentColor: '#ffbe47',
    secondaryAccent: '#38e4c8',
    particleColor: '#ffe5b0',
    coverBlocks: [
      { x: -11, z: -11, w: 5.4, d: 3.2, h: 2.6 },
      { x: 11, z: -11, w: 5.4, d: 3.2, h: 2.6 },
      { x: -17, z: 0, w: 3.2, d: 6.0, h: 3.0 },
      { x: 17, z: 0, w: 3.2, d: 6.0, h: 3.0 },
      { x: -6, z: -2, w: 3.2, d: 2.4, h: 1.45 },
      { x: 6, z: 4, w: 3.2, d: 2.4, h: 1.45 },
      { x: -10, z: 12, w: 4.8, d: 2.6, h: 2.2 },
      { x: 10, z: 12, w: 4.8, d: 2.6, h: 2.2 },
      { x: 0, z: 18.5, w: 4.6, d: 2.2, h: 1.4 },
    ],
    playerSpawn: [0, 24.5],
    botSpawns: [
      [-14, -22],
      [0, -23],
      [14, -22],
      [-23, -12],
      [23, -12],
      [-23, 10],
      [23, 10],
      [0, -16],
    ],
    respawnSpots: [
      [-23, -22],
      [23, -22],
      [0, -24],
      [-15, -20],
      [15, -20],
      [-23, 8],
      [23, 8],
      [0, -16],
    ],
  },

  orbital_station: {
    id: 'orbital_station',
    index: 6,
    isNew: true,
    code: 'ASTRA-09',
    name: 'TRẠM QUỸ ĐẠO ASTRA-9',
    combatTag: 'KHOANG TÀU VŨ TRỤ · SCI-FI',
    description:
      'Khoang đổ bộ hợp kim Titan trắng chuẩn hàng không vũ trụ, cửa kính năng lượng toàn cảnh nhìn ra hành tinh khí khổng lồ có vành đai băng và cánh pin Mặt Trời.',
    halfSize: 28,
    floorPattern: 'hull_titanium',
    coverStyle: 'holo',
    liquidKind: 'none',
    landmark: 'warp_core',
    mechanic: 'low_gravity',
    mechanicZones: [],
    skyTop: '#02050f',
    skyHorizon: '#10244a',
    fogColor: '#0b162b',
    fogDensity: 0.0058,
    hemiSky: '#e0edff',
    hemiGround: '#242f42',
    sunColor: '#f0f6ff',
    sunIntensity: 3.4,
    sunPos: [25, 36, -20],
    starIntensity: 1.0,
    auroraIntensity: 0.45,
    cloudIntensity: 0.15,
    cloudColor: '#2d559e',
    floorBase: '#5d6b80',
    wallBase: '#455266',
    coverBase: '#384559',
    accentColor: '#63b3ff',
    secondaryAccent: '#ff9c42',
    particleColor: '#9ed0ff',
    coverBlocks: [
      { x: -8.5, z: -8.5, w: 3.8, d: 3.8, h: 2.9 },
      { x: 8.5, z: -8.5, w: 3.8, d: 3.8, h: 2.9 },
      { x: -8.5, z: 8.5, w: 3.8, d: 3.8, h: 2.2 },
      { x: 8.5, z: 8.5, w: 3.8, d: 3.8, h: 2.2 },
      { x: -17.5, z: 0, w: 2.8, d: 6.4, h: 2.8 },
      { x: 17.5, z: 0, w: 2.8, d: 6.4, h: 2.8 },
      { x: 0, z: -17, w: 5.8, d: 2.6, h: 1.5 },
      { x: 0, z: 17, w: 5.2, d: 2.4, h: 1.4 },
    ],
    playerSpawn: [0, 23.5],
    botSpawns: [
      [-13, -21],
      [0, -23],
      [13, -21],
      [-22, -12],
      [22, -12],
      [-22, 11],
      [22, 11],
      [0, -11],
    ],
    respawnSpots: [
      [-22, -21],
      [22, -21],
      [0, -23.5],
      [-14, -20],
      [14, -20],
      [-22, 10],
      [22, 10],
      [-13, 0],
    ],
  },

  crimson_citadel: {
    id: 'crimson_citadel',
    index: 7,
    isNew: true,
    code: 'OBSIDIAN',
    name: 'THÀNH TRÌ ĐỎ OBSIDIAN',
    combatTag: 'PHÁO ĐÀI NÚI LỬA · ĐỐI XỨNG',
    description:
      'Đại sảnh thành trì đá bazan đen tuyền giữa miệng núi lửa với vòm cuốn Gothic, chậu lửa hồng rực cháy, cột trụ khắc cổ ngữ đỏ và khe dung nham.',
    halfSize: 27,
    floorPattern: 'volcanic_obsidian',
    coverStyle: 'marble',
    liquidKind: 'lava',
    landmark: 'obsidian_altar',
    mechanic: 'lava_moat',
    mechanicZones: [{ x: 0, z: 0, r: 4.1, kind: 'hazard' }],
    skyTop: '#120407',
    skyHorizon: '#5c1420',
    fogColor: '#290a10',
    fogDensity: 0.0075,
    hemiSky: '#ffc8d0',
    hemiGround: '#291217',
    sunColor: '#ffd1d6',
    sunIntensity: 3.25,
    sunPos: [-16, 36, 20],
    starIntensity: 0.5,
    auroraIntensity: 0.35,
    cloudIntensity: 0.5,
    cloudColor: '#7a1c2b',
    floorBase: '#382a2e',
    wallBase: '#2b1e22',
    coverBase: '#24181c',
    accentColor: '#ff4769',
    secondaryAccent: '#ffc152',
    particleColor: '#ff6680',
    coverBlocks: [
      { x: -7, z: -7, w: 3.0, d: 3.0, h: 4.5 },
      { x: 7, z: -7, w: 3.0, d: 3.0, h: 4.5 },
      { x: -7, z: 7, w: 3.0, d: 3.0, h: 4.5 },
      { x: 7, z: 7, w: 3.0, d: 3.0, h: 4.5 },
      { x: -16, z: -2, w: 3.4, d: 5.0, h: 2.5 },
      { x: 16, z: -2, w: 3.4, d: 5.0, h: 2.5 },
      { x: 0, z: -15.5, w: 5.6, d: 2.6, h: 1.5 },
      { x: 0, z: 16.5, w: 5.0, d: 2.4, h: 1.4 },
    ],
    playerSpawn: [0, 22.5],
    botSpawns: [
      [-12, -20],
      [0, -21.5],
      [12, -20],
      [-21, -12],
      [21, -12],
      [-21, 10],
      [21, 10],
      [0, -11],
    ],
    respawnSpots: [
      [-21, -20],
      [21, -20],
      [0, -22],
      [-13, -19],
      [13, -19],
      [-21, 9],
      [21, 9],
      [0, -11],
    ],
  },

  emerald_jungle: {
    id: 'emerald_jungle',
    index: 8,
    isNew: true,
    code: 'EDEN-BIO',
    name: 'KHU SINH QUYỂN EDEN',
    combatTag: 'NHÀ KÍNH RỪNG XANH · ĐA HƯỚNG',
    description:
      'Khu bảo tồn sinh thái dưới mái vòm kính khổng lồ với nền đá cổ phủ rêu phong, hồ nước ngọc bích gợn sóng, tán cây cổ thụ xanh mướt và tinh thể phát quang.',
    halfSize: 28,
    floorPattern: 'mossy_stone',
    coverStyle: 'crystal',
    liquidKind: 'water',
    landmark: 'bio_tree',
    mechanic: 'recon_glow',
    mechanicZones: [],
    skyTop: '#12382f',
    skyHorizon: '#4e9170',
    fogColor: '#224737',
    fogDensity: 0.0065,
    hemiSky: '#e4ffed',
    hemiGround: '#29402e',
    sunColor: '#f6ffd9',
    sunIntensity: 3.5,
    sunPos: [18, 42, 14],
    starIntensity: 0.15,
    auroraIntensity: 0.35,
    cloudIntensity: 0.4,
    cloudColor: '#b8f2d0',
    floorBase: '#4f6653',
    wallBase: '#3b5240',
    coverBase: '#334a39',
    accentColor: '#5dff9e',
    secondaryAccent: '#ffe066',
    particleColor: '#b6ff82',
    coverBlocks: [
      { x: -11, z: -7, w: 4.4, d: 3.4, h: 2.7 },
      { x: 11, z: -9, w: 4.4, d: 3.4, h: 2.7 },
      { x: -16, z: 4, w: 3.6, d: 4.4, h: 2.9 },
      { x: 16, z: 3, w: 3.6, d: 4.4, h: 2.9 },
      { x: -5, z: -15, w: 4.2, d: 2.8, h: 2.1 },
      { x: 6, z: -16, w: 4.2, d: 2.8, h: 2.1 },
      { x: -7.5, z: 11, w: 4.2, d: 2.4, h: 1.45 },
      { x: 7.5, z: 11, w: 4.2, d: 2.4, h: 1.45 },
      { x: 0, z: 17.5, w: 4.6, d: 2.2, h: 1.4 },
    ],
    playerSpawn: [0, 23.5],
    botSpawns: [
      [-13, -21],
      [0, -22.5],
      [13, -21],
      [-22, -11],
      [22, -11],
      [-22, 11],
      [22, 11],
      [0, -9],
    ],
    respawnSpots: [
      [-22, -21],
      [22, -21],
      [0, -23],
      [-14, -20],
      [14, -20],
      [-22, 10],
      [22, 10],
      [0, -9],
    ],
  },

  cargo_dock: {
    id: 'cargo_dock',
    index: 9,
    isNew: true,
    code: 'TITAN-DOCK',
    name: 'CẢNG CONTAINER TITAN',
    combatTag: 'CẢNG BIỂN HOÀNG HÔN · 3 LÀN',
    description:
      'Cầu cảng bê tông vươn ra mặt biển gợn sóng, thùng container ISO đa sắc có thanh khóa cửa inox, cọc buộc tàu, đèn pha sân cảng và cẩu giàn đỏ cam khổng lồ.',
    halfSize: 29,
    floorPattern: 'industrial_steel',
    coverStyle: 'crate',
    liquidKind: 'water',
    landmark: 'crane_rig',
    mechanic: 'crane_lift',
    mechanicZones: [
      { x: 0, z: -11, r: 2.6, kind: 'overdrive' },
      { x: 0, z: 11, r: 2.6, kind: 'overdrive' },
    ],
    skyTop: '#12223b',
    skyHorizon: '#567396',
    fogColor: '#26384d',
    fogDensity: 0.0065,
    hemiSky: '#e0f0ff',
    hemiGround: '#2a333e',
    sunColor: '#ffe6c7',
    sunIntensity: 3.35,
    sunPos: [-26, 34, -16],
    starIntensity: 0.35,
    auroraIntensity: 0.1,
    cloudIntensity: 0.5,
    cloudColor: '#8ba4c4',
    floorBase: '#4d5661',
    wallBase: '#3a4450',
    coverBase: '#2c4c6b',
    accentColor: '#38d6ff',
    secondaryAccent: '#ff9d3b',
    particleColor: '#8ce6ff',
    coverBlocks: [
      { x: -11, z: -10, w: 3.2, d: 7.2, h: 2.9 },
      { x: 11, z: -10, w: 3.2, d: 7.2, h: 2.9 },
      { x: -18.5, z: 2, w: 3.2, d: 6.8, h: 2.9 },
      { x: 18.5, z: 2, w: 3.2, d: 6.8, h: 2.9 },
      { x: -4.5, z: 1, w: 4.6, d: 2.6, h: 2.5 },
      { x: 5.5, z: -2, w: 4.6, d: 2.6, h: 2.5 },
      { x: -9, z: 12, w: 5.0, d: 2.6, h: 1.45 },
      { x: 9, z: 12, w: 5.0, d: 2.6, h: 1.45 },
      { x: 0, z: 18.5, w: 4.8, d: 2.4, h: 1.4 },
    ],
    playerSpawn: [0, 24.5],
    botSpawns: [
      [-16, -21],
      [0, -22],
      [16, -21],
      [-23, -12],
      [23, -12],
      [-23, 12],
      [23, 12],
      [0, -14],
    ],
    respawnSpots: [
      [-23, -22],
      [23, -22],
      [0, -24],
      [-16, -20],
      [16, -20],
      [-23, 11],
      [23, 11],
      [0, -14],
    ],
  },

  zenith_temple: {
    id: 'zenith_temple',
    index: 10,
    isNew: true,
    code: 'ZENITH-IX',
    name: 'ĐỀN THỜ ĐỈNH VÂN ĐÀI',
    combatTag: 'CUNG ĐIỆN TRÊN MÂY · SÁNG RÕ',
    description:
      'Quần thể cung điện cẩm thạch ngà & mái ngói cong sơn son thếp vàng giữa biển mây hoàng hôn, cổng Torii khổng lồ, hồ sen ngọc bích, đèn lồng và cây hoa anh đào.',
    halfSize: 28,
    floorPattern: 'royal_marble',
    coverStyle: 'marble',
    liquidKind: 'water',
    landmark: 'zen_pagoda',
    mechanic: 'bell_blessing',
    mechanicZones: [{ x: 0, z: 0, r: 4.6, kind: 'sanctuary' }],
    skyTop: '#234575',
    skyHorizon: '#f7c188',
    fogColor: '#8c7b75',
    fogDensity: 0.0048,
    hemiSky: '#fff9eb',
    hemiGround: '#5e544c',
    sunColor: '#fff4db',
    sunIntensity: 3.65,
    sunPos: [24, 38, -22],
    starIntensity: 0.05,
    auroraIntensity: 0.0,
    cloudIntensity: 0.75,
    cloudColor: '#ffe3c2',
    floorBase: '#9e968c',
    wallBase: '#7a7167',
    coverBase: '#695f56',
    accentColor: '#ffd466',
    secondaryAccent: '#e63e3e',
    particleColor: '#ffd6e6',
    coverBlocks: [
      { x: -10, z: -11, w: 4.2, d: 3.2, h: 3.4 },
      { x: 10, z: -11, w: 4.2, d: 3.2, h: 3.4 },
      { x: -16, z: -1, w: 3.2, d: 4.6, h: 3.4 },
      { x: 16, z: -1, w: 3.2, d: 4.6, h: 3.4 },
      { x: -10, z: 9, w: 4.2, d: 2.6, h: 1.45 },
      { x: 10, z: 9, w: 4.2, d: 2.6, h: 1.45 },
      { x: 0, z: -17, w: 5.4, d: 2.6, h: 2.0 },
      { x: 0, z: 17.5, w: 5.0, d: 2.4, h: 1.4 },
    ],
    playerSpawn: [0, 23.5],
    botSpawns: [
      [-14, -21],
      [0, -23],
      [14, -21],
      [-22, -11],
      [22, -11],
      [-22, 10],
      [22, 10],
      [0, -10],
    ],
    respawnSpots: [
      [-22, -21],
      [22, -21],
      [0, -23.5],
      [-15, -20],
      [15, -20],
      [-22, 9],
      [22, 9],
      [0, -10],
    ],
  },

  quantum_grid: {
    id: 'quantum_grid',
    index: 11,
    isNew: true,
    code: 'QUANTUM-VR',
    name: 'MA TRẬN LƯỢNG TỬ VR',
    combatTag: 'SÂN ĐẤU ESPORTS · SIÊU NÉT',
    description:
      'Sân vận động Aim Lab chuẩn giải đấu Esports với sàn gốm-carbon đen bóng, vạch đo cự ly quang học, khán đài vòng cung ánh sáng và khiên năng lượng trong suốt.',
    halfSize: 31,
    floorPattern: 'quantum_carbon',
    coverStyle: 'holo',
    liquidKind: 'none',
    landmark: 'quantum_cube',
    mechanic: 'overdrive',
    mechanicZones: [
      { x: -9, z: -9, r: 2.6, kind: 'overdrive' },
      { x: 9, z: 9, r: 2.6, kind: 'overdrive' },
      { x: -9, z: 9, r: 2.6, kind: 'overdrive' },
      { x: 9, z: -9, r: 2.6, kind: 'overdrive' },
    ],
    skyTop: '#06081a',
    skyHorizon: '#1d2761',
    fogColor: '#101638',
    fogDensity: 0.005,
    hemiSky: '#e0e8ff',
    hemiGround: '#1b2247',
    sunColor: '#f0f4ff',
    sunIntensity: 3.35,
    sunPos: [0, 46, 16],
    starIntensity: 0.95,
    auroraIntensity: 0.7,
    cloudIntensity: 0.15,
    cloudColor: '#3a4ba8',
    floorBase: '#2d365e',
    wallBase: '#21284a',
    coverBase: '#2a3461',
    accentColor: '#7cf7ff',
    secondaryAccent: '#b57bff',
    particleColor: '#7cf7ff',
    coverBlocks: [
      { x: -12, z: -10, w: 4.5, d: 3.0, h: 2.4 },
      { x: 12, z: -10, w: 4.5, d: 3.0, h: 2.4 },
      { x: -20, z: 1, w: 3.0, d: 5.0, h: 2.6 },
      { x: 20, z: 1, w: 3.0, d: 5.0, h: 2.6 },
      { x: -8, z: 10, w: 4.0, d: 2.4, h: 1.4 },
      { x: 8, z: 10, w: 4.0, d: 2.4, h: 1.4 },
      { x: 0, z: -18, w: 5.2, d: 2.6, h: 1.8 },
      { x: 0, z: 19.5, w: 4.8, d: 2.2, h: 1.35 },
    ],
    playerSpawn: [0, 26],
    botSpawns: [
      [-15, -24],
      [0, -25],
      [15, -24],
      [-24, -13],
      [24, -13],
      [-24, 12],
      [24, 12],
      [0, -11],
    ],
    respawnSpots: [
      [-24, -24],
      [24, -24],
      [0, -26],
      [-16, -23],
      [16, -23],
      [-24, 11],
      [24, 11],
      [0, -11],
    ],
  },

  noel_village: {
    id: 'noel_village',
    index: 12,
    isNew: true,
    code: 'NOEL-VILLAGE',
    name: 'LÀNG GIÁNG SINH NOEL',
    combatTag: 'LÀNG MỜ BAO GIÁNG SINH · SUY TƯỞNG',
    description:
      'Làng Noel dưới tuyết rơi và blizzard periodically cuộn tới, cây thông khổng lồ trang trí đèn sao, xưởng quà, chuồng ngựa bay và hộp quà periodically xuất hiện — mở để nhận bội tăng sát thương & hồi máu.',
    halfSize: 27,
    floorPattern: 'snow_village',
    coverStyle: 'crate',
    liquidKind: 'none',
    landmark: 'noel_tree',
    mechanic: 'snow_blizzard',
    mechanicZones: [],
    skyTop: '#0a1626',
    skyHorizon: '#2c4a6b',
    fogColor: '#1a2c40',
    fogDensity: 0.0062,
    hemiSky: '#e8f3ff',
    hemiGround: '#2a3a4d',
    sunColor: '#dfeaff',
    sunIntensity: 2.9,
    sunPos: [18, 38, 14],
    starIntensity: 0.9,
    auroraIntensity: 0.4,
    cloudIntensity: 0.4,
    cloudColor: '#5a7898',
    floorBase: '#e2ecf6',
    wallBase: '#3a2a2a',
    coverBase: '#5a3a3a',
    accentColor: '#ff5a5a',
    secondaryAccent: '#5cf0a0',
    particleColor: '#ffffff',
    coverBlocks: [
      { x: -9, z: -8, w: 4.0, d: 3.0, h: 2.6 },
      { x: 9, z: -9, w: 4.0, d: 3.0, h: 2.6 },
      { x: -15, z: 1, w: 3.0, d: 5.0, h: 2.8 },
      { x: 15, z: 1, w: 3.0, d: 5.0, h: 2.8 },
      { x: -6, z: 8, w: 4.4, d: 2.6, h: 1.45 },
      { x: 6, z: 8, w: 4.4, d: 2.6, h: 1.45 },
      { x: 0, z: -15, w: 5.4, d: 2.6, h: 2.0 },
      { x: 0, z: 17, w: 4.8, d: 2.4, h: 1.4 },
    ],
    playerSpawn: [0, 22.5],
    botSpawns: [
      [-11, -18],
      [0, -21],
      [11, -18],
      [-19, -10],
      [19, -10],
      [-19, 9],
      [19, 9],
      [0, -10],
    ],
    respawnSpots: [
      [-20, -20],
      [20, -19],
      [-20, 10],
      [20, 10],
      [0, -22],
      [-12, -20],
      [12, -20],
      [0, -10],
    ],
  },
};
