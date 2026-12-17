import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

export const Footer = ({ setTab }) => {
  return (
    <footer className="mt-20 border-t border-pink-100 bg-white/70 backdrop-blur-md pb-24 lg:pb-10 pt-10 text-center text-sm text-gray-500">
      <div className="max-w-6xl mx-auto px-4 flex flex-col items-center gap-4">
        <div className="flex items-center gap-2 text-pink-600 font-heading font-bold text-lg">
          <span>💄</span>
          <span>BEAUTY MAKEUP GAME</span>
          <Sparkles size={16} className="text-yellow-400" />
        </div>

        <p className="max-w-md text-xs text-gray-500 leading-relaxed">
          Game kecantikan interaktif edukatif dengan ragam brand kosmetik lokal terbaik Indonesia.
          Didesain untuk mengekspresikan seni rias, kreativitas, dan pesona diri.
        </p>

        <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold text-pink-600">
          <button onClick={() => setTab('studio')} className="hover:underline">Makeup Studio</button>
          <span>•</span>
          <button onClick={() => setTab('challenge')} className="hover:underline">Beauty Challenge</button>
          <span>•</span>
          <button onClick={() => setTab('minigames')} className="hover:underline">Mini Games</button>
          <span>•</span>
          <button onClick={() => setTab('collection')} className="hover:underline">Local Brands</button>
          <span>•</span>
          <button onClick={() => setTab('learn')} className="hover:underline">Belajar Makeup</button>
        </div>

        <div className="text-xs text-gray-400 flex items-center justify-center gap-1 mt-2">
          <span>Crafted with</span>
          <Heart size={13} className="text-pink-500 fill-pink-500" />
          <span>for Indonesian Beauty Lovers</span>
        </div>
      </div>
    </footer>
  );
};
