import { useEffect, useState } from 'react';

// Two choices a visitor can make. Both are saved in the visitor's own browser only; nothing is sent to us.
//  - motion: pause moving content.
//  - embeds: whether the third-party booking calendar may load. If the visitor has not chosen, it loads unless their
//    browser sends a Global Privacy Control signal.
const K = { motion: 'glm-motion', embeds: 'glm-embeds' };
const read = (k: string) => { try { return localStorage.getItem(k) || ''; } catch { return ''; } };
const write = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} window.dispatchEvent(new Event('glm-prefs')); };
const gpc = () => typeof navigator !== 'undefined' && (navigator as any).globalPrivacyControl === true;

export const getPrefs = () => {
  const e = read(K.embeds);
  return { paused: read(K.motion) === 'off', embeds: e ? e === 'allow' : !gpc(), gpc: gpc(), embedsChosen: !!e };
};
export const setPaused = (on: boolean) => write(K.motion, on ? 'off' : 'on');
export const setEmbeds = (on: boolean) => write(K.embeds, on ? 'allow' : 'block');

// On the server and on first paint everything is "on"; the visitor's saved choices apply as soon as the page loads.
export function usePrefs() {
  const [p, setP] = useState({ paused: false, embeds: true, gpc: false, embedsChosen: false, ready: false });
  useEffect(() => {
    const sync = () => setP({ ...getPrefs(), ready: true });
    sync(); window.addEventListener('glm-prefs', sync); window.addEventListener('storage', sync);
    return () => { window.removeEventListener('glm-prefs', sync); window.removeEventListener('storage', sync); };
  }, []);
  return p;
}
