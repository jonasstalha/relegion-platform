import React, { useState, useEffect } from 'react';
import moment from 'moment-hijri';
import 'moment-timezone';
// or
import { toHijri } from '@phoenixlib/hijri-calendar';
import ReactGA from 'react-ga';

const HijriCalendar = () => {
  const [currentHijri, setCurrentHijri] = useState<HijriDate | null>(null);
  const [calendar, setCalendar] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ReactGA.pageview(window.location.pathname);
  }, []);

  useEffect(() => {
    try {
      setLoading(true);
      // Use moment directly without timezone for now
      const today = moment();
      moment.locale('ar-ma'); // Set Arabic-Morocco locale
      
      const hijriDate = {
        day: today.format('iD'),
        month: today.format('iMMMM'),
        year: today.format('iYYYY'),
        format: 'YYYY-MM-DD'
      };
      setCurrentHijri(hijriDate);
      
      // Generate calendar data with proper alignment
      const startOfMonth = moment(today).startOf('iMonth');
      const daysInMonth = today.iDaysInMonth();
      const startDayOfWeek = startOfMonth.day();

      const emptyDays = Array(startDayOfWeek).fill(null);
      
      const calendarData = [
        ...emptyDays,
        ...Array.from({ length: daysInMonth }, (_, i) => {
          const date = moment(startOfMonth).add(i, 'days');
          return {
            hijri: {
              day: date.format('iD'),
              month: date.format('iMMMM'),
              year: date.format('iYYYY')
            },
            gregorian: {
              day: date.format('D'),
              month: date.format('MMMM'),
              year: date.format('YYYY')
            }
          };
        })
      ];
      setCalendar(calendarData);
    } catch (error) {
      console.error('Error calculating Hijri date:', error);
      setCurrentHijri(null);
      setCalendar([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        Hijri Calendar
      </h1>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        {currentHijri && (
          <div className="text-center mb-6">
            <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200">
              {currentHijri.month} {currentHijri.year} AH
            </h2>
          </div>
        )}
        
        <div className="grid grid-cols-7 gap-2 mb-4">
          {weekDays.map((day) => (
            <div
              key={day}
              className="text-center font-semibold text-gray-600 dark:text-gray-300"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {calendar.map((date, index) => (
            <div
              key={index}
              className={`text-center p-2 rounded-lg ${
                date === null 
                  ? 'bg-transparent'
                  : date.hijri.day === currentHijri?.day
                  ? 'bg-blue-500 text-white'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {date && (
                <>
                  <div className="text-sm">{date.hijri.day}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {date.gregorian.day}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HijriCalendar; 