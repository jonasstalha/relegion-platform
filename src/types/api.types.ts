export interface Verse {
  arabic: string;
  translation: string;
  reference: string;
}

export interface PrayerTime {
  name: string;
  time: string;
}

export interface Location {
  city: string;
  country: string;
}

export interface Hadith {
  text: string;
  narrator: string;
  source: string;
}

export interface IslamicReminder {
  message: string;
  focus: string;
} 