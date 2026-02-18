
import React, { useState, useMemo } from 'react';
import { Search, MapPin, Navigation, Info, ChevronRight, Clock, Map as MapIcon } from 'lucide-react';
import { BUILDINGS, CAMPUS_GRAPH } from './data/campusData';
import { calculateDijkstra } from './utils/routing';
import { RouteResult, Building } from './types';
import CampusMap from './components/CampusMap';
import GeminiAssistant from './components/GeminiAssistant';

const App: React.FC = () => {
  const [sourceId, setSourceId] = useState<string>('');
  const [targetId, setTargetId] = useState<string>('');
  const [activeBuildingId, setActiveBuildingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showRoutes, setShowRoutes] = useState(false);

  const route = useMemo(() => {
    if (!sourceId || !targetId) return null;
    const sourceNodeId = BUILDINGS.find(b => b.id === sourceId)?.nodeId;
    const targetNodeId = BUILDINGS.find(b => b.id === targetId)?.nodeId;
    if (!sourceNodeId || !targetNodeId) return null;

    return calculateDijkstra(CAMPUS_GRAPH, sourceNodeId, targetNodeId);
  }, [sourceId, targetId]);

  const filteredBuildings = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return BUILDINGS.filter(b => 
      b.currentName.toLowerCase().includes(q) || 
      (b.oldName && b.oldName.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const activeBuilding = useMemo(() => 
    BUILDINGS.find(b => b.id === activeBuildingId), 
  [activeBuildingId]);

  return (
    <div className="flex flex-col h-screen w-full bg-slate-50">
      {/* Header */}
      <header className="bg-blue-800 text-white p-4 shadow-md z-20 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2">
          <div className="bg-white p-1.5 rounded-lg text-blue-800">
            <MapIcon size={20} />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-none">CampusNavigator</h1>
            <p className="text-[10px] text-blue-200 uppercase tracking-widest font-semibold">Alumni Edition</p>
          </div>
        </div>
        <button 
          onClick={() => setShowRoutes(!showRoutes)}
          className={`p-2 rounded-full transition-colors ${showRoutes ? 'bg-blue-700' : 'bg-transparent'}`}
        >
          <Navigation size={22} />
        </button>
      </header>

      {/* Main Container */}
      <main className="flex-1 relative overflow-hidden flex flex-col md:flex-row">
        
        {/* Sidebar / Controls Overlay */}
        <div className={`absolute top-0 left-0 h-full w-full md:w-80 bg-white shadow-xl z-20 transition-transform duration-300 transform ${showRoutes ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 border-r border-slate-200 flex flex-col`}>
          
          <div className="p-4 border-b border-slate-100 shrink-0">
            <h2 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
              <Navigation size={18} className="text-blue-600" />
              Plan Your Route
            </h2>
            
            <div className="space-y-3">
              <div className="relative">
                <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Current Location</label>
                <select 
                  value={sourceId}
                  onChange={(e) => setSourceId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 text-sm focus:ring-2 focus:ring-blue-500 appearance-none"
                >
                  <option value="">Choose source...</option>
                  {BUILDINGS.map(b => (
                    <option key={b.id} value={b.id}>{b.currentName}</option>
                  ))}
                </select>
              </div>

              <div className="relative">
                <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Destination</label>
                <select 
                  value={targetId}
                  onChange={(e) => setTargetId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2 px-3 text-sm focus:ring-2 focus:ring-blue-500 appearance-none"
                >
                  <option value="">Choose destination...</option>
                  {BUILDINGS.map(b => (
                    <option key={b.id} value={b.id}>{b.currentName}</option>
                  ))}
                </select>
              </div>
            </div>

            {route && (
              <div className="mt-4 p-3 bg-blue-50 rounded-xl border border-blue-100">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 text-blue-700">
                    <Navigation size={16} />
                    <span className="font-bold text-sm">{route.distance}m</span>
                  </div>
                  <div className="flex items-center gap-2 text-blue-700">
                    <Clock size={16} />
                    <span className="font-bold text-sm">~{route.estimatedMinutes} mins</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            <div className="mb-4 relative">
              <input 
                type="text"
                placeholder="Search buildings or departments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-blue-500"
              />
              <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
            </div>

            <div className="space-y-2">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Campus Highlights</p>
              {filteredBuildings.map(b => (
                <button 
                  key={b.id}
                  onClick={() => {
                    setActiveBuildingId(b.id);
                    if (window.innerWidth < 768) setShowRoutes(false);
                  }}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left ${activeBuildingId === b.id ? 'bg-blue-600 text-white shadow-lg' : 'bg-white hover:bg-slate-50 border border-slate-100'}`}
                >
                  <div className={`p-2 rounded-lg ${activeBuildingId === b.id ? 'bg-blue-500' : 'bg-slate-100'}`}>
                    <MapPin size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate">{b.currentName}</p>
                    {b.oldName && (
                      <p className={`text-[10px] ${activeBuildingId === b.id ? 'text-blue-100' : 'text-slate-500'}`}>Formerly: {b.oldName}</p>
                    )}
                  </div>
                  <ChevronRight size={14} className={activeBuildingId === b.id ? 'text-blue-200' : 'text-slate-300'} />
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Collapse Button */}
          <button 
            onClick={() => setShowRoutes(false)}
            className="md:hidden w-full p-4 bg-slate-50 border-t border-slate-200 text-slate-500 font-bold text-sm"
          >
            Collapse Controls
          </button>
        </div>

        {/* Map Area */}
        <div className="flex-1 relative z-10">
          <CampusMap 
            route={route} 
            selectedBuildingId={activeBuildingId} 
            onBuildingSelect={(id) => setActiveBuildingId(id)}
          />

          {/* Building Details Overlay */}
          {activeBuilding && (
            <div className="absolute bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-80 bg-white rounded-2xl shadow-2xl z-20 overflow-hidden border border-slate-100 animate-slide-up">
              <div className="relative h-32 overflow-hidden">
                <img 
                  src={activeBuilding.image || 'https://picsum.photos/400/300'} 
                  alt={activeBuilding.currentName}
                  className="w-full h-full object-cover"
                />
                <button 
                  onClick={() => setActiveBuildingId(null)}
                  className="absolute top-2 right-2 bg-black/30 hover:bg-black/50 text-white p-1.5 rounded-full transition-colors"
                >
                  <Search size={16} />
                </button>
                <div className="absolute top-2 left-2 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                  {activeBuilding.category}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-slate-800 leading-tight">{activeBuilding.currentName}</h3>
                {activeBuilding.oldName && (
                  <p className="text-blue-600 text-[11px] font-bold mt-1 uppercase tracking-tighter">Known to you as: {activeBuilding.oldName}</p>
                )}
                <p className="text-slate-500 text-xs mt-2 leading-relaxed">
                  {activeBuilding.description}
                </p>
                <div className="mt-4 flex gap-2">
                  <button 
                    onClick={() => {
                      setTargetId(activeBuilding.id);
                      setShowRoutes(true);
                    }}
                    className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-bold text-xs flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors"
                  >
                    <Navigation size={14} /> Navigate Here
                  </button>
                  <button className="p-2 border border-slate-200 rounded-lg text-slate-400 hover:text-blue-600 transition-colors">
                    <Info size={18} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Gemini AI Assistant Integration */}
      <GeminiAssistant />

      {/* Footer / Status Bar (Mobile Only) */}
      <footer className="md:hidden bg-white border-t border-slate-200 py-3 px-6 flex justify-between items-center shrink-0 z-30">
        <button 
          onClick={() => { setShowRoutes(true); setSearchQuery(''); }}
          className="flex flex-col items-center gap-1 text-slate-400 hover:text-blue-600 transition-colors"
        >
          <Search size={20} />
          <span className="text-[10px] font-bold uppercase">Explore</span>
        </button>
        <button 
          onClick={() => setShowRoutes(true)}
          className="flex flex-col items-center gap-1 text-blue-600 transition-colors"
        >
          <Navigation size={20} />
          <span className="text-[10px] font-bold uppercase">Routes</span>
        </button>
        <button 
          onClick={() => setActiveBuildingId(null)}
          className="flex flex-col items-center gap-1 text-slate-400 hover:text-blue-600 transition-colors"
        >
          <MapPin size={20} />
          <span className="text-[10px] font-bold uppercase">Map</span>
        </button>
      </footer>

      <style>{`
        @keyframes slide-up {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default App;
