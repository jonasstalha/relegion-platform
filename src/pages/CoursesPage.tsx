import React from 'react';
import { Search, BookMarked, Play, Award, PlayCircle, ExternalLink, BookOpen } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Course } from '../types';
import cover1 from '../assets/1.jpeg';
import cover2 from '../assets/2.jpeg';
import cover3 from '../assets/3.jpeg';
import cover4 from '../assets/4.jpeg';
import cover5 from '../assets/5.jpg';
import cover6 from '../assets/6.jpg';
import cover7 from '../assets/7.jpeg';
import cover8 from '../assets/8.jpeg';
import cover9 from '../assets/9.jpeg';
import cover10 from '../assets/10.jpeg';

import { useEffect } from 'react';
import ReactGA from 'react-ga';

const CoursesPage = () => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);

  // Mock data for demonstration
  const categories = [
    { id: 'intro', name: 'Introduction' },
    { id: 'faith', name: 'Articles of Faith' },
    { id: 'pillars', name: 'Five Pillars' },
    { id: 'worship', name: 'Practical Worship' },
    { id: 'quran', name: 'Quranic Studies' },
    { id: 'hadith', name: 'Hadith Studies' },
    { id: 'fiqh', name: 'Islamic Jurisprudence' },
    { id: 'ethics', name: 'Ethics & Etiquette' },
    { id: 'spirituality', name: 'Spirituality' },
    { id: 'contemporary', name: 'Contemporary Issues' },
  ];

  const courses: Course[] = [
    {
      id: "1",
      title: "Introduction to Islam",
      description: "Basic understanding of Islam and its core principles",
      instructor: "Dr. Bilal Philips",
      duration: "8 weeks",
      level: "Beginner",
      youtubeUrl: "https://youtu.be/TpcbfxtdoI8?si=64q2WNYf04NP3Mft",
      coverImage: cover1,
      category: "Fundamentals"
    },
    {
      id: "2",
      title: "Articles of Faith (Aqeedah)",
      description: "Detailed study of the six pillars of Iman",
      instructor: "Sheikh Assim Al Hakeem",
      duration: "12 weeks",
      level: "Beginner",
      youtubeUrl: "https://youtu.be/R1lkGzKJ5Jw?si=w1cHghtkSKb0Eo_v",
      coverImage: cover2,
      category: "Aqeedah"
    },
    {
      id: "3",
      title: "Pillars of Islam",
      description: "Comprehensive guide to the five pillars of Islam",
      instructor: "Mufti Menk",
      duration: "10 weeks",
      level: "Beginner",
      youtubeUrl: "https://youtu.be/3pTs8mpgQqk?si=3eUycmvh6N51NbTQ",
      coverImage: cover3,
      category: "Fundamentals"
    },
    {
      id: "4",
      title: " Prayer",
      description: "Detailed study of Taharah and Salah",
      instructor: "Sheikh Muhammad Salah",
      duration: "8 weeks",
      level: "Beginner",
      youtubeUrl: "https://youtu.be/4zr6tNgmKSI?si=s0bg-1FkgnKRBNCy",
      coverImage: cover4,
      category: "Worship"
    },
    {
      id: "5",
      title: "Fasting & Zakat",
      description: "Understanding Sawm and Zakat in detail",
      instructor: "Dr. Abu Ameenah Bilal Philips",
      duration: "6 weeks",
      level: "Beginner",
      youtubeUrl: "https://youtu.be/5xqyY8nPPZI?si=glAE8enp79M7J-iI",
      coverImage: cover5,
      category: "Worship"
    },
    {
      id: "6",
      title: "Hajj & Umrah",
      description: "Complete guide to performing pilgrimage",
      instructor: "Sheikh Yasir Qadhi",
      duration: "8 weeks",
      level: "Intermediate",
      youtubeUrl: "https://youtu.be/UvYKjDrutAU?si=DkeGxNIKvxUw-uf7",
      coverImage: cover6,
      category: "Worship"
    },
    {
      id: "7",
      title: "Prophets & Messengers",
      description: "Stories and lessons from the lives of the Prophets",
      instructor: "Omar Suleiman",
      duration: "15 weeks",
      level: "Beginner",
      youtubeUrl: "https://youtu.be/ql0eHYJ5Lyo?si=0ilCklooj68fIwtG",
      coverImage: cover7,
      category: "History"
    },
    {
      id: "8",
      title: "Life of Prophet Muhammad ﷺ",
      description: "Detailed biography of the final Messenger",
      instructor: "Dr. Yasir Qadhi",
      duration: "20 weeks",
      level: "Intermediate",
      youtubeUrl: "https://youtu.be/1FlFPYG3I0M?si=ZSTEU4bs-e3z8wt0",
      coverImage: cover8,
      category: "Seerah"
    },
    {
      id: "9",
      title: "Introduction to Quran",
      description: "Understanding and connecting with Allah's Book",
      instructor: "Nouman Ali Khan",
      duration: "12 weeks",
      level: "Beginner",
      youtubeUrl: "https://youtu.be/1WmMQUaJEeQ?si=vGQguhSgYdj4Tlwt",
      coverImage: cover9,
      category: "Quran"
    },
    {
      id: "10",
      title: "Islamic Character & Manners",
      description: "Building excellent character through Islamic teachings",
      instructor: "Sheikh Abdul Nasir Jangda",
      duration: "8 weeks",
      level: "Beginner",
      youtubeUrl: "https://youtu.be/nlZn1ltJ4sI?si=w6LPbt5-2NaKLTd1",
      coverImage: cover10,
      category: "Akhlaq"
    }
  ];

  const filteredCourses = courses.filter(
    (course) =>
      (selectedCategory === null || course.id % categories.length === categories.findIndex(c => c.id === selectedCategory)) &&
      (searchQuery === '' || course.title.toLowerCase().includes(searchQuery.toLowerCase()) || course.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  useEffect(() => {
    ReactGA.pageview(window.location.pathname);
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
        Islamic Courses
      </h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BookMarked className="mr-2 text-emerald-600" size={20} />
                Categories
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Search courses..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-md border border-gray-300 py-2 pl-10 pr-4 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                  />
                </div>

                <div className="space-y-1">
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${
                      selectedCategory === null
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
                        : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                    }`}
                  >
                    All Courses
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${
                        selectedCategory === category.id
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
                          : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>

                <div className="rounded-md bg-emerald-50 p-4 dark:bg-emerald-900/20">
                  <h3 className="mb-2 font-medium text-emerald-800 dark:text-emerald-400">
                    Your Progress
                  </h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-700 dark:text-gray-300">Courses Started</span>
                      <span className="font-medium text-gray-900 dark:text-white">4/6</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-700 dark:text-gray-300">Courses Completed</span>
                      <span className="font-medium text-gray-900 dark:text-white">1/6</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-700 dark:text-gray-300">Total Lessons</span>
                      <span className="font-medium text-gray-900 dark:text-white">32/99</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main content */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <Card key={course.id} className="overflow-hidden">
                <div className="relative h-40 w-full">
                  <img
                    src={course.coverImage}
                    alt={course.title}
                    className="h-full w-full object-cover"
                  />
                  {course.progress > 0 && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700">
                      <div
                        className="h-full bg-emerald-600 dark:bg-emerald-500"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  )}
                </div>
                <CardContent className="p-4">
                  <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                    {course.title}
                  </h3>
                  <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                    {course.description}
                  </p>
                  <div className="mb-4 flex items-center justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">
                      {course.completedLessons}/{course.totalLessons} lessons
                    </span>
                    {course.progress === 100 ? (
                      <span className="flex items-center text-emerald-600 dark:text-emerald-500">
                        <Award size={16} className="mr-1" />
                        Completed
                      </span>
                    ) : course.progress > 0 ? (
                      <span className="text-emerald-600 dark:text-emerald-500">
                        {course.progress}% complete
                      </span>
                    ) : (
                      <span className="text-gray-500 dark:text-gray-400">Not started</span>
                    )}
                  </div>
                  <Button 
                    className="w-full"
                    onClick={() => window.open(course.youtubeUrl, '_blank')}
                  >
                    <Play size={16} className="mr-2" />
                    Watch Video
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;