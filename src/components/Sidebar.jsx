import React from 'react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Sidebar = () => {
  const { role, demoMode, setDemoMode } = useApp();

  const navItems = [
    { name: 'Ikhtisar', icon: 'dashboard', path: '/' },
    { name: 'Kebun', icon: 'agriculture', path: '/farms' },
    { name: 'Petak', icon: 'grid_on', path: '/plots' },
    { name: 'Zona', icon: 'layers', path: '/zone-detail' }, // Linking to detail for demo
    { name: 'Perangkat', icon: 'sensors', path: '/devices' },
    { name: 'Irigasi', icon: 'water_drop', path: '/irrigation' },
  ];

  const analyticsItems = [
    { name: 'Kecerdasan Hama', icon: 'pest_control', path: '/pest-intelligence' },
    { name: 'Rencana Nutrisi', icon: 'compost', path: '/nutrient-plan' },
    { name: 'Aktivitas', icon: 'history_edu', path: '/activity' },
    { name: 'Laporan', icon: 'analytics', path: '/reports' },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-background-dark border-r border-gray-200 dark:border-border-dark flex flex-col z-30 flex-shrink-0 transition-all duration-300 h-screen overflow-hidden">
      {/* Brand */}
      <div className="h-16 flex items-center px-6 border-b border-gray-200 dark:border-border-dark flex-shrink-0">
        <div className="w-8 h-8 rounded bg-primary flex items-center justify-center mr-3 flex-shrink-0">
          <span className="material-icons-round text-white text-xl">spa</span>
        </div>
        <h1 className="font-bold text-lg tracking-tight text-gray-900 dark:text-white">NusaAgriX</h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center px-3 py-2.5 rounded-lg group transition-colors relative ${
                isActive
                  ? 'bg-primary/10 text-primary dark:text-emerald-400 font-medium'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:surface-dark hover:text-primary dark:hover:text-emerald-400'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && <div className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"></div>}
                <span className={`material-icons-outlined text-xl mr-3 ${isActive ? '' : 'group-hover:text-primary dark:group-hover:text-emerald-400 transition-colors'}`}>{item.icon}</span>
                <span className="text-sm font-medium">{item.name}</span>
              </>
            )}
          </NavLink>
        ))}

        <div className="pt-4 pb-1 px-3">
          <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Kecerdasan & Analitik</p>
        </div>

        {analyticsItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center px-3 py-2.5 rounded-lg group transition-colors relative ${
                isActive
                  ? 'bg-primary/10 text-primary dark:text-emerald-400 font-medium'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:surface-dark hover:text-primary dark:hover:text-emerald-400'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && <div className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"></div>}
                <span className={`material-icons-outlined text-xl mr-3 ${isActive ? '' : 'group-hover:text-primary dark:group-hover:text-emerald-400 transition-colors'}`}>{item.icon}</span>
                <span className="text-sm font-medium">{item.name}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-border-dark flex-shrink-0 bg-white dark:bg-background-dark">
        {role === 'ADMIN' && (
          <a className="flex items-center px-3 py-2 text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-emerald-400 transition-colors cursor-pointer">
            <span className="material-icons-outlined text-xl mr-3">admin_panel_settings</span>
            <span className="text-sm font-medium">Admin</span>
          </a>
        )}

        <div className="mt-4 flex items-center justify-between bg-gray-100 dark:bg-surface-dark/50 p-2 rounded border border-gray-200 dark:border-border-dark">
          <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Demo Mode</span>
          <button
            onClick={() => setDemoMode(!demoMode)}
            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${demoMode ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}`}
          >
            <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${demoMode ? 'translate-x-4' : 'translate-x-1'}`}></span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
