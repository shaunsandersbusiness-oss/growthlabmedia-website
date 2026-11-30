import React from 'react';
import { usePrefs, setPaused, setEmbeds } from '../lib/prefs';

const Switch: React.FC<{ on: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }> = ({ on, onChange, label, disabled }) => (
  <button type="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={() => onChange(!on)}
    className={`relative inline-flex h-7 w-12 flex-shrink-0 items-center rounded-full transition-colors ${disabled ? 'bg-brand-purple/50 cursor-not-allowed' : on ? 'bg-brand-purple' : 'bg-white/20'}`}>
    <span className={`inline-block h-5 w-5 rounded-full bg-white transition-transform ${on ? 'translate-x-6' : 'translate-x-1'}`} />
  </button>
);
const Row: React.FC<{ title: string; text: string; children: React.ReactNode }> = ({ title, text, children }) => (
  <div className="flex items-start justify-between gap-4 py-4 border-b border-white/10 last:border-0">
    <div><div className="font-semibold text-white">{title}</div><p className="text-sm text-gray-300 mt-1 leading-relaxed">{text}</p></div>
    {children}
  </div>
);

// The switches shown on the Cookie Policy, Privacy Choices and Accessibility pages.
const PrivacyControls: React.FC = () => {
  const p = usePrefs();
  return (
    <section id="settings" aria-label="Your settings" className="rounded-2xl border border-brand-purple/40 bg-brand-purple/10 p-6">
      <h2 className="text-xl font-bold mb-1">Your settings</h2>
      <p className="text-sm text-gray-300 mb-2">Saved in this browser only. Nothing here is sent to us.</p>
      <Row title="Essential" text="What the site needs to work and to remember the choices on this page. Always on.">
        <Switch on disabled onChange={() => {}} label="Essential (always on)" />
      </Row>
      <Row title="Booking calendar (third party)" text={`Lets the GoHighLevel booking calendar load on the booking page. It may set its own cookies.${p.ready && p.gpc && !p.embedsChosen ? ' Off because your browser sent a Global Privacy Control signal.' : ''}`}>
        <Switch on={p.embeds} onChange={setEmbeds} label="Allow the booking calendar" />
      </Row>
      <Row title="Pause animations" text="Stops moving content on this website, such as the calendar animation on the home page.">
        <Switch on={p.paused} onChange={setPaused} label="Pause animations" />
      </Row>
    </section>
  );
};
export default PrivacyControls;
