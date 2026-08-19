import { Point, RouteNode } from '../types';
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

export function shortestPath(nodes: RouteNode[], startId: string, endId: string): RouteNode[] {
  const byId = new Map(nodes.map((node) => [node.id, node]));
  if (!byId.has(startId) || !byId.has(endId)) return [];
  const remaining = new Set(nodes.map((node) => node.id));
  const distances = new Map(nodes.map((node) => [node.id, Infinity]));
  const previous = new Map<string, string>();
  distances.set(startId, 0);
  while (remaining.size) {
    const currentId = [...remaining].reduce((best, id) => (distances.get(id)! < distances.get(best)! ? id : best));
    remaining.delete(currentId);
    if (currentId === endId || distances.get(currentId) === Infinity) break;
    const current = byId.get(currentId)!;
    current.links.forEach((neighborId) => {
      if (!remaining.has(neighborId)) return;
      const neighbor = byId.get(neighborId);
      if (!neighbor) return;
      const candidate = distances.get(currentId)! + distance(current, neighbor);
      if (candidate < distances.get(neighborId)!) { distances.set(neighborId, candidate); previous.set(neighborId, currentId); }
    });
  }
  const path: RouteNode[] = [];
  let cursor: string | undefined = endId;
  while (cursor) {
    const node = byId.get(cursor);
    if (!node) return [];
    path.unshift(node);
    if (cursor === startId) return path;
    cursor = previous.get(cursor);
  }
  return [];
}

export function routeDistanceMeters(path: Point[], mapWidthMeters = 180) {
  const normalized = path.reduce((sum, point, index) => index ? sum + distance(path[index - 1], point) : 0, 0);
  return Math.max(0, Math.round((normalized / 100) * mapWidthMeters));
}

export function haversineMeters(lat1: number, lon1: number, lat2: number, lon2: number) {
  const rad = (degrees: number) => (degrees * Math.PI) / 180;
  const dLat = rad(lat2 - lat1); const dLon = rad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 6_371_000 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
