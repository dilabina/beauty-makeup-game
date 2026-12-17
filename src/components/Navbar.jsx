import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { sound } from '../utils/audioController';
import {
  Sparkles,
  Volume2,
  VolumeX,
  Palette,
  Trophy,
  BookOpen,
  Gamepad2,
  ShoppingBag,
  Gift,
  User,
  Home,
  Menu,
  X,
  Coins
} from 'lucide-react';

export const Navbar = ({ currentTab, setTab }) => {
  const { user, currentLevel, soundEnabled, toggleSound, addCoins } = useGame();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tabId) => {
    sound.playClick();
    setTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'studio', label: 'Makeup Studio', icon: Palette, badge: 'Makeover' },
    { id: 'challenge', label: 'Challenge', icon: Trophy, badge: 'Tantangan' },
    { id: 'minigames', label: 'Mini Games', icon: Gamepad2, badge: '5 Games' },
    { id: 'collection', label: 'Local Brands', icon: ShoppingBag, badge: '11 Brands' },
    { id: 'learn', label: 'Belajar', icon: BookOpen },
    { id: 'rewards', label: 'Rewards', icon: Gift },
    { id: 'profile', label: 'Profil', icon: User }
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-pink-100 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 cursor-pointer group select-none"
            >
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-pink-500 via-rose-400 to-pink-300 flex items-center justify-center shadow-md shadow-pink-300/40 transform group-hover:scale-105 transition-all duration-300">
                <span className="text-2xl animate-bounce">💄</span>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-heading font-extrabold text-xl md:text-2xl tracking-tight bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 bg-clip-text text-transparent">
                    BEAUTY MAKEUP
                  </span>
                  <span className="text-xs uppercase px-2 py-0.5 rounded-full bg-pink-100 text-pink-600 font-bold tracking-wider">
                    GAME
                  </span>
                </div>
                <p className="text-[11px] text-pink-400 font-medium tracking-wide hidden sm:block">
                  Virtual Makeover & Indonesian Local Beauty
                </p>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative px-3 py-2 rounded-xl font-heading text-sm font-bold flex items-center gap-1.5 transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-pink-500 to-rose-400 text-white shadow-md shadow-pink-300/50 scale-105'
                        : 'text-gray-700 hover:text-pink-600 hover:bg-pink-50/80'
                    }`}
                  >
                    <Icon size={16} className={isActive ? 'animate-pulse' : ''} />
                    <span>{item.label}</span>
                    {item.badge && (
                      <span
                        className={`text-[9px] px-1.5 py-0.2 rounded-full font-bold uppercase ${
                          isActive ? 'bg-white/30 text-white' : 'bg-pink-100 text-pink-600'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Controls (Coins, Level, Sound, Mobile Menu) */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Coin Counter Pill */}
              <div
                onClick={() => handleNavClick('rewards')}
                title="Klik untuk melihat hadiah & daily bonus"
                className="flex items-center gap-1.5 bg-gradient-to-r from-amber-50 to-amber-100/80 border border-amber-200/80 px-3 py-1.5 rounded-full shadow-sm cursor-pointer hover:scale-105 transition-all group"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center text-white text-xs font-bold shadow-xs group-hover:rotate-12 transition-transform">
                  🪙
                </div>
                <span className="font-heading font-extrabold text-sm sm:text-base text-amber-900">
                  {user.coins.toLocaleString('id-ID')}
                </span>
              </div>

              {/* Level Badge Pill */}
              <div
                onClick={() => handleNavClick('profile')}
                className="hidden sm:flex items-center gap-1.5 bg-pink-50 border border-pink-200/60 px-3 py-1.5 rounded-full text-xs font-bold text-pink-700 cursor-pointer hover:bg-pink-100 transition-all"
                title={`Level ${currentLevel.level}: ${currentLevel.title}`}
              >
                <span>{currentLevel.badge}</span>
                <span className="truncate max-w-[100px]">{currentLevel.title}</span>
              </div>

              {/* Sound FX Toggle Button */}
              <button
                onClick={toggleSound}
                className={`p-2 rounded-xl transition-all ${
                  soundEnabled
                    ? 'bg-pink-100 text-pink-600 hover:bg-pink-200'
                    : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                }`}
                title={soundEnabled ? 'Matikan Efek Suara' : 'Nyalakan Efek Suara'}
              >
                {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => {
                  sound.playClick();
                  setMobileMenuOpen(!mobileMenuOpen);
                }}
                className="lg:hidden p-2 rounded-xl bg-pink-50 text-pink-600 hover:bg-pink-100"
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-pink-100 bg-white/95 backdrop-blur-xl px-4 pt-3 pb-6 shadow-xl animate-in fade-in slide-in-from-top-4 duration-200">
            <div className="grid grid-cols-2 gap-2 mb-3">
              {navLinks.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`p-3 rounded-2xl flex items-center gap-2.5 font-heading text-sm font-bold transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-pink-500 to-rose-400 text-white shadow-md shadow-pink-200'
                        : 'bg-pink-50/60 text-gray-700 hover:bg-pink-100'
                    }`}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-pink-100 text-xs text-gray-500">
              <span>{user.name}</span>
              <span>Level {currentLevel.level} • {user.coins} Koin</span>
            </div>
          </div>
        )}
      </header>

      {/* Floating Bottom Quick Bar for Mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-lg border-t border-pink-200/60 px-3 py-2 flex items-center justify-around shadow-2xl">
        <button
          onClick={() => handleNavClick('home')}
          className={`flex flex-col items-center gap-0.5 text-xs font-bold ${
            currentTab === 'home' ? 'text-pink-600' : 'text-gray-400'
          }`}
        >
          <Home size={20} />
          <span>Home</span>
        </button>

        <button
          onClick={() => handleNavClick('studio')}
          className={`flex flex-col items-center gap-0.5 text-xs font-bold relative -top-3`}
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 text-white flex items-center justify-center shadow-lg shadow-pink-300">
            <Palette size={22} />
          </div>
          <span className="text-pink-600 text-[11px]">Studio</span>
        </button>

        <button
          onClick={() => handleNavClick('challenge')}
          className={`flex flex-col items-center gap-0.5 text-xs font-bold ${
            currentTab === 'challenge' ? 'text-pink-600' : 'text-gray-400'
          }`}
        >
          <Trophy size={20} />
          <span>Tantangan</span>
        </button>

        <button
          onClick={() => handleNavClick('minigames')}
          className={`flex flex-col items-center gap-0.5 text-xs font-bold ${
            currentTab === 'minigames' ? 'text-pink-600' : 'text-gray-400'
          }`}
        >
          <Gamepad2 size={20} />
          <span>Games</span>
        </button>

        <button
          onClick={() => handleNavClick('collection')}
          className={`flex flex-col items-center gap-0.5 text-xs font-bold ${
            currentTab === 'collection' ? 'text-pink-600' : 'text-gray-400'
          }`}
        >
          <ShoppingBag size={20} />
          <span>Brand</span>
        </button>
      </div>
    </>
  );
};
