import React, { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { sound } from '../utils/audioController';
import { CharacterCanvas } from '../components/CharacterCanvas';
import {
  CHARACTERS,
  SKIN_TONES,
  HAIR_STYLES,
  HAIR_COLORS
} from '../data/charactersData';
import {
  MAKEUP_CATEGORIES,
  FOUNDATION_OPTIONS,
  CONCEALER_OPTIONS,
  EYEBROW_SHAPES,
  EYEBROW_COLORS,
  EYESHADOW_PALETTES,
  EYELINER_STYLES,
  EYELINER_COLORS,
  MASCARA_OPTIONS,
  BLUSH_OPTIONS,
  BLUSH_PLACEMENTS,
  HIGHLIGHTER_OPTIONS,
  LIPSTICK_OPTIONS,
  ACCESSORIES_OPTIONS
} from '../data/makeupProductsData';
import {
  Sparkles,
  RotateCcw,
  Save,
  SplitSquareVertical,
  Check,
  Trophy,
  Dices,
  Trash2,
  X,
  Share2
} from 'lucide-react';

export const StudioView = ({ setTab }) => {
  const {
    user,
    saveLook,
    activeChallenge,
    setActiveChallenge,
    recordChallenge,
    tryBrandProduct,
    setTryBrandProduct,
    showNotification
  } = useGame();

  // Selected Character
  const [selectedChar, setSelectedChar] = useState(CHARACTERS[0]);

  // Active Toolkit Category Tab
  const [activeCategory, setActiveCategory] = useState('lipstick');

  // Before / After View Mode (false = After/Current, true = Before/Bare)
  const [isBeforeMode, setIsBeforeMode] = useState(false);
  const [showCompareModal, setShowCompareModal] = useState(false);

  // Save Look Modal
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [lookName, setLookName] = useState('Glow Aesthetic Look');

  // Challenge Result Modal
  const [challengeResult, setChallengeResult] = useState(null);

  // Core Makeup Configuration State
  const [makeup, setMakeup] = useState({
    skinColor: CHARACTERS[0].defaultSkin,
    hairStyle: CHARACTERS[0].defaultHair,
    hairColor: CHARACTERS[0].defaultHairColor,
    foundation: FOUNDATION_OPTIONS[0],
    concealer: CONCEALER_OPTIONS[0],
    blush: BLUSH_OPTIONS[1],
    blushPlacement: 'apple',
    eyeshadow: EYESHADOW_PALETTES[1],
    eyelinerStyle: 'subtle_tight',
    eyelinerColor: '#111111',
    mascara: MASCARA_OPTIONS[1],
    eyebrowShape: 'soft_arch',
    eyebrowColor: '#3d2b22',
    highlighter: HIGHLIGHTER_OPTIONS[1],
    lipstick: LIPSTICK_OPTIONS[2],
    accessories: {
      earrings: 'ear_pearl',
      hair: 'clip_pink_bow'
    }
  });

  // Handle incoming Brand Product from Local Collection
  useEffect(() => {
    if (tryBrandProduct) {
      sound.playSparkle();
      if (tryBrandProduct.studioMapping) {
        const { type, id } = tryBrandProduct.studioMapping;
        if (type === 'lipstick') {
          const found = LIPSTICK_OPTIONS.find(l => l.id === id) || LIPSTICK_OPTIONS[1];
          setMakeup(prev => ({ ...prev, lipstick: found }));
          setActiveCategory('lipstick');
        } else if (type === 'foundation') {
          const found = FOUNDATION_OPTIONS.find(f => f.id === id) || FOUNDATION_OPTIONS[1];
          setMakeup(prev => ({ ...prev, foundation: found }));
          setActiveCategory('foundation');
        } else if (type === 'blush') {
          const found = BLUSH_OPTIONS.find(b => b.id === id) || BLUSH_OPTIONS[1];
          setMakeup(prev => ({ ...prev, blush: found }));
          setActiveCategory('blush');
        } else if (type === 'eyeshadow') {
          const found = EYESHADOW_PALETTES.find(e => e.id === id) || EYESHADOW_PALETTES[1];
          setMakeup(prev => ({ ...prev, eyeshadow: found }));
          setActiveCategory('eyeshadow');
        } else if (type === 'eyeliner') {
          setMakeup(prev => ({ ...prev, eyelinerStyle: id }));
          setActiveCategory('eyeliner');
        } else if (type === 'mascara') {
          const found = MASCARA_OPTIONS.find(m => m.id === id) || MASCARA_OPTIONS[1];
          setMakeup(prev => ({ ...prev, mascara: found }));
          setActiveCategory('mascara');
        }
      }
      showNotification(`Produk ${tryBrandProduct.name} diaplikasikan di Studio! ✨`);
      setTryBrandProduct(null);
    }
  }, [tryBrandProduct]);

  // When changing character, reset skin & hair defaults
  const handleSelectCharacter = (char) => {
    sound.playClick();
    setSelectedChar(char);
    setMakeup(prev => ({
      ...prev,
      skinColor: char.defaultSkin,
      hairStyle: char.defaultHair,
      hairColor: char.defaultHairColor
    }));
  };

  // Reset to Bare Face (Remove Makeup)
  const handleResetToBare = () => {
    sound.playClick();
    setMakeup(prev => ({
      ...prev,
      foundation: FOUNDATION_OPTIONS[0],
      concealer: CONCEALER_OPTIONS[0],
      blush: BLUSH_OPTIONS[0],
      eyeshadow: EYESHADOW_PALETTES[0],
      eyelinerStyle: 'none',
      mascara: MASCARA_OPTIONS[0],
      highlighter: HIGHLIGHTER_OPTIONS[0],
      lipstick: LIPSTICK_OPTIONS[0],
      accessories: { earrings: 'none', hair: 'none' }
    }));
    showNotification('Seluruh riasan telah dihapus ke wajah polos.');
  };

  // Randomize Cute Look
  const handleRandomizeLook = () => {
    sound.playSparkle();
    const randItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
    setMakeup(prev => ({
      ...prev,
      skinColor: randItem(SKIN_TONES).hex,
      hairStyle: randItem(HAIR_STYLES).id,
      hairColor: randItem(HAIR_COLORS).hex,
      foundation: randItem(FOUNDATION_OPTIONS.slice(1)),
      blush: randItem(BLUSH_OPTIONS.slice(1)),
      blushPlacement: randItem(BLUSH_PLACEMENTS).id,
      eyeshadow: randItem(EYESHADOW_PALETTES.slice(1)),
      eyelinerStyle: randItem(EYELINER_STYLES.slice(1)).id,
      mascara: randItem(MASCARA_OPTIONS.slice(1)),
      eyebrowShape: randItem(EYEBROW_SHAPES).id,
      highlighter: randItem(HIGHLIGHTER_OPTIONS.slice(1)),
      lipstick: randItem(LIPSTICK_OPTIONS.slice(1)),
      accessories: {
        earrings: randItem(ACCESSORIES_OPTIONS.earrings).id,
        hair: randItem(ACCESSORIES_OPTIONS.hairAccessories).id
      }
    }));
    showNotification('Look acak aesthetic berhasil dibuat! ✨');
  };

  // Save current look
  const handleSaveLookConfirm = () => {
    if (!lookName.trim()) return;
    saveLook({
      name: lookName,
      characterId: selectedChar.id,
      characterName: selectedChar.name,
      makeup
    });
    setShowSaveModal(false);
  };

  // Submit Challenge & Score Evaluation
  const handleSubmitChallenge = () => {
    if (!activeChallenge) return;
    sound.playSuccess();

    const evaluationContext = {
      lipstickId: makeup.lipstick?.id,
      blushId: makeup.blush?.id,
      eyeshadowId: makeup.eyeshadow?.id,
      eyelinerStyle: makeup.eyelinerStyle,
      mascaraId: makeup.mascara?.id,
      eyebrowShape: makeup.eyebrowShape,
      highlighterId: makeup.highlighter?.id,
      accessories: makeup.accessories
    };

    const evaluation = activeChallenge.checkScore(evaluationContext);
    const score = evaluation.score;

    let stars = 1;
    if (score >= 85) stars = 3;
    else if (score >= 65) stars = 2;

    const coinsReward = Math.round(activeChallenge.rewardCoins * (score / 100));

    recordChallenge(activeChallenge.id, stars, score, coinsReward);

    setChallengeResult({
      challenge: activeChallenge,
      score,
      stars,
      coinsReward,
      feedback: evaluation.feedback
    });
  };

  return (
    <div className="page-container space-y-6 animate-in fade-in duration-300">
      {/* Top Banner if playing in Challenge Mode */}
      {activeChallenge && (
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-400 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg shadow-pink-300/40">
          <div className="flex items-center gap-3">
            <span className="text-3xl bg-white/20 p-2 rounded-2xl">
              {activeChallenge.icon}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase px-2 py-0.5 rounded-full bg-white/30 font-bold">
                  Mode Tantangan Aktif
                </span>
                <span className="text-xs text-pink-100 font-semibold">
                  Hadiah: {activeChallenge.rewardCoins} Koin
                </span>
              </div>
              <h3 className="text-lg font-bold font-heading">
                {activeChallenge.title}
              </h3>
              <p className="text-xs text-pink-100 line-clamp-1">
                {activeChallenge.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleSubmitChallenge}
              className="btn-cute bg-white text-pink-600 hover:bg-pink-50 px-5 py-2.5 text-sm font-bold shadow-md w-full sm:w-auto"
            >
              <Trophy size={16} />
              <span>Selesai & Nilai Hasil</span>
            </button>
            <button
              onClick={() => setActiveChallenge(null)}
              className="p-2.5 rounded-full bg-white/20 hover:bg-white/30 text-white"
              title="Keluar dari mode tantangan"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Main Studio Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Character Preview & Quick Actions (lg: col-5) */}
        <div className="lg:col-span-5 flex flex-col items-center space-y-4">
          {/* Character Canvas Card */}
          <div className="glass-card w-full p-4 sm:p-6 flex flex-col items-center relative overflow-hidden bg-white/95">
            {/* Top Toolbar over Canvas */}
            <div className="w-full flex items-center justify-between mb-3 z-10">
              {/* Character Selector Pill */}
              <div className="flex items-center gap-1.5 bg-pink-50 border border-pink-200/80 px-3 py-1 rounded-full text-xs font-bold text-pink-700">
                <span>{selectedChar.avatar}</span>
                <span>{selectedChar.name}</span>
              </div>

              {/* Action Buttons: Before/After, Random, Reset, Save */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => {
                    sound.playClick();
                    setIsBeforeMode(!isBeforeMode);
                  }}
                  className={`px-2.5 py-1 rounded-xl text-xs font-bold border transition-all ${
                    isBeforeMode
                      ? 'bg-gray-800 text-white border-gray-900'
                      : 'bg-white text-pink-600 border-pink-200 hover:bg-pink-50'
                  }`}
                  title="Tekan untuk melihat wajah asli (Before)"
                >
                  {isBeforeMode ? 'Wajah Asli (Before)' : 'Lihat Before'}
                </button>

                <button
                  onClick={() => {
                    sound.playClick();
                    setShowCompareModal(true);
                  }}
                  className="p-1.5 rounded-xl bg-pink-50 text-pink-600 border border-pink-200 hover:bg-pink-100"
                  title="Bandingkan Before & After Berdampingan"
                >
                  <SplitSquareVertical size={16} />
                </button>

                <button
                  onClick={handleRandomizeLook}
                  className="p-1.5 rounded-xl bg-pink-50 text-pink-600 border border-pink-200 hover:bg-pink-100"
                  title="Acak Makeup Aesthetic"
                >
                  <Dices size={16} />
                </button>

                <button
                  onClick={handleResetToBare}
                  className="p-1.5 rounded-xl bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100"
                  title="Hapus Seluruh Riasan"
                >
                  <RotateCcw size={16} />
                </button>
              </div>
            </div>

            {/* The Dynamic SVG Canvas */}
            <div className="w-full flex justify-center py-2">
              <CharacterCanvas
                makeupConfig={makeup}
                character={selectedChar}
                isBeforeMode={isBeforeMode}
              />
            </div>

            {/* Bottom Save & Share Bar */}
            <div className="w-full pt-4 mt-2 border-t border-pink-100 flex items-center justify-between gap-3">
              <div className="text-xs text-gray-500 font-medium">
                {selectedChar.title}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    sound.playClick();
                    setShowSaveModal(true);
                  }}
                  className="btn-cute btn-cute-primary text-xs px-4 py-2"
                >
                  <Save size={15} />
                  <span>Simpan Look</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Model Picker Avatars */}
          <div className="w-full glass-card p-3.5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-gray-700 pl-1">
              Ganti Model:
            </span>
            <div className="flex gap-2">
              {CHARACTERS.map((char) => (
                <button
                  key={char.id}
                  onClick={() => handleSelectCharacter(char)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedChar.id === char.id
                      ? 'bg-pink-500 text-white shadow-md shadow-pink-200 scale-105'
                      : 'bg-pink-50 text-gray-700 hover:bg-pink-100'
                  }`}
                >
                  <span>{char.avatar}</span>
                  <span>{char.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Makeup Toolkit (lg: col-7) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Category Navigation Pills */}
          <div className="glass-card p-3">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
              {MAKEUP_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      sound.playClick();
                      setActiveCategory(cat.id);
                    }}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-heading font-bold whitespace-nowrap transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-pink-500 to-rose-400 text-white shadow-md shadow-pink-300/40 scale-105'
                        : 'bg-white/80 text-gray-700 hover:bg-pink-50 hover:text-pink-600 border border-pink-100'
                    }`}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Toolkit Content Panel */}
          <div className="glass-card p-5 sm:p-6 bg-white/95 min-h-[460px]">
            {/* 1. LIPSTICK TOOLKIT */}
            {activeCategory === 'lipstick' && (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div className="flex items-center justify-between border-b border-pink-100 pb-3">
                  <div>
                    <h4 className="font-heading font-bold text-gray-800 text-base flex items-center gap-2">
                      <span>💄</span>
                      <span>Koleksi Lipstick & Tint</span>
                    </h4>
                    <p className="text-xs text-gray-500">
                      Pilih warna dan formula favoritmu (Matte, Ombre K-Beauty, Glossy Glaze)
                    </p>
                  </div>
                  {makeup.lipstick && (
                    <span className="text-xs font-bold text-pink-600 bg-pink-50 px-2.5 py-1 rounded-full">
                      {makeup.lipstick.finish} Finish
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {LIPSTICK_OPTIONS.map((lip) => {
                    const isSelected = makeup.lipstick?.id === lip.id;
                    return (
                      <div
                        key={lip.id}
                        onClick={() => {
                          sound.playBrush();
                          setMakeup(prev => ({ ...prev, lipstick: lip }));
                        }}
                        className={`p-3 rounded-2xl border-2 cursor-pointer transition-all flex flex-col items-center gap-2 ${
                          isSelected
                            ? 'border-pink-500 bg-pink-50/80 shadow-md shadow-pink-200 scale-105'
                            : 'border-pink-100 hover:border-pink-300 bg-white'
                        }`}
                      >
                        <div
                          className="w-10 h-10 rounded-full border-2 border-white shadow-sm flex items-center justify-center"
                          style={{
                            background: lip.ombre
                              ? `radial-gradient(circle, ${lip.innerHex} 30%, ${lip.hex} 100%)`
                              : lip.hex
                          }}
                        >
                          {isSelected && <Check size={16} className="text-white drop-shadow" />}
                        </div>
                        <div className="text-center">
                          <p className="text-xs font-bold text-gray-800 line-clamp-1">{lip.name}</p>
                          <span className="text-[10px] text-pink-500 font-semibold">{lip.finish}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2. BLUSH ON TOOLKIT */}
            {activeCategory === 'blush' && (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div className="border-b border-pink-100 pb-3">
                  <h4 className="font-heading font-bold text-gray-800 text-base flex items-center gap-2">
                    <span>🌸</span>
                    <span>Blush On & Perona Pipi</span>
                  </h4>
                  <p className="text-xs text-gray-500">
                    Pilih warna rona pipi dan teknik penempatan sesuai bentuk wajah
                  </p>
                </div>

                {/* Placement Selector */}
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-2">
                    Teknik Penempatan (Placement):
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {BLUSH_PLACEMENTS.map((plc) => (
                      <button
                        key={plc.id}
                        onClick={() => {
                          sound.playClick();
                          setMakeup(prev => ({ ...prev, blushPlacement: plc.id }));
                        }}
                        className={`p-2.5 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all ${
                          makeup.blushPlacement === plc.id
                            ? 'bg-pink-500 text-white border-pink-500 shadow-sm'
                            : 'bg-pink-50/60 text-gray-700 border-pink-200 hover:bg-pink-100'
                        }`}
                      >
                        <span>{plc.icon}</span>
                        <span className="truncate">{plc.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Blush Shades Grid */}
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-2">
                    Pilihan Shade Warna Blush:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {BLUSH_OPTIONS.map((b) => {
                      const isSelected = makeup.blush?.id === b.id;
                      return (
                        <div
                          key={b.id}
                          onClick={() => {
                            sound.playBrush();
                            setMakeup(prev => ({ ...prev, blush: b }));
                          }}
                          className={`p-3 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-3 ${
                            isSelected
                              ? 'border-pink-500 bg-pink-50/80 shadow-md scale-102'
                              : 'border-pink-100 hover:border-pink-300 bg-white'
                          }`}
                        >
                          <div
                            className="w-8 h-8 rounded-full border-2 border-white shadow-sm flex items-center justify-center shrink-0"
                            style={{ background: b.hex }}
                          >
                            {isSelected && <Check size={14} className="text-white drop-shadow" />}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-gray-800">{b.name}</p>
                            {b.tag && <span className="text-[10px] text-pink-500">{b.tag}</span>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* 3. EYESHADOW TOOLKIT */}
            {activeCategory === 'eyeshadow' && (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div className="border-b border-pink-100 pb-3">
                  <h4 className="font-heading font-bold text-gray-800 text-base flex items-center gap-2">
                    <span>🎨</span>
                    <span>Palet Eyeshadow & Shimmer</span>
                  </h4>
                  <p className="text-xs text-gray-500">
                    Kombinasi gradasi base, shimmer pop, dan crease untuk mata berdimensi
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {EYESHADOW_PALETTES.map((pal) => {
                    const isSelected = makeup.eyeshadow?.id === pal.id;
                    return (
                      <div
                        key={pal.id}
                        onClick={() => {
                          sound.playBrush();
                          setMakeup(prev => ({ ...prev, eyeshadow: pal }));
                        }}
                        className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                          isSelected
                            ? 'border-pink-500 bg-pink-50/80 shadow-md scale-102'
                            : 'border-pink-100 hover:border-pink-300 bg-white'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-bold text-gray-800">{pal.name}</p>
                          {pal.tag && <span className="text-[10px] text-pink-500 font-semibold">{pal.tag} Look</span>}
                        </div>

                        {pal.id !== 'none' ? (
                          <div className="flex items-center gap-1 bg-gray-50 p-1 rounded-xl border border-gray-200">
                            <span className="w-5 h-5 rounded-full" style={{ background: pal.baseHex }} title="Base" />
                            <span className="w-5 h-5 rounded-full" style={{ background: pal.shimmerHex }} title="Shimmer" />
                            <span className="w-5 h-5 rounded-full" style={{ background: pal.creaseHex }} title="Crease" />
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400 font-semibold">Bare Lids</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. EYELINER TOOLKIT */}
            {activeCategory === 'eyeliner' && (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div className="border-b border-pink-100 pb-3">
                  <h4 className="font-heading font-bold text-gray-800 text-base flex items-center gap-2">
                    <span>🖊️</span>
                    <span>Bentuk & Gaya Eyeliner</span>
                  </h4>
                  <p className="text-xs text-gray-500">
                    Pertegas garis mata dari gaya Korean puppy eye hingga winged cat eye dramatis
                  </p>
                </div>

                {/* Eyeliner Styles */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {EYELINER_STYLES.map((st) => {
                    const isSelected = makeup.eyelinerStyle === st.id;
                    return (
                      <button
                        key={st.id}
                        onClick={() => {
                          sound.playBrush();
                          setMakeup(prev => ({ ...prev, eyelinerStyle: st.id }));
                        }}
                        className={`p-3.5 rounded-2xl border-2 text-left transition-all ${
                          isSelected
                            ? 'border-pink-500 bg-pink-50 font-bold text-pink-700 shadow-sm'
                            : 'border-pink-100 bg-white text-gray-700 hover:border-pink-300'
                        }`}
                      >
                        <p className="text-xs font-bold">{st.name}</p>
                      </button>
                    );
                  })}
                </div>

                {/* Color Selector */}
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-2">
                    Warna Tinta Eyeliner:
                  </label>
                  <div className="flex gap-3">
                    {EYELINER_COLORS.map((col) => (
                      <button
                        key={col.id}
                        onClick={() => {
                          sound.playClick();
                          setMakeup(prev => ({ ...prev, eyelinerColor: col.hex }));
                        }}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold ${
                          makeup.eyelinerColor === col.hex
                            ? 'border-pink-500 bg-pink-50 text-pink-700'
                            : 'border-gray-200 bg-white text-gray-600'
                        }`}
                      >
                        <span className="w-3.5 h-3.5 rounded-full" style={{ background: col.hex }} />
                        <span>{col.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 5. MASCARA & EYEBROWS TOOLKIT */}
            {activeCategory === 'mascara' && (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div className="border-b border-pink-100 pb-3">
                  <h4 className="font-heading font-bold text-gray-800 text-base flex items-center gap-2">
                    <span>👁️</span>
                    <span>Maskara & Bulu Mata</span>
                  </h4>
                  <p className="text-xs text-gray-500">
                    Beri volume, efek lash lift lentik dan tatapan mata yang hidup
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {MASCARA_OPTIONS.map((m) => {
                    const isSelected = makeup.mascara?.id === m.id;
                    return (
                      <div
                        key={m.id}
                        onClick={() => {
                          sound.playBrush();
                          setMakeup(prev => ({ ...prev, mascara: m }));
                        }}
                        className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all ${
                          isSelected
                            ? 'border-pink-500 bg-pink-50/80 shadow-md'
                            : 'border-pink-100 hover:border-pink-300 bg-white'
                        }`}
                      >
                        <p className="text-xs font-bold text-gray-800">{m.name}</p>
                        <p className="text-[10px] text-pink-500">
                          {m.intensity === 0 ? 'Natural' : `Intensitas Volume Level ${m.intensity}`}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 6. EYEBROWS TOOLKIT */}
            {activeCategory === 'eyebrows' && (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div className="border-b border-pink-100 pb-3">
                  <h4 className="font-heading font-bold text-gray-800 text-base flex items-center gap-2">
                    <span>✏️</span>
                    <span>Bentuk & Warna Alis</span>
                  </h4>
                  <p className="text-xs text-gray-500">
                    Alis membingkai proporsi dan ekspresi wajahmu
                  </p>
                </div>

                {/* Brow Shapes */}
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-2">Bentuk Alis:</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {EYEBROW_SHAPES.map((b) => (
                      <button
                        key={b.id}
                        onClick={() => {
                          sound.playBrush();
                          setMakeup(prev => ({ ...prev, eyebrowShape: b.id }));
                        }}
                        className={`p-3 rounded-xl border-2 text-left text-xs font-bold transition-all ${
                          makeup.eyebrowShape === b.id
                            ? 'border-pink-500 bg-pink-50 text-pink-700'
                            : 'border-pink-100 bg-white text-gray-700 hover:border-pink-200'
                        }`}
                      >
                        {b.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Brow Colors */}
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-2">Warna Pensil Alis:</label>
                  <div className="flex flex-wrap gap-2">
                    {EYEBROW_COLORS.map((col) => (
                      <button
                        key={col.id}
                        onClick={() => {
                          sound.playClick();
                          setMakeup(prev => ({ ...prev, eyebrowColor: col.hex }));
                        }}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold ${
                          makeup.eyebrowColor === col.hex
                            ? 'border-pink-500 bg-pink-50 text-pink-700'
                            : 'border-gray-200 bg-white text-gray-600'
                        }`}
                      >
                        <span className="w-3.5 h-3.5 rounded-full" style={{ background: col.hex }} />
                        <span>{col.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 7. FOUNDATION & CONCEALER & SKIN TONE TOOLKIT */}
            {activeCategory === 'foundation' && (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div className="border-b border-pink-100 pb-3">
                  <h4 className="font-heading font-bold text-gray-800 text-base flex items-center gap-2">
                    <span>🧴</span>
                    <span>Complexion & Foundation</span>
                  </h4>
                  <p className="text-xs text-gray-500">
                    Ubah warna kulit dasar dan aplikasikan foundation dengan finish Dewy atau Matte
                  </p>
                </div>

                {/* Skin tone color swatches */}
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-2">
                    1. Warna Kulit Dasar Model:
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {SKIN_TONES.map((st) => (
                      <button
                        key={st.id}
                        onClick={() => {
                          sound.playClick();
                          setMakeup(prev => ({ ...prev, skinColor: st.hex }));
                        }}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all ${
                          makeup.skinColor === st.hex
                            ? 'border-pink-500 bg-pink-50 text-pink-700 font-bold shadow-xs'
                            : 'border-gray-200 bg-white text-gray-700'
                        }`}
                      >
                        <span className="w-4 h-4 rounded-full border border-gray-300" style={{ background: st.hex }} />
                        <span className="text-xs">{st.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Foundation options */}
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-2">
                    2. Pilihan Foundation & Formula:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {FOUNDATION_OPTIONS.map((fnd) => {
                      const isSelected = makeup.foundation?.id === fnd.id;
                      return (
                        <div
                          key={fnd.id}
                          onClick={() => {
                            sound.playBrush();
                            setMakeup(prev => ({ ...prev, foundation: fnd }));
                          }}
                          className={`p-3 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-3 ${
                            isSelected
                              ? 'border-pink-500 bg-pink-50/80 shadow-sm'
                              : 'border-pink-100 hover:border-pink-200 bg-white'
                          }`}
                        >
                          <div
                            className="w-8 h-8 rounded-full border border-gray-300 shrink-0"
                            style={{ background: fnd.hex }}
                          />
                          <div>
                            <p className="text-xs font-bold text-gray-800">{fnd.name}</p>
                            <span className="text-[10px] text-pink-500 font-semibold">{fnd.finish} Finish</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* 8. CONCEALER TOOLKIT */}
            {activeCategory === 'concealer' && (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div className="border-b border-pink-100 pb-3">
                  <h4 className="font-heading font-bold text-gray-800 text-base flex items-center gap-2">
                    <span>🪄</span>
                    <span>Concealer Under-Eye</span>
                  </h4>
                  <p className="text-xs text-gray-500">
                    Cerahkan area bawah mata dan samarkan mata panda seketika
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CONCEALER_OPTIONS.map((cnc) => {
                    const isSelected = makeup.concealer?.id === cnc.id;
                    return (
                      <div
                        key={cnc.id}
                        onClick={() => {
                          sound.playBrush();
                          setMakeup(prev => ({ ...prev, concealer: cnc }));
                        }}
                        className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-3 ${
                          isSelected
                            ? 'border-pink-500 bg-pink-50/80 shadow-sm'
                            : 'border-pink-100 hover:border-pink-200 bg-white'
                        }`}
                      >
                        <div
                          className="w-8 h-8 rounded-full border border-gray-300 shrink-0"
                          style={{ background: cnc.hex }}
                        />
                        <p className="text-xs font-bold text-gray-800">{cnc.name}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 9. HIGHLIGHTER TOOLKIT */}
            {activeCategory === 'highlighter' && (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div className="border-b border-pink-100 pb-3">
                  <h4 className="font-heading font-bold text-gray-800 text-base flex items-center gap-2">
                    <span>✨</span>
                    <span>Highlighter Strobing Glow</span>
                  </h4>
                  <p className="text-xs text-gray-500">
                    Beri pantulan kilau bercahaya di puncak tulang pipi, hidung, dan cupid's bow
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {HIGHLIGHTER_OPTIONS.map((hl) => {
                    const isSelected = makeup.highlighter?.id === hl.id;
                    return (
                      <div
                        key={hl.id}
                        onClick={() => {
                          sound.playBrush();
                          setMakeup(prev => ({ ...prev, highlighter: hl }));
                        }}
                        className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-3 ${
                          isSelected
                            ? 'border-pink-500 bg-pink-50/80 shadow-sm'
                            : 'border-pink-100 hover:border-pink-200 bg-white'
                        }`}
                      >
                        <div
                          className="w-8 h-8 rounded-full border border-gray-200 shadow-xs shrink-0"
                          style={{ background: hl.hex }}
                        />
                        <p className="text-xs font-bold text-gray-800">{hl.name}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 10. HAIR TOOLKIT */}
            {activeCategory === 'hair' && (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div className="border-b border-pink-100 pb-3">
                  <h4 className="font-heading font-bold text-gray-800 text-base flex items-center gap-2">
                    <span>💇</span>
                    <span>Gaya & Warna Rambut</span>
                  </h4>
                  <p className="text-xs text-gray-500">
                    Sempurnakan penampilan model dengan hairstyle aesthetic
                  </p>
                </div>

                {/* Hairstyle cards */}
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-2">Gaya Rambut (Hairstyle):</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {HAIR_STYLES.map((h) => {
                      const isSelected = makeup.hairStyle === h.id;
                      return (
                        <button
                          key={h.id}
                          onClick={() => {
                            sound.playClick();
                            setMakeup(prev => ({ ...prev, hairStyle: h.id }));
                          }}
                          className={`p-3 rounded-2xl border-2 text-center transition-all ${
                            isSelected
                              ? 'border-pink-500 bg-pink-50 font-bold text-pink-700 shadow-xs scale-102'
                              : 'border-pink-100 bg-white text-gray-700 hover:border-pink-200'
                          }`}
                        >
                          <span className="text-2xl block mb-1">{h.preview}</span>
                          <span className="text-xs">{h.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Hair color swatches */}
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-2">Warna Rambut (Hair Color):</label>
                  <div className="flex flex-wrap gap-2.5">
                    {HAIR_COLORS.map((col) => (
                      <button
                        key={col.id}
                        onClick={() => {
                          sound.playClick();
                          setMakeup(prev => ({ ...prev, hairColor: col.hex }));
                        }}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold ${
                          makeup.hairColor === col.hex
                            ? 'border-pink-500 bg-pink-50 text-pink-700'
                            : 'border-gray-200 bg-white text-gray-600'
                        }`}
                      >
                        <span className="w-4 h-4 rounded-full border border-gray-300" style={{ background: col.hex }} />
                        <span>{col.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 11. ACCESSORIES TOOLKIT */}
            {activeCategory === 'accessories' && (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div className="border-b border-pink-100 pb-3">
                  <h4 className="font-heading font-bold text-gray-800 text-base flex items-center gap-2">
                    <span>💎</span>
                    <span>Aksesoris Anting & Jepit Rambut</span>
                  </h4>
                  <p className="text-xs text-gray-500">
                    Tambahkan sentuhan perhiasan mutiara, anting emas, tiara atau jepit rambut
                  </p>
                </div>

                {/* Earrings */}
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-2">Anting-Anting (Earrings):</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {ACCESSORIES_OPTIONS.earrings.map((ear) => (
                      <button
                        key={ear.id}
                        onClick={() => {
                          sound.playClick();
                          setMakeup(prev => ({
                            ...prev,
                            accessories: { ...prev.accessories, earrings: ear.id }
                          }));
                        }}
                        className={`p-3 rounded-xl border-2 text-left text-xs font-bold transition-all ${
                          makeup.accessories?.earrings === ear.id
                            ? 'border-pink-500 bg-pink-50 text-pink-700'
                            : 'border-pink-100 bg-white text-gray-700 hover:border-pink-200'
                        }`}
                      >
                        {ear.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Hair clips & accessories */}
                <div>
                  <label className="text-xs font-bold text-gray-700 block mb-2">Jepit Rambut & Tiara:</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {ACCESSORIES_OPTIONS.hairAccessories.map((clip) => (
                      <button
                        key={clip.id}
                        onClick={() => {
                          sound.playClick();
                          setMakeup(prev => ({
                            ...prev,
                            accessories: { ...prev.accessories, hair: clip.id }
                          }));
                        }}
                        className={`p-3 rounded-xl border-2 text-left text-xs font-bold transition-all ${
                          makeup.accessories?.hair === clip.id
                            ? 'border-pink-500 bg-pink-50 text-pink-700'
                            : 'border-pink-100 bg-white text-gray-700 hover:border-pink-200'
                        }`}
                      >
                        {clip.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* BEFORE / AFTER SIDE-BY-SIDE MODAL */}
      {showCompareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 max-w-3xl w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-pink-100 pb-3">
              <div>
                <h3 className="text-lg font-bold font-heading text-gray-800">
                  Perbandingan Before & After
                </h3>
                <p className="text-xs text-gray-500">
                  Lihat transformasi kecantikan hasil kreasimu berdampingan
                </p>
              </div>
              <button
                onClick={() => setShowCompareModal(false)}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col items-center bg-pink-50/50 p-4 rounded-2xl border border-pink-100">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-gray-800 text-white mb-2">
                  BEFORE (Wajah Alami)
                </span>
                <CharacterCanvas
                  makeupConfig={makeup}
                  character={selectedChar}
                  isBeforeMode={true}
                  width={280}
                  height={340}
                />
              </div>

              <div className="flex flex-col items-center bg-pink-50/50 p-4 rounded-2xl border border-pink-100">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-pink-600 text-white mb-2">
                  AFTER (Hasil Riasanmu)
                </span>
                <CharacterCanvas
                  makeupConfig={makeup}
                  character={selectedChar}
                  isBeforeMode={false}
                  width={280}
                  height={340}
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setShowCompareModal(false)}
                className="btn-cute btn-cute-primary text-xs px-6 py-2.5"
              >
                Tutup Perbandingan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SAVE LOOK MODAL */}
      {showSaveModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-pink-100 pb-3">
              <h3 className="text-lg font-bold font-heading text-gray-800 flex items-center gap-2">
                <span>💾</span>
                <span>Simpan Look Makeup</span>
              </h3>
              <button
                onClick={() => setShowSaveModal(false)}
                className="p-1 rounded-full hover:bg-gray-100 text-gray-400"
              >
                <X size={20} />
              </button>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1.5">
                Beri Nama Kreasimu:
              </label>
              <input
                type="text"
                value={lookName}
                onChange={(e) => setLookName(e.target.value)}
                placeholder="Contoh: Sweet Peach Date Look"
                className="w-full px-4 py-2.5 rounded-xl border border-pink-200 focus:outline-none focus:border-pink-500 font-semibold text-sm"
              />
              <p className="text-[11px] text-pink-500 mt-1.5">
                Look ini akan tersimpan di halaman profil & galeri portofoliomu. (+30 Koin)
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowSaveModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-100"
              >
                Batal
              </button>
              <button
                onClick={handleSaveLookConfirm}
                className="btn-cute btn-cute-primary text-xs px-5 py-2.5"
              >
                Simpan Sekarang
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CHALLENGE EVALUATION RESULT MODAL */}
      {challengeResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-5 text-center">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center text-4xl mx-auto shadow-lg shadow-amber-200">
              🏆
            </div>

            <div>
              <span className="text-xs uppercase font-bold text-pink-600 tracking-wider">
                Hasil Evaluasi Tantangan
              </span>
              <h3 className="text-2xl font-black font-heading text-gray-800">
                {challengeResult.challenge.title}
              </h3>
            </div>

            {/* Stars rating */}
            <div className="flex justify-center gap-2 text-3xl">
              {[1, 2, 3].map((star) => (
                <span
                  key={star}
                  className={star <= challengeResult.stars ? 'text-amber-400 drop-shadow' : 'text-gray-200'}
                >
                  ★
                </span>
              ))}
            </div>

            {/* Score & Coin Award */}
            <div className="grid grid-cols-2 gap-3 bg-pink-50/70 p-4 rounded-2xl border border-pink-100">
              <div>
                <p className="text-[10px] uppercase font-bold text-pink-600">Skor Harmoni</p>
                <p className="text-2xl font-black font-heading text-pink-700">
                  {challengeResult.score} / 100
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-amber-700">Hadiah Koin</p>
                <p className="text-2xl font-black font-heading text-amber-600">
                  +{challengeResult.coinsReward} 🪙
                </p>
              </div>
            </div>

            {/* Feedback items */}
            {challengeResult.feedback.length > 0 && (
              <div className="text-left bg-gray-50 p-4 rounded-2xl space-y-1.5 text-xs text-gray-700 border border-gray-100 max-h-40 overflow-y-auto">
                <p className="font-bold text-gray-800 mb-1">Catatan Evaluator:</p>
                {challengeResult.feedback.map((fb, idx) => (
                  <p key={idx} className="flex items-center gap-1.5">
                    <span className="text-pink-500">✨</span>
                    <span>{fb}</span>
                  </p>
                ))}
              </div>
            )}

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => {
                  setChallengeResult(null);
                  setActiveChallenge(null);
                  setTab('challenge');
                }}
                className="btn-cute btn-cute-secondary flex-1 text-xs py-3"
              >
                Pilih Tantangan Lain
              </button>
              <button
                onClick={() => {
                  setChallengeResult(null);
                  setActiveChallenge(null);
                }}
                className="btn-cute btn-cute-primary flex-1 text-xs py-3"
              >
                Lanjut di Studio
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
