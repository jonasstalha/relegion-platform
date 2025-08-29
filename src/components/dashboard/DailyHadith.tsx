import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { BookText } from 'lucide-react';

interface DailyHadithProps {
  onShare: (hadith: {text: string, source: string}) => void;
}

const DailyHadith = ({ onShare }: DailyHadithProps) => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Hadith of the Day</h2>
      <div className="space-y-3">
        <p className="text-gray-700 dark:text-gray-300">
          "The best among you are those who are best to their families, and I am the best among you to my family."
        </p>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          <p className="font-medium">Narrator: Aisha (RA)</p>
          <p>Source: Tirmidhi</p>
        </div>
        <div className="flex justify-between items-center pt-2">
          <button className="text-sm text-emerald-600 hover:text-emerald-700 dark:text-emerald-400">
            Read More
          </button>
          <button 
            onClick={() => onShare({ text: "The best among you are those who are best to their families, and I am the best among you to my family.", source: "Tirmidhi" })}
            className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Share Hadith
          </button>
        </div>
      </div>
    </div>
  );
};

export default DailyHadith;