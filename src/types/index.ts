export interface Verse {
  id: number;
  surah: number;
  ayah: number;
  text: string;
  translation: string;
  audio?: string;
}

export interface Hadith {
  id: number;
  collection: string;
  book: string;
  number: string;
  text: string;
  translation: string;
  reference: string;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
}

export interface PrayerTime {
  name: string;
  time: string;
}

export interface Dua {
  id: number;
  category: string;
  title: string;
  arabic: string;
  translation: string;
  reference: string;
  audio?: string;
}

export interface Emotion {
  id: number;
  name: string;
  icon: string;
  quranVerses: Verse[];
  hadiths: Hadith[];
  advice: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  favorites: {
    verses: number[];
    hadiths: number[];
    duas: number[];
  };
  courseProgress: {
    [courseId: number]: number;
  };
  settings: {
    theme: 'light' | 'dark';
    language: 'english' | 'arabic' | 'french';
    notifications: boolean;
  };
}