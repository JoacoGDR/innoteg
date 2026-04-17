import { useEffect, useRef } from 'react';
import { MapManager } from '../engine/MapManager';
import { loadSvgMap } from '../engine/SvgMapLoader';
import { MapGraph } from '../engine/MapGraph';
import { UnitManager } from '../engine/UnitManager';
import { MAP_EDGES, MAP_NODES, MapNodeType } from '../engine/mapData';
import { UnitType, useGameStore } from '../store/useGameStore';

const MOCK_UNIT_OWNER = 'player_1';
const DEMO_UNIT_ID = 'demo_infantry_1';

function getProvinceNodeIds(): string[] {
  return MAP_NODES
    .filter((node) => node.type === MapNodeType.PROVINCE)
    .map((node) => node.id);
}

function spawnMockUnits(provinceIds: string[]) {
  const store = useGameStore.getState();

  store.addUnit({
    id: DEMO_UNIT_ID,
    type: UnitType.INFANTRY,
    ownerId: MOCK_UNIT_OWNER,
    currentNodeId: provinceIds[0],
    targetNodeId: null,
    path: [],
  });

  if (provinceIds.length > 3) {
    store.addUnit({
      id: 'demo_cavalry_1',
      type: UnitType.CAVALRY,
      ownerId: MOCK_UNIT_OWNER,
      currentNodeId: provinceIds[3],
      targetNodeId: null,
      path: [],
    });
  }

  if (provinceIds.length > 6) {
    store.addUnit({
      id: 'demo_artillery_1',
      type: UnitType.ARTILLERY,
      ownerId: 'player_2',
      currentNodeId: provinceIds[6],
      targetNodeId: null,
      path: [],
    });
  }
}

export const GameCanvas = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapManagerRef = useRef<MapManager | null>(null);
  const unitManagerRef = useRef<UnitManager | null>(null);
  const mapGraphRef = useRef<MapGraph | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const manager = new MapManager();
    mapManagerRef.current = manager;

    manager.getReady().then(async () => {
      if (!mapManagerRef.current) return;
      container.appendChild(manager.getCanvas());

      const loadedMap = await loadSvgMap();
      await manager.renderMap(loadedMap);

      const graph = new MapGraph(MAP_EDGES);
      mapGraphRef.current = graph;

      const unitMgr = new UnitManager(
        manager.getViewport(),
        manager.getApp().ticker,
        manager.getNodeCenters(),
      );
      unitManagerRef.current = unitMgr;

      const provinceIds = getProvinceNodeIds();
      spawnMockUnits(provinceIds);
    });

    let previousSelectedId: string | null = null;
    const unsubscribeSelection = useGameStore.subscribe((state) => {
      const selectedId = state.selectedProvinceId;
      if (selectedId === previousSelectedId) return;
      previousSelectedId = selectedId;
      if (!selectedId || !mapGraphRef.current) return;
      handleMoveDemo(selectedId, mapGraphRef.current);
    });

    return () => {
      unsubscribeSelection();
      unitManagerRef.current?.destroy();
      unitManagerRef.current = null;
      mapManagerRef.current = null;
      manager.destroy();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100vw',
        height: '100vh',
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 0,
      }}
    />
  );
};

function handleMoveDemo(targetNodeId: string, graph: MapGraph) {
  const store = useGameStore.getState();
  const demoUnit = store.units.find((unit) => unit.id === DEMO_UNIT_ID);
  if (!demoUnit) return;

  if (demoUnit.path.length > 0) return;

  const path = graph.findPath(demoUnit.currentNodeId, targetNodeId);
  if (path.length < 2) return;

  store.moveUnit(DEMO_UNIT_ID, targetNodeId, path);
}
