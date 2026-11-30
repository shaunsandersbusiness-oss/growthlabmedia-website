import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, Clock, MapPin } from 'lucide-react';
import AnimatedBackground from '../components/AnimatedBackground';
import { usePrefs, setEmbeds } from '../lib/prefs';
import { SITE } from '../content/site';

const BookingPage: React.FC = () => {
  // The booking calendar comes from a third party. It loads unless the visitor has turned it off, or their browser
  // sent a Global Privacy Control signal and they have not chosen to load it.
  const prefs = usePrefs();
  const show = prefs.ready && prefs.embeds;
  useEffect(() => {
    if (!show) return;
    const script = document.createElement('script');
    script.src = "https://link.msgsndr.com/js/form_embed.js";
    script.type = "text/javascript";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [show]);

  return (
    <div className="min-h-screen bg-brand-black text-white font-sans relative overflow-hidden flex flex-col">
      <AnimatedBackground />
      
      {/* Minimal Header */}
      <header className="relative z-20 w-full max-w-7xl mx-auto px-4 py-2 md:py-6 sm:px-6 lg:px-8 flex justify-between items-center h-[40px] md:h-auto">
        <div className="flex items-center">
          <Link to="/" className="text-lg md:text-2xl font-bold tracking-tighter">
            GROWTH LAB <span className="text-brand-purple">MEDIA</span>
          </Link>
        </div>
        <Link to="/" className="text-xs md:text-sm text-brand-silver hover:text-white transition-colors">
          <span className="md:hidden">← Back</span>
          <span className="hidden md:inline">← Back to site</span>
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center relative z-10 px-0 md:px-4 py-0 md:py-8 sm:px-6 lg:px-8">
        <div className="w-full max-w-6xl bg-brand-black/40 backdrop-blur-xl border-0 md:border border-white/10 rounded-none md:rounded-3xl overflow-hidden shadow-2xl flex flex-col-reverse lg:flex-row">
          
          {/* Left Panel - Value Prop (Below Calendar on Mobile) */}
          <div className="lg:w-[45%] p-6 md:p-12 flex flex-col justify-center border-t md:border-t-0 lg:border-r border-white/10 bg-brand-black/20">
            
            {/* Desktop/Tablet Content (Hidden on Mobile) */}
            <div className="hidden md:block">
              <div className="mb-6">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-brand-purple/20 text-brand-purpleLight border border-brand-purple/30">
                  <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                  Spots open this quarter
                </span>
              </div>

              <h1 className="text-5xl font-bold mb-6 leading-tight">
                Your Free <span className="text-brand-purple italic font-serif">Local Growth Audit</span>
              </h1>

              <p className="text-brand-silver text-lg mb-8 leading-relaxed">
                A 45-minute call for contractors, dental practices and other local service business owners. We look at how you get work today, find where leads are being lost, and show you what a complete system would look like for your kind of business.
              </p>

              <ul className="space-y-4 mb-8">
                {[
                  "Full audit of your current marketing — ads, content, CRM, and follow-up",
                  "Custom competitor analysis for your specific service area",
                  "A clear plan showing what we would build for your business, step by step",
                  "No pressure, no contracts — just clarity on what's possible"
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-purple/50 to-transparent my-8"></div>

              <div className="mb-8">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-purple to-blue-600 flex items-center justify-center text-xs font-bold text-white">
                    JS
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Jaime Sanchez</div>
                    <div className="text-xs text-brand-silver">Audio Visual Services, Hackensack NJ</div>
                  </div>
                </div>
                <p className="text-sm text-gray-300 italic pl-14 relative">
                  "15 qualified prospects in 2 weeks. Closed a $30K deal from the first batch."
                </p>
              </div>

              <div className="flex items-center gap-6 text-xs text-brand-silver font-medium mt-auto">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-brand-purple" />
                  No obligation
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-brand-purple" />
                  45 minutes
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-brand-purple" />
                  NJ & NYC Metro
                </div>
              </div>
            </div>

            {/* Mobile Content (Visible only on Mobile) */}
            <div className="md:hidden space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-3">What happens on this call:</h3>
                <ul className="space-y-2">
                  {[
                    "Review how you get work today",
                    "Find where leads are being lost",
                    "See the complete system for your kind of business",
                    "Leave with a clear plan (no pressure)"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <p className="text-sm text-gray-300 italic mb-2">
                  "15 qualified prospects in 2 weeks. Closed a $30K deal from the first batch."
                </p>
                <div className="text-xs font-bold text-brand-purple">— Jaime Sanchez, Vanguard AV | Hackensack, NJ</div>
              </div>

              <div className="flex justify-center gap-4 text-xs text-brand-silver">
                <span className="flex items-center"><ShieldCheck className="w-3 h-3 mr-1" /> No pressure</span>
                <span className="flex items-center"><CheckCircle2 className="w-3 h-3 mr-1" /> No contracts</span>
              </div>
            </div>
          </div>

          {/* Right Panel - Calendar Embed (Top on Mobile) */}
          <div className="lg:w-[55%] p-0 md:p-8 bg-brand-dark/30 flex flex-col">
            
            {/* Mobile Minimal Header (Above Calendar) */}
            <div className="md:hidden px-4 py-2 flex justify-between items-center bg-brand-black/20 border-b border-white/5 h-[40px]">
               <h2 className="text-sm font-bold text-white m-0">Book Your Free Local Growth Audit</h2>
               <div className="flex items-center gap-1.5">
                 <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                 <span className="text-[10px] text-brand-purpleLight font-medium">Spots Open</span>
               </div>
            </div>

            {/* Desktop Header */}
            <div className="hidden md:block text-center mb-6">
              <h3 className="text-lg font-bold text-white">Pick a Time That Works</h3>
              <p className="text-xs text-brand-silver">All times shown in Eastern Time (ET)</p>
            </div>

            <div className="flex-grow min-h-[550px] md:min-h-[600px] bg-brand-black/50 md:rounded-xl border-y md:border border-white/5 relative">
              {show ? (
                <iframe 
                src="https://api.leadconnectorhq.com/widget/booking/EAfGOO8Z50aCisioAAaY" 
                style={{ width: '100%', border: 'none', overflow: 'hidden', height: '100%', minHeight: '550px' }} 
                scrolling="no" 
                id="EAfGOO8Z50aCisioAAaY_1771877978138"
                title="Booking Calendar"
              ></iframe>
              ) : prefs.ready ? (
                <div className="h-full min-h-[550px] flex flex-col items-center justify-center text-center p-8 gap-4">
                  <p className="text-gray-300 max-w-sm">The booking calendar is provided by a third party and is turned off in your privacy settings.</p>
                  <button type="button" onClick={() => setEmbeds(true)} className="bg-brand-purple hover:bg-brand-purpleLight text-white px-6 py-3 rounded-lg font-bold">Load the booking calendar</button>
                  <p className="text-sm text-brand-silver">Or book directly: <a className="underline hover:text-white" href={SITE.phoneHref}>{SITE.phone}</a> · <a className="underline hover:text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
                </div>
              ) : null}
            </div>
          </div>

        </div>
      </main>

      {/* Footer Urgency */}
      <footer className="relative z-20 py-4 md:py-6 text-center px-4">
        <p className="text-[11px] leading-relaxed text-gray-400 max-w-3xl mx-auto mb-3">By booking, you agree to our <Link to="/terms" className="underline hover:text-white">Terms</Link> and <Link to="/privacy" className="underline hover:text-white">Privacy Policy</Link>. If you provide a mobile number and agree to receive texts, Growth Lab Media may text you about your appointment and enquiry. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of purchase.</p>
        <p className="text-[10px] md:text-sm text-brand-silver">
          We take on <span className="text-brand-purple font-bold">5 new businesses per quarter</span> · 90-day implementation
        </p>
      </footer>
    </div>
  );
};

export default BookingPage;
