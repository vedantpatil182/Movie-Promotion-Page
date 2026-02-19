
import React from 'react';
import { AppSection } from '../types';

interface NavbarProps {
  activeSection: AppSection;
  onSectionChange: (section: AppSection) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeSection, onSectionChange }) => {
  return (
    <header className="fixed top-0 w-full z-[100] bg-background-dark/50 backdrop-blur-md border-b border-white/5 px-6 lg:px-20 py-4 transition-all">
      <nav className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onSectionChange(AppSection.HOME)}
        >
          <div className="text-primary size-8 group-hover:scale-110 transition-transform">
            <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z" />
            </svg>
          </div>
          <span className="text-white font-bold tracking-[0.2em] text-sm uppercase hidden sm:inline">Nebula Chronicles</span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {[
            { id: AppSection.TIMELINE, label: 'Universe' },
            { id: AppSection.CHARACTERS, label: 'Heroes' },
            { id: AppSection.MEDIA, label: 'Media' },
            { id: AppSection.TICKETS, label: 'Tickets' },
          ].map((link) => (
            <button
              key={link.id}
              onClick={() => onSectionChange(link.id)}
              className={`text-xs font-semibold tracking-widest uppercase transition-colors ${
                activeSection === link.id ? 'text-primary' : 'text-slate-300 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <button className="text-slate-100 hover:text-white">
            <span className="material-symbols-outlined leading-none">search</span>
          </button>
          <button 
            onClick={() => onSectionChange(AppSection.TICKETS)}
            className="bg-primary hover:bg-primary/80 text-white px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all shadow-lg shadow-primary/20"
          >
            Get Tickets
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
