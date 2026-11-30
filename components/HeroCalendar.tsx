import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck, Check, MessageSquareReply, Bell } from 'lucide-react';
import { usePrefs } from '../lib/prefs';

// The hero picture: a week's calendar filling up. Each enquiry arrives, gets an automatic reply, and becomes a booked
// appointment. It is an illustration of how the system works, labelled "Example", not a client's real calendar.
const WEEK = [
  { day: 'Mon', time: '9:00 AM', what: 'Estimate', detail: 'Kitchen remodel' },
  { day: 'Tue', time: '2:30 PM', what: 'New patient', detail: 'Implant consult' },
  { day: 'Wed', time: '11:00 AM', what: 'Estimate', detail: 'Roof replacement' },
  { day: 'Thu', time: '4:00 PM', what: 'New patient', detail: 'Clear aligners' },
  { day: 'Fri', time: '10:00 AM', what: 'Estimate', detail: 'AC installation' },
];
const LAST = WEEK.length * 2 + 4; // every row booked, then hold a moment before starting again
const STATUS = [
  { label: 'New enquiry', icon: <Bell className="w-3.5 h-3.5" />, cls: 'bg-brand-purple/20 text-brand-purpleLight border-brand-purple/40' },
  { label: 'Replied automatically', icon: <MessageSquareReply className="w-3.5 h-3.5" />, cls: 'bg-sky-500/15 text-sky-300 border-sky-400/30' },
  { label: 'Booked', icon: <Check className="w-3.5 h-3.5" />, cls: 'bg-green-500/15 text-green-400 border-green-400/30' },
];

const HeroCalendar: React.FC = () => {
  const [tick, setTick] = useState(0);
  const { paused } = usePrefs();
  useEffect(() => {
    // People who pause animations, or ask their device for less motion, see the finished week instead.
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setTick(LAST); return; }
    const t = setInterval(() => setTick(n => (n >= LAST ? 0 : n + 1)), 620);
    return () => clearInterval(t);
  }, [paused]);
  const rows = WEEK.map((r, i) => ({ ...r, stage: Math.min(2, tick - i * 2) })).filter(r => r.stage >= 0);
  const booked = rows.filter(r => r.stage === 2).length;

  return (
    <div className="relative w-full max-w-md mx-auto">
      <div className="absolute -inset-6 bg-brand-purple/20 blur-3xl rounded-full pointer-events-none" aria-hidden="true"></div>
      <div className="relative bg-white/5 border border-white/10 rounded-3xl p-5 sm:p-6 backdrop-blur-md shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2 text-white font-bold">
            <CalendarCheck className="w-5 h-5 text-brand-purpleLight" /> Your calendar this week
          </div>
          <span className="text-[10px] uppercase tracking-wider font-semibold text-brand-silver border border-white/15 rounded-full px-2 py-0.5">Example</span>
        </div>

        <ul className="space-y-2.5 min-h-[330px] sm:min-h-[340px]" aria-label="Example week: enquiries becoming booked appointments">
          <AnimatePresence initial={false}>
            {rows.map(r => (
              <motion.li
                key={r.day}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.25 } }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors duration-500 ${r.stage === 2 ? 'bg-white/10 border-white/15' : 'bg-white/5 border-white/10'}`}
              >
                <div className="w-12 flex-shrink-0 text-center">
                  <div className="text-xs font-bold text-white leading-none">{r.day}</div>
                  <div className="text-[10px] text-brand-silver mt-1 whitespace-nowrap">{r.time}</div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-white truncate">{r.what}</div>
                  <div className="text-xs text-brand-silver truncate">{r.detail}</div>
                </div>
                <span className={`flex items-center gap-1 text-[11px] font-semibold border rounded-full px-2 py-1 whitespace-nowrap transition-colors duration-300 ${STATUS[r.stage].cls}`}>
                  {STATUS[r.stage].icon}<span className={r.stage === 1 ? 'hidden sm:inline' : ''}>{r.stage === 1 ? 'Replied automatically' : STATUS[r.stage].label}</span>{r.stage === 1 && <span className="sm:hidden">Replied</span>}
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <div className="mt-5 pt-4 border-t border-white/10 flex items-end justify-between">
          <div>
            <div className="text-xs text-brand-silver">Booked this week</div>
            <div className="text-3xl font-bold text-white leading-none mt-1">{booked}</div>
          </div>
          <div className="text-xs text-brand-silver text-right max-w-[11rem]">Every enquiry gets a reply, even when you're on a job or with a patient.</div>
        </div>
      </div>
    </div>
  );
};
export default HeroCalendar;
