import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Book, BookOpen, Users, Heart } from 'lucide-react';

interface QuickAccessItem {
  name: string;
  icon: React.ReactNode;
  path: string;
  description: string;
}

const QuickAccess = () => {
  const navigate = useNavigate();

  const quickAccessItems: QuickAccessItem[] = [
    {
      name: 'Prayer Guide',
      icon: <Book className="w-6 h-6 text-emerald-600" />,
      path: '/prayer-guide',
      description: 'Learn how to pray correctly'
    },
    {
      name: 'Quran Reader',
      icon: <BookOpen className="w-6 h-6 text-emerald-600" />,
      path: '/quran',
      description: 'Read and listen to Quran'
    },
    {
      name: 'Duas',
      icon: <Heart className="w-6 h-6 text-emerald-600" />,
      path: '/duas',
      description: 'Daily supplications'
    },
    {
      name: 'Community',
      icon: <Users className="w-6 h-6 text-emerald-600" />,
      path: '/community',
      description: 'Connect with others'
    }
  ];

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Quick Access</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickAccessItems.map((item) => (
          <button
            key={item.name}
            onClick={() => handleNavigation(item.path)}
            className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg 
                     hover:bg-emerald-50 dark:hover:bg-emerald-900/20 
                     transition-colors group"
          >
            <div className="mb-2 group-hover:scale-110 transition-transform">
              {item.icon}
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
              {item.name}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400 mt-1 text-center">
              {item.description}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickAccess;