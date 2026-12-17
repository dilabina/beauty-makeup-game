import React from 'react';
import { useGame } from '../context/GameContext';
import { Sparkles, Coins } from 'lucide-react';

export const ToastNotification = () => {
  const { toast } = useGame();

  if (!toast.show) return null;

  return (
    <aside
      aria-label="Notifikasi Hadiah Permainan"
      aria-live="polite"
      className="fixed top-24 right-4 sm:right-6 z-50 flex items-center gap-3 bg-white/95 backdrop-blur-md border-2 border-pink-300 px-4 py-3 rounded-2xl shadow-2xl shadow-pink-300/40 animate-in slide-in-from-top-3 fade-in duration-300 max-w-sm"
    >
      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center text-xl shadow-sm">
        {toast.coins > 0 ? '🪙' : '✨'}
      </div>
      <div className="flex-1">
        <p className="text-xs font-bold text-pink-600 uppercase tracking-wider flex items-center gap-1">
          <Sparkles size={12} />
          {toast.coins > 0 ? 'Hadiah Diperoleh' : 'Info Permainan'}
        </p>
        <p className="text-sm font-extrabold text-gray-800 leading-snug">
          {toast.message}
        </p>
      </div>
      {toast.coins > 0 && (
        <span className="font-heading font-black text-amber-600 bg-amber-50 px-2.5 py-1 rounded-xl text-sm border border-amber-200">
          +{toast.coins}
        </span>
      )}
    </aside>
  );
};
