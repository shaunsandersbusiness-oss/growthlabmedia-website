import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { headFor } from '../content/head';

// Each page's title and description are written into the HTML at build time (scripts/prerender.mjs).
// This keeps the browser tab title right when someone clicks from page to page without a reload.
const Seo = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const h = headFor(pathname);
    document.title = h.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', h.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', h.canonical);
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};
export default Seo;
