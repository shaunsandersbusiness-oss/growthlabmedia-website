import React from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import './index.css';

const el = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </React.StrictMode>
);
// Every page is pre-rendered to HTML at build time (so search engines and AI assistants can read it);
// the browser then takes over that HTML. In local dev there is no pre-rendered HTML, so render from scratch.
if (el.firstElementChild) hydrateRoot(el, app); else createRoot(el).render(app);
