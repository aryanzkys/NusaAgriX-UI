import React, { useState } from 'react';
import FarmMap from '../components/Map/FarmMap';
import LayerControl from '../components/Map/LayerControl';

const Dashboard = () => {
  const [activeLayer, setActiveLayer] = useState('moisture');

  return (
    <div className="w-full h-full relative overflow-hidden">
      <FarmMap activeLayer={activeLayer} />
      <LayerControl activeLayer={activeLayer} setActiveLayer={setActiveLayer} />
    </div>
  );
};

export default Dashboard;
