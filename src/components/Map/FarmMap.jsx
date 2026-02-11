import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FarmMap = ({ activeLayer }) => {
  const navigate = useNavigate();
  const [hoveredZone, setHoveredZone] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const zones = [
    { id: 'Z-A42', status: 'SEHAT', moisture: 68, temp: 28, pest: 'Low', path: 'M 200 150 L 500 120 L 550 400 L 250 450 Z', center: { x: 380, y: 280 } },
    { id: 'Z-B01', status: 'WASPADA', moisture: 45, temp: 32, pest: 'Medium', path: 'M 560 110 L 850 80 L 900 350 L 600 390 Z', center: { x: 730, y: 240 } },
    { id: 'Z-C12', status: 'BAHAYA', moisture: 30, temp: 35, pest: 'High', path: 'M 260 480 L 580 420 L 620 650 L 300 700 Z', center: { x: 440, y: 560 } },
  ];

  const getFillColor = (zone) => {
    switch (activeLayer) {
      case 'moisture':
        return zone.moisture > 60 ? 'rgba(31, 77, 57, 0.6)' : zone.moisture > 40 ? 'rgba(234, 179, 8, 0.4)' : 'rgba(239, 68, 68, 0.4)';
      case 'pest':
        return zone.pest === 'Low' ? 'rgba(31, 77, 57, 0.4)' : zone.pest === 'Medium' ? 'rgba(234, 179, 8, 0.4)' : 'rgba(239, 68, 68, 0.6)';
      case 'ndvi':
        return 'rgba(31, 77, 57, 0.5)'; // Mock NDVI
      case 'stress':
        return zone.status === 'SEHAT' ? 'rgba(31, 77, 57, 0.2)' : zone.status === 'WASPADA' ? 'rgba(234, 179, 8, 0.4)' : 'rgba(239, 68, 68, 0.6)';
      default:
        return 'rgba(31, 77, 57, 0.4)';
    }
  };

  const getStrokeColor = (zone) => {
    if (activeLayer === 'stress') {
        return zone.status === 'SEHAT' ? '#1f4d39' : zone.status === 'WASPADA' ? '#eab308' : '#ef4444';
    }
    return '#1f4d39';
  };

  const handleMouseEnter = (e, zone) => {
    setHoveredZone(zone);
    // Calculate position relative to the SVG or container
    // For simplicity using fixed offsets or the zone center for now,
    // but typically we'd use e.clientX/Y with some offset relative to the viewport.
    // However, the reference HTML places the tooltip absolutely at specific coordinates.
    // I'll simulate this by using the zone center.
  };

  const handleMouseLeave = () => {
    setHoveredZone(null);
  };

  return (
    <div className="relative w-full h-full bg-neutral-900 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 bg-neutral-900">
        <div className="w-full h-full opacity-40 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80')] bg-cover bg-center grayscale contrast-125 brightness-50" />
      </div>

      {/* SVG Overlay */}
      <svg className="absolute inset-0 w-full h-full z-10" viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(31, 77, 57, 0.3)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {zones.map((zone) => (
          <path
            key={zone.id}
            d={zone.path}
            fill={getFillColor(zone)}
            stroke={getStrokeColor(zone)}
            strokeWidth="2"
            className="cursor-pointer transition-all duration-300 hover:opacity-80 hover:stroke-white hover:stroke-[3px] filter drop-shadow-lg"
            onMouseEnter={(e) => handleMouseEnter(e, zone)}
            onMouseLeave={handleMouseLeave}
            onClick={() => navigate(`/zone-detail`)} // Navigate to detail on click
          />
        ))}
      </svg>

      {/* Tooltip */}
      {hoveredZone && (
        <div
            className="absolute z-20 w-64 bg-surface-dark border border-border-dark rounded-xl shadow-xl backdrop-blur-md bg-opacity-90 animate-fade-in-up pointer-events-none"
            style={{
                left: `${hoveredZone.center.x}px`,
                top: `${hoveredZone.center.y - 180}px`,
                transform: 'translateX(-50%)'
            }}
        >
          <div className="p-3 border-b border-border-dark flex justify-between items-center">
            <span className="text-xs font-bold text-gray-400 tracking-wider">{hoveredZone.id}</span>
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${hoveredZone.status === 'SEHAT' ? 'bg-green-500/20 text-green-400 border-green-500/30' : hoveredZone.status === 'WASPADA' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30'}`}>
              {hoveredZone.status}
            </span>
          </div>
          <div className="p-3 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center text-gray-400 text-xs">
                <span className="material-icons-round text-sm mr-1.5 text-blue-400">water_drop</span>
                Kelembapan
              </div>
              <span className="text-sm font-mono font-bold text-white">{hoveredZone.moisture}%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center text-gray-400 text-xs">
                <span className="material-icons-round text-sm mr-1.5 text-orange-400">thermostat</span>
                Suhu Tanah
              </div>
              <span className="text-sm font-mono font-bold text-white">{hoveredZone.temp}°C</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center text-gray-400 text-xs">
                <span className="material-icons-round text-sm mr-1.5 text-red-400">pest_control</span>
                Risiko Hama
              </div>
              <span className="text-xs font-bold text-green-400">{hoveredZone.pest}</span>
            </div>

            {/* Mini Chart */}
            <div className="mt-2 pt-2 border-t border-border-dark">
               <div className="flex items-end justify-between h-8 gap-1">
                 {[40, 60, 55, 75, 68].map((h, i) => (
                    <div key={i} className="w-full bg-primary/20 rounded-sm h-full relative">
                      <div className="absolute bottom-0 w-full bg-primary rounded-sm" style={{ height: `${h}%` }}></div>
                    </div>
                 ))}
               </div>
               <p className="text-[10px] text-gray-500 mt-1 text-center">Tren Kelembapan (7 Hari)</p>
            </div>
          </div>
          <div className="tooltip-arrow absolute bottom-[-6px] left-1/2 ml-[-6px] w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-[#1e2a25]"></div>
        </div>
      )}

      {/* Floating Bottom Info */}
      <div className="absolute bottom-6 left-6 z-20 flex space-x-3 pointer-events-none">
        <div className="bg-surface-dark border border-border-dark px-3 py-1.5 rounded-lg shadow-lg flex items-center space-x-3">
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-500 font-mono">LAT</span>
            <span className="text-xs text-gray-300 font-mono">-6.2088</span>
          </div>
          <div className="w-px h-6 bg-border-dark"></div>
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-500 font-mono">LONG</span>
            <span className="text-xs text-gray-300 font-mono">106.8456</span>
          </div>
        </div>
        <div className="bg-surface-dark border border-border-dark px-3 py-1.5 rounded-lg shadow-lg flex items-center justify-center min-w-[80px]">
          <span className="text-xs text-gray-300 font-mono">1 : 5000</span>
        </div>
      </div>

      {/* Zoom Controls */}
      <div className="absolute bottom-6 right-6 z-20 flex flex-col space-y-2 pointer-events-auto">
        <button className="w-10 h-10 bg-surface-dark border border-border-dark hover:bg-border-dark text-white rounded-lg shadow-lg flex items-center justify-center transition-colors">
          <span className="material-icons-round">add</span>
        </button>
        <button className="w-10 h-10 bg-surface-dark border border-border-dark hover:bg-border-dark text-white rounded-lg shadow-lg flex items-center justify-center transition-colors">
          <span className="material-icons-round">remove</span>
        </button>
        <button className="w-10 h-10 bg-surface-dark border border-border-dark hover:bg-border-dark text-white rounded-lg shadow-lg flex items-center justify-center transition-colors mt-2">
          <span className="material-icons-round text-primary">my_location</span>
        </button>
      </div>
    </div>
  );
};

export default FarmMap;
