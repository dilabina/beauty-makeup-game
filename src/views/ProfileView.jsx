import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { sound } from '../utils/audioController';
import { CharacterCanvas } from '../components/CharacterCanvas';
import { CHARACTERS } from '../data/charactersData';
import { ACHIEVEMENTS } from '../data/shopData';
import {
  User,
  Coins,
  Trophy,
  Sparkles,
  Gamepad2,
  Trash2,
  Edit2,
  Check,
  RotateCcw,
  Eye,
  Calendar,
  X
} from 'lucide-react';

const AVATAR_OPTIONS = ['🌸', '✨', '👑', '💄', '🎀', '👸', '💎', '🌺'];

export const ProfileView = ({ setTab }) => {
  const {
    user,
    currentLevel,
    updateProfile,
    deleteLook,
    resetGameProgress,
    showNotification
  } = useGame();

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editAvatar, setEditAvatar] = useState(user.avatar);

  // Preview look modal
  const [previewLook, setPreviewLook] = useState(null);

  // Confirm reset modal
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleSaveProfile = () => {
    updateProfile(editName, editAvatar);
    setIsEditing(false);
  };

  const handleConfirmReset = () => {
    resetGameProgress();
    setShowResetConfirm(false);
  };

  return (
    <div className="page-container space-y-8 animate-in fade-in duration-300">
      {/* Profile Header Banner */}
      <div className="glass-card p-6 sm:p-8 bg-white/95 space-y-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 border-b border-pink-100 pb-6">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-pink-400 via-rose-300 to-purple-400 flex items-center justify-center text-5xl shadow-lg shadow-pink-200">
              {user.avatar || '🌸'}
            </div>

            <div className="space-y-1">
              {!isEditing ? (
                <div className="flex items-center gap-3 justify-center sm:justify-start">
                  <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-gray-800">
                    {user.name}
                  </h1>
                  <button
                    onClick={() => {
                      sound.playClick();
                      setIsEditing(true);
                    }}
                    className="p-1.5 rounded-xl bg-pink-50 text-pink-600 hover:bg-pink-100"
                    title="Edit Profil"
                  >
                    <Edit2 size={16} />
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="px-3 py-1.5 rounded-xl border border-pink-300 text-sm font-bold"
                  />
                  {/* Avatar Picker */}
                  <div className="flex gap-1.5 flex-wrap justify-center sm:justify-start">
                    {AVATAR_OPTIONS.map((av) => (
                      <button
                        key={av}
                        onClick={() => setEditAvatar(av)}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center text-lg ${
                          editAvatar === av ? 'bg-pink-500 text-white' : 'bg-pink-50 hover:bg-pink-100'
                        }`}
                      >
                        {av}
                      </button>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={handleSaveProfile}
                      className="btn-cute btn-cute-primary text-xs px-3 py-1.5"
                    >
                      <Check size={14} /> Simpan
                    </button>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold text-gray-500 hover:bg-gray-100"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-pink-100 text-pink-700">
                  {currentLevel.title}
                </span>
                <span className="text-xs text-gray-400">Level {currentLevel.level}</span>
              </div>
            </div>
          </div>

          {/* Quick Coins & XP stats */}
          <div className="flex gap-3 w-full sm:w-auto">
            <div className="flex-1 sm:flex-none text-center bg-amber-50 p-4 rounded-2xl border border-amber-200">
              <span className="text-xs font-bold text-amber-700 uppercase">Koin Emas</span>
              <p className="text-xl font-black font-heading text-amber-900 mt-0.5">
                {user.coins.toLocaleString('id-ID')} 🪙
              </p>
            </div>
            <div className="flex-1 sm:flex-none text-center bg-pink-50 p-4 rounded-2xl border border-pink-200">
              <span className="text-xs font-bold text-pink-700 uppercase">XP Level</span>
              <p className="text-xl font-black font-heading text-pink-900 mt-0.5">
                {user.xp} XP
              </p>
            </div>
          </div>
        </div>

        {/* 4 Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-2xl bg-pink-50/50 border border-pink-100 text-center">
            <span className="text-xs text-gray-500">Total Permainan</span>
            <p className="text-2xl font-bold font-heading text-pink-600 mt-1">
              {user.gameStats.gamesPlayed}
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-purple-50/50 border border-purple-100 text-center">
            <span className="text-xs text-gray-500">Tantangan Beres</span>
            <p className="text-2xl font-bold font-heading text-purple-600 mt-1">
              {Object.keys(user.challengeHistory).length}
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-teal-50/50 border border-teal-100 text-center">
            <span className="text-xs text-gray-500">Look Tersimpan</span>
            <p className="text-2xl font-bold font-heading text-teal-600 mt-1">
              {user.savedLooks.length}
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-amber-50/50 border border-amber-100 text-center">
            <span className="text-xs text-gray-500">Skor Kuis Tertinggi</span>
            <p className="text-2xl font-bold font-heading text-amber-600 mt-1">
              {user.gameStats.quizScore}
            </p>
          </div>
        </div>
      </div>

      {/* SAVED LOOKS GALLERY */}
      <div className="glass-card p-6 bg-white space-y-4">
        <div className="flex items-center justify-between border-b border-pink-100 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="text-pink-500" size={20} />
            <h2 className="font-heading font-bold text-gray-800 text-lg">
              Galeri Portofolio Hasil Makeup ({user.savedLooks.length})
            </h2>
          </div>
          <button
            onClick={() => setTab('studio')}
            className="btn-cute btn-cute-primary text-xs px-3.5 py-1.5"
          >
            + Rias Look Baru
          </button>
        </div>

        {user.savedLooks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {user.savedLooks.map((look) => {
              const char = CHARACTERS.find(c => c.id === look.characterId) || CHARACTERS[0];

              return (
                <div
                  key={look.id}
                  className="p-4 rounded-3xl border-2 border-pink-100 hover:border-pink-300 transition-all bg-pink-50/20 flex flex-col justify-between space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-heading font-bold text-gray-800 text-sm">
                        {look.name}
                      </h4>
                      <span className="text-[10px] text-gray-400 flex items-center gap-1">
                        <Calendar size={10} />
                        <span>{look.createdAt}</span>
                      </span>
                    </div>
                    <span className="text-xs font-bold text-pink-600 bg-pink-50 px-2 py-0.5 rounded-full">
                      Model: {look.characterName}
                    </span>
                  </div>

                  {/* Character Miniature Canvas */}
                  <div
                    onClick={() => setPreviewLook(look)}
                    className="flex justify-center cursor-pointer bg-white rounded-2xl p-2 border border-pink-100 hover:scale-102 transition-transform"
                  >
                    <CharacterCanvas
                      makeupConfig={look.makeup}
                      character={char}
                      width={180}
                      height={220}
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-pink-100">
                    <button
                      onClick={() => setPreviewLook(look)}
                      className="text-xs font-bold text-pink-600 hover:underline flex items-center gap-1"
                    >
                      <Eye size={13} />
                      <span>Lihat Detail</span>
                    </button>

                    <button
                      onClick={() => deleteLook(look.id)}
                      className="p-1.5 rounded-xl text-rose-500 hover:bg-rose-50"
                      title="Hapus dari Galeri"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 space-y-3">
            <div className="text-4xl">💄</div>
            <h3 className="text-base font-bold text-gray-800">
              Belum Ada Look Tersimpan
            </h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto">
              Pergi ke Makeup Studio, kreasikan riasan cantikmu, lalu klik "Simpan Look" untuk menyimpannya di sini!
            </p>
            <button
              onClick={() => setTab('studio')}
              className="btn-cute btn-cute-primary text-xs px-5 py-2.5"
            >
              Mulai Merias Sekarang
            </button>
          </div>
        )}
      </div>

      {/* ACHIEVEMENTS LIST */}
      <div className="glass-card p-6 bg-white space-y-4">
        <div className="flex items-center gap-2 border-b border-pink-100 pb-3">
          <Trophy className="text-amber-500" size={20} />
          <h3 className="font-heading font-bold text-gray-800 text-lg">
            Prestasi & Lencana MUA ({user.achievementsEarned.length} / {ACHIEVEMENTS.length})
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {ACHIEVEMENTS.map((ach) => {
            const isEarned = user.achievementsEarned.includes(ach.id);

            return (
              <div
                key={ach.id}
                className={`p-3.5 rounded-2xl border-2 flex items-center gap-3 transition-all ${
                  isEarned
                    ? 'border-amber-300 bg-amber-50/50'
                    : 'border-gray-200 bg-gray-50/70 opacity-60'
                }`}
              >
                <div className="text-3xl shrink-0">{ach.icon}</div>
                <div>
                  <h4 className="text-xs font-bold text-gray-800">{ach.title}</h4>
                  <p className="text-[10px] text-gray-500 leading-snug">{ach.desc}</p>
                  <span className="text-[10px] font-bold text-amber-600 mt-1 inline-block">
                    {isEarned ? '✓ Terbuka' : `+${ach.reward} Koin`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* DANGER ZONE: RESET GAME DATA */}
      <div className="p-6 rounded-3xl border border-rose-200 bg-rose-50/50 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-rose-800">
            Reset Data Progres Permainan
          </h3>
          <p className="text-xs text-rose-600 mt-0.5">
            Menghapus riwayat koin, galeri foto, bintang tantangan, dan mengembalikan level ke awal.
          </p>
        </div>

        <button
          onClick={() => setShowResetConfirm(true)}
          className="btn-cute bg-white text-rose-600 border border-rose-300 hover:bg-rose-100 text-xs px-4 py-2 shrink-0"
        >
          <RotateCcw size={14} />
          <span>Reset Permainan</span>
        </button>
      </div>

      {/* PREVIEW LOOK MODAL */}
      {previewLook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 text-center">
            <div className="flex items-center justify-between border-b border-pink-100 pb-3">
              <h3 className="text-base font-bold font-heading text-gray-800">
                {previewLook.name}
              </h3>
              <button
                onClick={() => setPreviewLook(null)}
                className="p-1 rounded-full hover:bg-gray-100 text-gray-400"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex justify-center py-2">
              <CharacterCanvas
                makeupConfig={previewLook.makeup}
                character={CHARACTERS.find(c => c.id === previewLook.characterId) || CHARACTERS[0]}
                width={260}
                height={320}
              />
            </div>

            <div className="text-xs text-gray-500">
              Model: {previewLook.characterName} • Disimpan: {previewLook.createdAt}
            </div>

            <button
              onClick={() => setPreviewLook(null)}
              className="btn-cute btn-cute-primary text-xs px-6 py-2.5 w-full"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* CONFIRM RESET MODAL */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl space-y-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center text-2xl mx-auto">
              ⚠️
            </div>
            <h3 className="text-base font-bold font-heading text-gray-800">
              Konfirmasi Reset Permainan
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Apakah kamu yakin ingin mereset seluruh progres permainan? Koin dan hasil makeup yang tersimpan akan dihapus secara permanen.
            </p>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="btn-cute btn-cute-secondary flex-1 text-xs py-2.5"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmReset}
                className="btn-cute bg-rose-600 text-white hover:bg-rose-700 flex-1 text-xs py-2.5"
              >
                Ya, Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
