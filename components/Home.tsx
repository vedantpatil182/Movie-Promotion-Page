
import React from 'react';
import { AppSection } from '../types';

interface HomeProps {
  onNavigate: (section: AppSection) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <section className="min-h-[90vh] flex flex-col items-center justify-center text-center px-6">
      <div className="mb-6 animate-pulse">
        <span className="text-primary font-bold tracking-[0.5em] text-xs md:text-sm uppercase block mb-2">A Galactic Odyssey Begins</span>
        <div className="w-12 h-0.5 bg-primary mx-auto rounded-full" />
      </div>

      <h1 className="text-6xl md:text-8xl lg:text-[110px] font-black leading-tight tracking-tighter italic mb-8 uppercase metallic-text select-none drop-shadow-2xl">
        The Nebula<br />Chronicles
      </h1>

      <p className="max-w-2xl mx-auto text-slate-400 text-base md:text-lg leading-relaxed mb-12 tracking-wide font-light px-4">
        The final stand begins. The fate of the galaxy rests on a single thread. 
        Experience the epic showdown that will redefine the stars forever.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
        <button 
          onClick={() => onNavigate(AppSection.MEDIA)}
          className="glass-panel hover:bg-primary/20 flex items-center gap-3 px-10 py-5 rounded-xl group relative overflow-hidden transition-all border border-primary/40"
        >
          <span className="material-symbols-outlined text-primary group-hover:scale-125 transition-transform">play_circle</span>
          <span className="text-white font-bold tracking-[0.2em] uppercase text-sm">Watch Trailer</span>
        </button>
        <button 
          onClick={() => onNavigate(AppSection.TICKETS)}
          className="px-10 py-5 rounded-xl border border-slate-700 hover:border-slate-500 transition-colors flex items-center gap-2 group"
        >
          <span className="text-slate-300 font-bold tracking-[0.2em] uppercase text-sm">Pre-Order Now</span>
          <span className="material-symbols-outlined text-slate-500 group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>
      </div>

      <div className="mt-24 animate-bounce">
        <p className="text-[10px] tracking-[0.3em] uppercase font-bold text-slate-500">Explore Deep Space</p>
        <span className="material-symbols-outlined text-slate-500">expand_more</span>
      </div>
    </section>
  );
};

export default Home;
