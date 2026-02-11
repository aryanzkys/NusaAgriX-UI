import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const DeviceMonitor = () => {
  const { role } = useApp();
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [filterZone, setFilterZone] = useState('Semua Zona');
  const [filterStatus, setFilterStatus] = useState('Semua Status');

  const devices = [
    { id: '8F-2A-99', name: 'Sensor Tanah T-102', zone: 'Zona Utara', lastSeen: '2 menit lalu', signal: '-65 dBm', status: 'Online', type: 'water_drop' },
    { id: '4B-11-C3', name: 'Sensor Suhu T-205', zone: 'Zona Selatan', lastSeen: '1 jam lalu', signal: '-92 dBm', status: 'Suspect', type: 'thermostat' },
    { id: '99-AA-01', name: 'Sensor pH P-001', zone: 'Greenhouse 1', lastSeen: '2 hari lalu', signal: '-- dBm', status: 'Offline', type: 'opacity' },
    { id: '12-DD-44', name: 'Sensor Cahaya L-55', zone: 'Zona Utara', lastSeen: '5 menit lalu', signal: '-70 dBm', status: 'Online', type: 'wb_sunny' },
    { id: '77-FF-22', name: 'Sensor Angin W-09', zone: 'Zona Timur', lastSeen: '10 menit lalu', signal: '-60 dBm', status: 'Online', type: 'air' },
  ];

  const filteredDevices = devices.filter(d => {
    if (filterZone !== 'Semua Zona' && d.zone !== filterZone) return false;
    if (filterStatus !== 'Semua Status' && d.status !== filterStatus) return false;
    return true;
  });

  return (
    <div className="flex-1 overflow-auto p-6 relative h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Pemantauan Perangkat</h1>
        <div className="flex items-center gap-4">
          <div className="relative">
            <span className="material-icons-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">search</span>
            <input className="pl-10 pr-4 py-2 w-64 bg-gray-50 dark:bg-surface-dark border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent placeholder-gray-500" placeholder="Cari ID Perangkat..." type="text"/>
          </div>
          <button className="p-2 text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-white transition-colors">
            <span className="material-icons-outlined">notifications</span>
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[
          { title: 'Total Perangkat', value: '1,248', change: '+12', color: 'text-gray-900 dark:text-white', barColor: 'bg-primary' },
          { title: 'Online', value: '1,180', sub: '94%', color: 'text-green-600 dark:text-green-400', barColor: 'bg-green-500' },
          { title: 'Suspect / Warning', value: '42', sub: '15%', color: 'text-yellow-600 dark:text-yellow-400', barColor: 'bg-yellow-500' },
          { title: 'Offline', value: '26', sub: '5%', color: 'text-red-600 dark:text-red-400', barColor: 'bg-red-500' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white dark:bg-surface-dark border border-gray-200 dark:border-border-dark rounded-xl p-4 flex flex-col shadow-sm">
            <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">{stat.title}</span>
            <div className="flex items-end justify-between">
              <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
              {stat.change ? (
                <span className="text-xs text-green-500 bg-green-500/10 px-2 py-0.5 rounded flex items-center gap-1">
                  <span className="material-icons-outlined text-[10px]">arrow_upward</span> {stat.change}
                </span>
              ) : (
                <div className="w-16 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div className={`${stat.barColor} h-full`} style={{ width: stat.sub ? stat.sub.replace('%', '') + '%' : '100%' }}></div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Filters & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-2">
          <div className="relative group">
            <select
              className="appearance-none bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 py-2 pl-3 pr-8 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary cursor-pointer"
              value={filterZone}
              onChange={(e) => setFilterZone(e.target.value)}
            >
              <option>Semua Zona</option>
              <option>Zona Utara</option>
              <option>Zona Selatan</option>
              <option>Greenhouse 1</option>
            </select>
            <span className="material-icons-outlined absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-base pointer-events-none">expand_more</span>
          </div>
          <div className="relative group">
            <select
              className="appearance-none bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 py-2 pl-3 pr-8 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary cursor-pointer"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option>Semua Status</option>
              <option>Online</option>
              <option>Suspect</option>
              <option>Offline</option>
            </select>
            <span className="material-icons-outlined absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-base pointer-events-none">expand_more</span>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-primary/20">
          <span className="material-icons-outlined text-sm">add</span>
          Tambah Perangkat
        </button>
      </div>

      {/* Data Table */}
      <div className="bg-white dark:bg-surface-dark border border-gray-200 dark:border-border-dark rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600 dark:text-gray-400">
            <thead className="bg-gray-50 dark:bg-background-dark/50 border-b border-gray-200 dark:border-border-dark text-xs uppercase font-semibold text-gray-500 dark:text-gray-400">
              <tr>
                <th className="px-6 py-4">Label Perangkat</th>
                <th className="px-6 py-4">Zona</th>
                <th className="px-6 py-4">Terakhir Aktif</th>
                <th className="px-6 py-4">Kekuatan Sinyal</th>
                <th className="px-6 py-4">Status Kesehatan</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-border-dark">
              {filteredDevices.map((device) => (
                <tr
                  key={device.id}
                  className={`cursor-pointer transition-colors ${selectedDevice?.id === device.id ? 'bg-primary/5 dark:bg-primary/10 border-l-4 border-l-primary' : 'hover:bg-gray-50 dark:hover:bg-primary/5 border-l-4 border-l-transparent'}`}
                  onClick={() => setSelectedDevice(device)}
                >
                  <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded bg-gray-100 dark:bg-gray-800 flex items-center justify-center ${device.status === 'Suspect' ? 'text-yellow-600 dark:text-yellow-500' : device.status === 'Offline' ? 'text-red-500' : 'text-primary'}`}>
                        <span className="material-icons-outlined text-base">{device.type}</span>
                      </div>
                      <div>
                        <div>{device.name}</div>
                        <div className="text-xs text-gray-500 font-mono">ID: {device.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">{device.zone}</td>
                  <td className="px-6 py-4 text-gray-500">{device.lastSeen}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2" title={device.signal}>
                      <span className={`material-icons-outlined text-lg ${device.status === 'Suspect' ? 'text-yellow-500' : device.status === 'Offline' ? 'text-red-500' : 'text-green-500'}`}>
                        {device.status === 'Offline' ? 'signal_cellular_connected_no_internet_4_bar' : 'signal_cellular_alt'}
                      </span>
                      <span className="text-xs font-mono">{device.signal}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                      device.status === 'Online'
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800'
                        : device.status === 'Suspect'
                        ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800'
                        : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        device.status === 'Online' ? 'bg-green-500 animate-pulse' : device.status === 'Suspect' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}></span>
                      {device.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
                      <span className="material-icons-outlined">more_vert</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Diagnostic Modal */}
      {selectedDevice && (
        <div className="absolute inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedDevice(null)}>
          <div className="bg-white dark:bg-background-dark border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]" onClick={e => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-gray-200 dark:border-border-dark flex items-center justify-between bg-gray-50 dark:bg-surface-dark">
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg ${selectedDevice.status === 'Suspect' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-500' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'}`}>
                  <span className="material-icons-outlined text-xl">{selectedDevice.type}</span>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Diagnostik: {selectedDevice.name}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-mono text-gray-500 dark:text-gray-400">ID: {selectedDevice.id}</span>
                    <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                    <span className={`text-xs font-medium ${selectedDevice.status === 'Suspect' ? 'text-yellow-600 dark:text-yellow-400' : 'text-green-600 dark:text-green-400'}`}>Status: {selectedDevice.status}</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setSelectedDevice(null)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
                <span className="material-icons-outlined">close</span>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              {/* AI Insight Alert */}
              {selectedDevice.status === 'Suspect' && (
                <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-900/30 rounded-lg p-4 flex gap-3">
                  <span className="material-icons-outlined text-yellow-600 dark:text-yellow-500 flex-shrink-0">auto_fix_high</span>
                  <div>
                    <h4 className="text-sm font-bold text-yellow-800 dark:text-yellow-400 mb-1">Deteksi Anomali AI</h4>
                    <p className="text-xs text-yellow-700 dark:text-yellow-300/80 leading-relaxed">
                      Pola data tidak wajar terdeteksi pada pukul 14:00. Variansi pembacaan melebihi ambang batas toleransi (±15%). Sistem merekomendasikan pemeriksaan fisik atau reset kunci akses.
                    </p>
                  </div>
                </div>
              )}

              {/* Chart Section */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Grafik Variansi Pembacaan</h3>
                  <select className="bg-transparent text-xs border border-gray-300 dark:border-gray-700 rounded px-2 py-1 text-gray-600 dark:text-gray-400">
                    <option>24 Jam Terakhir</option>
                    <option>7 Hari Terakhir</option>
                  </select>
                </div>
                {/* CSS Chart */}
                <div className="h-48 w-full bg-gray-50 dark:bg-surface-dark rounded-lg border border-gray-200 dark:border-border-dark relative overflow-hidden flex items-end justify-between px-2 pt-4 pb-0">
                  <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none opacity-20">
                    {[...Array(4)].map((_, i) => <div key={i} className="w-full h-px bg-gray-400 border-dashed border-t border-gray-400"></div>)}
                  </div>
                  {[30, 35, 32, 38, 45, 42, 85, 60, 55, 48, 45, 40, 35, 32, 30].map((h, i) => (
                    <div
                      key={i}
                      className={`w-[4%] rounded-t-sm transition-all relative group ${h > 80 ? 'bg-yellow-500/80 hover:bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]' : 'bg-primary/20 hover:bg-primary/40'}`}
                      style={{ height: `${h}%` }}
                      title={`${8+i}:00`}
                    ></div>
                  ))}
                  <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[10px] text-gray-400 mt-2 px-2 font-mono">
                    <span>08:00</span>
                    <span className="text-yellow-500 font-bold">14:00</span>
                    <span>22:00</span>
                  </div>
                </div>
              </div>

              {/* Key Value Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-3 bg-gray-50 dark:bg-surface-dark border border-gray-200 dark:border-border-dark rounded-lg">
                  <div className="text-xs text-gray-500 mb-1">Firmware</div>
                  <div className="font-mono text-sm text-gray-900 dark:text-white">v2.4.1</div>
                </div>
                <div className="p-3 bg-gray-50 dark:bg-surface-dark border border-gray-200 dark:border-border-dark rounded-lg">
                  <div className="text-xs text-gray-500 mb-1">Tegangan</div>
                  <div className="font-mono text-sm text-gray-900 dark:text-white">3.7 V</div>
                </div>
                <div className="p-3 bg-gray-50 dark:bg-surface-dark border border-gray-200 dark:border-border-dark rounded-lg">
                  <div className="text-xs text-gray-500 mb-1">Paket Hilang</div>
                  <div className="font-mono text-sm text-yellow-600 dark:text-yellow-500">2.4%</div>
                </div>
                <div className="p-3 bg-gray-50 dark:bg-surface-dark border border-gray-200 dark:border-border-dark rounded-lg">
                  <div className="text-xs text-gray-500 mb-1">Uptime</div>
                  <div className="font-mono text-sm text-gray-900 dark:text-white">14d 2h</div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-gray-200 dark:border-border-dark bg-gray-50 dark:bg-surface-dark flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="material-icons-outlined text-sm">info</span>
                Akses Admin Diperlukan
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedDevice(null)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  Batal
                </button>
                {role === 'ADMIN' && (
                  <button className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover text-white text-sm font-medium rounded-lg shadow-lg shadow-primary/20 transition-all active:scale-95">
                    <span className="material-icons-outlined text-sm">vpn_key</span>
                    Putar Kunci Akses
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeviceMonitor;
