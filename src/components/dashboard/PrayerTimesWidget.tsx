import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Clock, Loader2 } from 'lucide-react';
import { PrayerTime } from '../../types';
import { api } from '../../services/api';
import ReactGA from 'react-ga';

interface Location {
  city: string;
  country: string;
}

const PrayerTimesWidget = () => {
  const [prayerTimes, setPrayerTimes] = useState<PrayerTime[]>([]);
  const [location, setLocation] = useState<Location | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nextPrayer, setNextPrayer] = useState<string>('');

  useEffect(() => {
    ReactGA.pageview(window.location.pathname);
    getUserLocation();
  }, []);

  const getUserLocation = async () => {
    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });
      
      const { latitude, longitude } = position.coords;
      await fetchLocationName(latitude, longitude);
      await fetchPrayerTimes(latitude, longitude);
    } catch (err) {
      setError('Unable to get location. Please enable location services.');
      setIsLoading(false);
    }
  };

  const fetchLocationName = async (lat: number, lon: number) => {
    try {
      const data = await api.getLocation(lat, lon);
      setLocation(data);
    } catch (err) {
      console.error('Error fetching location name:', err);
    }
  };

  const fetchPrayerTimes = async (lat: number, lon: number) => {
    try {
      setIsLoading(true);
      const data = await api.getPrayerTimes(lat, lon);
      setPrayerTimes(data.times);
      calculateNextPrayer(data.times);
    } catch (err) {
      setError('Unable to load prayer times');
    } finally {
      setIsLoading(false);
    }
  };

  const calculateNextPrayer = (times: PrayerTime[]) => {
    // Add logic to calculate next prayer based on current time
    // This is a placeholder
    setNextPrayer('Next prayer: Asr in 2 hours 15 minutes');
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Loader2 className="w-6 h-6 animate-spin text-emerald-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-500 text-center p-4">
        {error}
        <button 
          onClick={() => getUserLocation()}
          className="block mx-auto mt-2 text-sm text-emerald-600 hover:text-emerald-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Prayer Times</h2>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-gray-600 dark:text-gray-300">Current Location:</span>
          <span className="text-gray-800 dark:text-gray-100 font-medium">
            {location ? `${location.city}, ${location.country}` : 'Loading...'}
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {prayerTimes.map((prayer) => (
            <div key={prayer.name} className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
              <div className="text-sm text-gray-500 dark:text-gray-400">{prayer.name}</div>
              <div className="text-lg font-semibold text-gray-800 dark:text-gray-100">{prayer.time}</div>
            </div>
          ))}
        </div>
        
        <div className="text-center text-sm text-gray-500 dark:text-gray-400">
          {nextPrayer}
        </div>
      </div>
    </div>
  );
};

export default PrayerTimesWidget;