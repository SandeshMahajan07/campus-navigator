
import React, { useEffect, useRef } from 'react';
// Fix: Import Leaflet library and its associated CSS to ensure map rendering and type support for the 'L' namespace.
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { BUILDINGS, CAMPUS_NODES } from '../data/campusData';
import { RouteResult } from '../types';

interface CampusMapProps {
  route: RouteResult | null;
  selectedBuildingId: string | null;
  onBuildingSelect: (id: string) => void;
}

const CampusMap: React.FC<CampusMapProps> = ({ route, selectedBuildingId, onBuildingSelect }) => {
  // Fix: Reference the L namespace for proper typing of Leaflet objects.
  const mapRef = useRef<L.Map | null>(null);
  const routeLayerRef = useRef<L.Polyline | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});

  useEffect(() => {
    // Initialize map
    if (!mapRef.current) {
      // Fix: Use the L object from the imported leaflet package to initialize the map.
      mapRef.current = L.map('map-container', {
        center: [12.9725, 77.5940],
        zoom: 17,
        zoomControl: false
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(mapRef.current);

      L.control.zoom({ position: 'topright' }).addTo(mapRef.current);

      // Add building markers
      BUILDINGS.forEach(b => {
        const node = CAMPUS_NODES.find(n => n.id === b.nodeId);
        if (node) {
          const marker = L.marker([node.lat, node.lng], {
            icon: L.divIcon({
              className: 'custom-div-icon',
              html: `<div class="bg-blue-600 w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-white text-[10px] font-bold">B</div>`,
              iconSize: [24, 24],
              iconAnchor: [12, 12]
            })
          })
          .addTo(mapRef.current!)
          .bindPopup(`<b>${b.currentName}</b><br/>${b.oldName ? `(Old: ${b.oldName})` : ''}`)
          .on('click', () => onBuildingSelect(b.id));

          markersRef.current[b.id] = marker;
        }
      });
    }

    return () => {
      // Cleanup: Remove the map instance on unmount to prevent memory leaks and initialization errors in Strict Mode.
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [onBuildingSelect]);

  // Handle route display
  useEffect(() => {
    if (mapRef.current && route) {
      if (routeLayerRef.current) {
        mapRef.current.removeLayer(routeLayerRef.current);
      }

      // Fix: Explicitly cast points to L.LatLngExpression for type safety.
      const points = route.path.map(n => [n.lat, n.lng] as L.LatLngExpression);
      routeLayerRef.current = L.polyline(points, {
        color: '#2563eb',
        weight: 6,
        opacity: 0.8,
        dashArray: '10, 10',
        lineCap: 'round'
      }).addTo(mapRef.current);

      mapRef.current.fitBounds(routeLayerRef.current.getBounds(), { padding: [50, 50] });
    } else if (mapRef.current && !route && routeLayerRef.current) {
      mapRef.current.removeLayer(routeLayerRef.current);
      routeLayerRef.current = null;
    }
  }, [route]);

  // Handle building focus
  useEffect(() => {
    if (selectedBuildingId && markersRef.current[selectedBuildingId]) {
      const marker = markersRef.current[selectedBuildingId];
      mapRef.current?.panTo(marker.getLatLng());
      marker.openPopup();
    }
  }, [selectedBuildingId]);

  return <div id="map-container" className="h-full w-full" />;
};

export default CampusMap;
