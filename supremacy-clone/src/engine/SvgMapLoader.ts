import { MAP_NODES, type LoadedMap, type LoadedMapNode, type Point } from './mapData';
import mapSvgUrl from '../assets/map.svg';

const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';

function computePathCentroid(pathData: string): Point {
  const temporarySvg = document.createElementNS(SVG_NAMESPACE, 'svg');
  temporarySvg.setAttribute('viewBox', '0 0 2000 1000');
  temporarySvg.style.position = 'absolute';
  temporarySvg.style.visibility = 'hidden';
  temporarySvg.style.width = '0';
  temporarySvg.style.height = '0';

  const pathElement = document.createElementNS(SVG_NAMESPACE, 'path');
  pathElement.setAttribute('d', pathData);
  temporarySvg.appendChild(pathElement);
  document.body.appendChild(temporarySvg);

  const boundingBox = pathElement.getBBox();
  const center: Point = {
    x: boundingBox.x + boundingBox.width / 2,
    y: boundingBox.y + boundingBox.height / 2,
  };

  document.body.removeChild(temporarySvg);
  return center;
}

function buildNodeLookup(): Map<string, typeof MAP_NODES[number]> {
  const lookup = new Map<string, typeof MAP_NODES[number]>();
  for (const node of MAP_NODES) {
    lookup.set(node.id, node);
  }
  return lookup;
}

export async function loadSvgMap(): Promise<LoadedMap> {
  const response = await fetch(mapSvgUrl);
  const svgText = await response.text();

  const parser = new DOMParser();
  const svgDocument = parser.parseFromString(svgText, 'image/svg+xml');
  const pathElements = svgDocument.querySelectorAll('path[id]');

  const nodeLookup = buildNodeLookup();
  const loadedMap: LoadedMap = new Map();

  for (const pathElement of pathElements) {
    const pathId = pathElement.getAttribute('id');
    const pathData = pathElement.getAttribute('d');

    if (!pathId || !pathData) continue;

    const nodeMetadata = nodeLookup.get(pathId);
    if (!nodeMetadata) continue;

    const center = computePathCentroid(pathData);

    const loadedNode: LoadedMapNode = {
      node: nodeMetadata,
      pathData,
      center,
    };

    loadedMap.set(pathId, loadedNode);
  }

  return loadedMap;
}
