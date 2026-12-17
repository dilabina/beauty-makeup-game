import React from 'react';
import { useGame } from '../context/GameContext';
import { sound } from '../utils/audioController';
import { LEVEL_TIERS, UNLOCKABLE_SHOP_ITEMS, DAILY_REWARDS } from '../data/shopData';
import {
  Gift,
  Coins,
  Sparkles,
  Trophy,
  Crown,
  Lock,
  Check,
  ShoppingBag,
  Flame,
  Star
} from 'lucide-react';

export const RewardsView = ({ setTab }) => {
  const { user, currentLevel, claimDailyReward, unlockItem } = useGame();

  const handleClaim = (day, coins) => {
    claimDailyReward(day, coins);
  };

  const handleBuyItem = (item) => {
    sound.playClick();
    unlockItem(item.id, item.price);
  };

  return (
    <div className="page-container space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-amber-500 via-orange-400 to-pink-500 p-6 sm:p-10 text-white shadow-xl shadow-amber-300/30">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider">
              <Gift size={14} />
              <span>Rewards & Level Shop</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold font-heading">
              Koleksi Hadiah & Koin
            </h1>
            <p className="text-xs sm:text-sm text-amber-50 font-medium leading-relaxed">
              Klaim bonus login harian, nikmati keuntungan level MUA, dan gunakan koin emasmu untuk membuka gaya rambut serta aksesoris eksklusif!
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center shrink-0 w-full sm:w-auto">
            <span className="text-xs font-bold text-amber-100 block uppercase">Saldo Koinmu</span>
            <div className="text-3xl font-black font-heading mt-0.5 text-white flex items-center justify-center gap-1.5">
              <span>🪙</span>
              <span>{user.coins.toLocaleString('id-ID')}</span>
            </div>
            <span className="text-[11px] text-amber-100">Bisa dibelanjakan di Studio</span>
          </div>
        </div>
      </div>

      {/* 1. DAILY LOGIN REWARD CALENDAR */}
      <div className="glass-card p-6 bg-white space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="text-orange-500" size={20} />
            <h3 className="font-heading font-bold text-gray-800 text-lg">
              Hadiah Login Harian (7 Hari Beruntun)
            </h3>
          </div>
          <span className="text-xs text-orange-600 font-bold bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            Streak Saat Ini: Hari ke-{user.dailyStreak}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {DAILY_REWARDS.map((rew) => {
            const isToday = user.dailyStreak === rew.day;
            const isPast = user.dailyStreak > rew.day;

            return (
              <div
                key={rew.day}
                className={`p-3.5 rounded-2xl border-2 text-center flex flex-col justify-between items-center transition-all ${
                  isToday
                    ? 'border-orange-500 bg-orange-50/70 shadow-md scale-105'
                    : isPast
                    ? 'border-gray-200 bg-gray-50 opacity-60'
                    : 'border-pink-100 bg-white'
                }`}
              >
                <span className="text-[11px] font-bold text-gray-500 uppercase">{rew.label}</span>
                <div className="text-3xl my-2">{rew.isSpecial ? '🎁' : '🪙'}</div>
                <span className="text-xs font-extrabold text-amber-700">+{rew.coins} Koin</span>

                <div className="w-full mt-2 pt-2 border-t border-pink-100/60">
                  {isToday ? (
                    <button
                      onClick={() => handleClaim(rew.day, rew.coins)}
                      className="w-full btn-cute bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[11px] py-1.5 px-2"
                    >
                      Klaim!
                    </button>
                  ) : isPast ? (
                    <span className="text-[10px] text-green-600 font-bold flex items-center justify-center gap-0.5">
                      <Check size={12} /> Selesai
                    </span>
                  ) : (
                    <span className="text-[10px] text-gray-400 font-bold flex items-center justify-center gap-0.5">
                      <Lock size={11} /> Terkunci
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. MUA LEVEL ROADMAP */}
      <div className="glass-card p-6 bg-white space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Crown className="text-pink-500" size={20} />
            <h3 className="font-heading font-bold text-gray-800 text-lg">
              Tingkatan & Level MUA
            </h3>
          </div>
          <span className="text-xs font-bold text-pink-600 bg-pink-50 px-3 py-1 rounded-full">
            {user.xp} XP Terkumpul
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {LEVEL_TIERS.map((tier) => {
            const isCurrent = currentLevel.level === tier.level;
            const isUnlocked = user.xp >= tier.minXp;

            return (
              <div
                key={tier.level}
                className={`p-4 rounded-2xl border-2 flex flex-col justify-between transition-all ${
                  isCurrent
                    ? 'border-pink-500 bg-pink-50/70 shadow-md scale-102'
                    : isUnlocked
                    ? 'border-green-300 bg-green-50/40'
                    : 'border-gray-200 bg-gray-50/80 opacity-60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">{tier.badge}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-gray-600 border border-gray-200">
                      Lv.{tier.level}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-gray-800 font-heading mb-1">
                    {tier.title}
                  </h4>
                  <p className="text-[10px] text-gray-500 mb-2">
                    {tier.minXp} - {tier.maxXp} XP
                  </p>
                  <p className="text-[11px] text-gray-600 leading-snug">
                    {tier.perk}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-gray-200/60 text-center">
                  {isCurrent ? (
                    <span className="text-[11px] font-bold text-pink-600 uppercase tracking-wider">
                      Level Aktif Kamu ✨
                    </span>
                  ) : isUnlocked ? (
                    <span className="text-[10px] text-green-700 font-bold flex items-center justify-center gap-1">
                      <Check size={12} /> Telah Dicapai
                    </span>
                  ) : (
                    <span className="text-[10px] text-gray-400 font-bold flex items-center justify-center gap-1">
                      <Lock size={11} /> Butuh {tier.minXp - user.xp} XP Lagi
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. COIN SHOP: UNLOCK EXCLUSIVE ITEMS */}
      <div className="glass-card p-6 bg-white space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-purple-500" size={20} />
            <h3 className="font-heading font-bold text-gray-800 text-lg">
              Toko Item Kosmetik & Aksesoris
            </h3>
          </div>
          <span className="text-xs text-purple-600 font-bold">
            Buka menggunakan koinmu
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {UNLOCKABLE_SHOP_ITEMS.map((item) => {
            const isOwned = user.unlockedItems.includes(item.id);

            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl border-2 border-pink-100 hover:border-pink-300 transition-all flex items-center justify-between gap-3 bg-white"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-2xl border border-purple-100 shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-800">{item.name}</h4>
                    <span className="text-[10px] text-purple-600 font-semibold">{item.category}</span>
                    <p className="text-[10px] text-gray-500 line-clamp-1 mt-0.5">{item.description}</p>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  {isOwned ? (
                    <span className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1.5 rounded-xl border border-green-200 inline-flex items-center gap-1">
                      <Check size={13} /> Dimiliki
                    </span>
                  ) : (
                    <button
                      onClick={() => handleBuyItem(item)}
                      className="btn-cute btn-cute-primary text-xs px-3.5 py-1.5 flex items-center gap-1"
                    >
                      <span>🪙</span>
                      <span>{item.price}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
