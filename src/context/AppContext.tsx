import React, { createContext, useContext, useState, useEffect } from 'react';
import { Location } from '../types/api.types';
import { api } from '../services/api';

interface AppContextType {
  userLocation: Location | null;
  setUserLocation: (location: Location) => void;
  isLoading: boolean;
  error: string | null;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userLocation, setUserLocation] = useState<Location | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initializeLocation = async () => {
      try {
        setIsLoading(true);
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject);
        });
        
        const { latitude, longitude } = position.coords;
        const location = await api.getLocation(latitude, longitude);
        setUserLocation(location);
      } catch (err) {
        setError('Unable to get location');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    initializeLocation();
  }, []);

  return (
    <AppContext.Provider value={{ userLocation, setUserLocation, isLoading, error }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}; 