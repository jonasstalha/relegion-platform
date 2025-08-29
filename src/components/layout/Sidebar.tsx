import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  BookOpen, 
  BookText, 
  Calendar, 
  Clock, 
  Home, 
  Heart, 
  BookMarked, 
  Settings, 
  Moon, 
  Sun, 
  Menu, 
  X 
} from 'lucide-react';
import { cn } from '../../utils/cn';


interface SidebarProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const Sidebar = ({ isDarkMode, toggleDarkMode }: SidebarProps) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const navItems = [
    { path: '/', label: 'Dashboard', icon: <Home size={20} /> },
    { path: '/quran', label: 'Quran', icon: <BookOpen size={20} /> },
    { path: '/hadith', label: 'Hadith', icon: <BookText size={20} /> },
    { path: '/courses', label: 'Courses', icon: <BookMarked size={20} /> },
    { path: '/prayer-times', label: 'Prayer Times', icon: <Clock size={20} /> },
    { path: '/calendar', label: 'Hijri Calendar', icon: <Calendar size={20} /> },
    { path: '/duas', label: 'Duas & Azkar', icon: <BookText size={20} /> },
    { path: '/emotions', label: 'How Do I Feel?', icon: <Heart size={20} /> },
  ];

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 rounded-md bg-emerald-600 p-2 text-white md:hidden"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex w-64 h-screen flex-col bg-white transition-transform dark:bg-gray-900 md:translate-x-0',
          {
            'translate-x-0': isOpen,
            '-translate-x-full': !isOpen,
          }
        )}
      >
        <div className="flex h-[60px] items-center px-4 border-b border-gray-200 dark:border-gray-800">
          <h1 className="text-2xl font-bold text-emerald-600 dark:text-emerald-500">
          islamistique
          </h1>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'flex items-center rounded-md px-4 py-3 text-gray-700 transition-colors dark:text-gray-300',
                  {
                    'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-500': isActive,
                    'hover:bg-gray-100 dark:hover:bg-gray-800': !isActive,
                  }
                )
              }
              onClick={() => setIsOpen(false)}
            >
              <span className="mr-3">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-gray-200 p-4 dark:border-gray-800">
          <button
            onClick={toggleDarkMode}
            className="flex w-full items-center justify-between rounded-md px-4 py-3 text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            <span className="flex items-center">
              {isDarkMode ? <Sun size={20} className="mr-3" /> : <Moon size={20} className="mr-3" />}
              <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
            </span>
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;