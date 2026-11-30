import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import BookingPage from './pages/BookingPage';
import ContentPage from './pages/ContentPage';
import NotFound from './pages/NotFound';
import Seo from './components/Seo';
import { PAGES } from './content/pages';
import { LEGAL } from './content/legal';
import LegalPage from './pages/LegalPage';
import { MotionConfig } from 'framer-motion';
import { usePrefs } from './lib/prefs';

export const AppRoutes: React.FC = () => {
  // "Pause animations": tells the animation library to stop, and lets the stylesheet stop the rest.
  const { paused } = usePrefs();
  React.useEffect(() => { document.documentElement.dataset.motion = paused ? 'off' : 'on'; }, [paused]);
  return (
  <MotionConfig reducedMotion={paused ? 'always' : 'user'}>
    <Seo />
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/book" element={<BookingPage />} />
      <Route path="/growth-audit" element={<BookingPage />} />
      {PAGES.map(p => <Route key={p.path} path={p.path} element={<ContentPage page={p} />} />)}
      {LEGAL.map(p => <Route key={p.path} path={p.path} element={<LegalPage page={p} />} />)}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </MotionConfig>
  );
};
