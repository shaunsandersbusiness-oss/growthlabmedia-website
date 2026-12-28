import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CHAT, showsChat } from '../content/chat';

// The widget's script is already in the HTML of every page that shows it (scripts/prerender.mjs), so reviewers can see it.
// This covers moving between pages without a reload: it hides the chat on the booking pages and loads it if it isn't there yet.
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
  return null;
};
export default ChatWidget;
