import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';

export { PAGES } from './content/pages';
export { LEGAL } from './content/legal';
export { CHAT, showsChat } from './content/chat';
export { SITE, HOME_FAQS } from './content/site';
export { headFor } from './content/head';
export function render(url: string) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </React.StrictMode>
  );
}
