import { create } from 'zustand';

export const UnitType = {
  INFANTRY: 'INFANTRY',
  CAVALRY: 'CAVALRY',
  ARTILLERY: 'ARTILLERY',
} as const;
export type UnitType = (typeof UnitType)[keyof typeof UnitType];

export interface GameUnit {
  readonly id: string;
  readonly type: UnitType;
  readonly ownerId: string;
  currentNodeId: string;
  targetNodeId: string | null;
  path: string[];
}

export interface PlayerResources {
  grain: number;
  fish: number;
  iron: number;
  wood: number;
  coal: number;
  oil: number;
  gas: number;
  money: number;
}

export interface GameState {
  selectedProvinceId: string | null;
  playerResources: PlayerResources;
  units: GameUnit[];
  setSelectedProvinceId: (id: string | null) => void;
  updateResources: (resources: Partial<PlayerResources>) => void;
  addUnit: (unit: GameUnit) => void;
  moveUnit: (unitId: string, targetNodeId: string, path: string[]) => void;
  updateUnitPosition: (unitId: string, nodeId: string) => void;
}

const initialResources: PlayerResources = {
  grain: 1000,
  fish: 1000,
  iron: 500,
  wood: 500,
  coal: 200,
  oil: 100,
  gas: 100,
  money: 50000,
};

export const useGameStore = create<GameState>((set) => ({
  selectedProvinceId: null,
  playerResources: initialResources,
  units: [],

  setSelectedProvinceId: (id) => set({ selectedProvinceId: id }),

  updateResources: (resources) =>
    set((state) => ({
      playerResources: { ...state.playerResources, ...resources },
    })),

  addUnit: (unit) =>
    set((state) => ({ units: [...state.units, unit] })),

  moveUnit: (unitId, targetNodeId, path) =>
    set((state) => ({
      units: state.units.map((unit) =>
        unit.id === unitId
          ? { ...unit, targetNodeId, path }
          : unit,
      ),
    })),

  updateUnitPosition: (unitId, nodeId) =>
    set((state) => ({
      units: state.units.map((unit) =>
        unit.id === unitId
          ? { ...unit, currentNodeId: nodeId }
          : unit,
      ),
    })),
}));
