import { Routes, Route } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import PrayerGuide from '../pages/PrayerGuide';
import QuranReader from '../pages/QuranReader';
import Duas from '../pages/Duas';
import Community from '../pages/Community';
import Layout from '../components/layout/Layout';

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/prayer-guide" element={<PrayerGuide />} />
        <Route path="/quran" element={<QuranReader />} />
        <Route path="/duas" element={<Duas />} />
        <Route path="/community" element={<Community />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes; 