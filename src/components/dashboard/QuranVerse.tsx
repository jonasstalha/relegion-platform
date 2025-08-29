import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { BookOpen, Loader2 } from 'lucide-react';

interface Verse {
  arabic: string;
  translation: string;
  reference: string;
}

interface QuranVerseProps {
  onRefresh?: () => Promise<void>;
}

const QuranVerse = ({ onRefresh }: QuranVerseProps) => {
  const [verse, setVerse] = useState<Verse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchVerse();
  }, []);

  const fetchVerse = async () => {
    try {
      setIsLoading(true);
      // Using a more reliable API endpoint
      const response = await fetch('https://api.alquran.cloud/v1/ayah/random');
      if (!response.ok) throw new Error('Failed to fetch verse');
      
      const data = await response.json();
      
      if (data.code === 200 && data.data) {
        setVerse({
          arabic: data.data.text,
          translation: data.data.translation?.en || 'Translation not available',
          reference: `Surah ${data.data.surah.name} (${data.data.surah.number}:${data.data.numberInSurah})`
        });
      } else {
        throw new Error('Invalid data format');
      }
    } catch (err) {
      setError('Unable to load verse');
      console.error(err);
    } finally {
      setIsLoading(false);
    }

    if (onRefresh) {
      await onRefresh();
    }
  };

  const handleShare = async () => {
    if (!verse) return;
    try {
      await navigator.share({
        title: 'Daily Quran Verse',
        text: `${verse.arabic}\n${verse.translation}\n${verse.reference}`,
      });
    } catch (err) {
      console.error('Error sharing:', err);
    }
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
          onClick={fetchVerse}
          className="block mx-auto mt-2 text-sm text-emerald-600 hover:text-emerald-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center">
          <BookOpen className="mr-2 text-emerald-600" size={20} />
          Quran Verse of the Day
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Verse of the Day</h2>
          <div className="space-y-3">
            <p className="text-lg font-medium text-right text-emerald-600 dark:text-emerald-400 arabic-font">
              {verse?.arabic}
            </p>
            <p className="text-gray-600 dark:text-gray-300 italic">
              {verse?.translation}
            </p>
            <div className="text-sm text-gray-500 dark:text-gray-400 flex justify-between items-center">
              <span>{verse?.reference}</span>
              <button 
                onClick={handleShare}
                className="text-emerald-600 hover:text-emerald-700 dark:text-emerald-400"
              >
                Share
              </button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default QuranVerse;