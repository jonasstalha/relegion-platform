import React, { useState, useEffect } from 'react';
import { Clock, MapPin, Calendar, Bell } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { PrayerTime } from '../types';
import axios from 'axios';
import { addDays, differenceInDays } from 'date-fns';
import ReactGA from 'react-ga';

const PrayerTimesPage = () => {
  const [location, setLocation] = useState<string | null>(null);
  const [date, setDate] = useState(new Date());
  const [hijriDate, setHijriDate] = useState('15 Ramadan 1445');
  const [prayerTimes, setPrayerTimes] = useState<PrayerTime[]>([
    { name: 'Fajr', time: '05:23 AM' },
    { name: 'Sunrise', time: '06:45 AM' },
    { name: 'Dhuhr', time: '12:30 PM' },
    { name: 'Asr', time: '03:45 PM' },
    { name: 'Maghrib', time: '06:15 PM' },
    { name: 'Isha', time: '07:45 PM' },
  ]);
  const [nextPrayer, setNextPrayer] = useState<PrayerTime | null>(null);
  const [timeRemaining, setTimeRemaining] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [gregorianDate, setGregorianDate] = useState(new Date());
  const [hijriYear, setHijriYear] = useState(1445);
  const [hijriMonth, setHijriMonth] = useState(9); // Ramadan
  const [hijriDay, setHijriDay] = useState(15);
  const [islamicEvents, setIslamicEvents] = useState<IslamicEvent[]>([]);

  useEffect(() => {
    ReactGA.pageview(window.location.pathname);
  }, []);

  interface IslamicEvent {
    name: string;
    daysUntil: number;
    date: string;
    hijriDate: string;
    gregorianFormatted: string;
  }

  const fetchPrayerTimes = async () => {
    try {
      if (!location) return;
      setLoading(true);
      setError(null);
      
      const geocodeResponse = await axios.get(
        `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(location)}&key=e8e358ba09104e7f8c70ca85ef9ea994`
      );

      if (!geocodeResponse.data.results || geocodeResponse.data.results.length === 0) {
        throw new Error('Location not found. Please enter a valid city name.');
      }
      
      const { lat, lng } = geocodeResponse.data.results[0].geometry;
      const formattedAddress = geocodeResponse.data.results[0].formatted;
      
      setLocation(formattedAddress);
      
      const response = await axios.get(
        `https://api.aladhan.com/v1/timings/${date.toISOString().split('T')[0]}?latitude=${lat}&longitude=${lng}&method=2`
      );

      if (!response.data.data || !response.data.data.timings) {
        throw new Error('Failed to fetch prayer times for this location.');
      }

      const timings = response.data.data.timings;
      const hijri = response.data.data.date.hijri;

      const convertTo12Hour = (time: string) => {
        const [hours, minutes] = time.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const hour12 = hour % 12 || 12;
        return `${hour12}:${minutes} ${ampm}`;
      };

      setPrayerTimes([
        { name: 'Fajr', time: convertTo12Hour(timings.Fajr) },
        { name: 'Sunrise', time: convertTo12Hour(timings.Sunrise) },
        { name: 'Dhuhr', time: convertTo12Hour(timings.Dhuhr) },
        { name: 'Asr', time: convertTo12Hour(timings.Asr) },
        { name: 'Maghrib', time: convertTo12Hour(timings.Maghrib) },
        { name: 'Isha', time: convertTo12Hour(timings.Isha) },
      ]);

      setHijriDate(`${hijri.day} ${hijri.month.en} ${hijri.year}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch prayer times. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const calculateNextPrayer = () => {
      const now = new Date();
      const currentTime = now.getHours() * 60 + now.getMinutes();

      for (const prayer of prayerTimes) {
        const [hours, minutes] = prayer.time.split(':').map(Number);
        const prayerTime = hours * 60 + minutes;

        if (prayerTime > currentTime) {
          setNextPrayer(prayer);
          const remainingMinutes = prayerTime - currentTime;
          setTimeRemaining(
            `${Math.floor(remainingMinutes / 60)}h ${remainingMinutes % 60}m`
          );
          break;
        }
      }
    };

    calculateNextPrayer();
    const interval = setInterval(calculateNextPrayer, 60000);

    return () => clearInterval(interval);
  }, [prayerTimes]);

  useEffect(() => {
    if (location) {
      fetchPrayerTimes();
    }
  }, [location, date]);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocation(e.target.value);
  };

  const handleLocationSubmit = () => {
    fetchPrayerTimes();
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDate(new Date(e.target.value));
  };

  const getCurrentLocation = () => {
    setLoading(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            
            const reverseGeocodeResponse = await axios.get(
              `https://api.opencagedata.com/geocode/v1/json?q=${latitude}+${longitude}&key=e8e358ba09104e7f8c70ca85ef9ea994`
            );

            if (reverseGeocodeResponse.data.results.length > 0) {
              const formattedAddress = reverseGeocodeResponse.data.results[0].formatted;
              setLocation(formattedAddress);
            }
          } catch (err) {
            setError('Failed to get location details. Please try entering manually.');
            console.error(err);
          } finally {
            setLoading(false);
          }
        },
        (error) => {
          setError('Unable to get your location. Please allow location access or enter manually.');
          setLoading(false);
          console.error(error);
        }
      );
    } else {
      setError('Geolocation is not supported by your browser. Please enter location manually.');
      setLoading(false);
    }
  };

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const calculateIslamicEvents = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const currentDate = new Date();
      const year = currentDate.getFullYear();
      const month = String(currentDate.getMonth() + 1).padStart(2, '0');
      const day = String(currentDate.getDate()).padStart(2, '0');
      const formattedDate = `${year}-${month}-${day}`;

      const currentHijriResponse = await axios.get(
        'http://api.aladhan.com/v1/gToH',
        {
          params: {
            date: formattedDate
          }
        }
      );

      if (!currentHijriResponse.data.data) {
        throw new Error('Failed to fetch current Hijri date');
      }

      const currentHijri = currentHijriResponse.data.data.hijri;
      const currentHijriYear = parseInt(currentHijri.year);

      const events = [
        { name: 'Ramadan Start', month: 9, day: 1 },
        { name: 'Laylat al-Qadr (expected)', month: 9, day: 27 },
        { name: 'Eid al-Fitr', month: 10, day: 1 },
        { name: 'Day of Arafah', month: 12, day: 9 },
        { name: 'Eid al-Adha', month: 12, day: 10 },
        { name: 'Islamic New Year', month: 1, day: 1 },
        { name: 'Ashura', month: 1, day: 10 },
        { name: 'Mawlid al-Nabi', month: 3, day: 12 }
      ];

      const processedEvents: IslamicEvent[] = [];

      for (const yearOffset of [0, 1]) {
        const targetYear = currentHijriYear + yearOffset;

        for (const event of events) {
          try {
            const response = await axios.get(
              'http://api.aladhan.com/v1/hToG',
              {
                params: {
                  date: `${targetYear}-${String(event.month).padStart(2, '0')}-${String(event.day).padStart(2, '0')}`
                }
              }
            );

            if (!response.data.data) continue;

            const gregorianDate = new Date(response.data.data.gregorian.date);
            const daysUntil = differenceInDays(gregorianDate, currentDate);

            if (daysUntil >= 0) {
              processedEvents.push({
                name: event.name,
                daysUntil,
                date: response.data.data.gregorian.date,
                hijriDate: `${event.day} ${response.data.data.hijri.month.en} ${targetYear}`,
                gregorianFormatted: gregorianDate.toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })
              });
            }
          } catch (error) {
            console.error(`Error processing ${event.name} for year ${targetYear}:`, error);
          }
        }
      }

      const sortedEvents = processedEvents
        .sort((a, b) => a.daysUntil - b.daysUntil)
        .filter((event, index, self) =>
          index === self.findIndex((e) => e.name === event.name)
        );

      setIslamicEvents(sortedEvents);
    } catch (err) {
      console.error('Failed to calculate Islamic events:', err);
      setError('Failed to fetch Islamic events. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    calculateIslamicEvents();
  }, [date]);

  useEffect(() => {
    const handleError = (error: Error) => {
      console.error('Error in component:', error);
      setError('An error occurred. Please try again.');
      setLoading(false);
    };

    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  const convertDate = async (type: 'toHijri' | 'toGregorian') => {
    try {
      setLoading(true);
      if (type === 'toHijri') {
        const year = gregorianDate.getFullYear();
        const month = String(gregorianDate.getMonth() + 1).padStart(2, '0');
        const day = String(gregorianDate.getDate()).padStart(2, '0');
        
        const response = await axios.get(
          'http://api.aladhan.com/v1/gToH',
          {
            params: {
              date: `${year}-${month}-${day}`
            }
          }
        );
        
        const hijri = response.data.data.hijri;
        setHijriYear(parseInt(hijri.year));
        setHijriMonth(parseInt(hijri.month.number));
        setHijriDay(parseInt(hijri.day));
      } else {
        const response = await axios.get(
          'http://api.aladhan.com/v1/hToG',
          {
            params: {
              date: `${hijriYear}-${String(hijriMonth).padStart(2, '0')}-${String(hijriDay).padStart(2, '0')}`
            }
          }
        );
        setGregorianDate(new Date(response.data.data.gregorian.date));
      }
    } catch (err) {
      setError('Failed to convert date. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
        Prayer Times
      </h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="mr-2 text-emerald-600" size={20} />
                Daily Prayer Times
              </CardTitle>
            </CardHeader>
            <CardContent>
              {!location && !loading && (
                <div className="text-center py-8">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Please set your location to view prayer times
                  </p>
                  <Button
                    onClick={getCurrentLocation}
                    variant="outline"
                    className="flex items-center mx-auto"
                  >
                    <MapPin size={16} className="mr-2" />
                    Use Current Location
                  </Button>
                </div>
              )}

              {loading && (
                <div className="flex justify-center py-4">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500" />
                </div>
              )}
              
              {error && (
                <div className="bg-red-50 text-red-700 p-4 rounded-md mb-4">
                  {error}
                </div>
              )}

              <div className="mb-6 flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
                <div className="flex items-center space-x-2">
                  <MapPin size={18} className="text-gray-500" />
                  <div className="flex flex-col space-y-2 sm:flex-row sm:space-x-2 sm:space-y-0">
                    <input
                      type="text"
                      value={location || ''}
                      onChange={handleLocationChange}
                      onKeyPress={(e) => e.key === 'Enter' && handleLocationSubmit()}
                      className="rounded-md border border-gray-300 px-3 py-1.5 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                      placeholder="Enter city name"
                    />
                    <div className="flex space-x-2">
                      <Button
                        onClick={handleLocationSubmit}
                        variant="outline"
                        size="sm"
                      >
                        Update
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar size={18} className="text-gray-500" />
                  <input
                    type="date"
                    value={date.toISOString().split('T')[0]}
                    onChange={handleDateChange}
                    className="rounded-md border border-gray-300 px-3 py-1.5 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                  />
                </div>
              </div>

              <div className="mb-6 rounded-lg bg-emerald-50 p-4 dark:bg-emerald-900/20">
                <div className="flex flex-col space-y-2 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {formatDate(date)}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{hijriDate}</p>
                  </div>
                  {nextPrayer && (
                    <div className="text-right">
                      <p className="font-medium text-emerald-800 dark:text-emerald-400">
                        Next Prayer: {nextPrayer.name} at {nextPrayer.time}
                      </p>
                      <p className="text-sm text-emerald-700 dark:text-emerald-500">
                        Time remaining: {timeRemaining}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
                {prayerTimes.map((prayer) => (
                  <div
                    key={prayer.name}
                    className={`flex flex-col items-center rounded-lg border p-4 ${
                      nextPrayer?.name === prayer.name
                        ? 'border-emerald-500 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-900/20'
                        : 'border-gray-200 dark:border-gray-800'
                    }`}
                  >
                    <h3
                      className={`mb-2 font-medium ${
                        nextPrayer?.name === prayer.name
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {prayer.name}
                    </h3>
                    <p
                      className={`text-lg font-semibold ${
                        nextPrayer?.name === prayer.name
                          ? 'text-emerald-800 dark:text-emerald-300'
                          : 'text-gray-900 dark:text-white'
                      }`}
                    >
                      {prayer.time}
                    </p>
                    {nextPrayer?.name === prayer.name && (
                      <span className="mt-2 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300">
                        Next
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-center">
                <Button variant="outline" className="flex items-center">
                  <Bell size={16} className="mr-2" />
                  Set Prayer Notifications
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="mr-2 text-emerald-600" size={20} />
                Hijri Calendar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4 space-y-2">
                <div className="flex justify-between">
                  <p className="text-gray-700 dark:text-gray-300">Gregorian</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {formatDate(date)}
                  </p>
                </div>
                <div className="flex justify-between">
                  <p className="text-gray-700 dark:text-gray-300">Hijri</p>
                  <p className="font-medium text-gray-900 dark:text-white">{hijriDate}</p>
                </div>
              </div>

              <div className="mb-6 rounded-md bg-gray-50 p-4 dark:bg-gray-800">
                <h3 className="mb-4 font-medium text-gray-900 dark:text-white">
                  Upcoming Islamic Events
                </h3>
                {loading ? (
                  <div className="flex justify-center py-4">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-emerald-500" />
                  </div>
                ) : error ? (
                  <div className="text-red-500 text-center">{error}</div>
                ) : islamicEvents.length > 0 ? (
                  <ul className="space-y-3">
                    {islamicEvents.map((event) => (
                      <li 
                        key={`${event.name}-${event.date}`} 
                        className="border-b border-gray-200 dark:border-gray-700 last:border-0 pb-3 last:pb-0"
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-medium text-gray-900 dark:text-white">
                            {event.name}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            event.daysUntil === 0 
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300'
                              : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                          }`}>
                            {event.daysUntil === 0 ? 'Today' : `In ${event.daysUntil} days`}
                          </span>
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          <p>{event.gregorianFormatted}</p>
                          <p>{event.hijriDate}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-500 dark:text-gray-400 text-center">
                    Calculating upcoming events...
                  </p>
                )}
              </div>

              <div>
                <h3 className="mb-2 font-medium text-gray-900 dark:text-white">
                  Hijri-Gregorian Converter
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="mb-1 block text-sm text-gray-700 dark:text-gray-300">
                      Gregorian Date
                    </label>
                    <input
                      type="date"
                      value={gregorianDate.toISOString().split('T')[0]}
                      onChange={(e) => {
                        setGregorianDate(new Date(e.target.value));
                        convertDate('toHijri');
                      }}
                      className="w-full rounded-md border border-gray-300 px-3 py-1.5 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm text-gray-700 dark:text-gray-300">
                      Hijri Date
                    </label>
                    <div className="flex space-x-2">
                      <select
                        value={hijriDay}
                        onChange={(e) => {
                          setHijriDay(parseInt(e.target.value));
                          convertDate('toGregorian');
                        }}
                        className="w-full rounded-md border border-gray-300 px-3 py-1.5 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                      >
                        {Array.from({ length: 30 }, (_, i) => (
                          <option key={i + 1} value={i + 1}>
                            {i + 1}
                          </option>
                        ))}
                      </select>
                      <select
                        value={hijriMonth}
                        onChange={(e) => {
                          setHijriMonth(parseInt(e.target.value));
                          convertDate('toGregorian');
                        }}
                        className="w-full rounded-md border border-gray-300 px-3 py-1.5 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                      >
                        <option value="1">Muharram</option>
                        <option value="2">Safar</option>
                        <option value="3">Rabi al-Awwal</option>
                        <option value="4">Rabi al-Thani</option>
                        <option value="5">Jumada al-Awwal</option>
                        <option value="6">Jumada al-Thani</option>
                        <option value="7">Rajab</option>
                        <option value="8">Shaban</option>
                        <option value="9">Ramadan</option>
                        <option value="10">Shawwal</option>
                        <option value="11">Dhu al-Qadah</option>
                        <option value="12">Dhu al-Hijjah</option>
                      </select>
                      <select
                        value={hijriYear}
                        onChange={(e) => {
                          setHijriYear(parseInt(e.target.value));
                          convertDate('toGregorian');
                        }}
                        className="w-full rounded-md border border-gray-300 px-3 py-1.5 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                      >
                        {Array.from({ length: 10 }, (_, i) => (
                          <option key={1440 + i} value={1440 + i}>
                            {1440 + i}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PrayerTimesPage;