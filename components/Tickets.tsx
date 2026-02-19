
import React, { useState, useEffect } from 'react';

const Tickets: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 5,
    hours: 12,
    minutes: 48,
    seconds: 3
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-6 py-20 flex flex-col items-center">
      <div className="text-center mb-16">
        <h3 className="text-primary font-bold tracking-[0.3em] uppercase text-sm mb-4">Final Countdown to Launch</h3>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-4 italic uppercase">THE WORLD NEEDS HEROES</h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg font-light leading-relaxed">
          Experience the cinematic conclusion of the decade. Available in IMAX, 4DX, and ScreenX.
        </p>
      </div>

      <div className="flex gap-4 md:gap-8 mb-24">
        {[
          { label: 'Days', value: timeLeft.days },
          { label: 'Hours', value: timeLeft.hours },
          { label: 'Minutes', value: timeLeft.minutes },
          { label: 'Seconds', value: timeLeft.seconds, highlight: true }
        ].map((time, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div className="glass-panel w-20 h-24 md:w-32 md:h-40 rounded-xl flex items-center justify-center shadow-2xl border-white/20">
              <span className={`text-4xl md:text-6xl font-bold ${time.highlight ? 'text-primary drop-shadow-[0_0_10px_rgba(71,37,244,0.5)]' : ''}`}>
                {time.value.toString().padStart(2, '0')}
              </span>
            </div>
            <span className="text-xs md:text-sm font-medium text-slate-500 uppercase tracking-widest">{time.label}</span>
          </div>
        ))}
      </div>

      <div className="glass-panel p-8 md:p-12 rounded-3xl w-full max-w-4xl flex flex-col md:flex-row items-center justify-between gap-12 border-white/10 shadow-2xl relative overflow-hidden group">
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/20 blur-[80px] rounded-full" />
        <div className="relative z-10 flex-1 text-center md:text-left">
          <h4 className="text-3xl font-bold mb-2">SECURE YOUR SEAT</h4>
          <p className="text-slate-400 text-sm">Advanced ticket booking now open for worldwide premieres.</p>
        </div>
        <div className="relative z-10">
          <button className="bg-primary hover:bg-primary/90 group relative inline-flex items-center justify-center px-12 py-6 rounded-2xl text-xl font-bold uppercase tracking-widest text-white transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(71,37,244,0.4)]">
            Get Tickets Now
            <span className="material-symbols-outlined ml-3 group-hover:translate-x-1 transition-transform">confirmation_number</span>
          </button>
        </div>
      </div>

      <div className="flex gap-12 mt-24">
        {['brand_awareness', 'photo_camera', 'play_circle', 'forum'].map((icon, i) => (
          <a key={i} href="#" className="group flex flex-col items-center gap-3">
            <div className="glass-panel p-5 rounded-full hover:bg-primary/20 transition-all border-white/5 group-hover:border-primary/50">
              <span className="material-symbols-outlined text-3xl text-slate-400 group-hover:text-primary transition-colors">{icon}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Tickets;
