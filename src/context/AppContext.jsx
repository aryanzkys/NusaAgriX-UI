import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [role, setRole] = useState('ADMIN'); // ADMIN, MANAGER, FARMER, VIEWER
  const [demoMode, setDemoMode] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [activeFarm, setActiveFarm] = useState('Kebun Sawit Utama - A');
  const [season, setSeason] = useState('2023 / 2024');
  const [dateRange, setDateRange] = useState('Okt 12 - Nov 12, 2023');

  // Simulation Logic for Demo Mode
  useEffect(() => {
    if (!demoMode) return;

    const interval = setInterval(() => {
      // Simulate random notification
      if (Math.random() > 0.8) {
        const newNotification = {
          id: Date.now(),
          title: 'Peringatan Baru',
          message: 'Terdeteksi anomali pada sensor kelembapan Zona A-12',
          type: 'warning',
          time: 'Baru saja'
        };
        setNotifications(prev => [newNotification, ...prev].slice(0, 5));
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [demoMode]);

  const addNotification = (notif) => {
    setNotifications(prev => [notif, ...prev]);
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <AppContext.Provider value={{
      role, setRole,
      demoMode, setDemoMode,
      notifications, addNotification, clearNotifications,
      activeFarm, setActiveFarm,
      season, setSeason,
      dateRange, setDateRange
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
