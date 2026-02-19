
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

const ArchivistAI: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'I am the Archivist. Seek your knowledge of the Orion Sector here.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userText,
        config: {
          systemInstruction: 'You are the AI Archivist of the Nebula Chronicles universe. You speak with a dramatic, cinematic, and slightly ancient tone. You know about the Orion Sector, the celestial war, the energy classes (Cyan, Magenta, Gold), and heroes like The Vanguard, The Phase, and The Sovereign. Answer questions about this universe, keeping the mystery and epic scale alive.',
          temperature: 0.8,
        }
      });

      const aiText = response.text || "The stars remain silent on this matter... Try again, traveler.";
      setMessages(prev => [...prev, { role: 'ai', text: aiText }]);
    } catch (error) {
      console.error('Archivist Error:', error);
      setMessages(prev => [...prev, { role: 'ai', text: 'Communication arrays are disrupted by a solar storm. Please re-synchronize.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[200]">
      {isOpen ? (
        <div className="glass-panel w-[350px] h-[500px] rounded-3xl overflow-hidden flex flex-col shadow-2xl border-primary/30 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-primary/20 p-4 border-b border-primary/20 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-sm animate-pulse">radar</span>
              <span className="font-bold text-xs uppercase tracking-widest">Archivist Link Active</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white">
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 hide-scrollbar">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-primary text-white rounded-tr-none' 
                    : 'bg-white/5 text-slate-300 border border-white/5 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/5 p-3 rounded-2xl animate-pulse">
                  <div className="flex gap-1">
                    <div className="w-1 h-1 bg-primary rounded-full" />
                    <div className="w-1 h-1 bg-primary rounded-full delay-100" />
                    <div className="w-1 h-1 bg-primary rounded-full delay-200" />
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="p-4 border-t border-white/5">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about the Orion Sector..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs focus:ring-1 focus:ring-primary focus:border-primary text-white outline-none"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="bg-primary hover:bg-primary/80 px-3 rounded-xl transition-colors disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-white text-sm">send</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="size-16 rounded-full bg-primary flex items-center justify-center text-white shadow-[0_0_20px_rgba(71,37,244,0.5)] hover:scale-110 transition-all group border-4 border-background-dark animate-float"
        >
          <span className="material-symbols-outlined text-3xl group-hover:rotate-12 transition-transform">auto_awesome</span>
          <div className="absolute -inset-2 rounded-full border border-primary/20 animate-pulse" />
        </button>
      )}
    </div>
  );
};

export default ArchivistAI;
