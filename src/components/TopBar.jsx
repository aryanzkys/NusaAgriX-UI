import React from 'react';
import { useApp } from '../context/AppContext';

const TopBar = () => {
  const {
    activeFarm, setActiveFarm,
    season, setSeason,
    notifications,
    role, setRole
  } = useApp();

  return (
    <header className="h-16 bg-white dark:bg-background-dark border-b border-gray-200 dark:border-border-dark flex items-center justify-between px-6 z-20 shadow-sm dark:shadow-none flex-shrink-0">
      {/* Left Controls */}
      <div className="flex items-center space-x-4">
        <div className="relative">
          <label className="block text-[10px] uppercase text-gray-500 font-semibold mb-0.5 tracking-wide">Pilih Kebun</label>
          <div className="group relative">
            <button className="flex items-center space-x-2 text-sm font-medium text-gray-900 dark:text-white hover:text-primary transition-colors focus:outline-none">
              <span>{activeFarm}</span>
              <span className="material-icons-round text-lg">expand_more</span>
            </button>
            {/* Simple Dropdown for Demo */}
            <div className="absolute top-full left-0 w-48 bg-white dark:bg-surface-dark border border-gray-200 dark:border-border-dark rounded-md shadow-lg hidden group-hover:block z-50">
              {['Kebun Sawit Utama - A', 'Kebun Sawit Utama - B', 'Ladang Jagung Selatan'].map(farm => (
                <div
                  key={farm}
                  className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-primary/10 cursor-pointer text-sm dark:text-gray-200"
                  onClick={() => setActiveFarm(farm)}
                >
                  {farm}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="h-8 w-px bg-gray-200 dark:bg-border-dark mx-2"></div>
        <div className="relative">
          <label className="block text-[10px] uppercase text-gray-500 font-semibold mb-0.5 tracking-wide">Musim</label>
          <button className="flex items-center space-x-2 text-sm font-medium text-gray-900 dark:text-white hover:text-primary transition-colors focus:outline-none">
            <span>{season}</span>
            <span className="material-icons-round text-lg">expand_more</span>
          </button>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-6">
        {/* Date Picker */}
        <div className="hidden md:flex items-center bg-gray-100 dark:bg-surface-dark rounded-lg px-3 py-1.5 border border-transparent hover:border-gray-300 dark:hover:border-border-dark transition-colors cursor-pointer">
          <span className="material-icons-round text-gray-500 text-sm mr-2">calendar_today</span>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Okt 12 - Nov 12, 2023</span>
        </div>

        {/* Notifications */}
        <button className="relative p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-surface-dark transition-colors text-gray-500 dark:text-gray-400 focus:outline-none">
          <span className="material-icons-outlined">notifications</span>
          {notifications.length > 0 && (
            <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-background-dark"></span>
          )}
        </button>

        {/* Profile */}
        <div className="flex items-center space-x-3 pl-4 border-l border-gray-200 dark:border-border-dark relative group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-gray-900 dark:text-white leading-tight">Budi Santoso</p>
            <p className="text-xs text-primary font-medium">{role}</p>
          </div>
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary to-green-700 flex items-center justify-center text-white font-bold shadow-md cursor-pointer">
            BS
          </div>

          {/* Role Switcher Dropdown */}
          <div className="absolute top-full right-0 w-40 bg-white dark:bg-surface-dark border border-gray-200 dark:border-border-dark rounded-md shadow-lg hidden group-hover:block z-50">
            <div className="px-4 py-2 border-b border-gray-200 dark:border-border-dark text-xs font-semibold text-gray-500 uppercase">
              Switch Role
            </div>
            {['ADMIN', 'MANAGER', 'FARMER', 'VIEWER'].map(r => (
              <div
                key={r}
                className={`px-4 py-2 hover:bg-gray-100 dark:hover:bg-primary/10 cursor-pointer text-sm dark:text-gray-200 ${role === r ? 'text-primary font-bold' : ''}`}
                onClick={() => setRole(r)}
              >
                {r}
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
