import React from 'react';

const Reports = () => {
  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-hidden h-full">
      {/* Top Bar / Filter Header */}
      <header className="bg-white dark:bg-surface-dark border-b border-gray-200 dark:border-border-dark px-6 py-4 sticky top-0 z-10 shadow-sm flex-shrink-0">
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Laporan Performa</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Analisa efisiensi dan kepatuhan operasional kebun</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
            {/* Farm Selector */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="material-icons text-gray-400 text-lg">location_on</span>
              </div>
              <select className="pl-10 pr-8 py-2.5 bg-gray-50 dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none appearance-none min-w-[160px] cursor-pointer">
                <option>Kebun A - Blok 4</option>
                <option>Kebun A - Blok 2</option>
                <option>Kebun B - Blok 1</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <span className="material-icons text-gray-400 text-lg">expand_more</span>
              </div>
            </div>
            {/* Date Range */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="material-icons text-gray-400 text-lg">date_range</span>
              </div>
              <select className="pl-10 pr-8 py-2.5 bg-gray-50 dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none appearance-none min-w-[180px] cursor-pointer">
                <option>Bulan Ini (Mar 2024)</option>
                <option>Kuartal Terakhir (Q4 2023)</option>
                <option>Tahun Lalu (2023)</option>
                <option>Kustom...</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <span className="material-icons text-gray-400 text-lg">expand_more</span>
              </div>
            </div>
            {/* Baseline Compare */}
            <div className="flex items-center gap-2 px-3 py-2.5 bg-gray-50 dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-lg">
              <span className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">VS</span>
              <select className="bg-transparent border-none text-sm text-gray-700 dark:text-gray-200 focus:ring-0 p-0 pr-6 outline-none cursor-pointer">
                <option>Rata-rata Historis</option>
                <option>Target KPI</option>
                <option>Periode Sebelumnya</option>
              </select>
            </div>
            {/* Generate Button */}
            <button className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-primary/20 ml-auto xl:ml-2">
              <span className="material-icons text-lg">autorenew</span>
              Generasi Laporan
            </button>
          </div>
        </div>
      </header>

      {/* Scrollable Dashboard Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* KPI Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* KPI 1: Water Efficiency */}
          <div className="bg-white dark:bg-surface-dark p-5 rounded-xl border border-gray-200 dark:border-border-dark shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="material-icons text-6xl text-blue-500">water_drop</span>
            </div>
            <div className="flex flex-col h-full justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Efisiensi Air</p>
                <h3 className="text-3xl font-bold text-gray-800 dark:text-white">84%</h3>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span className="flex items-center text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded text-sm font-medium">
                  <span className="material-icons text-sm mr-1">trending_up</span>
                  +18%
                </span>
                <span className="text-xs text-gray-400">dari baseline</span>
              </div>
            </div>
          </div>
          {/* KPI 2: Recommendation Compliance */}
          <div className="bg-white dark:bg-surface-dark p-5 rounded-xl border border-gray-200 dark:border-border-dark shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="material-icons text-6xl text-primary">verified_user</span>
            </div>
            <div className="flex flex-col h-full justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Kepatuhan Rekomendasi AI</p>
                <h3 className="text-3xl font-bold text-gray-800 dark:text-white">94%</h3>
              </div>
              <div className="mt-4 w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: '94%' }}></div>
              </div>
              <p className="text-xs text-gray-400 mt-2">Tingkat adopsi rekomendasi pemupukan & irigasi</p>
            </div>
          </div>
          {/* KPI 3: Pest Reduction */}
          <div className="bg-white dark:bg-surface-dark p-5 rounded-xl border border-gray-200 dark:border-border-dark shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="material-icons text-6xl text-red-500">pest_control</span>
            </div>
            <div className="flex flex-col h-full justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Penurunan Peringatan Hama</p>
                <h3 className="text-3xl font-bold text-gray-800 dark:text-white">-32%</h3>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span className="flex items-center text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded text-sm font-medium">
                  <span className="material-icons text-sm mr-1">arrow_downward</span>
                  Signifikan
                </span>
                <span className="text-xs text-gray-400">deteksi dini berhasil</span>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Chart: Before vs After */}
          <div className="lg:col-span-2 bg-white dark:bg-surface-dark p-6 rounded-xl border border-gray-200 dark:border-border-dark shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Penggunaan Air: Sebelum vs Sesudah AI</h3>
              <div className="flex gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-gray-300 dark:bg-gray-600"></div>
                  <span className="text-gray-500 dark:text-gray-400">Sebelum (Manual)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-primary"></div>
                  <span className="text-gray-500 dark:text-gray-400">Sesudah (AI Driven)</span>
                </div>
              </div>
            </div>
            {/* CSS Bar Chart Implementation */}
            <div className="relative h-64 flex items-end justify-between gap-2 md:gap-8 px-2">
              {/* Y Axis Lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none z-0">
                <div className="border-t border-gray-100 dark:border-gray-700/50 w-full h-0"></div>
                <div className="border-t border-gray-100 dark:border-gray-700/50 w-full h-0"></div>
                <div className="border-t border-gray-100 dark:border-gray-700/50 w-full h-0"></div>
                <div className="border-t border-gray-100 dark:border-gray-700/50 w-full h-0"></div>
                <div className="border-t border-gray-200 dark:border-gray-700 w-full h-0"></div>
              </div>
              {/* Data Groups */}
              {[
                { label: 'Minggu 1', before: 80, after: 60 },
                { label: 'Minggu 2', before: 85, after: 55 },
                { label: 'Minggu 3', before: 90, after: 65 },
                { label: 'Minggu 4', before: 75, after: 45 },
              ].map((data, idx) => (
                <div key={idx} className="relative z-10 flex-1 flex flex-col items-center group cursor-pointer">
                  <div className="w-full flex justify-center gap-1 h-full items-end">
                    <div className="w-3 md:w-8 bg-gray-300 dark:bg-gray-600 rounded-t-sm relative group-hover:bg-gray-400 transition-all" style={{ height: `${data.before}%` }}></div>
                    <div className="w-3 md:w-8 bg-primary rounded-t-sm relative group-hover:bg-primary-hover transition-all" style={{ height: `${data.after}%` }}></div>
                  </div>
                  <span className="mt-3 text-xs text-gray-500 dark:text-gray-400">{data.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Secondary Visual: Pest Alerts */}
          <div className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-gray-200 dark:border-border-dark shadow-sm flex flex-col">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Distribusi Status Kesehatan</h3>
            <div className="flex-1 flex flex-col justify-center gap-6">
              {[
                { label: 'Sehat Optimal', value: 72, color: 'bg-primary text-primary dark:text-emerald-400' },
                { label: 'Butuh Perhatian', value: 21, color: 'bg-yellow-500 text-yellow-500' },
                { label: 'Terindikasi Hama', value: 7, color: 'bg-red-500 text-red-500' },
              ].map((stat, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600 dark:text-gray-300">{stat.label}</span>
                    <span className={`font-bold ${stat.color.split(' ')[1]}`}>{stat.value}%</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5">
                    <div className={`${stat.color.split(' ')[0]} h-2.5 rounded-full`} style={{ width: `${stat.value}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-primary/5 dark:bg-primary/10 rounded-lg border border-primary/10">
              <div className="flex items-start gap-3">
                <span className="material-icons text-primary dark:text-emerald-400">insights</span>
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-white">Insight AI</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Area Blok 4 menunjukkan peningkatan kesehatan 12% setelah penyesuaian irigasi otomatis minggu lalu.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Report Repository List */}
        <div className="bg-white dark:bg-surface-dark rounded-xl border border-gray-200 dark:border-border-dark shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-border-dark flex justify-between items-center bg-gray-50 dark:bg-background-dark">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Arsip Laporan Terbaru</h3>
            <button className="text-sm text-primary dark:text-emerald-400 font-medium hover:underline">Lihat Semua</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 dark:bg-surface-dark text-gray-500 dark:text-gray-400 font-medium border-b border-gray-200 dark:border-border-dark">
                <tr>
                  <th className="px-6 py-3">Nama Laporan</th>
                  <th className="px-6 py-3">Kebun/Blok</th>
                  <th className="px-6 py-3">Periode</th>
                  <th className="px-6 py-3">Dibuat Oleh</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-border-dark">
                {[
                  { name: 'Laporan_Mingguan_4_2024.pdf', block: 'Kebun A - Blok 4', period: '1 Mar - 7 Mar 2024', author: 'System (Auto)', status: 'Selesai', icon: 'picture_as_pdf', iconColor: 'text-red-500' },
                  { name: 'Analisa_Hama_Bulanan.pdf', block: 'Kebun B - Semua Blok', period: 'Februari 2024', author: 'Budi Santoso', status: 'Selesai', icon: 'picture_as_pdf', iconColor: 'text-red-500' },
                  { name: 'Raw_Data_Sensor_Q1.csv', block: 'Kebun A - Blok 2', period: 'Q1 2024', author: 'Budi Santoso', status: 'Processing', icon: 'description', iconColor: 'text-blue-500' },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4 font-medium text-gray-800 dark:text-white flex items-center gap-3">
                      <span className={`material-icons ${row.iconColor} text-xl`}>{row.icon}</span>
                      {row.name}
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{row.block}</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{row.period}</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-300">{row.author}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${row.status === 'Selesai' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className={`text-gray-400 hover:text-primary dark:hover:text-emerald-400 transition-colors ${row.status === 'Processing' ? 'cursor-not-allowed opacity-50' : ''}`} disabled={row.status === 'Processing'}>
                        <span className="material-icons">download</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-gray-50 dark:bg-surface-dark px-6 py-3 border-t border-gray-200 dark:border-border-dark flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
            <span>Menampilkan 3 dari 124 laporan</span>
            <div className="flex gap-1">
              <button className="px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50" disabled>Prev</button>
              <button className="px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
