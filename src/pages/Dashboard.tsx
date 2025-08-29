import DailyHadith from '../components/dashboard/DailyHadith';
import QuranVerse from '../components/dashboard/QuranVerse';
import IslamicReminder from '../components/dashboard/IslamicReminder';
import PrayerTimesWidget from '../components/dashboard/PrayerTimesWidget';
import QuickAccess from '../components/dashboard/QuickAccess';
import { useState } from 'react';
import { useEffect } from 'react';
import ReactGA from 'react-ga';
import { ShareModal } from '../components/shared/ShareModal';
import { RefreshIcon } from '@heroicons/react/outline';

interface BlockState {
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;
}

const Dashboard = () => {
  // State for each block
  const [blockStates, setBlockStates] = useState<Record<string, BlockState>>({
    quranVerse: { isLoading: true, error: null, lastUpdated: null },
    dailyHadith: { isLoading: true, error: null, lastUpdated: null },
    islamicReminder: { isLoading: true, error: null, lastUpdated: null },
    prayerTimes: { isLoading: true, error: null, lastUpdated: null },
    quickAccess: { isLoading: true, error: null, lastUpdated: null }
  });

  // Share modal state
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [selectedHadith, setSelectedHadith] = useState<{text: string, source: string} | null>(null);

  useEffect(() => {
    ReactGA.pageview(window.location.pathname);
    loadAllBlocks();
  }, []);

  const loadAllBlocks = () => {
    Object.keys(blockStates).forEach(blockId => {
      refreshBlock(blockId);
    });
  };

  const refreshBlock = async (blockId: string) => {
    setBlockStates(prev => ({
      ...prev,
      [blockId]: { ...prev[blockId], isLoading: true, error: null }
    }));

    try {
      // Simulate API call with timeout
      await new Promise(resolve => setTimeout(resolve, Math.random() * 1000 + 500));
      
      setBlockStates(prev => ({
        ...prev,
        [blockId]: {
          isLoading: false,
          error: null,
          lastUpdated: new Date()
        }
      }));
    } catch (error) {
      setBlockStates(prev => ({
        ...prev,
        [blockId]: {
          ...prev[blockId],
          isLoading: false,
          error: 'Failed to load content'
        }
      }));
    }
  };

  const handleShareHadith = (hadith: {text: string, source: string}) => {
    setSelectedHadith(hadith);
    setShareModalOpen(true);
  };

  const BlockWrapper = ({ 
    id, 
    children, 
    title 
  }: { 
    id: string; 
    children: React.ReactNode; 
    title: string;
  }) => {
    const state = blockStates[id];

    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow relative">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            {title}
          </h2>
          <button
            onClick={() => refreshBlock(id)}
            className={`p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 ${
              state.isLoading ? 'animate-spin' : ''
            }`}
            disabled={state.isLoading}
          >
            <RefreshIcon className="h-5 w-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {state.error ? (
          <div className="bg-red-100 dark:bg-red-900 border border-red-400 text-red-700 dark:text-red-200 px-4 py-3 rounded">
            {state.error}
            <button 
              onClick={() => refreshBlock(id)}
              className="ml-2 underline"
            >
              Retry
            </button>
          </div>
        ) : state.isLoading ? (
          <div className="animate-pulse">
            <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </div>
        ) : (
          <>
            {children}
            {state.lastUpdated && (
              <div className="mt-4 text-xs text-gray-500 dark:text-gray-400">
                Last updated: {state.lastUpdated.toLocaleTimeString()}
              </div>
            )}
          </>
        )}
      </div>
    );
  };

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
        Dashboard
      </h1>
      
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <BlockWrapper id="quranVerse" title="Daily Quran Verse">
          <QuranVerse />
        </BlockWrapper>
        
        <BlockWrapper id="dailyHadith" title="Daily Hadith">
          <DailyHadith onShare={handleShareHadith} />
        </BlockWrapper>
        
        <BlockWrapper id="islamicReminder" title="Islamic Reminder">
          <IslamicReminder />
        </BlockWrapper>
      </div>
      
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <BlockWrapper id="prayerTimes" title="Prayer Times">
          <PrayerTimesWidget />
        </BlockWrapper>
      </div>
      
      <BlockWrapper id="quickAccess" title="Quick Access">
        <QuickAccess />
      </BlockWrapper>

      {shareModalOpen && selectedHadith && (
        <ShareModal
          isOpen={shareModalOpen}
          onClose={() => setShareModalOpen(false)}
          content={{
            text: selectedHadith.text,
            source: selectedHadith.source,
            shareText: `📚 Hadith of the Day:\n\n"${selectedHadith.text}"\n\n📖 Source: ${selectedHadith.source}\n\nShared via YourWebsite.com`,
            url: window.location.href
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;