import React, { createContext, useContext, useState, useEffect } from 'react';
import { sound } from '../utils/audioController';
import { LEVEL_TIERS, ACHIEVEMENTS } from '../data/shopData';
import confetti from 'canvas-confetti';

const GameContext = createContext();

const STORAGE_KEY = 'beauty_makeup_game_save_v1';

const DEFAULT_USER_STATE = {
  name: 'Beauty Artist',
  avatar: '🌸',
  coins: 400,
  xp: 150,
  dailyStreak: 1,
  lastDailyClaim: null,
  unlockedItems: ['hair_long_wavy', 'hair_bob_bangs', 'hair_high_ponytail', 'hair_updo_bun'],
  challengeHistory: {}, // challengeId -> { stars, score, completedAt }
  savedLooks: [],
  gameStats: {
    gamesPlayed: 0,
    colorMatchBest: 0,
    guessProductScore: 0,
    quizScore: 0,
    findMakeupWins: 0,
    puzzlesSolved: 0
  },
  achievementsEarned: []
};

export const GameProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_USER_STATE, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn('Failed to load local storage', e);
    }
    return DEFAULT_USER_STATE;
  });

  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      const savedSound = localStorage.getItem('beauty_sound_enabled');
      return savedSound !== null ? JSON.parse(savedSound) : true;
    } catch (e) {
      return true;
    }
  });

  // Current challenge in progress (if studio opened from challenge)
  const [activeChallenge, setActiveChallenge] = useState(null);

  // Incoming product to try on in Studio from Local Collection
  const [tryBrandProduct, setTryBrandProduct] = useState(null);

  // Floating celebration toast
  const [toast, setToast] = useState({ show: false, message: '', coins: 0 });

  // Save to localStorage whenever user state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch (e) {
      console.error('Save error', e);
    }
  }, [user]);

  // Sync sound controller
  useEffect(() => {
    sound.setEnabled(soundEnabled);
    try {
      localStorage.setItem('beauty_sound_enabled', JSON.stringify(soundEnabled));
    } catch (e) {}
  }, [soundEnabled]);

  const toggleSound = () => {
    const nextVal = !soundEnabled;
    setSoundEnabled(nextVal);
    sound.setEnabled(nextVal);
    if (nextVal) {
      sound.playClick();
    }
  };

  const showNotification = (message, coins = 0) => {
    setToast({ show: true, message, coins });
    if (coins > 0) {
      sound.playCoin();
    }
    setTimeout(() => {
      setToast({ show: false, message: '', coins: 0 });
    }, 3200);
  };

  // Add Coins & trigger animation
  const addCoins = (amount, reason = '') => {
    setUser(prev => ({
      ...prev,
      coins: prev.coins + amount
    }));
    showNotification(reason || `+${amount} Koin Berhasil Ditambahkan!`, amount);
  };

  // Add XP and check Level Up
  const addXp = (amount) => {
    setUser(prev => {
      const newXp = prev.xp + amount;
      const currentLevel = getCurrentLevel(prev.xp);
      const nextLevel = getCurrentLevel(newXp);

      if (nextLevel.level > currentLevel.level) {
        sound.playSuccess();
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
        showNotification(`🎉 Level Up! Kamu sekarang ${nextLevel.title}!`, 100);
        return {
          ...prev,
          xp: newXp,
          coins: prev.coins + 100 // Level up coin gift!
        };
      }

      return {
        ...prev,
        xp: newXp
      };
    });
  };

  // Current Level Calculation
  const getCurrentLevel = (xp = user.xp) => {
    for (let i = LEVEL_TIERS.length - 1; i >= 0; i--) {
      if (xp >= LEVEL_TIERS[i].minXp) {
        return LEVEL_TIERS[i];
      }
    }
    return LEVEL_TIERS[0];
  };

  // Save a custom makeup look
  const saveLook = (lookData) => {
    const newLook = {
      id: 'look_' + Date.now(),
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      ...lookData
    };

    setUser(prev => ({
      ...prev,
      savedLooks: [newLook, ...prev.savedLooks]
    }));

    addCoins(30, 'Look berhasil disimpan ke galeri! (+30 Koin)');
    addXp(40);
    triggerAchievement('first_look');
    sound.playSuccess();
  };

  // Delete a saved look
  const deleteLook = (lookId) => {
    setUser(prev => ({
      ...prev,
      savedLooks: prev.savedLooks.filter(item => item.id !== lookId)
    }));
    sound.playClick();
  };

  // Record Challenge completion
  const recordChallenge = (challengeId, stars, score, rewardCoins) => {
    setUser(prev => {
      const existing = prev.challengeHistory[challengeId] || { stars: 0, score: 0 };
      const updatedStars = Math.max(existing.stars, stars);
      const updatedScore = Math.max(existing.score, score);

      return {
        ...prev,
        challengeHistory: {
          ...prev.challengeHistory,
          [challengeId]: {
            stars: updatedStars,
            score: updatedScore,
            completedAt: new Date().toISOString()
          }
        }
      };
    });

    addCoins(rewardCoins, `Tantangan Selesai! ⭐ ${stars} Bintang (+${rewardCoins} Koin)`);
    addXp(rewardCoins);

    if (stars === 3) {
      triggerAchievement('challenge_ace');
    }

    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.55 },
      colors: ['#ff8ca3', '#ff6b8b', '#ffd1dc', '#fff', '#e91e63']
    });
  };

  // Increment minigame stats
  const recordGameResult = (gameType, score, coinsEarned) => {
    setUser(prev => {
      const stats = { ...prev.gameStats, gamesPlayed: prev.gameStats.gamesPlayed + 1 };
      if (gameType === 'quiz') stats.quizScore = Math.max(stats.quizScore, score);
      if (gameType === 'colorMatch') stats.colorMatchBest = Math.max(stats.colorMatchBest, score);
      if (gameType === 'findMakeup') stats.findMakeupWins += 1;
      if (gameType === 'puzzle') stats.puzzlesSolved += 1;

      return {
        ...prev,
        gameStats: stats
      };
    });

    if (coinsEarned > 0) {
      addCoins(coinsEarned, `Skor Mini Game! (+${coinsEarned} Koin)`);
      addXp(coinsEarned);
    }
  };

  // Unlock Shop Item
  const unlockItem = (itemId, price) => {
    if (user.coins < price) {
      sound.playWrong();
      showNotification('Koin tidak mencukupi untuk membuka item ini!');
      return false;
    }

    setUser(prev => ({
      ...prev,
      coins: prev.coins - price,
      unlockedItems: [...prev.unlockedItems, itemId]
    }));

    sound.playSuccess();
    confetti({
      particleCount: 50,
      spread: 60
    });
    showNotification('Item baru berhasil dibuka! Cek di Studio ✨');
    return true;
  };

  // Claim Daily Login Reward
  const claimDailyReward = (dayNumber, amount) => {
    const today = new Date().toDateString();
    if (user.lastDailyClaim === today) {
      showNotification('Kamu sudah mengklaim hadiah harian hari ini. Kembali besok!');
      return;
    }

    setUser(prev => ({
      ...prev,
      lastDailyClaim: today,
      dailyStreak: (prev.dailyStreak % 7) + 1,
      coins: prev.coins + amount
    }));

    sound.playSuccess();
    confetti({ particleCount: 70, spread: 70 });
    showNotification(`Hadiah Harian Hari ke-${dayNumber} Berhasil Diklaim! (+${amount} Koin)`, amount);
  };

  // Trigger Achievement
  const triggerAchievement = (achId) => {
    setUser(prev => {
      if (prev.achievementsEarned.includes(achId)) return prev;
      const ach = ACHIEVEMENTS.find(a => a.id === achId);
      if (ach) {
        showNotification(`🏆 Prestasi Tercapai: ${ach.title}! (+${ach.reward} Koin)`, ach.reward);
        return {
          ...prev,
          coins: prev.coins + ach.reward,
          achievementsEarned: [...prev.achievementsEarned, achId]
        };
      }
      return prev;
    });
  };

  // Update profile name / avatar
  const updateProfile = (name, avatar) => {
    setUser(prev => ({
      ...prev,
      name: name || prev.name,
      avatar: avatar || prev.avatar
    }));
    sound.playClick();
    showNotification('Profil berhasil diperbarui!');
  };

  // Reset entire progress with confirmation
  const resetGameProgress = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(DEFAULT_USER_STATE);
    sound.playSparkle();
    showNotification('Data progres permainan telah di-reset!');
  };

  return (
    <GameContext.Provider
      value={{
        user,
        soundEnabled,
        toggleSound,
        toast,
        showNotification,
        addCoins,
        addXp,
        currentLevel: getCurrentLevel(),
        saveLook,
        deleteLook,
        activeChallenge,
        setActiveChallenge,
        tryBrandProduct,
        setTryBrandProduct,
        recordChallenge,
        recordGameResult,
        unlockItem,
        claimDailyReward,
        triggerAchievement,
        updateProfile,
        resetGameProgress
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);
