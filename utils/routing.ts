
import { CampusGraph, Node, RouteResult } from '../types';

export function calculateDijkstra(
  graph: CampusGraph,
  sourceId: string,
  targetId: string
): RouteResult | null {
  const distances: Record<string, number> = {};
  const previous: Record<string, string | null> = {};
  const nodes = new Set<string>();

  graph.nodes.forEach(node => {
    distances[node.id] = Infinity;
    previous[node.id] = null;
    nodes.add(node.id);
  });

  distances[sourceId] = 0;

  while (nodes.size > 0) {
    let smallest = null;
    for (const node of nodes) {
      if (smallest === null || distances[node] < distances[smallest]) {
        smallest = node;
      }
    }

    if (smallest === null || distances[smallest] === Infinity || smallest === targetId) {
      break;
    }

    nodes.delete(smallest);

    // Find neighbors
    const neighbors = graph.edges.filter(edge => edge.source === smallest || edge.target === smallest);

    for (const edge of neighbors) {
      const alt = distances[smallest] + edge.weight;
      const neighborId = edge.source === smallest ? edge.target : edge.source;

      if (alt < distances[neighborId]) {
        distances[neighborId] = alt;
        previous[neighborId] = smallest;
      }
    }
  }

  // Backtrack to find path
  const pathNodes: Node[] = [];
  let currentId: string | null = targetId;

  if (distances[targetId] === Infinity) return null;

  while (currentId !== null) {
    const nodeObj = graph.nodes.find(n => n.id === currentId);
    if (nodeObj) pathNodes.unshift(nodeObj);
    currentId = previous[currentId] || null;
  }

  const distance = distances[targetId];
  // Average walking speed ~1.4 meters per second -> ~84 meters per minute
  const estimatedMinutes = Math.round(distance / 80);

  return {
    path: pathNodes,
    distance,
    estimatedMinutes
  };
}
