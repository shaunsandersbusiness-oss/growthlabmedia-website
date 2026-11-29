import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import BookingPage from './pages/BookingPage';
import ContentPage from './pages/ContentPage';
import NotFound from './pages/NotFound';
import Seo from './components/Seo';
import { PAGES } from './content/pages';

export const AppRoutes: React.FC = () => (
  <>
    <Seo />
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/book" element={<BookingPage />} />
      <Route path="/growth-audit" element={<BookingPage />} />
      {PAGES.map(p => <Route key={p.path} path={p.path} element={<ContentPage page={p} />} />)}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </>
);
