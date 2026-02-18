
import { Building, CampusGraph, Node, Edge } from '../types';

// Mock University Campus Data (Example: Centered around a generic location)
export const BUILDINGS: Building[] = [
  {
    id: 'b1',
    currentName: 'Main Administration Block',
    oldName: 'The Registry',
    nodeId: 'n1',
    description: 'The administrative heart of the campus. Houses the Vice Chancellor\'s office.',
    category: 'administrative',
    image: 'https://picsum.photos/seed/admin/400/300'
  },
  {
    id: 'b2',
    currentName: 'Turing Computer Science Center',
    oldName: 'Old Lab Wing',
    nodeId: 'n2',
    description: 'Modernized facility for Computer Science and Engineering students.',
    category: 'academic',
    image: 'https://picsum.photos/seed/cs/400/300'
  },
  {
    id: 'b3',
    currentName: 'Raman Physics Laboratory',
    oldName: 'The Science Block',
    nodeId: 'n3',
    description: 'Historic physics lab where several breakthroughs were made.',
    category: 'academic',
    image: 'https://picsum.photos/seed/physics/400/300'
  },
  {
    id: 'b4',
    currentName: 'Central Library & Digital Hub',
    oldName: 'General Library',
    nodeId: 'n4',
    description: 'Renovated in 2022 to include high-speed internet and co-working spaces.',
    category: 'amenity',
    image: 'https://picsum.photos/seed/library/400/300'
  },
  {
    id: 'b5',
    currentName: 'Tagore Cultural Hall',
    oldName: 'The Open Stage',
    nodeId: 'n5',
    description: 'The main venue for alumni meets and university festivals.',
    category: 'landmark',
    image: 'https://picsum.photos/seed/hall/400/300'
  },
  {
    id: 'b6',
    currentName: 'Heritage Boys Hostel',
    oldName: 'Block A Hostel',
    nodeId: 'n6',
    description: 'The oldest residential wing on campus.',
    category: 'residential',
    image: 'https://picsum.photos/seed/hostel/400/300'
  },
  {
    id: 'b7',
    currentName: 'University Main Gate',
    nodeId: 'n7',
    description: 'The primary entrance to the university.',
    category: 'landmark',
    image: 'https://picsum.photos/seed/gate/400/300'
  }
];

// Graph Nodes (Vertices)
export const CAMPUS_NODES: Node[] = [
  { id: 'n1', lat: 12.9716, lng: 77.5946, name: 'Admin Block' },
  { id: 'n2', lat: 12.9730, lng: 77.5960, name: 'CS Dept' },
  { id: 'n3', lat: 12.9745, lng: 77.5950, name: 'Physics Dept' },
  { id: 'n4', lat: 12.9725, lng: 77.5935, name: 'Library' },
  { id: 'n5', lat: 12.9735, lng: 77.5925, name: 'Auditorium' },
  { id: 'n6', lat: 12.9750, lng: 77.5915, name: 'Hostel' },
  { id: 'n7', lat: 12.9705, lng: 77.5940, name: 'Entrance' },
  // Intersection nodes (no building assigned)
  { id: 'x1', lat: 12.9722, lng: 77.5945, name: 'Central Junction' },
  { id: 'x2', lat: 12.9738, lng: 77.5940, name: 'North Corridor' }
];

// Graph Edges (Connections)
export const CAMPUS_EDGES: Edge[] = [
  { source: 'n7', target: 'n1', weight: 150 },
  { source: 'n1', target: 'x1', weight: 80 },
  { source: 'x1', target: 'n4', weight: 120 },
  { source: 'x1', target: 'n2', weight: 200 },
  { source: 'n2', target: 'n3', weight: 150 },
  { source: 'n3', target: 'x2', weight: 100 },
  { source: 'x2', target: 'n5', weight: 140 },
  { source: 'x2', target: 'n6', weight: 250 },
  { source: 'n4', target: 'n5', weight: 180 },
  { source: 'x1', target: 'x2', weight: 220 }
];

export const CAMPUS_GRAPH: CampusGraph = {
  nodes: CAMPUS_NODES,
  edges: CAMPUS_EDGES
};
