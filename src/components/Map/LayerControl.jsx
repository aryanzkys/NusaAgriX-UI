import React from 'react';

const LayerControl = ({ activeLayer, setActiveLayer }) => {
  const layers = [
    { id: 'moisture', name: 'Kelembapan', sub: 'Soil Moisture Index', icon: 'water_drop', color: 'text-blue-400', bg: 'bg-blue-500/20' },
    { id: 'pest', name: 'Risiko Hama', sub: 'AI Prediction Model', icon: 'pest_control', color: 'text-red-400', bg: 'bg-red-500/20' },
    { id: 'ndvi', name: 'NDVI', sub: 'Vegetation Index', icon: 'grass', color: 'text-green-400', bg: 'bg-green-500/20' },
    { id: 'stress', name: 'Stres Tanaman', sub: 'Heat & Water Stress', icon: 'warning_amber', color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
  ];

  return (
    <div className="absolute top-6 right-6 z-20 w-72 bg-surface-dark border border-border-dark rounded-xl shadow-2xl overflow-hidden">
      <div className="bg-primary/10 px-4 py-3 border-b border-border-dark flex justify-between items-center">
        <h3 className="text-sm font-semibold text-white flex items-center">
          <span className="material-icons-outlined text-lg mr-2">layers</span>
          Kontrol Lapisan
        </h3>
        <button className="text-gray-400 hover:text-white">
          <span className="material-icons-round text-lg">close</span>
        </button>
      </div>
      <div className="p-4 space-y-4">
        {layers.map((layer) => (
          <div
            key={layer.id}
            className={`flex items-center justify-between cursor-pointer transition-opacity ${activeLayer === layer.id ? 'opacity-100' : 'opacity-70 hover:opacity-100'}`}
            onClick={() => setActiveLayer(layer.id)}
          >
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-lg ${layer.bg} flex items-center justify-center mr-3 ${layer.color}`}>
                <span className="material-icons-round text-lg">{layer.icon}</span>
              </div>
              <div>
                <p className={`text-sm font-medium ${activeLayer === layer.id ? 'text-white' : 'text-gray-300'}`}>{layer.name}</p>
                <p className="text-[10px] text-gray-500">{layer.sub}</p>
              </div>
            </div>
            <div className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${activeLayer === layer.id ? 'bg-primary' : 'bg-gray-600'}`}>
              <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${activeLayer === layer.id ? 'translate-x-4' : 'translate-x-1'}`} />
            </div>
          </div>
        ))}

        {/* Dynamic Legend based on Active Layer */}
        <div className="mt-4 pt-4 border-t border-border-dark">
          <p className="text-[10px] font-semibold text-gray-400 uppercase mb-2">Legenda {layers.find(l => l.id === activeLayer)?.name}</p>
          <div className="h-2 rounded-full bg-gradient-to-r from-red-500 via-yellow-500 to-primary w-full mb-1"></div>
          <div className="flex justify-between text-[10px] text-gray-500">
            <span>Rendah</span>
            <span>Optimal</span>
            <span>Tinggi</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LayerControl;
