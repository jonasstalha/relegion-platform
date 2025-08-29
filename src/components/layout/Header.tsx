import { Bell, User } from 'lucide-react';

const Header = () => {
  return (
    <header className="sticky top-0 z-30 flex h-[60px] w-full items-center justify-between border-b border-gray-200 bg-white px-4 dark:border-gray-800 dark:bg-gray-900 md:px-6">
      <div className="flex items-center md:hidden">
        {/* Space for mobile menu button */}
        <div className="w-10"></div>
      </div>
      
      <div className="flex-1 md:ml-64">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white md:text-xl">
          Welcome to islamistique
        </h2>
      </div>
      
      <div className="flex items-center space-x-4">
        <button className="rounded-full p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">
          <Bell size={20} />
        </button>
        <button className="rounded-full p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">
          <User size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;