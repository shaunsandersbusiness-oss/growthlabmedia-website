import { Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <h2 className="text-2xl font-bold tracking-tighter text-white">
              GROWTH LAB <span className="text-brand-purple">MEDIA</span>
            </h2>
            <p className="text-sm text-brand-silver mt-2">
              From invisible to inevitable.
            </p>
            <a href="https://www.instagram.com/_shaunsanders/" target="_blank" rel="noreferrer" className="text-xs text-brand-purpleLight mt-2 block hover:text-white transition-colors">
              Free weekly breakdowns on systematic growth → Follow @growthlabmedia
            </a>
          </div>
          
          <div className="flex space-x-6 text-sm text-brand-silver">
            <span>Attract</span>
            <span className="text-brand-purple">•</span>
            <span>Convert</span>
            <span className="text-brand-purple">•</span>
            <span>Close</span>
            <span className="text-brand-purple">•</span>
            <span>Scale</span>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <p>Serving Saddle River to Manalapan, Brooklyn to Staten Island.</p>
            <p className="mt-1">© {new Date().getFullYear()} Growth Lab Media. All rights reserved.</p>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <div className="flex space-x-3 border-l border-white/10 pl-4 ml-4">
              <a href="https://www.instagram.com/_shaunsanders/" target="_blank" rel="noreferrer" className="hover:text-brand-purple transition-colors">
                <Instagram size={16} />
              </a>
              <a href="https://www.linkedin.com/in/shaunsanders/" target="_blank" rel="noreferrer" className="hover:text-brand-purple transition-colors">
                <Linkedin size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;