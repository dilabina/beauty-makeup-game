import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { sound } from '../utils/audioController';
import { LEARN_MODULES } from '../data/learnData';
import {
  BookOpen,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  Award,
  ChevronRight,
  Clock,
  Layers,
  Palette
} from 'lucide-react';

export const LearnView = ({ setTab }) => {
  const { addCoins, showNotification } = useGame();
  const [activeModuleId, setActiveModuleId] = useState(LEARN_MODULES[0].id);
  const [readModules, setReadModules] = useState([]);

  const currentModule = LEARN_MODULES.find(m => m.id === activeModuleId) || LEARN_MODULES[0];

  const handleFinishReading = () => {
    if (!readModules.includes(currentModule.id)) {
      sound.playSuccess();
      setReadModules([...readModules, currentModule.id]);
      addCoins(50, `Modul ${currentModule.title} Selesai! (+50 Koin)`);
    } else {
      showNotification('Modul ini sudah pernah diselesaikan sebelumnya.');
    }
  };

  return (
    <div className="page-container space-y-8 animate-in fade-in duration-300">
      {/* Top Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-teal-500 via-emerald-400 to-pink-400 p-6 sm:p-10 text-white shadow-xl shadow-teal-200/30">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider">
              <BookOpen size={14} />
              <span>Beauty Academy & Masterclass</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold font-heading">
              Belajar Makeup Profesional
            </h1>
            <p className="text-xs sm:text-sm text-teal-50 font-medium leading-relaxed">
              Kuasai teknik dasar hingga tips advance para penata rias ternama. Pelajari urutan aplikasi, cara tes shade foundation, trik blush sesuai bentuk wajah, dan raih koin edukasi!
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center shrink-0 w-full sm:w-auto">
            <span className="text-xs font-bold text-teal-100 block uppercase">Modul Selesai</span>
            <div className="text-3xl font-black font-heading mt-0.5">
              {readModules.length} / {LEARN_MODULES.length}
            </div>
            <span className="text-[11px] text-teal-100">+50 Koin per Modul</span>
          </div>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Module Navigation List (lg: col-4) */}
        <div className="lg:col-span-4 space-y-2.5">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider px-1">
            Daftar Materi Pembelajaran:
          </p>
          {LEARN_MODULES.map((mod) => {
            const isActive = activeModuleId === mod.id;
            const isCompleted = readModules.includes(mod.id);

            return (
              <div
                key={mod.id}
                onClick={() => {
                  sound.playClick();
                  setActiveModuleId(mod.id);
                }}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                  isActive
                    ? 'border-pink-500 bg-white shadow-md shadow-pink-200 scale-102'
                    : 'border-pink-100 bg-white/80 hover:bg-white hover:border-pink-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-pink-50 flex items-center justify-center text-xl shrink-0">
                    {mod.icon}
                  </div>
                  <div>
                    <h3 className={`text-xs sm:text-sm font-bold ${isActive ? 'text-pink-600' : 'text-gray-800'}`}>
                      {mod.title}
                    </h3>
                    <span className="text-[10px] text-gray-400 flex items-center gap-1 mt-0.5">
                      <Clock size={11} />
                      <span>{mod.readTime}</span>
                    </span>
                  </div>
                </div>

                {isCompleted ? (
                  <CheckCircle2 size={18} className="text-green-500 shrink-0" />
                ) : (
                  <ChevronRight size={16} className="text-gray-400 shrink-0" />
                )}
              </div>
            );
          })}
        </div>

        {/* RIGHT COLUMN: Active Module Detailed Content (lg: col-8) */}
        <div className="lg:col-span-8 glass-card p-6 sm:p-8 space-y-6 bg-white">
          <div className="border-b border-pink-100 pb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                {currentModule.badge}
              </span>
              <span className="text-xs text-gray-400 flex items-center gap-1">
                <Clock size={13} />
                <span>Waktu Baca: {currentModule.readTime}</span>
              </span>
            </div>

            <h2 className="text-2xl font-bold font-heading text-gray-800">
              {currentModule.title}
            </h2>
            <p className="text-xs sm:text-sm text-pink-600 font-semibold mt-1">
              {currentModule.subtitle}
            </p>
            <p className="text-xs text-gray-600 mt-2 leading-relaxed bg-pink-50/50 p-3 rounded-xl border border-pink-100">
              {currentModule.summary}
            </p>
          </div>

          {/* 1. Step-by-Step Layout (Urutan Makeup) */}
          {currentModule.steps && (
            <div className="space-y-4">
              {currentModule.steps.map((st) => (
                <div key={st.step} className="p-4 rounded-2xl bg-pink-50/40 border border-pink-100 flex gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-400 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-sm">
                    {st.step}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
                      <span>{st.icon}</span>
                      <span>{st.title}</span>
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{st.desc}</p>
                    <div className="text-[11px] font-semibold text-pink-600 bg-white px-2.5 py-1 rounded-lg border border-pink-100 inline-block mt-1">
                      💡 Pro Tip: {st.proTip}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 2. Sections Layout (Memilih Foundation) */}
          {currentModule.sections && (
            <div className="space-y-5">
              {currentModule.sections.map((sec, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-teal-50/40 border border-teal-100 space-y-2">
                  <h3 className="text-sm font-bold text-teal-800">{sec.title}</h3>
                  <p className="text-xs text-gray-700 leading-relaxed">{sec.content}</p>
                  {sec.items && (
                    <div className="space-y-1.5 pl-2 pt-1">
                      {sec.items.map((it, i) => (
                        <p key={i} className="text-xs text-gray-700 font-medium">
                          {it}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* 3. Techniques Layout (Blush On) */}
          {currentModule.techniques && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {currentModule.techniques.map((tec, i) => (
                <div key={i} className="p-4 rounded-2xl bg-pink-50/50 border border-pink-100 space-y-2">
                  <div className="text-2xl">🌸</div>
                  <h3 className="text-xs font-bold text-gray-800">{tec.name}</h3>
                  <p className="text-[11px] text-gray-600 leading-relaxed">{tec.desc}</p>
                  <span className="text-[10px] font-bold text-pink-600 bg-white px-2 py-0.5 rounded-full border border-pink-200 inline-block">
                    {tec.recommendedFor}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* 4. Lip Guides & Ombre Tip */}
          {currentModule.guides && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {currentModule.guides.map((g, i) => (
                  <div key={i} className="p-3.5 rounded-2xl bg-rose-50/50 border border-rose-100 space-y-1.5">
                    <span className="text-xs font-bold text-gray-800 block">{g.skinTone}</span>
                    <p className="text-[11px] text-green-700">
                      <span className="font-bold">Cocok:</span> {g.bestColors}
                    </p>
                    <p className="text-[11px] text-rose-700">
                      <span className="font-bold">Hindari:</span> {g.avoid}
                    </p>
                  </div>
                ))}
              </div>

              {currentModule.ombreTip && (
                <div className="p-4 rounded-2xl bg-gradient-to-r from-pink-100 to-rose-50 border border-pink-200 text-xs text-pink-900 leading-relaxed">
                  <span className="font-bold block mb-1">✨ Rahasia Ombre K-Beauty:</span>
                  {currentModule.ombreTip}
                </div>
              )}
            </div>
          )}

          {/* 5. Face Shapes Contouring */}
          {currentModule.faceShapes && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentModule.faceShapes.map((fs, i) => (
                <div key={i} className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-1.5">
                  <h3 className="text-xs font-bold text-purple-900">{fs.shape}</h3>
                  <p className="text-[11px] text-gray-500 italic">{fs.char}</p>
                  <p className="text-xs text-gray-700">
                    <span className="font-bold text-purple-700">Strategi:</span> {fs.contourStrategy}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* 6. Beginner Tips List */}
          {currentModule.tipsList && (
            <div className="space-y-3">
              {currentModule.tipsList.map((tp, i) => (
                <div key={i} className="p-3.5 rounded-2xl bg-amber-50/50 border border-amber-100 flex items-start gap-3">
                  <span className="text-xl">💡</span>
                  <div>
                    <h3 className="text-xs font-bold text-gray-800">{tp.title}</h3>
                    <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">{tp.text}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Completion Button & Reward */}
          <div className="pt-4 border-t border-pink-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs text-gray-500">
              Selesai membaca? Klaim koin reward untuk belanjamu!
            </span>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={handleFinishReading}
                disabled={readModules.includes(currentModule.id)}
                className={`btn-cute text-xs px-5 py-2.5 w-full sm:w-auto ${
                  readModules.includes(currentModule.id)
                    ? 'bg-green-100 text-green-700 border border-green-300 cursor-default'
                    : 'btn-cute-primary'
                }`}
              >
                {readModules.includes(currentModule.id) ? (
                  <>
                    <CheckCircle2 size={15} />
                    <span>Telah Dipelajari</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={15} />
                    <span>Tandai Selesai (+50 Koin)</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setTab('studio')}
                className="btn-cute btn-cute-secondary text-xs px-4 py-2.5"
              >
                <Palette size={14} />
                <span>Praktek di Studio</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
