import React from 'react';
import { useGame } from '../context/GameContext';
import { sound } from '../utils/audioController';
import {
  Sparkles,
  Palette,
  Trophy,
  BookOpen,
  Gamepad2,
  ShoppingBag,
  Gift,
  User,
  ArrowRight,
  Flame,
  Award,
  Crown
} from 'lucide-react';

export const HomeView = ({ setTab }) => {
  const { user, currentLevel, claimDailyReward } = useGame();

  const handleNav = (tabId) => {
    sound.playClick();
    setTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const featureCards = [
    {
      id: 'studio',
      title: 'Makeup Studio',
      subtitle: 'Virtual Makeover',
      desc: 'Rias karakter cantik dengan foundation, blush, eyeshadow, eyeliner, lipstick & hair style sesukamu!',
      icon: Palette,
      badge: 'Utama',
      gradient: 'from-pink-500 to-rose-400',
      bgLight: 'bg-rose-50/70',
      borderColor: 'border-pink-200'
    },
    {
      id: 'challenge',
      title: 'Beauty Challenge',
      subtitle: '6 Tantangan Makeup',
      desc: 'Ikuti tantangan tema: Korean, Natural, Party, Wedding, Graduation, & Glam! Raih bintang dan koin.',
      icon: Trophy,
      badge: 'Kompetisi',
      gradient: 'from-fuchsia-500 to-pink-500',
      bgLight: 'bg-fuchsia-50/70',
      borderColor: 'border-fuchsia-200'
    },
    {
      id: 'minigames',
      title: 'Mini Games',
      subtitle: '5 Game Seru',
      desc: 'Mainkan Color Match, Tebak Produk, Kuis Kecantikan, Cari Makeup di Meja Rias, dan Beauty Puzzle!',
      icon: Gamepad2,
      badge: 'Main Seru',
      gradient: 'from-purple-500 to-indigo-500',
      bgLight: 'bg-indigo-50/70',
      borderColor: 'border-indigo-200'
    },
    {
      id: 'collection',
      title: 'Local Beauty Collection',
      subtitle: '11 Brand Indonesia',
      desc: 'Koleksi produk Wardah, Emina, Somethinc, Azarine, Hanasui, Make Over, ESQA, Skintific, dkk.',
      icon: ShoppingBag,
      badge: 'Lokal Brand',
      gradient: 'from-rose-500 to-amber-500',
      bgLight: 'bg-amber-50/70',
      borderColor: 'border-amber-200'
    },
    {
      id: 'learn',
      title: 'Learn Makeup',
      subtitle: 'Edukasi Kecantikan',
      desc: 'Panduan lengkap urutan makeup, tes undertone foundation, trik blush sesuai bentuk wajah & ombre lips.',
      icon: BookOpen,
      badge: 'Masterclass',
      gradient: 'from-teal-500 to-emerald-400',
      bgLight: 'bg-teal-50/70',
      borderColor: 'border-teal-200'
    },
    {
      id: 'rewards',
      title: 'Rewards & Shop',
      subtitle: 'Toko & Hadiah Harian',
      desc: 'Klaim bonus login harian, naikkan level MUA, dan buka gaya rambut serta item aksesoris eksklusif!',
      icon: Gift,
      badge: 'Klaim Koin',
      gradient: 'from-amber-500 to-orange-400',
      bgLight: 'bg-orange-50/70',
      borderColor: 'border-orange-200'
    },
    {
      id: 'profile',
      title: 'My Profile',
      subtitle: 'Galeri & Pencapaian',
      desc: 'Lihat koleksi hasil makeup yang kamu simpan, riwayat bintang tantangan, skor game, dan ganti avatar.',
      icon: User,
      badge: 'Portofolio',
      gradient: 'from-pink-400 to-purple-400',
      bgLight: 'bg-purple-50/70',
      borderColor: 'border-purple-200'
    }
  ];

  return (
    <div className="page-container space-y-8 animate-in fade-in duration-300">
      {/* Top Welcome Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-pink-100 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-pink-400 to-rose-300 flex items-center justify-center text-3xl shadow-md shadow-pink-200">
            {user.avatar || '🌸'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-gray-800">
                Halo, {user.name}!
              </h2>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-pink-100 text-pink-700">
                {currentLevel.title}
              </span>
            </div>
            <p className="text-sm text-pink-500 font-medium">
              Siap mengeksplorasi kreasi makeup cantikmu hari ini? ✨
            </p>
          </div>
        </div>

        {/* User Quick Stats */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex-1 md:flex-none flex items-center gap-2 bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 px-4 py-2.5 rounded-2xl">
            <span className="text-2xl">🪙</span>
            <div>
              <p className="text-[10px] uppercase font-bold text-amber-700 tracking-wider">Total Koin</p>
              <p className="text-lg font-black font-heading text-amber-900 leading-none">
                {user.coins.toLocaleString('id-ID')}
              </p>
            </div>
          </div>

          <div className="flex-1 md:flex-none flex items-center gap-2 bg-pink-50 border border-pink-200 px-4 py-2.5 rounded-2xl">
            <span className="text-2xl">{currentLevel.badge}</span>
            <div>
              <p className="text-[10px] uppercase font-bold text-pink-700 tracking-wider">Level {currentLevel.level}</p>
              <p className="text-sm font-bold font-heading text-pink-900 leading-none">
                {user.xp} XP
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Banner: Play Now */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-pink-500 via-rose-400 to-purple-500 p-8 sm:p-12 text-white shadow-xl shadow-pink-300/40">
        {/* Background Sparkle Elements */}
        <div className="absolute top-4 right-10 text-white/20 text-8xl font-serif select-none pointer-events-none">
          ✨
        </div>
        <div className="absolute -bottom-10 -right-10 text-white/10 text-9xl select-none pointer-events-none">
          💄
        </div>

        <div className="relative z-10 max-w-xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-white">
            <Sparkles size={14} />
            <span>Interactive Beauty Experience</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading tracking-tight leading-tight">
            BEAUTY MAKEUP GAME
          </h1>

          <p className="text-sm sm:text-base text-pink-100 font-medium leading-relaxed">
            Ekspresikan senimu sebagai Makeup Artist profesional! Rias karakter virtual, pecahkan tantangan K-Beauty hingga Glam, jelajahi produk lokal ternama Indonesia, dan mainkan beragam mini games seru.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => handleNav('studio')}
              className="btn-cute bg-white text-pink-600 hover:bg-pink-50 px-6 py-3.5 text-base font-bold shadow-lg hover:shadow-xl hover:scale-105"
            >
              <Palette size={20} />
              <span>Play Now (Mulai Merias)</span>
              <ArrowRight size={18} />
            </button>

            <button
              onClick={() => handleNav('challenge')}
              className="btn-cute bg-pink-700/40 backdrop-blur-md text-white border border-white/30 hover:bg-pink-700/60 px-5 py-3.5 text-base font-bold"
            >
              <Trophy size={18} />
              <span>Beauty Challenge</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Menu Cards Grid (The 7 menus requested by user) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="text-pink-500" size={20} />
            <h3 className="text-xl font-bold font-heading text-gray-800">
              Pilihan Menu Utama
            </h3>
          </div>
          <span className="text-xs text-pink-500 font-semibold">
            Pilih untuk bermain & belajar
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featureCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                onClick={() => handleNav(card.id)}
                className={`glass-card p-6 cursor-pointer border ${card.borderColor} ${card.bgLight} hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${card.gradient} flex items-center justify-center text-white shadow-md group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}
                    >
                      <Icon size={26} />
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white text-gray-700 shadow-xs border border-pink-100">
                      {card.badge}
                    </span>
                  </div>

                  <p className="text-xs font-bold text-pink-500 uppercase tracking-wider mb-1">
                    {card.subtitle}
                  </p>
                  <h4 className="text-lg font-bold font-heading text-gray-800 mb-2 group-hover:text-pink-600 transition-colors">
                    {card.title}
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed mb-4">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-pink-100/60 flex items-center justify-between text-xs font-bold text-pink-600 group-hover:translate-x-1 transition-transform">
                  <span>Buka Menu</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
