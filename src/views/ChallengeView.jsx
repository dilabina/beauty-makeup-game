import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { sound } from '../utils/audioController';
import { CHALLENGES } from '../data/challengesData';
import {
  Trophy,
  Sparkles,
  Star,
  ArrowRight,
  CheckCircle2,
  Lock,
  Flame,
  Info
} from 'lucide-react';

export const ChallengeView = ({ setTab }) => {
  const { user, setActiveChallenge, currentLevel } = useGame();
  const [selectedChallenge, setSelectedChallenge] = useState(CHALLENGES[0]);

  const handleStartChallenge = (ch) => {
    sound.playSparkle();
    setActiveChallenge(ch);
    setTab('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="page-container space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-pink-500 via-rose-400 to-purple-500 p-6 sm:p-10 text-white shadow-xl shadow-pink-300/30">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider">
              <Trophy size={14} />
              <span>Beauty Makeup Challenge</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold font-heading">
              Tantangan Riasan Tematik
            </h1>
            <p className="text-xs sm:text-sm text-pink-100 font-medium leading-relaxed">
              Pilih salah satu dari 6 tema riasan ikonik, ikuti petunjuk MUA, dan wujudkan kreasi makeup terbaikmu di Studio untuk meraih hingga 3 Bintang dan ratusan Koin!
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center shrink-0 w-full sm:w-auto">
            <span className="text-xs font-bold text-pink-200 block uppercase">Levelmu Saat Ini</span>
            <div className="text-2xl font-black font-heading mt-0.5">{currentLevel.title}</div>
            <span className="text-[11px] text-pink-200">
              {Object.keys(user.challengeHistory).length} dari {CHALLENGES.length} Tantangan Selesai
            </span>
          </div>
        </div>
      </div>

      {/* Challenges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {CHALLENGES.map((ch) => {
          const history = user.challengeHistory[ch.id];
          const isCompleted = !!history;
          const starsEarned = history ? history.stars : 0;
          const isLocked = currentLevel.level < ch.levelRequirement;

          return (
            <div
              key={ch.id}
              className={`glass-card p-6 flex flex-col justify-between border-2 transition-all relative overflow-hidden group ${
                isCompleted
                  ? 'border-pink-300 bg-white'
                  : 'border-pink-100/80 bg-white/90 hover:border-pink-300'
              }`}
            >
              <div>
                {/* Header info */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-pink-400 to-rose-300 flex items-center justify-center text-3xl shadow-md group-hover:scale-105 transition-transform">
                    {ch.icon}
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-pink-100 text-pink-700 uppercase tracking-wider mb-1">
                      {ch.badge}
                    </span>
                    {/* Stars preview */}
                    <div className="flex gap-0.5 text-base">
                      {[1, 2, 3].map((s) => (
                        <span
                          key={s}
                          className={s <= starsEarned ? 'text-amber-400' : 'text-gray-200'}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mb-2">
                  <span className="text-[11px] font-bold text-pink-500 uppercase tracking-wider">
                    {ch.category}
                  </span>
                  <h3 className="text-lg font-bold font-heading text-gray-800 group-hover:text-pink-600 transition-colors">
                    {ch.title}
                  </h3>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed mb-4 line-clamp-3">
                  {ch.description}
                </p>

                {/* Target Criteria Preview */}
                <div className="bg-pink-50/60 p-3 rounded-xl border border-pink-100/60 mb-4 space-y-1.5">
                  <p className="text-[11px] font-bold text-gray-700 flex items-center gap-1">
                    <Sparkles size={12} className="text-pink-500" />
                    <span>Kriteria Penting:</span>
                  </p>
                  <ul className="text-[11px] text-gray-600 space-y-1 list-disc pl-4">
                    {ch.requirements.slice(0, 2).map((req, idx) => (
                      <li key={idx}>{req}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-3 border-t border-pink-100 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600">
                  <span>🪙</span>
                  <span>+{ch.rewardCoins} Koin</span>
                </div>

                {isLocked ? (
                  <span className="text-xs font-bold text-gray-400 flex items-center gap-1">
                    <Lock size={13} />
                    <span>Buka di Lv.{ch.levelRequirement}</span>
                  </span>
                ) : (
                  <button
                    onClick={() => handleStartChallenge(ch)}
                    className="btn-cute btn-cute-primary text-xs px-4 py-2"
                  >
                    <span>{isCompleted ? 'Main Ulang' : 'Mulai Rias'}</span>
                    <ArrowRight size={14} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
