export const MapNodeType = {
  PROVINCE: 'PROVINCE',
  WATER: 'WATER',
} as const;
export type MapNodeType = (typeof MapNodeType)[keyof typeof MapNodeType];

export const ResourceType = {
  GRAIN: 'GRAIN',
  FISH: 'FISH',
  IRON: 'IRON',
  WOOD: 'WOOD',
  COAL: 'COAL',
  OIL: 'OIL',
} as const;
export type ResourceType = (typeof ResourceType)[keyof typeof ResourceType];

export interface MapNode {
  readonly id: string;
  readonly name: string;
  readonly type: MapNodeType;
  readonly color: number;
  readonly ownerId?: string;
  readonly morale?: number;
  readonly resourceType?: ResourceType;
}

export interface MapEdge {
  readonly from: string;
  readonly to: string;
}

export interface Point {
  readonly x: number;
  readonly y: number;
}

export interface LoadedMapNode {
  readonly node: MapNode;
  readonly pathData: string;
  readonly center: Point;
}

export type LoadedMap = Map<string, LoadedMapNode>;

const WATER_COLOR = 0x2a6496;
const PLAYER_ONE_COLOR = 0x888888;
const PLAYER_TWO_COLOR = 0x888888;
const PLAYER_THREE_COLOR = 0x888888;
const NEUTRAL_COLOR = 0x888888;

export const MAP_NODES: readonly MapNode[] = [
  {
    id: 'water_central_sea',
    name: 'Central Sea',
    type: MapNodeType.WATER,
    color: WATER_COLOR,
  },
  {
    id: 'water_northern_bay',
    name: 'Northern Bay',
    type: MapNodeType.WATER,
    color: WATER_COLOR,
  },
  {
    id: 'province_westmark',
    name: 'Westmark',
    type: MapNodeType.PROVINCE,
    color: PLAYER_ONE_COLOR,
    ownerId: 'player_1',
    morale: 80,
    resourceType: ResourceType.WOOD,
  },
  {
    id: 'province_northvale',
    name: 'Northvale',
    type: MapNodeType.PROVINCE,
    color: PLAYER_ONE_COLOR,
    ownerId: 'player_1',
    morale: 70,
    resourceType: ResourceType.GRAIN,
  },
  {
    id: 'province_ironhold',
    name: 'Ironhold',
    type: MapNodeType.PROVINCE,
    color: PLAYER_TWO_COLOR,
    ownerId: 'player_2',
    morale: 90,
    resourceType: ResourceType.IRON,
  },
  {
    id: 'province_stormreach',
    name: 'Stormreach',
    type: MapNodeType.PROVINCE,
    color: PLAYER_TWO_COLOR,
    ownerId: 'player_2',
    morale: 65,
    resourceType: ResourceType.COAL,
  },
  {
    id: 'province_dawnshire',
    name: 'Dawnshire',
    type: MapNodeType.PROVINCE,
    color: PLAYER_THREE_COLOR,
    ownerId: 'player_3',
    morale: 75,
    resourceType: ResourceType.GRAIN,
  },
  {
    id: 'province_ashford',
    name: 'Ashford',
    type: MapNodeType.PROVINCE,
    color: PLAYER_THREE_COLOR,
    ownerId: 'player_3',
    morale: 60,
    resourceType: ResourceType.OIL,
  },
  {
    id: 'province_silverwood',
    name: 'Silverwood',
    type: MapNodeType.PROVINCE,
    color: PLAYER_ONE_COLOR,
    ownerId: 'player_1',
    morale: 85,
    resourceType: ResourceType.WOOD,
  },
  {
    id: 'province_greenfield',
    name: 'Greenfield',
    type: MapNodeType.PROVINCE,
    color: NEUTRAL_COLOR,
    morale: 50,
    resourceType: ResourceType.GRAIN,
  },
  {
    id: 'province_thornwall',
    name: 'Thornwall',
    type: MapNodeType.PROVINCE,
    color: PLAYER_TWO_COLOR,
    ownerId: 'player_2',
    morale: 70,
    resourceType: ResourceType.IRON,
  },
  {
    id: 'province_highcrest',
    name: 'Highcrest',
    type: MapNodeType.PROVINCE,
    color: PLAYER_THREE_COLOR,
    ownerId: 'player_3',
    morale: 80,
    resourceType: ResourceType.COAL,
  },
  {
    id: 'province_sunhaven',
    name: 'Sunhaven',
    type: MapNodeType.PROVINCE,
    color: NEUTRAL_COLOR,
    morale: 55,
    resourceType: ResourceType.FISH,
  },
  {
    id: 'province_mistmoor',
    name: 'Mistmoor',
    type: MapNodeType.PROVINCE,
    color: NEUTRAL_COLOR,
    morale: 40,
    resourceType: ResourceType.OIL,
  },
];

export const MAP_EDGES: readonly MapEdge[] = [
  { from: 'province_westmark', to: 'water_northern_bay' },
  { from: 'province_westmark', to: 'province_silverwood' },
  { from: 'water_northern_bay', to: 'province_northvale' },
  { from: 'water_northern_bay', to: 'province_silverwood' },
  { from: 'water_northern_bay', to: 'water_central_sea' },
  { from: 'province_northvale', to: 'province_ironhold' },
  { from: 'province_northvale', to: 'province_greenfield' },
  { from: 'province_ironhold', to: 'province_stormreach' },
  { from: 'province_ironhold', to: 'water_central_sea' },
  { from: 'province_ironhold', to: 'province_greenfield' },
  { from: 'province_stormreach', to: 'province_dawnshire' },
  { from: 'province_stormreach', to: 'province_highcrest' },
  { from: 'province_stormreach', to: 'water_central_sea' },
  { from: 'province_dawnshire', to: 'province_ashford' },
  { from: 'province_dawnshire', to: 'province_sunhaven' },
  { from: 'province_ashford', to: 'province_sunhaven' },
  { from: 'province_silverwood', to: 'water_central_sea' },
  { from: 'province_silverwood', to: 'province_mistmoor' },
  { from: 'province_greenfield', to: 'water_central_sea' },
  { from: 'province_greenfield', to: 'province_thornwall' },
  { from: 'province_thornwall', to: 'water_central_sea' },
  { from: 'province_thornwall', to: 'province_mistmoor' },
  { from: 'province_highcrest', to: 'water_central_sea' },
  { from: 'province_highcrest', to: 'province_sunhaven' },
  { from: 'province_highcrest', to: 'province_mistmoor' },
  { from: 'province_sunhaven', to: 'province_mistmoor' },
  { from: 'province_mistmoor', to: 'water_central_sea' },
];
