import { describe, expect, it } from 'vitest';
import { haversineMeters, routeDistanceMeters, shortestPath } from './routing';
const nodes = [
  { id: 'a', x: 0, y: 0, links: ['b'] }, { id: 'b', x: 3, y: 0, links: ['a', 'c'] }, { id: 'c', x: 3, y: 4, links: ['b'] },
];
describe('indoor routing', () => {
  it('finds a connected path', () => expect(shortestPath(nodes, 'a', 'c').map((n) => n.id)).toEqual(['a', 'b', 'c']));
  it('rejects an unknown destination', () => expect(shortestPath(nodes, 'a', 'missing')).toEqual([]));
  it('estimates meters', () => expect(routeDistanceMeters(nodes, 100)).toBe(7));
  it('measures identical coordinates', () => expect(haversineMeters(-23.5, -46.6, -23.5, -46.6)).toBe(0));
});
