import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenContact: () => void;
  onOpenAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact, onOpenAdmin }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Awards', href: '#awards' },
    { label: 'Experience', href: '#experience' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#0A0404]/85 backdrop-blur-xl border-white/10 shadow-2xl py-3'
          : 'bg-[#0A0404]/60 backdrop-blur-md border-white/5 py-4'
      }`}
    >
      <div className="flex justify-between items-center px-4 sm:px-8 md:px-16 max-w-[1280px] mx-auto">
        {/* Brand Name */}
        <a
          href="#"
          className="font-display text-2xl sm:text-3xl text-white uppercase tracking-tight hover:text-[#E6192E] transition-colors flex items-center gap-2 group"
        >
          <span>SHADIN KAPPACHALI</span>
          <span className="inline-block w-2 h-2 rounded-full bg-[#E6192E] group-hover:scale-150 transition-transform"></span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-['Outfit'] font-bold text-sm text-white/70 hover:text-[#E6192E] uppercase tracking-wider transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          
          <button
            onClick={onOpenContact}
            className="px-6 py-2.5 bg-[#E6192E] text-white font-['Outfit'] font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-[#0A0404] hover:scale-95 active:scale-90 transition-all duration-200 shadow-lg shadow-[#E6192E]/20"
          >
            GET IN TOUCH
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={onOpenContact}
            className="px-3 py-1.5 bg-[#E6192E] text-white font-['Outfit'] font-bold text-xs uppercase tracking-wider"
          >
            TOUCH
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A0404] border-b border-white/10 px-6 py-6 space-y-4 animate-in slide-in-from-top-4 duration-200">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="block font-['Bebas_Neue'] text-2xl text-white/80 hover:text-[#E6192E] tracking-wider uppercase"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-white/10 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="w-full py-3 bg-[#E6192E] text-white font-['Outfit'] font-bold text-sm uppercase tracking-wider text-center"
            >
              GET IN TOUCH →
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="text-xs text-white/40 hover:text-white uppercase tracking-widest text-left pt-1"
            >
              System Admin Portal
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
