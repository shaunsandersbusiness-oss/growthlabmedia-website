import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import BookingPage from './pages/BookingPage';
import ContentPage from './pages/ContentPage';
import LegalPage from './pages/LegalPage';
import NotFound from './pages/NotFound';
import Seo from './components/Seo';
import ChatWidget from './components/ChatWidget';
import { PAGES } from './content/pages';
import { LEGAL } from './content/legal';

export const AppRoutes: React.FC = () => (
  <>
    <Seo />
    <ChatWidget />
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/book" element={<BookingPage />} />
      <Route path="/growth-audit" element={<BookingPage />} />
      {PAGES.map(p => <Route key={p.path} path={p.path} element={<ContentPage page={p} />} />)}
      {LEGAL.map(l => <Route key={l.path} path={l.path} element={<LegalPage page={l} />} />)}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </>
);
