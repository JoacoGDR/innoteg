import * as PIXI from 'pixi.js';
import type { Viewport } from 'pixi-viewport';
import type { Point } from './mapData';
import { useGameStore } from '../store/useGameStore';
import type { GameUnit } from '../store/useGameStore';
import { createUnitContainer } from './unitVisualFactory';

const MOVEMENT_SPEED_PIXELS_PER_SECOND = 150;

interface MovingUnit {
  unitId: string;
  container: PIXI.Container;
  path: string[];
  currentSegmentIndex: number;
  segmentProgress: number;
}

export class UnitManager {
  private viewport: Viewport;
  private ticker: PIXI.Ticker;
  private nodeCenters: Map<string, Point>;
  private unitContainers: Map<string, PIXI.Container> = new Map();
  private movingUnits: Map<string, MovingUnit> = new Map();
  private unsubscribeStore: (() => void) | null = null;

  constructor(
    viewport: Viewport,
    ticker: PIXI.Ticker,
    nodeCenters: Map<string, Point>,
  ) {
    this.viewport = viewport;
    this.ticker = ticker;
    this.nodeCenters = nodeCenters;

    this.ticker.add(this.updateMovement, this);
    this.subscribeToStore();
  }

  private subscribeToStore() {
    let previousUnits: GameUnit[] = [];

    this.unsubscribeStore = useGameStore.subscribe((state) => {
      const currentUnits = state.units;
      if (currentUnits === previousUnits) return;

      this.syncUnitsFromStore(currentUnits);
      previousUnits = currentUnits;
    });

    this.syncUnitsFromStore(useGameStore.getState().units);
  }

  private syncUnitsFromStore(storeUnits: GameUnit[]) {
    const storeUnitIds = new Set(storeUnits.map((unit) => unit.id));

    for (const [unitId, container] of this.unitContainers) {
      if (!storeUnitIds.has(unitId)) {
        this.removeUnitVisual(unitId, container);
      }
    }

    for (const storeUnit of storeUnits) {
      if (!this.unitContainers.has(storeUnit.id)) {
        this.addUnitVisual(storeUnit);
      }

      this.handleUnitPathUpdate(storeUnit);
    }
  }

  private removeUnitVisual(unitId: string, container: PIXI.Container) {
    container.destroy({ children: true });
    this.unitContainers.delete(unitId);
    this.movingUnits.delete(unitId);
  }

  private addUnitVisual(storeUnit: GameUnit) {
    const center = this.nodeCenters.get(storeUnit.currentNodeId);
    if (!center) return;

    const container = createUnitContainer(storeUnit.type);
    container.position.set(center.x, center.y);
    this.viewport.addChild(container);
    this.unitContainers.set(storeUnit.id, container);
  }

  private handleUnitPathUpdate(storeUnit: GameUnit) {
    const hasPath = storeUnit.path.length > 1;
    const isAlreadyMoving = this.movingUnits.has(storeUnit.id);

    if (hasPath && !isAlreadyMoving) {
      this.startMovement(storeUnit);
    }
  }

  private startMovement(storeUnit: GameUnit) {
    const container = this.unitContainers.get(storeUnit.id);
    if (!container) return;

    const movingUnit: MovingUnit = {
      unitId: storeUnit.id,
      container,
      path: [...storeUnit.path],
      currentSegmentIndex: 0,
      segmentProgress: 0,
    };

    this.movingUnits.set(storeUnit.id, movingUnit);
  }

  private updateMovement(ticker: PIXI.Ticker) {
    const completedUnits: string[] = [];

    for (const [unitId, movingUnit] of this.movingUnits) {
      const isComplete = this.advanceUnit(movingUnit, ticker.deltaMS);
      if (isComplete) {
        completedUnits.push(unitId);
      }
    }

    for (const unitId of completedUnits) {
      this.finalizeMovement(unitId);
    }
  }

  private advanceUnit(movingUnit: MovingUnit, deltaMs: number): boolean {
    const { path, currentSegmentIndex, container } = movingUnit;
    const nextSegmentIndex = currentSegmentIndex + 1;

    if (nextSegmentIndex >= path.length) return true;

    const fromCenter = this.nodeCenters.get(path[currentSegmentIndex]);
    const toCenter = this.nodeCenters.get(path[nextSegmentIndex]);
    if (!fromCenter || !toCenter) return true;

    const segmentDistance = computeDistance(fromCenter, toCenter);
    const pixelsTraveled =
      (deltaMs / 1000) * MOVEMENT_SPEED_PIXELS_PER_SECOND;
    movingUnit.segmentProgress += pixelsTraveled / segmentDistance;

    if (movingUnit.segmentProgress >= 1) {
      container.position.set(toCenter.x, toCenter.y);
      useGameStore
        .getState()
        .updateUnitPosition(movingUnit.unitId, path[nextSegmentIndex]);

      movingUnit.currentSegmentIndex = nextSegmentIndex;
      movingUnit.segmentProgress = 0;

      if (nextSegmentIndex + 1 >= path.length) return true;
      return false;
    }

    const interpolatedX =
      fromCenter.x +
      (toCenter.x - fromCenter.x) * movingUnit.segmentProgress;
    const interpolatedY =
      fromCenter.y +
      (toCenter.y - fromCenter.y) * movingUnit.segmentProgress;
    container.position.set(interpolatedX, interpolatedY);

    return false;
  }

  private finalizeMovement(unitId: string) {
    const movingUnit = this.movingUnits.get(unitId);
    if (!movingUnit) return;

    const lastNodeId = movingUnit.path[movingUnit.path.length - 1];
    const store = useGameStore.getState();
    store.updateUnitPosition(unitId, lastNodeId);
    store.moveUnit(unitId, '', []);

    this.movingUnits.delete(unitId);
  }

  public destroy() {
    if (this.unsubscribeStore) {
      this.unsubscribeStore();
      this.unsubscribeStore = null;
    }

    this.ticker.remove(this.updateMovement, this);

    for (const container of this.unitContainers.values()) {
      container.destroy({ children: true });
    }
    this.unitContainers.clear();
    this.movingUnits.clear();
  }
}

function computeDistance(pointA: Point, pointB: Point): number {
  const deltaX = pointB.x - pointA.x;
  const deltaY = pointB.y - pointA.y;
  return Math.sqrt(deltaX * deltaX + deltaY * deltaY);
}
