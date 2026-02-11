import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const NutrientPlan = () => {
  const { role } = useApp();
  const [selectedZone, setSelectedZone] = useState('Z-01');
  const [planActive, setPlanActive] = useState(false);

  const zones = [
    { id: 'Z-01', area: 2.5, n: 145, p: 60, k: 85, stress: 'Tinggi', stressColor: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400', updated: '2j lalu', alert: true },
    { id: 'Z-02', area: 1.8, n: 110, p: 45, k: 70, stress: 'Normal', stressColor: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400', updated: '2j lalu', alert: false },
    { id: 'Z-03', area: 3.2, n: 125, p: 55, k: 90, stress: 'Sedang', stressColor: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400', updated: '2j lalu', alert: false },
    { id: 'Z-04', area: 2.0, n: 130, p: 50, k: 75, stress: 'Normal', stressColor: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400', updated: '3j lalu', alert: false },
    { id: 'Z-05', area: 1.5, n: 115, p: 40, k: 65, stress: 'Normal', stressColor: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400', updated: '3j lalu', alert: false },
    { id: 'Z-06', area: 4.1, n: 150, p: 70, k: 95, stress: 'Tinggi', stressColor: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400', updated: '3j lalu', alert: true },
  ];

  const activeZoneData = zones.find(z => z.id === selectedZone);

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-background-light dark:bg-background-dark relative">
      {/* Header & Controls */}
      <header className="px-6 py-6 pb-2">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              Preskripsi Nutrisi Presisi
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border border-yellow-200 dark:border-yellow-700/50">
                Draft
              </span>
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Optimasi pemupukan berbasis AI untuk Musim Hujan 2024.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {(role === 'ADMIN' || role === 'MANAGER') && (
              <div className="flex items-center mr-4">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 mr-3">Aktifkan Rencana</span>
                <div
                  className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in cursor-pointer"
                  onClick={() => setPlanActive(!planActive)}
                >
                  <div className={`w-12 h-6 rounded-full transition-colors duration-300 ease-in-out ${planActive ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-700'}`}></div>
                  <div className={`absolute left-0 top-0 w-6 h-6 rounded-full bg-white border-4 border-gray-300 dark:border-gray-600 appearance-none cursor-pointer transition-transform duration-300 ease-in-out ${planActive ? 'transform translate-x-6 border-primary' : ''}`}></div>
                </div>
              </div>
            )}
            <div className="h-8 w-px bg-gray-300 dark:bg-border-dark mx-1"></div>
            <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white dark:bg-surface-dark dark:text-gray-200 border border-gray-300 dark:border-border-dark rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors">
              <span className="material-icons-round text-base">picture_as_pdf</span>
              PDF
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-hover rounded-lg shadow-sm shadow-primary/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors">
              <span className="material-icons-round text-base">download</span>
              Ekspor CSV
            </button>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="bg-surface-light dark:bg-surface-dark p-4 rounded-xl border border-gray-200 dark:border-border-dark shadow-sm grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          {/* Season Filter */}
          <div className="relative">
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wider">Musim Tanam</label>
            <div className="relative">
              <select className="block w-full pl-3 pr-10 py-2.5 text-sm border-gray-300 dark:border-border-dark focus:ring-primary focus:border-primary rounded-lg bg-gray-50 dark:bg-background-dark dark:text-white appearance-none cursor-pointer transition-shadow">
                <option>Musim Hujan 2024 (MH-1)</option>
                <option>Musim Kemarau 2023 (MK-2)</option>
                <option>Musim Kemarau 2023 (MK-1)</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                <span className="material-icons-round text-lg">expand_more</span>
              </div>
            </div>
          </div>
          {/* Version Filter */}
          <div className="relative">
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wider">Versi Rencana</label>
            <div className="relative">
              <select className="block w-full pl-3 pr-10 py-2.5 text-sm border-gray-300 dark:border-border-dark focus:ring-primary focus:border-primary rounded-lg bg-gray-50 dark:bg-background-dark dark:text-white appearance-none cursor-pointer transition-shadow">
                <option>v3.2 - Optimized (Latest)</option>
                <option>v3.1 - Manual Adjustment</option>
                <option>v3.0 - Initial AI Generation</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                <span className="material-icons-round text-lg">history</span>
              </div>
            </div>
          </div>
          {/* Search/Filter */}
          <div className="relative md:col-span-2">
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wider">Cari Zona</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="material-icons-round text-gray-400">search</span>
              </div>
              <input className="block w-full pl-10 pr-3 py-2.5 text-sm border-gray-300 dark:border-border-dark rounded-lg bg-gray-50 dark:bg-background-dark text-gray-900 dark:text-white placeholder-gray-500 focus:ring-primary focus:border-primary" placeholder="Cari ID Zona (contoh: Z-05)..." type="text"/>
            </div>
          </div>
        </div>
      </header>

      {/* Split View Content */}
      <div className="flex-1 flex overflow-hidden px-6 pb-6 gap-6">
        {/* Left Panel: Data Table */}
        <div className="flex-1 bg-surface-light dark:bg-surface-dark rounded-xl border border-gray-200 dark:border-border-dark shadow-sm flex flex-col overflow-hidden">
          {/* Table Header (Sticky) */}
          <div className="bg-gray-50 dark:bg-[#1a2420] border-b border-gray-200 dark:border-border-dark px-4 py-3 grid grid-cols-12 gap-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            <div className="col-span-2">ID Zona</div>
            <div className="col-span-1 text-right">Luas (Ha)</div>
            <div className="col-span-2 text-right text-blue-600 dark:text-blue-400">Rek. N (Kg)</div>
            <div className="col-span-2 text-right text-amber-600 dark:text-amber-400">Rek. P (Kg)</div>
            <div className="col-span-2 text-right text-purple-600 dark:text-purple-400">Rek. K (Kg)</div>
            <div className="col-span-2 text-center">Stress</div>
            <div className="col-span-1 text-right">Update</div>
          </div>
          {/* Table Body (Scrollable) */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-0">
            {zones.map((zone) => (
              <div
                key={zone.id}
                onClick={() => setSelectedZone(zone.id)}
                className={`group grid grid-cols-12 gap-4 items-center px-4 py-3.5 border-b border-gray-100 dark:border-border-dark hover:bg-primary/5 dark:hover:bg-primary/10 cursor-pointer transition-colors ${selectedZone === zone.id ? 'bg-primary/5 dark:bg-primary/10 border-l-4 border-l-primary' : 'border-l-4 border-l-transparent'}`}
              >
                <div className="col-span-2 flex items-center gap-2">
                  <span className="font-medium text-gray-900 dark:text-white">{zone.id}</span>
                  {zone.alert && <span className="bg-red-100 text-red-800 text-[10px] font-bold px-1.5 py-0.5 rounded dark:bg-red-900/40 dark:text-red-300">ALERT</span>}
                </div>
                <div className="col-span-1 text-right font-mono text-gray-600 dark:text-gray-300">{zone.area}</div>
                <div className="col-span-2 text-right font-mono font-medium text-gray-900 dark:text-white">{zone.n}</div>
                <div className="col-span-2 text-right font-mono font-medium text-gray-900 dark:text-white">{zone.p}</div>
                <div className="col-span-2 text-right font-mono font-medium text-gray-900 dark:text-white">{zone.k}</div>
                <div className="col-span-2 flex justify-center">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${zone.stressColor}`}>
                    <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${zone.stress === 'Tinggi' ? 'bg-red-500' : zone.stress === 'Sedang' ? 'bg-yellow-500' : 'bg-green-500'}`}></span>
                    {zone.stress}
                  </span>
                </div>
                <div className="col-span-1 text-right text-xs text-gray-500">{zone.updated}</div>
              </div>
            ))}
          </div>
          {/* Pagination */}
          <div className="border-t border-gray-200 dark:border-border-dark px-4 py-3 bg-gray-50 dark:bg-[#1a2420] flex items-center justify-between">
            <div className="text-xs text-gray-500 dark:text-gray-400">
              Menampilkan 1-6 dari 24 zona
            </div>
            <div className="flex items-center gap-2">
              <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-white/10 text-gray-500 disabled:opacity-50">
                <span className="material-icons-round text-lg">chevron_left</span>
              </button>
              <button className="p-1 rounded hover:bg-gray-200 dark:hover:bg-white/10 text-gray-500">
                <span className="material-icons-round text-lg">chevron_right</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel: Detail Panel (Rasional) */}
        {activeZoneData && (
          <aside className="w-[360px] bg-surface-light dark:bg-surface-dark rounded-xl border border-gray-200 dark:border-border-dark shadow-xl flex flex-col overflow-hidden hidden xl:flex">
            {/* Panel Header */}
            <div className="relative bg-gradient-to-br from-primary to-primary-light p-5">
              <div className="absolute top-0 right-0 p-2 opacity-20">
                <span className="material-icons-round text-6xl text-white">psychology</span>
              </div>
              <div className="relative z-10">
                <h2 className="text-white font-bold text-lg mb-0.5">Detail Zona: {activeZoneData.id}</h2>
                <p className="text-white/80 text-xs">Analisis AI & Rekomendasi</p>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-6">
              {/* Map Preview */}
              <div className="rounded-lg overflow-hidden h-32 w-full bg-gray-700 relative group">
                <img alt="Satellite view" className="w-full h-full object-cover opacity-75 group-hover:opacity-100 transition-opacity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMOY1X55ZAD8lif3HK7y54aIIsvqCeuAyXi9wTLkg1g6fOUTq0x55VxOytiGTCuWEfXJhuCg7Xt0dInOgiBvguzEj1rMk6kAeuzi4ujyxsPL7TGo0R0NmAX2UdoIeUVWJ3jX5_oeTHlm_iYJeGozIxGuiRZ1ld0DSPiWZOVF5M1GITIuMnZ--QnODRstTjaSqk33FHz6LriQ1gGmzpBQAx5lFqxH1e5wVikmnG3uFs0nC4denB3MkM5yHi6FrQooWR1-DKkDmkEuQ"/>
                {activeZoneData.stress === 'Tinggi' && (
                  <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-xs text-white flex items-center gap-1">
                    <span className="material-icons-round text-xs text-red-400">warning</span> Stress Tinggi
                  </div>
                )}
              </div>
              {/* Rasional Nutrisi Section */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="material-icons-round text-primary dark:text-emerald-400">auto_awesome</span>
                  <h3 className="font-bold text-gray-900 dark:text-white text-sm">Rasional Nutrisi</h3>
                </div>
                <div className="bg-primary/5 dark:bg-primary/10 border border-primary/10 dark:border-primary/20 rounded-lg p-4 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  <p className="mb-2">
                    <strong className="text-primary dark:text-emerald-400">Deteksi:</strong> AI mendeteksi defisiensi nitrogen (N) akut pada Zona {activeZoneData.id} akibat pencucian tanah (leaching) pasca hujan deras 3 hari lalu.
                  </p>
                  <p>
                    <strong className="text-primary dark:text-emerald-400">Tindakan:</strong> Rekomendasi Urea ditingkatkan <span className="font-mono bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300 px-1 rounded">+15%</span> dari standar untuk kompensasi. Kadar Kalium (K) dijaga stabil untuk ketahanan batang.
                  </p>
                </div>
              </div>
              {/* Mini Charts/Stats */}
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-sm mb-3">Perbandingan Historis (N)</h3>
                <div className="flex items-end gap-2 h-24 mb-2">
                  <div className="flex-1 flex flex-col justify-end group">
                    <div className="text-xs text-center mb-1 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">110</div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-t-sm h-[60%]"></div>
                    <div className="text-[10px] text-center mt-1 text-gray-500">MH-22</div>
                  </div>
                  <div className="flex-1 flex flex-col justify-end group">
                    <div className="text-xs text-center mb-1 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">115</div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-t-sm h-[65%]"></div>
                    <div className="text-[10px] text-center mt-1 text-gray-500">MK-23</div>
                  </div>
                  <div className="flex-1 flex flex-col justify-end group">
                    <div className="text-xs text-center mb-1 text-primary dark:text-emerald-400 font-bold">{activeZoneData.n}</div>
                    <div className="w-full bg-primary dark:bg-emerald-600 rounded-t-sm h-[85%] relative">
                      <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full animate-ping"></div>
                      <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <div className="text-[10px] text-center mt-1 font-bold text-primary dark:text-emerald-400">Saat Ini</div>
                  </div>
                </div>
              </div>
              {/* Action Buttons */}
              <div className="pt-4 border-t border-gray-200 dark:border-border-dark grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2 py-2 px-3 border border-gray-300 dark:border-gray-600 rounded-lg text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                   <span className="material-icons-round text-sm">edit</span>
                   Edit Manual
                </button>
                <button className="flex items-center justify-center gap-2 py-2 px-3 bg-primary/10 text-primary dark:text-emerald-400 hover:bg-primary/20 rounded-lg text-xs font-medium transition-colors">
                   <span className="material-icons-round text-sm">history</span>
                   Log Perubahan
                </button>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};

export default NutrientPlan;
