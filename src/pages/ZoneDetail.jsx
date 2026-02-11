import React from 'react';

const ZoneDetail = () => {
  return (
    <div className="flex-1 relative h-full flex overflow-hidden">
      {/* Map Layer (Background) */}
      <div className="absolute inset-0 z-0 bg-background-dark overflow-hidden">
        {/* Satellite Map Placeholder */}
        <div className="relative w-full h-full">
          <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80')] bg-cover bg-center opacity-60 mix-blend-overlay grayscale-[30%]" />

          {/* SVG Overlay for Zone A-12 Highlight */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }} viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice">
            <path className="drop-shadow-[0_0_15px_rgba(74,222,128,0.5)]" d="M400,300 L650,280 L700,500 L450,550 Z" fill="rgba(31, 77, 57, 0.4)" stroke="#4ade80" strokeWidth="2" />
            <g transform="translate(530, 420)">
              <rect fill="#1f4d39" width="80" height="30" rx="4" x="-40" y="-15" />
              <text fill="white" fontFamily="Inter" fontSize="12" fontWeight="600" textAnchor="middle" x="0" y="5">ZONA A-12</text>
            </g>
          </svg>

          {/* Map Controls */}
          <div className="absolute bottom-6 left-6 flex flex-col gap-2 z-10">
            <button className="w-10 h-10 bg-[#1a2421]/90 backdrop-blur text-white rounded-lg border border-white/10 flex items-center justify-center hover:bg-primary/80 transition shadow-lg">
              <span className="material-icons">add</span>
            </button>
            <button className="w-10 h-10 bg-[#1a2421]/90 backdrop-blur text-white rounded-lg border border-white/10 flex items-center justify-center hover:bg-primary/80 transition shadow-lg">
              <span className="material-icons">remove</span>
            </button>
            <button className="w-10 h-10 bg-[#1a2421]/90 backdrop-blur text-white rounded-lg border border-white/10 flex items-center justify-center hover:bg-primary/80 transition shadow-lg mt-2">
              <span className="material-icons">layers</span>
            </button>
          </div>

          {/* Location Label */}
          <div className="absolute top-6 left-6 bg-[#1a2421]/80 backdrop-blur px-4 py-2 rounded-full border border-white/10 text-xs text-white/80 font-medium z-10 flex items-center gap-2">
            <span className="material-icons text-primary text-sm">location_on</span>
            Perkebunan Nusa Dua, Indonesia
          </div>
        </div>
      </div>

      {/* Right Side Panel */}
      <aside className="absolute right-0 top-0 bottom-0 w-full md:w-[480px] bg-[#1a2421]/95 backdrop-blur-md border-l border-white/10 z-20 shadow-2xl flex flex-col h-full">
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/10 flex justify-between items-start bg-[#1a2421]">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-xl font-bold text-white tracking-tight">Zona A-12</h1>
              <span className="px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 text-[10px] font-bold uppercase tracking-wider border border-green-500/30">Aktif</span>
            </div>
            <p className="text-xs text-gray-400 flex items-center gap-1">
              <span className="material-icons text-[12px]">schedule</span>
              Diperbarui 2 menit yang lalu
            </p>
          </div>
          <button className="text-gray-400 hover:text-white transition">
            <span className="material-icons">close</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
          {/* Telemetry Chart Card */}
          <div className="bg-white/5 rounded-xl border border-white/5 p-4 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-sm font-semibold text-gray-200">Telemetri Real-time (24 Jam)</h2>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-gray-400 uppercase tracking-wide">Smoothing</span>
                <button className="w-8 h-4 bg-primary rounded-full relative transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary/50 focus:ring-offset-[#1a2421]">
                  <span className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full shadow-sm transition-transform"></span>
                </button>
              </div>
            </div>

            {/* Chart Visualization */}
            <div className="h-40 w-full relative">
               <div className="absolute inset-0 flex flex-col justify-between text-[10px] text-gray-600 font-mono">
                  {[...Array(5)].map((_, i) => <div key={i} className="border-b border-white/5 w-full h-0"></div>)}
               </div>
               <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path className="drop-shadow-[0_0_4px_rgba(6,182,212,0.5)] opacity-80" d="M0,60 C20,55 40,70 60,65 C80,60 90,85 100,90" fill="none" stroke="#06b6d4" strokeWidth="2" />
                  <path className="drop-shadow-[0_0_4px_rgba(245,158,11,0.5)] opacity-90" d="M0,40 C15,35 30,30 50,45 C70,60 85,30 100,25" fill="none" stroke="#f59e0b" strokeWidth="2" />
               </svg>
            </div>
            <div className="flex gap-4 mt-3 justify-center">
              <div className="flex items-center gap-2">
                <div className="w-3 h-1 bg-cyan-500 rounded-full"></div>
                <span className="text-xs text-gray-400">Kelembapan</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-1 bg-amber-500 rounded-full"></div>
                <span className="text-xs text-gray-400">Suhu</span>
              </div>
            </div>
          </div>

          {/* AI Recommendation Card */}
          <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl border border-primary/30 p-5 relative overflow-hidden">
             <div className="flex justify-between items-start mb-4 relative z-10">
               <div className="flex items-center gap-2">
                 <span className="material-icons text-primary-light text-xl">water_drop</span>
                 <h3 className="text-sm font-semibold text-primary-light uppercase tracking-wider">Rekomendasi Irigasi</h3>
               </div>
               <div className="flex items-center gap-1.5 px-2.5 py-1 bg-primary/20 rounded-full border border-primary/20">
                 <span className="material-icons text-xs text-primary-light">verified</span>
                 <span className="text-xs font-medium text-white">Conf: 0.81</span>
               </div>
             </div>
             <div className="relative z-10">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-3xl font-bold text-white">Irigasi dalam 4 jam</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300 mb-4">
                  <span className="material-icons text-sm opacity-70">timer</span>
                  <span className="text-sm">Durasi yang disarankan: <strong className="text-white">25 menit</strong></span>
                </div>
                <div className="w-full bg-black/20 rounded-full h-1.5 mb-2 overflow-hidden">
                  <div className="bg-primary-light h-1.5 rounded-full w-2/3"></div>
                </div>
                <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                  <span>Sekarang</span>
                  <span>Target: 16:00 WIB</span>
                </div>
             </div>
          </div>

          {/* AI Explanation Accordion */}
          <div className="bg-white/5 rounded-xl border border-white/5 overflow-hidden">
            <button className="w-full px-5 py-4 flex justify-between items-center bg-white/5 hover:bg-white/10 transition-colors group text-left">
              <div className="flex items-center gap-3">
                <div className="p-1.5 bg-indigo-500/20 rounded-lg text-indigo-400">
                  <span className="material-icons text-lg">auto_awesome</span>
                </div>
                <span className="text-sm font-semibold text-gray-200 group-hover:text-white transition-colors">Penjelasan AI</span>
              </div>
              <span className="material-icons text-gray-500 group-hover:text-white transition-transform transform rotate-180">expand_more</span>
            </button>
            <div className="px-5 pb-5 pt-2">
               <p className="text-sm text-gray-300 leading-relaxed">
                  Tren kelembapan tanah menurun <span className="text-red-400 font-medium">15% lebih cepat</span> dari prediksi awal model karena anomali suhu udara lokal yang tinggi siang ini.
               </p>
               <div className="mt-3 p-3 bg-indigo-500/10 rounded border border-indigo-500/20 flex gap-3 items-start">
                  <span className="material-icons text-indigo-400 text-sm mt-0.5">info</span>
                  <p className="text-xs text-indigo-200">
                     Disarankan irigasi preventif untuk menjaga level kelembapan di atas ambang batas kritis (30%) sebelum malam hari.
                  </p>
               </div>
            </div>
          </div>

          {/* History */}
          <div className="space-y-3">
             <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-1">Riwayat Aktivitas</h4>
             <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-white/5">
                <div className="w-8 h-8 rounded-full bg-green-900/40 flex items-center justify-center border border-green-700/30">
                   <span className="material-icons text-green-400 text-xs">check</span>
                </div>
                <div className="flex-1">
                   <p className="text-sm text-gray-200 font-medium">Irigasi Selesai</p>
                   <p className="text-xs text-gray-500">Kemarin, 16:30 WIB • 30 mins</p>
                </div>
             </div>
             <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-white/5">
                <div className="w-8 h-8 rounded-full bg-yellow-900/40 flex items-center justify-center border border-yellow-700/30">
                   <span className="material-icons text-yellow-400 text-xs">warning</span>
                </div>
                <div className="flex-1">
                   <p className="text-sm text-gray-200 font-medium">Peringatan Suhu</p>
                   <p className="text-xs text-gray-500">Kemarin, 13:15 WIB • &gt;35°C</p>
                </div>
             </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-white/10 bg-[#1a2421] mt-auto">
          <div className="flex gap-3">
             <button className="flex-1 px-4 py-3 bg-white/5 hover:bg-white/10 text-white rounded-lg font-medium transition-colors border border-white/10 flex items-center justify-center gap-2 group">
                <span className="material-icons text-gray-400 group-hover:text-white transition text-sm">edit</span>
                Ubah Durasi
             </button>
             <button className="flex-[2] px-4 py-3 bg-primary hover:bg-primary-light text-white rounded-lg font-medium shadow-lg shadow-primary/20 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2">
                <span className="material-icons text-sm">check_circle</span>
                Tandai Selesai
             </button>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default ZoneDetail;
