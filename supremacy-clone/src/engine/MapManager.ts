import * as PIXI from 'pixi.js';
import { Viewport } from 'pixi-viewport';
import type { LoadedMap, LoadedMapNode, Point } from './mapData';
import { MapNodeType } from './mapData';
import { useGameStore } from '../store/useGameStore';
import {
  lightenColor,
  buildFillSvgString,
  buildStrokeSvgString,
} from './colorUtils';

const WORLD_WIDTH = 2000;
const WORLD_HEIGHT = 1000;
const MIN_ZOOM_WIDTH = 500;
const MAX_ZOOM_WIDTH = 4000;
const BACKGROUND_COLOR = 0x1a1a1a;
const SELECTED_STROKE_COLOR = 0xffffff;
const DEFAULT_STROKE_COLOR = 0x333333;
const SELECTED_STROKE_WIDTH = 3;
const DEFAULT_STROKE_WIDTH = 1;
const PROVINCE_ALPHA = 0.85;
const PROVINCE_SELECTED_ALPHA = 1;
const WATER_ALPHA = 0.6;
const LIGHTEN_PERCENT = 30;

export class MapManager {
  private app: PIXI.Application;
  private viewport!: Viewport;
  private nodeGraphics: Map<string, PIXI.Graphics> = new Map();
  private loadedNodes: Map<string, LoadedMapNode> = new Map();
  private nodeCenters: Map<string, Point> = new Map();
  private selectedProvinceId: string | null = null;
  private unsubscribeStore: (() => void) | null = null;
  private isReady: Promise<void>;

  constructor() {
    this.app = new PIXI.Application();
    this.isReady = this.init();
  }

  public async getReady(): Promise<void> {
    return this.isReady;
  }

  public getCanvas(): HTMLCanvasElement {
    return this.app.canvas;
  }

  public getViewport(): Viewport {
    return this.viewport;
  }

  public getNodeCenters(): Map<string, Point> {
    return this.nodeCenters;
  }

  public getApp(): PIXI.Application {
    return this.app;
  }

  private async init() {
    await this.app.init({
      resizeTo: window,
      backgroundColor: BACKGROUND_COLOR,
      antialias: true,
    });

    this.viewport = new Viewport({
      screenWidth: window.innerWidth,
      screenHeight: window.innerHeight,
      worldWidth: WORLD_WIDTH,
      worldHeight: WORLD_HEIGHT,
      events: this.app.renderer.events,
    });

    this.app.stage.addChild(this.viewport);

    this.viewport
      .drag()
      .pinch()
      .wheel()
      .decelerate()
      .clampZoom({ minWidth: MIN_ZOOM_WIDTH, maxWidth: MAX_ZOOM_WIDTH })
      .clamp({ direction: 'all' });

    this.unsubscribeStore = useGameStore.subscribe((state) => {
      if (this.selectedProvinceId !== state.selectedProvinceId) {
        this.selectedProvinceId = state.selectedProvinceId;
        this.updateSelectionVisuals();
      }
    });
  }

  public async renderMap(loadedMap: LoadedMap) {
    await this.getReady();
    this.clearExistingGraphics();

    for (const [nodeId, loadedNode] of loadedMap) {
      const graphics = new PIXI.Graphics();

      this.drawNode(graphics, loadedNode, false);
      this.attachNodeInteractivity(graphics, loadedNode);

      this.nodeGraphics.set(nodeId, graphics);
      this.loadedNodes.set(nodeId, loadedNode);
      this.nodeCenters.set(nodeId, loadedNode.center);
      this.viewport.addChild(graphics);
    }
  }

  private clearExistingGraphics() {
    this.nodeGraphics.forEach((graphics) => graphics.destroy());
    this.nodeGraphics.clear();
    this.loadedNodes.clear();
    this.nodeCenters.clear();
  }

  private attachNodeInteractivity(
    graphics: PIXI.Graphics,
    loadedNode: LoadedMapNode,
  ) {
    graphics.eventMode = 'static';
    graphics.cursor = 'pointer';

    graphics.on('pointerover', () => {
      if (this.selectedProvinceId !== loadedNode.node.id) {
        this.drawNode(graphics, loadedNode, true);
      }
    });

    graphics.on('pointerout', () => {
      if (this.selectedProvinceId !== loadedNode.node.id) {
        this.drawNode(graphics, loadedNode, false);
      }
    });

    graphics.on('pointerdown', () => {
      useGameStore.getState().setSelectedProvinceId(loadedNode.node.id);
    });
  }

  private drawNode(
    graphics: PIXI.Graphics,
    loadedNode: LoadedMapNode,
    isHovered: boolean,
  ) {
    graphics.clear();

    const { node, pathData } = loadedNode;
    const isWater = node.type === MapNodeType.WATER;
    const isSelected = this.selectedProvinceId === node.id;

    const baseColor = node.color;
    const fillColor = isHovered
      ? lightenColor(baseColor, LIGHTEN_PERCENT)
      : baseColor;
    const alpha = isWater
      ? WATER_ALPHA
      : isSelected
        ? PROVINCE_SELECTED_ALPHA
        : PROVINCE_ALPHA;

    graphics.svg(buildFillSvgString(pathData, fillColor, alpha));

    const strokeColor = isSelected
      ? SELECTED_STROKE_COLOR
      : DEFAULT_STROKE_COLOR;
    const strokeWidth = isSelected
      ? SELECTED_STROKE_WIDTH
      : DEFAULT_STROKE_WIDTH;

    graphics.svg(buildStrokeSvgString(pathData, strokeColor, strokeWidth));
  }

  private updateSelectionVisuals() {
    for (const [nodeId, graphics] of this.nodeGraphics) {
      const loadedNode = this.loadedNodes.get(nodeId);
      if (loadedNode) {
        this.drawNode(graphics, loadedNode, false);
      }
    }
  }

  public async destroy() {
    if (this.unsubscribeStore) {
      this.unsubscribeStore();
      this.unsubscribeStore = null;
    }
    await this.getReady();
    this.app.destroy(true, { children: true, texture: true });
  }
}
