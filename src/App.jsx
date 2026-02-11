import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import DeviceMonitor from './pages/DeviceMonitor';
import NutrientPlan from './pages/NutrientPlan';
import PestIntelligence from './pages/PestIntelligence';
import ZoneDetail from './pages/ZoneDetail';
import Reports from './pages/Reports';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/farms" element={<Dashboard />} />
            <Route path="/plots" element={<Dashboard />} />
            <Route path="/zone-detail" element={<ZoneDetail />} />
            <Route path="/devices" element={<DeviceMonitor />} />
            <Route path="/irrigation" element={<ZoneDetail />} />
            <Route path="/pest-intelligence" element={<PestIntelligence />} />
            <Route path="/nutrient-plan" element={<NutrientPlan />} />
            <Route path="/activity" element={<Reports />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
