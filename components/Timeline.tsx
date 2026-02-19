
import React from 'react';
import { TIMELINE } from '../constants';

const Timeline: React.FC = () => {
  return (
    <section className="relative h-[80vh] w-full overflow-hidden flex items-center">
      <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent z-0" />
      
      <div className="relative z-10 flex overflow-x-auto hide-scrollbar snap-x snap-mandatory px-[20vw] gap-32 h-full items-center">
        {TIMELINE.map((era) => (
          <div key={era.id} className="flex-shrink-0 w-[450px] snap-center group">
            <div className="flex flex-col items-center gap-12">
              <div className="text-center transition-all duration-700 group-hover:scale-110">
                <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-2 block">{era.tagline}</span>
                <h3 className="text-white text-5xl font-bold tracking-tighter">{era.name}</h3>
                <p className="text-slate-400 text-lg font-medium mt-1">{era.year}</p>
              </div>

              <div className="relative glass-panel rounded-xl p-3 transform transition-transform duration-500 group-hover:-translate-y-4">
                <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-white/5">
                  <img src={era.image} alt={era.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 to-transparent opacity-60" />
                </div>
                <div className="mt-6 px-4 pb-4">
                  <p className="text-slate-300 leading-relaxed text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                    {era.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        <div className="flex-shrink-0 w-[450px] snap-center group opacity-40">
          <div className="flex flex-col items-center gap-12">
            <h3 className="text-slate-600 text-5xl font-bold tracking-tighter">BEYOND</h3>
            <div className="w-full aspect-video border-2 border-dashed border-slate-800 flex items-center justify-center rounded-xl bg-slate-900/20">
              <span className="material-symbols-outlined text-slate-700 text-5xl">lock</span>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed left-8 bottom-12 z-40 hidden xl:flex flex-col gap-8 border-l border-slate-800 pl-6 py-4">
        {[
          { label: 'Movies Released', value: '12' },
          { label: 'Global Box Office', value: '$8.4B' },
          { label: 'Fan Sentiment', value: '9.2/10' },
        ].map((stat, i) => (
          <div key={i}>
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-white text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Timeline;
