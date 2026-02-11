import React, { useState } from 'react';

const PestIntelligence = () => {
  const [selectedZone, setSelectedZone] = useState('ZONA A-12');

  const alerts = [
    { id: 1, type: 'Kritis', time: '10m yang lalu', title: 'Lonjakan Ulat Grayak', desc: 'Terdeteksi anomali pada sensor visual di Blok A-12.', zone: 'Zona A-12', score: 92, color: 'bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20 text-red-700 dark:text-red-400' },
    { id: 2, type: 'Peringatan', time: '45m yang lalu', title: 'Kelembapan Tinggi', desc: 'Potensi pertumbuhan jamur akibat kelembapan malam.', zone: 'Zona B-04', score: 68, color: 'bg-white dark:bg-surface-dark border-gray-200 dark:border-white/5 text-amber-700 dark:text-amber-400' },
    { id: 3, type: 'Peringatan', time: '2j yang lalu', title: 'Wereng Batang Coklat', desc: 'Peningkatan populasi minor terdeteksi di perimeter.', zone: 'Zona C-08', score: 55, color: 'bg-white dark:bg-surface-dark border-gray-200 dark:border-white/5 text-amber-700 dark:text-amber-400' },
  ];

  return (
    <div className="flex-1 flex overflow-hidden h-full relative">
      {/* Left Sidebar: Alerts */}
      <aside className="w-80 bg-white dark:bg-surface-dark border-r border-gray-200 dark:border-border-dark flex flex-col z-10 flex-shrink-0">
        <div className="p-5 border-b border-gray-200 dark:border-border-dark">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <span className="material-icons-round text-primary dark:text-green-400">warning_amber</span>
            Daftar Peringatan
          </h2>
          <div className="mt-4 flex gap-2">
            <button className="flex-1 py-1.5 px-3 rounded text-xs font-medium bg-primary text-white shadow-lg shadow-primary/20 transition-colors">Semua</button>
            <button className="flex-1 py-1.5 px-3 rounded text-xs font-medium bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10 transition-colors">Kritis</button>
            <button className="flex-1 py-1.5 px-3 rounded text-xs font-medium bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10 transition-colors">Peringatan</button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
          {alerts.map(alert => (
            <div key={alert.id} className={`group cursor-pointer p-4 rounded-lg border hover:border-primary/50 transition-all shadow-sm ${alert.color.split(' ')[0]} ${alert.color.split(' ')[1]} ${alert.color.split(' ')[2]}`}>
              <div className="flex justify-between items-start mb-2">
                <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide ${alert.type === 'Kritis' ? 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400'}`}>
                  {alert.type}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">{alert.time}</span>
              </div>
              <h3 className="font-medium text-gray-900 dark:text-gray-200 mb-1 group-hover:text-primary transition-colors">{alert.title}</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">{alert.desc}</p>
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-500">
                <span className="flex items-center gap-1"><span className="material-icons-round text-sm">place</span> {alert.zone}</span>
                <span className={`font-mono font-bold ${alert.type === 'Kritis' ? 'text-red-600 dark:text-red-400' : 'text-amber-600 dark:text-amber-400'}`}>Skor {alert.score}</span>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Center: Visual Map & Data */}
      <main className="flex-1 flex flex-col min-w-0 bg-background-light dark:bg-background-dark relative overflow-hidden">
        {/* Map Visualization Header */}
        <div className="absolute top-5 left-5 right-5 z-10 flex justify-between items-start pointer-events-none">
          <div className="bg-white/90 dark:bg-surface-dark/90 backdrop-blur-sm p-3 rounded-lg border border-gray-200 dark:border-white/10 shadow-lg pointer-events-auto">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Peta Risiko Kebun</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">Visualisasi Heatmap Real-time</p>
          </div>
          <div className="flex gap-2 pointer-events-auto">
            <div className="bg-white/90 dark:bg-surface-dark/90 backdrop-blur-sm px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 shadow-lg flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-risk-low"></span>
                <span className="text-xs font-medium text-gray-600 dark:text-gray-300">Rendah</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-risk-med"></span>
                <span className="text-xs font-medium text-gray-600 dark:text-gray-300">Sedang</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-risk-high"></span>
                <span className="text-xs font-medium text-gray-600 dark:text-gray-300">Tinggi</span>
              </div>
            </div>
          </div>
        </div>

        {/* Map Container */}
        <div className="flex-1 relative overflow-hidden map-grid bg-gray-100 dark:bg-[#121816]">
          <svg className="w-full h-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 800 500">
            <defs>
              <pattern id="grid-pest" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1"></path>
              </pattern>
              <filter id="glow-red">
                <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
                <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              <radialGradient id="gradient-red" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                <stop offset="0%" style={{stopColor:'rgb(239, 68, 68)', stopOpacity: 0.8}} />
                <stop offset="100%" style={{stopColor:'rgb(239, 68, 68)', stopOpacity: 0}} />
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pest)" />

            {/* Zone A-12 (Critical) */}
            <path className="cursor-pointer hover:fill-red-500/30 transition-all duration-300" d="M150,150 L350,150 L350,300 L150,300 Z" fill="rgba(239, 68, 68, 0.2)" filter="url(#glow-red)" stroke="#EF4444" strokeWidth="2" onClick={() => setSelectedZone('ZONA A-12')} />
            <circle cx="250" cy="225" r="40" fill="url(#gradient-red)" opacity="0.6" />
            <text x="250" y="225" fill="white" fontSize="12" fontWeight="bold" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter">ZONA A-12</text>

            {/* Zone B-04 (Warning) */}
            <path className="cursor-pointer hover:fill-amber-500/20 transition-all duration-300" d="M400,100 L650,100 L600,250 L400,250 Z" fill="rgba(245, 158, 11, 0.1)" stroke="#F59E0B" strokeWidth="1.5" onClick={() => setSelectedZone('ZONA B-04')} />
            <text x="500" y="175" fill="rgba(255,255,255,0.7)" fontSize="12" textAnchor="middle" dominantBaseline="middle" fontFamily="Inter">ZONA B-04</text>

            {/* Other Zones */}
            <path className="cursor-pointer hover:fill-green-500/10 transition-all duration-300" d="M150,350 L350,350 L350,450 L100,450 Z" fill="rgba(16, 185, 129, 0.05)" stroke="#10B981" strokeWidth="1" />
            <path className="cursor-pointer hover:fill-green-500/10 transition-all duration-300" d="M400,300 L700,300 L700,450 L400,450 Z" fill="rgba(16, 185, 129, 0.05)" stroke="#10B981" strokeWidth="1" />
          </svg>
        </div>

        {/* Bottom: Zone Table */}
        <div className="h-64 bg-white dark:bg-surface-dark border-t border-gray-200 dark:border-border-dark flex flex-col z-20 flex-shrink-0">
          <div className="px-6 py-3 border-b border-gray-200 dark:border-border-dark flex justify-between items-center bg-gray-50 dark:bg-background-dark">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider">Analisis Zona</h3>
            <button className="text-primary hover:text-primary-hover text-xs font-medium flex items-center gap-1 transition-colors">
              Lihat Laporan Lengkap <span className="material-icons-round text-sm">arrow_forward</span>
            </button>
          </div>
          <div className="overflow-auto flex-1 custom-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 bg-white dark:bg-surface-dark z-10 shadow-sm">
                <tr>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Nama Zona</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Tanaman</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Skor Risiko</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Tren (7 Hari)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-border-dark">
                <tr className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer group bg-red-50/50 dark:bg-red-500/5" onClick={() => setSelectedZone('ZONA A-12')}>
                  <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">Zona A-12</td>
                  <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">Jagung Hibrida</td>
                  <td className="px-6 py-3 whitespace-nowrap">
                    <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800 dark:bg-red-500/20 dark:text-red-400 border border-red-200 dark:border-red-500/30">Bahaya</span>
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap text-sm text-right font-mono font-bold text-red-600 dark:text-red-400">92/100</td>
                  <td className="px-6 py-3 whitespace-nowrap text-right">
                    <span className="text-xs text-red-500 font-bold">↑ 15%</span>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer" onClick={() => setSelectedZone('ZONA B-04')}>
                  <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">Zona B-04</td>
                  <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">Padi Ciherang</td>
                  <td className="px-6 py-3 whitespace-nowrap">
                    <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-400 border border-amber-200 dark:border-amber-500/30">Waspada</span>
                  </td>
                  <td className="px-6 py-3 whitespace-nowrap text-sm text-right font-mono font-bold text-amber-600 dark:text-amber-400">68/100</td>
                  <td className="px-6 py-3 whitespace-nowrap text-right">
                    <span className="text-xs text-amber-500 font-bold">↑ 5%</span>
                  </td>
                </tr>
                {/* ... more rows if needed */}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Right Panel: Inspector */}
      {selectedZone === 'ZONA A-12' && (
        <aside className="w-96 bg-surface-dark/95 backdrop-blur-md border-l border-gray-200 dark:border-border-dark p-6 flex flex-col gap-6 overflow-y-auto z-20 flex-shrink-0">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-primary dark:text-emerald-400 uppercase tracking-wider mb-2">Inspeksi Detail</div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{selectedZone}</h2>
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <span className="px-2 py-0.5 rounded bg-white/10 border border-white/10 text-xs">Jagung Hibrida</span>
              <span>•</span>
              <span>Luas: 2.4 Ha</span>
            </div>
          </div>

          {/* AI Insight Panel */}
          <div className="glass-panel p-5 rounded-xl shadow-lg relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/30 transition-all"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 rounded-md bg-gradient-to-br from-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/20">
                  <span className="material-icons-round text-white text-sm">auto_awesome</span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Analisis AI: Kenapa Risiko Tinggi?</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-red-500 shrink-0 shadow-[0_0_8px_rgba(239,68,68,0.6)]"></div>
                  <div>
                    <p className="text-sm font-medium text-gray-200">Lonjakan Kelembapan Malam</p>
                    <p className="text-xs text-gray-400 mt-0.5">Kelembapan relatif &gt;92% selama 3 malam berturut-turut memicu perkembangbiakan larva.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"></div>
                  <div>
                    <p className="text-sm font-medium text-gray-200">Curah Hujan Rendah</p>
                    <p className="text-xs text-gray-400 mt-0.5">Absennya hujan dalam 5 hari terakhir mengurangi mortalitas alami hama.</p>
                  </div>
                </div>
              </div>
              <button className="mt-5 w-full py-2 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-medium text-gray-300 transition-colors flex items-center justify-center gap-2">
                <span>Tanya AI Assistant</span>
                <span className="material-icons-round text-sm">chat</span>
              </button>
            </div>
          </div>

          {/* Prediction Graph (Mock) */}
          <div className="bg-white dark:bg-surface-dark border border-gray-200 dark:border-white/5 p-5 rounded-xl">
             <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Prediksi Risiko (7 Hari)</h3>
             </div>
             <div className="h-40 bg-gray-100 dark:bg-black/20 rounded relative">
                {/* Simplified Chart Mock */}
                <div className="absolute inset-0 flex items-end px-2 pb-2 justify-between">
                    {[40, 50, 60, 80, 85, 90, 92].map((h, i) => (
                        <div key={i} className="w-6 bg-red-500/50 rounded-t" style={{ height: `${h}%` }}></div>
                    ))}
                </div>
             </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-auto grid grid-cols-2 gap-3">
            <button className="py-2.5 px-4 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2">
              <span className="material-icons-round text-base">near_me</span>
              Kirim Drone
            </button>
            <button className="py-2.5 px-4 rounded-lg bg-surface-dark border border-gray-600 dark:border-white/10 hover:bg-white/5 text-gray-300 text-sm font-medium transition-colors flex items-center justify-center gap-2">
              <span className="material-icons-round text-base">assignment</span>
              Buat Tugas
            </button>
          </div>
        </aside>
      )}
    </div>
  );
};

export default PestIntelligence;
