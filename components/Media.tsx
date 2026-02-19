
import React from 'react';
import { GALLERY } from '../constants';

const Media: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center mb-12 space-y-4">
        <span className="text-primary font-bold tracking-[0.4em] uppercase text-xs">A New Era Begins</span>
        <h2 className="text-5xl lg:text-7xl font-black tracking-tighter uppercase italic text-white">The Last Guardian</h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg font-light leading-relaxed">
          Witness the final stand in a world where shadows collide. Experience the epic conclusion of the Nova Saga in stunning 4K Ultra HD.
        </p>
      </div>

      <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-primary/40 bg-black shadow-2xl mb-24 group">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60 transition-transform duration-1000 group-hover:scale-105" 
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC7Q2SLgP8GCemFsAMue_SqgjyCaYtP0mSHdPp8MH68rmi-lb9AWGkyM7IpRSbu04U3emgn4pJnbcDj3O8FPqf2YLIBihtwZezEwcMsA8mTm1mJvEAmbyqMd--UG4oU5DUKIZ7VTNOyebxdMNJ-Pw1acD3WdMKGv4JlqopuupakEN_T1t3Pb_-N-61fy2zvEC5ZPIsJYzdGGRG122GVZfQ9Z9OXN_0B5egNX-pQ1jigmJ4lQIwqghuCeS274XxgkYC671XOpBlh6Q')" }} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <button className="relative size-24 flex items-center justify-center rounded-full bg-primary/20 backdrop-blur-md border border-primary/50 text-white transition-all hover:scale-110 hover:bg-primary/40 group">
            <span className="material-symbols-outlined text-6xl">play_arrow</span>
            <div className="absolute -inset-4 rounded-full border border-primary/20 animate-pulse" />
          </button>
        </div>

        <div className="absolute bottom-0 inset-x-0 p-8 flex flex-col gap-4">
          <div className="flex items-center gap-4 text-xs font-medium text-white/80">
            <span>01:42</span>
            <div className="flex-1 h-1 bg-white/20 rounded-full relative">
              <div className="absolute inset-y-0 left-0 w-[45%] bg-primary shadow-[0_0_8px_#4725f4]" />
            </div>
            <span>03:15</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <span className="material-symbols-outlined cursor-pointer hover:text-primary">pause</span>
              <span className="material-symbols-outlined cursor-pointer hover:text-primary">volume_up</span>
            </div>
            <div className="flex items-center gap-6">
              <span className="material-symbols-outlined cursor-pointer hover:text-primary">subtitles</span>
              <span className="material-symbols-outlined cursor-pointer hover:text-primary">settings</span>
              <span className="material-symbols-outlined cursor-pointer hover:text-primary text-2xl">fullscreen</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-12">
        <h3 className="text-2xl font-bold tracking-tight uppercase mb-8">Media Gallery</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GALLERY.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden mb-4 border border-white/5 group-hover:border-primary/50 transition-all">
                <img src={item.image} alt={item.title} className="object-cover w-full h-full transition duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute bottom-4 left-4">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-primary uppercase">{item.category}</span>
                  <h4 className="text-white font-bold tracking-tight">{item.title}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Media;
