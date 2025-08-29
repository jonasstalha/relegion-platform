import { Verse, PrayerTime, Location, Hadith, IslamicReminder } from '../types/api.types';

// Mock data for API responses
const mockData = {
  verse: {
    arabic: "إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ",
    translation: "Indeed, Allah will not change the condition of a people until they change what is in themselves.",
    reference: "Surah Ar-Ra'd 13:11"
  },

  hadith: {
    text: "The best among you are those who are best to their families.",
    narrator: "Aisha (RA)",
    source: "Tirmidhi"
  },

  prayerTimes: {
    times: [
      { name: 'Fajr', time: '5:23 AM' },
      { name: 'Dhuhr', time: '12:34 PM' },
      { name: 'Asr', time: '3:45 PM' },
      { name: 'Maghrib', time: '6:56 PM' },
      { name: 'Isha', time: '8:12 PM' }
    ]
  },

  location: {
    city: "New York",
    country: "US"
  },

  reminder: {
    message: "Remember to make dhikr throughout your day. The Prophet (ﷺ) said: 'The best dhikr is La ilaha illa Allah.'",
    focus: "Dhikr"
  },

  courses: [
    {
      id: "1",
      name: "Basics of Islam",
      progress: 75,
      totalLessons: 10,
      completedLessons: 7
    },
    {
      id: "2",
      name: "Quran Tajweed",
      progress: 45,
      totalLessons: 12,
      completedLessons: 5
    },
    {
      id: "3",
      name: "Islamic History",
      progress: 30,
      totalLessons: 15,
      completedLessons: 4
    }
  ]
};

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// API functions
export const api = {
  async getDailyVerse(): Promise<Verse> {
    await delay(1000);
    return mockData.verse;
  },

  async getDailyHadith(): Promise<Hadith> {
    await delay(1000);
    return mockData.hadith;
  },

  async getPrayerTimes(lat: number, lon: number): Promise<{ times: PrayerTime[] }> {
    await delay(1000);
    return mockData.prayerTimes;
  },

  async getLocation(lat: number, lon: number): Promise<Location> {
    await delay(500);
    return mockData.location;
  },

  async getDailyReminder(): Promise<IslamicReminder> {
    await delay(800);
    return mockData.reminder;
  },

  async getCourses() {
    await delay(1000);
    return mockData.courses;
  }
}; 