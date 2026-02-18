
export interface Coordinate {
  lat: number;
  lng: number;
}

export interface Building {
  id: string;
  currentName: string;
  oldName?: string;
  nodeId: string;
  description: string;
  category: 'academic' | 'administrative' | 'residential' | 'amenity' | 'landmark';
  image?: string;
}

export interface Node {
  id: string;
  lat: number;
  lng: number;
  name?: string;
}

export interface Edge {
  source: string;
  target: string;
  weight: number; // Distance in meters
  pathPoints?: Coordinate[]; // Intermediate points for non-straight paths
}

export interface CampusGraph {
  nodes: Node[];
  edges: Edge[];
}

export interface RouteResult {
  path: Node[];
  distance: number;
  estimatedMinutes: number;
}
