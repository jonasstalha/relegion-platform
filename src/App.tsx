import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import QuranPage from './pages/QuranPage';
import HadithPage from './pages/HadithPage';
import CoursesPage from './pages/CoursesPage';
import PrayerTimesPage from './pages/PrayerTimesPage';
import DuasPage from './pages/DuasPage';
import EmotionsPage from './pages/EmotionsPage';
import HijriCalendar from './pages/HijriCalendar';
import ReactGA from 'react-ga';


const TRAKING_ID = 'G-D8YKNPSKHY';
ReactGA.initialize(TRAKING_ID);


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="quran" element={<QuranPage />} />
          <Route path="hadith" element={<HadithPage />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="prayer-times" element={<PrayerTimesPage />} />
          <Route path="duas" element={<DuasPage />} />
          <Route path="emotions" element={<EmotionsPage />} />
          <Route path="calendar" element={<HijriCalendar />} />
          <Route path="*" element={<Dashboard />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;