import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // On the home page these jump to a section; from any other page they go to the home page first.
  const home = useLocation().pathname === '/';
  const navLinks = [
    { name: 'The System', href: '#system' },
    { name: 'Results', href: '#results' },
    { name: 'About', href: '#founder' },
    { name: 'FAQ', href: '#faq' },
  ].map(l => ({ ...l, href: home ? l.href : '/' + l.href }));

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-brand-black/95 backdrop-blur-md border-b border-white/10 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="text-xl md:text-2xl font-bold tracking-tighter">
              GROWTH LAB <span className="text-brand-purple">MEDIA</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium text-brand-silver hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
            <Link 
              to="/book" 
              className="bg-brand-purple hover:bg-brand-purpleLight text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-[0_0_15px_rgba(124,58,237,0.3)] hover:shadow-[0_0_25px_rgba(124,58,237,0.5)]"
            >
              Book Audit
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white focus:outline-none"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-brand-dark border-b border-white/10 absolute w-full top-full left-0">
          <div className="px-4 pt-4 pb-8 space-y-4">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-base font-medium text-brand-silver hover:text-white"
              >
                {link.name}
              </a>
            ))}
            <Link 
              to="/book"
              className="block w-full text-center bg-brand-purple text-white px-6 py-3 rounded-lg font-bold mt-4"
            >
              Book Audit
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;