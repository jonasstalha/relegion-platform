import React, { useState, useEffect } from 'react';
import { Search, BookOpen, Volume2, ChevronDown } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Loader2 } from 'lucide-react';
import ReactGA from 'react-ga';

interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
}

interface Verse {
  number: number;
  text: string;
  numberInSurah: number;
  translation: string;
  audio: {
    primary: string;
  };
}

const QuranPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSurah, setSelectedSurah] = useState<number>(1);
  const [selectedTranslation, setSelectedTranslation] = useState('en.asad');
  const [showTafsir, setShowTafsir] = useState(false);
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [verses, setVerses] = useState<Verse[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [audioPlayer, setAudioPlayer] = useState<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<number | null>(null);

  useEffect(() => {
    ReactGA.pageview(window.location.pathname);
  }, []);

  // Fetch all surahs
  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('https://api.alquran.cloud/v1/surah');
        const data = await response.json();
        if (data.code === 200) {
          setSurahs(data.data);
        }
      } catch (err) {
        setError('Failed to fetch surahs');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSurahs();
  }, []);

  // Fetch verses when surah or translation changes
  useEffect(() => {
    const fetchVerses = async () => {
      if (!selectedSurah) return;
      
      try {
        setIsLoading(true);
        const [arabicResponse, translationResponse] = await Promise.all([
          fetch(`https://api.alquran.cloud/v1/surah/${selectedSurah}`),
          fetch(`https://api.alquran.cloud/v1/surah/${selectedSurah}/${selectedTranslation}`)
        ]);

        const arabicData = await arabicResponse.json();
        const translationData = await translationResponse.json();

        if (arabicData.code === 200 && translationData.code === 200) {
          // Combine Arabic text with translations
          const combinedVerses = arabicData.data.ayahs.map((ayah: any, index: number) => ({
            number: ayah.number,
            numberInSurah: ayah.numberInSurah,
            text: ayah.text,
            translation: translationData.data.ayahs[index].text,
            audio: {
              primary: ayah.audio
            }
          }));
          setVerses(combinedVerses);
        }
      } catch (err) {
        setError('Failed to fetch verses');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchVerses();
  }, [selectedSurah, selectedTranslation]);

  const filteredVerses = verses.filter(
    (verse) =>
      searchQuery === '' || 
      verse.translation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePlayAudio = (verseNumber: number, audioUrl: string) => {
    if (audioPlayer) {
      audioPlayer.pause();
    }
    const audio = new Audio(audioUrl);
    audio.onended = () => setIsPlaying(null);
    audio.play();
    setAudioPlayer(audio);
    setIsPlaying(verseNumber);
  };

  if (error) {
    return <div className="text-red-500 p-4">{error}</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
        The Holy Quran
      </h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BookOpen className="mr-2 text-emerald-600" size={20} />
                Surahs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="max-h-[60vh] overflow-y-auto">
                {isLoading && <Loader2 className="h-8 w-8 animate-spin" />}
                <ul className="space-y-1">
                  {surahs.map((surah) => (
                    <li key={surah.number}>
                      <button
                        onClick={() => setSelectedSurah(surah.number)}
                        className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${
                          selectedSurah === surah.number
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
                            : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>
                            {surah.number}. {surah.englishName}
                          </span>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {surah.numberOfAyahs}
                          </span>
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          {surah.name}
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main content */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
                <CardTitle>
                  {selectedSurah && surahs.find((s) => s.number === selectedSurah)?.englishName}
                </CardTitle>
                <div className="flex flex-wrap gap-2">
                  <select
                    value={selectedTranslation}
                    onChange={(e) => setSelectedTranslation(e.target.value)}
                    className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                  >
                    <option value="en.asad">English (Asad)</option>
                    <option value="en.pickthall">English (Pickthall)</option>
                    <option value="fr.hamidullah">French</option>
                    <option value="ur.jalandhry">Urdu</option>
                  </select>
                </div>
              </div>
              <div className="mt-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search in surah..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-md border border-gray-300 py-2 pl-10 pr-4 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex justify-center p-8">
                  <Loader2 className="h-8 w-8 animate-spin" />
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredVerses.map((verse) => (
                    <div
                      key={verse.number}
                      className="border-b border-gray-200 pb-4 last:border-0 dark:border-gray-800"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-xs font-medium text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">
                          {verse.numberInSurah}
                        </span>
                        <button 
                          className="rounded-full p-1 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
                          onClick={() => handlePlayAudio(verse.number, verse.audio.primary)}
                        >
                          <Volume2 size={16} className={isPlaying === verse.number ? 'text-emerald-500' : ''} />
                        </button>
                      </div>
                      <p className="mb-2 text-right font-arabic text-xl leading-loose text-gray-900 dark:text-white">
                        {verse.text}
                      </p>
                      <p className="text-gray-700 dark:text-gray-300">{verse.translation}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default QuranPage;