import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { headFor } from '../content/head';

// Each page's title and description are written into the HTML at build time (scripts/prerender.mjs).
// This keeps the browser tab title right when someone clicks from page to page without a reload.
const Seo = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const h = headFor(pathname);
    document.title = h.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', h.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', h.canonical);
    // A link like /cookies#settings goes to that part of the page; anything else starts at the top.
    const el = hash ? document.getElementById(hash.slice(1)) : null;
    if (el) el.scrollIntoView(); else if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};
export default Seo;
