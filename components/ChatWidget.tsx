import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CHAT, showsChat } from '../content/chat';

// The widget's script is already in the HTML of every page that shows it (scripts/prerender.mjs), so reviewers can see it.
// This covers moving between pages without a reload: it hides the chat on the booking pages and loads it if it isn't there yet.
// The widget remembers that it was left open and opens itself on the next page load. Forget that before it loads, so it
// always starts as just the button. (This file runs before the widget's script, which comes later in the page.)
if (typeof window !== 'undefined') {
  try {
    Object.keys(sessionStorage).filter(k => k.endsWith('_lead-connecter-widget-open')).forEach(k => sessionStorage.removeItem(k));
  } catch { /* storage blocked: nothing to forget */ }
}

// Hides the "Hi there! Have a question?" greeting so only the round button shows until someone clicks it.
// The widget keeps its own styles sealed off (shadow DOM), so index.css can't reach it.
const hideGreeting = () => {
  const root = document.querySelector('chat-widget')?.shadowRoot;
  if (!root) return false;
  const sheet = new CSSStyleSheet();
  sheet.replaceSync('.lc_text-widget--prompt{display:none!important}');
  root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
  return true;
};

const ChatWidget = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const show = showsChat(pathname);
    document.body.classList.toggle('chat-hidden', !show);
    if (!show || document.querySelector(`script[data-widget-id="${CHAT.widgetId}"]`)) return;
    const s = document.createElement('script');
    s.src = CHAT.src;
    s.setAttribute('data-resources-url', CHAT.resourcesUrl);
    s.setAttribute('data-widget-id', CHAT.widgetId);
    document.body.appendChild(s);
  }, [pathname]);
  useEffect(() => {
    if (hideGreeting()) return;
    const timer = setInterval(() => { if (hideGreeting()) clearInterval(timer); }, 50);
    return () => clearInterval(timer);
  }, []);
  return null;
};
export default ChatWidget;
