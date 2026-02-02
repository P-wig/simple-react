import React, { createContext, useContext, useState } from 'react';

const HardwareContext = createContext();

export const useHardware = () => {
  const context = useContext(HardwareContext);
  if (!context) {
    throw new Error('useHardware must be used within a HardwareProvider');
  }
  return context;
};

export const HardwareProvider = ({ children }) => {
  // Global hardware inventory
  const [globalHardware, setGlobalHardware] = useState({
    HWSet1: { total: 100, available: 100 },
    HWSet2: { total: 100, available: 100 }
  });

  // Track what each project has checked out
  const [projectCheckouts, setProjectCheckouts] = useState({});

  const checkOut = (projectId, hardwareSetName, quantity) => {
    const qty = parseInt(quantity);
    if (qty <= 0 || qty > globalHardware[hardwareSetName].available) {
      return false;
    }

    setGlobalHardware(prev => ({
      ...prev,
      [hardwareSetName]: {
        ...prev[hardwareSetName],
        available: prev[hardwareSetName].available - qty
      }
    }));

    setProjectCheckouts(prev => ({
      ...prev,
      [projectId]: {
        ...prev[projectId],
        [hardwareSetName]: (prev[projectId]?.[hardwareSetName] || 0) + qty
      }
    }));

    return true;
  };

  const checkIn = (projectId, hardwareSetName, quantity) => {
    const qty = parseInt(quantity);
    const currentCheckout = projectCheckouts[projectId]?.[hardwareSetName] || 0;
    
    if (qty <= 0 || qty > currentCheckout) {
      return false;
    }

    // Update global hardware
    setGlobalHardware(prev => ({
      ...prev,
      [hardwareSetName]: {
        ...prev[hardwareSetName],
        available: prev[hardwareSetName].available + qty
      }
    }));

    // Update project checkouts
    setProjectCheckouts(prev => ({
      ...prev,
      [projectId]: {
        ...prev[projectId],
        [hardwareSetName]: currentCheckout - qty
      }
    }));

    return true;
  };

  const getProjectCheckout = (projectId, hardwareSetName) => {
    return projectCheckouts[projectId]?.[hardwareSetName] || 0;
  };

  return (
    <HardwareContext.Provider value={{
      globalHardware,
      checkOut,
      checkIn,
      getProjectCheckout
    }}>
      {children}
    </HardwareContext.Provider>
  );
};