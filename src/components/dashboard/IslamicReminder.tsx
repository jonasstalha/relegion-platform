import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { AlertCircle } from 'lucide-react';

const IslamicReminder = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Daily Reminder</h2>
      <div className="space-y-3">
        <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-lg">
          <p className="text-gray-700 dark:text-gray-300">
            "Remember to make dhikr throughout your day. The Prophet (ﷺ) said: 'The best dhikr is La ilaha illa Allah.'"
          </p>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500 dark:text-gray-400">Today's Focus: Dhikr</span>
          <button className="text-emerald-600 hover:text-emerald-700 dark:text-emerald-400">
            Set Reminder
          </button>
        </div>
      </div>
    </div>
  );
};

export default IslamicReminder;