import type { MapEdge } from './mapData';

export class MapGraph {
  private adjacencyList: Map<string, Set<string>> = new Map();

  constructor(edges: readonly MapEdge[]) {
    this.buildAdjacencyList(edges);
  }

  private buildAdjacencyList(edges: readonly MapEdge[]) {
    for (const edge of edges) {
      this.addBidirectionalEdge(edge.from, edge.to);
    }
  }

  private addBidirectionalEdge(nodeA: string, nodeB: string) {
    if (!this.adjacencyList.has(nodeA)) {
      this.adjacencyList.set(nodeA, new Set());
    }
    if (!this.adjacencyList.has(nodeB)) {
      this.adjacencyList.set(nodeB, new Set());
    }
    this.adjacencyList.get(nodeA)!.add(nodeB);
    this.adjacencyList.get(nodeB)!.add(nodeA);
  }

  public getNeighbors(nodeId: string): string[] {
    const neighbors = this.adjacencyList.get(nodeId);
    if (!neighbors) return [];
    return Array.from(neighbors);
  }

  public isConnected(nodeA: string, nodeB: string): boolean {
    const neighbors = this.adjacencyList.get(nodeA);
    if (!neighbors) return false;
    return neighbors.has(nodeB);
  }

  public findPath(fromNodeId: string, toNodeId: string): string[] {
    if (fromNodeId === toNodeId) return [fromNodeId];
    if (!this.adjacencyList.has(fromNodeId)) return [];
    if (!this.adjacencyList.has(toNodeId)) return [];

    const visited = new Set<string>();
    const parentMap = new Map<string, string>();
    const queue: string[] = [fromNodeId];
    visited.add(fromNodeId);

    while (queue.length > 0) {
      const currentNode = queue.shift()!;

      if (currentNode === toNodeId) {
        return this.reconstructPath(parentMap, fromNodeId, toNodeId);
      }

      const neighbors = this.adjacencyList.get(currentNode);
      if (!neighbors) continue;

      for (const neighbor of neighbors) {
        if (visited.has(neighbor)) continue;
        visited.add(neighbor);
        parentMap.set(neighbor, currentNode);
        queue.push(neighbor);
      }
    }

    return [];
  }

  private reconstructPath(
    parentMap: Map<string, string>,
    fromNodeId: string,
    toNodeId: string,
  ): string[] {
    const path: string[] = [];
    let current: string | undefined = toNodeId;

    while (current !== undefined) {
      path.unshift(current);
      if (current === fromNodeId) break;
      current = parentMap.get(current);
    }

    return path;
  }
}
