// The HighLevel chat widget that collects text message consent (A2P 10DLC). It must be the only form collecting that
// consent on the page submitted for review (the homepage), so it is left off the booking pages, which have their own form.
export const CHAT = {
  src: 'https://widgets.leadconnectorhq.com/loader.js',
  resourcesUrl: 'https://widgets.leadconnectorhq.com/chat-widget/loader.js',
  widgetId: '6b32aac64dc41ad8727b3939',
};
export const showsChat = (pathname: string) => !['/book', '/growth-audit'].includes(pathname.replace(/\/+$/, ''));
