import * as PIXI from 'pixi.js';
import type { UnitType } from '../store/useGameStore';
import { UnitType as UnitTypeValues } from '../store/useGameStore';

const UNIT_RADIUS = 12;
const UNIT_STROKE_WIDTH = 2;
const UNIT_STROKE_COLOR = 0x000000;
const UNIT_LABEL_FONT_SIZE = 10;
const UNIT_LABEL_COLOR = '#ffffff';

const UNIT_COLOR_BY_TYPE: Record<UnitType, number> = {
  [UnitTypeValues.INFANTRY]: 0x22cc44,
  [UnitTypeValues.CAVALRY]: 0xcc8822,
  [UnitTypeValues.ARTILLERY]: 0xcc2222,
};

const UNIT_SYMBOL_BY_TYPE: Record<UnitType, string> = {
  [UnitTypeValues.INFANTRY]: 'I',
  [UnitTypeValues.CAVALRY]: 'C',
  [UnitTypeValues.ARTILLERY]: 'A',
};

export function createUnitContainer(unitType: UnitType): PIXI.Container {
  const container = new PIXI.Container();

  const unitColor = UNIT_COLOR_BY_TYPE[unitType];
  const unitSymbol = UNIT_SYMBOL_BY_TYPE[unitType];

  const circle = new PIXI.Graphics();
  circle.circle(0, 0, UNIT_RADIUS);
  circle.fill({ color: unitColor });
  circle.stroke({ width: UNIT_STROKE_WIDTH, color: UNIT_STROKE_COLOR });
  container.addChild(circle);

  const label = new PIXI.Text({
    text: unitSymbol,
    style: {
      fontSize: UNIT_LABEL_FONT_SIZE,
      fill: UNIT_LABEL_COLOR,
      fontWeight: 'bold',
    },
  });
  label.anchor.set(0.5);
  container.addChild(label);

  return container;
}
