
const ProfileFooter = () => {
  return (
    <div className="mt-auto border-t border-gray-200 dark:border-gray-800">
      <div className="flex items-center gap-3 p-4">
        <div className="flex-shrink-0">
          <img
            src="/avatar.jpg"
            alt="Profile"
            className="h-10 w-10 rounded-full"
          />
        </div>
        <div className="flex flex-col">
          <span className="font-medium text-gray-900 dark:text-gray-100">
            Your Name
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            your@email.com
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProfileFooter; 