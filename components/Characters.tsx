
import React from 'react';
import { CHARACTERS } from '../constants';

const Characters: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center mb-16">
        <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Ascend to Greatness</span>
        <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">CHOOSE YOUR <span className="text-primary">ALLY</span></h2>
        <p className="text-slate-400 max-w-xl mx-auto text-lg leading-relaxed">
          Select a guardian from the outer realms to unleash their ultimate power and turn the tide of the intergalactic war.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {CHARACTERS.map((char) => (
          <div key={char.id} className="glass-panel group relative overflow-hidden rounded-xl flex flex-col h-[550px] transition-all duration-500 hover:-translate-y-4 hover:border-primary/50">
            <div className="absolute inset-0 opacity-10 bg-gradient-to-t from-primary to-transparent" />
            
            <div className="relative flex-1 flex items-center justify-center p-8">
              <img 
                src={char.image} 
                alt={char.name} 
                className="w-full h-full object-cover rounded-lg filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
              />
            </div>

            <div className="p-8 relative z-10 bg-gradient-to-t from-background-dark to-transparent">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-primary text-lg">{char.icon}</span>
                <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">{char.class}</span>
              </div>
              <h3 className="text-3xl font-bold mb-2 group-hover:text-primary transition-colors">{char.name}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">{char.description}</p>
              
              <div className="space-y-2">
                <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-1000" 
                    style={{ width: `${char.powerLevel}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter text-slate-500">
                  <span>Power Level</span>
                  <span className="text-primary">{char.powerLevel}%</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 text-center">
        <button className="bg-primary hover:bg-primary/80 text-white px-12 py-5 rounded-lg text-lg font-bold uppercase tracking-[0.2em] transition-all flex items-center gap-4 group mx-auto">
          <span>Initiate Deployment</span>
          <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">rocket_launch</span>
        </button>
      </div>
    </section>
  );
};

export default Characters;
