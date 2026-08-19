export type Point = { x: number; y: number };
export type Category = 'ativacao' | 'alimentacao' | 'servico' | 'loja' | 'produto';
export type Poi = Point & { id: string; name: string; category: Category; floor: string; description: string; nodeId: string; color: string };
export type RouteNode = Point & { id: string; links: string[] };
export type Venue = {
  id: string; name: string; shortName: string; kind: 'evento' | 'shopping' | 'mercado';
  city: string; address: string; latitude: number; longitude: number; radiusMeters: number;
  floors: string[]; pois: Poi[]; routeNodes: RouteNode[];
};
