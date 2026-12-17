import React, { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { sound } from '../utils/audioController';
import {
  MINI_GAMES_LIST,
  COLOR_MATCH_ROUNDS,
  GUESS_PRODUCT_QUESTIONS,
  BEAUTY_QUIZ_QUESTIONS,
  FIND_MAKEUP_ITEMS,
  PUZZLE_LEVELS
} from '../data/miniGamesData';
import {
  Gamepad2,
  Trophy,
  Sparkles,
  ArrowLeft,
  RotateCcw,
  Clock,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Award,
  Play
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const MiniGamesView = () => {
  const { user, recordGameResult, addCoins } = useGame();
  const [activeGameId, setActiveGameId] = useState(null);

  return (
    <div className="page-container space-y-6 animate-in fade-in duration-300">
      {!activeGameId ? (
        // Mini Games Hub List
        <div className="space-y-6">
          <div className="rounded-3xl bg-gradient-to-r from-purple-500 via-pink-500 to-rose-400 p-6 sm:p-10 text-white shadow-xl shadow-pink-300/30">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider mb-2">
              <Gamepad2 size={14} />
              <span>Beauty Mini Games Hub</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold font-heading">
              5 Permainan Interaktif
            </h1>
            <p className="text-xs sm:text-sm text-pink-100 font-medium max-w-xl leading-relaxed mt-1">
              Mainkan aneka permainan asah reflek, pengetahuan, dan kejelian bertema kecantikan untuk mengumpulkan koin gratis!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MINI_GAMES_LIST.map((game) => (
              <div
                key={game.id}
                onClick={() => {
                  sound.playClick();
                  setActiveGameId(game.id);
                }}
                className="glass-card p-6 cursor-pointer border border-pink-100 hover:border-pink-300 hover:-translate-y-1.5 transition-all flex flex-col justify-between group bg-white/90"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-pink-400 to-purple-400 text-white flex items-center justify-center text-3xl shadow-md group-hover:scale-110 group-hover:rotate-6 transition-all">
                      {game.icon}
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-pink-50 text-pink-700 border border-pink-200">
                      {game.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-heading text-gray-800 mb-1 group-hover:text-pink-600 transition-colors">
                    {game.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed mb-4">
                    {game.subtitle}
                  </p>
                </div>

                <div className="pt-3 border-t border-pink-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-600 flex items-center gap-1">
                    <span>🪙</span>
                    <span>{game.reward}</span>
                  </span>

                  <button className="btn-cute btn-cute-primary text-xs px-4 py-2">
                    <Play size={12} />
                    <span>Mainkan</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // Active Mini Game Container
        <div>
          <button
            onClick={() => {
              sound.playClick();
              setActiveGameId(null);
            }}
            className="mb-4 inline-flex items-center gap-1.5 text-xs font-bold text-pink-600 hover:text-pink-700 bg-white px-3.5 py-2 rounded-xl border border-pink-200 shadow-xs"
          >
            <ArrowLeft size={16} />
            <span>Kembali ke Daftar Game</span>
          </button>

          {activeGameId === 'color_match' && <ColorMatchGame onFinish={() => setActiveGameId(null)} />}
          {activeGameId === 'guess_product' && <GuessProductGame onFinish={() => setActiveGameId(null)} />}
          {activeGameId === 'beauty_quiz' && <BeautyQuizGame onFinish={() => setActiveGameId(null)} />}
          {activeGameId === 'find_makeup' && <FindMakeupGame onFinish={() => setActiveGameId(null)} />}
          {activeGameId === 'beauty_puzzle' && <BeautyPuzzleGame onFinish={() => setActiveGameId(null)} />}
        </div>
      )}
    </div>
  );
};

// ==========================================
// 1. GAME: COLOR MATCHING
// ==========================================
const ColorMatchGame = ({ onFinish }) => {
  const { recordGameResult } = useGame();
  const [roundIdx, setRoundIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const currentRound = COLOR_MATCH_ROUNDS[roundIdx];

  const handlePickColor = (chosenColor) => {
    if (feedback) return;

    if (chosenColor === currentRound.targetColor) {
      sound.playSparkle();
      const newScore = score + 25 + streak * 5;
      const newStreak = streak + 1;
      setScore(newScore);
      setStreak(newStreak);
      setFeedback({ correct: true, text: 'Tepat Sekali! Cocok Sempurna! ✨' });
    } else {
      sound.playWrong();
      setStreak(0);
      setFeedback({ correct: false, text: 'Warna belum cocok, coba perhatikan lebih teliti!' });
    }

    setTimeout(() => {
      setFeedback(null);
      if (roundIdx + 1 < COLOR_MATCH_ROUNDS.length) {
        setRoundIdx(roundIdx + 1);
      } else {
        const earnedCoins = Math.min(120, Math.round(score * 0.8));
        recordGameResult('colorMatch', score, earnedCoins);
        setGameOver(true);
      }
    }, 1100);
  };

  const restartGame = () => {
    setRoundIdx(0);
    setScore(0);
    setStreak(0);
    setGameOver(false);
    setFeedback(null);
  };

  return (
    <div className="glass-card max-w-xl mx-auto p-6 sm:p-8 space-y-6 text-center bg-white">
      <div className="flex items-center justify-between border-b border-pink-100 pb-3">
        <h2 className="font-heading font-bold text-gray-800 text-lg flex items-center gap-2">
          <span>🎨</span>
          <span>Color Matching Challenge</span>
        </h2>
        <div className="flex items-center gap-3 text-xs font-bold">
          <span className="text-pink-600 bg-pink-50 px-2.5 py-1 rounded-full">
            Round {roundIdx + 1} / {COLOR_MATCH_ROUNDS.length}
          </span>
          <span className="text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full">
            Skor: {score}
          </span>
        </div>
      </div>

      {!gameOver ? (
        <div className="space-y-6">
          <div>
            <p className="text-xs uppercase font-bold text-gray-400 tracking-wider">
              Cocokkan Warna Produk:
            </p>
            <h3 className="text-base font-bold text-pink-600 mt-0.5">
              {currentRound.name} ({currentRound.category})
            </h3>
          </div>

          {/* Target Color Swatch Box */}
          <div className="flex justify-center">
            <div
              className="w-32 h-32 rounded-3xl border-4 border-white shadow-xl transition-all duration-300 flex items-center justify-center animate-pulse"
              style={{ background: currentRound.targetColor }}
            >
              <span className="text-xs font-bold text-white/80 bg-black/20 px-2.5 py-1 rounded-full backdrop-blur-xs">
                Warna Target
              </span>
            </div>
          </div>

          {/* Feedback badge */}
          {feedback && (
            <div
              className={`p-2.5 rounded-xl text-xs font-bold animate-in zoom-in-95 ${
                feedback.correct ? 'bg-green-100 text-green-700' : 'bg-rose-100 text-rose-700'
              }`}
            >
              {feedback.text}
            </div>
          )}

          {/* Option Swatches */}
          <div>
            <p className="text-xs font-semibold text-gray-500 mb-3">
              Pilih swatch yang sama persis dengan warna di atas:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {currentRound.options.map((hex, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePickColor(hex)}
                  className="h-16 rounded-2xl border-2 border-white shadow-md hover:scale-105 active:scale-95 transition-all relative group"
                  style={{ background: hex }}
                >
                  <span className="opacity-0 group-hover:opacity-100 text-[10px] text-white bg-black/30 px-2 py-0.5 rounded-full transition-opacity">
                    Pilih
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4 py-4 animate-in zoom-in duration-200">
          <div className="text-5xl">🏆</div>
          <h3 className="text-2xl font-bold font-heading text-gray-800">
            Permainan Selesai!
          </h3>
          <p className="text-sm text-gray-600">
            Hebat! Ketajaman matamu dalam mencocokkan shade kosmetik sangat mengagumkan.
          </p>

          <div className="bg-pink-50 p-4 rounded-2xl max-w-xs mx-auto border border-pink-200">
            <p className="text-xs uppercase font-bold text-pink-600">Total Skor Akhir</p>
            <p className="text-3xl font-black font-heading text-pink-700">{score}</p>
            <p className="text-xs font-bold text-amber-600 mt-1">
              +{Math.min(120, Math.round(score * 0.8))} Koin Diperoleh!
            </p>
          </div>

          <div className="flex gap-2 justify-center pt-2">
            <button onClick={restartGame} className="btn-cute btn-cute-secondary text-xs px-5 py-2.5">
              <RotateCcw size={14} />
              <span>Main Lagi</span>
            </button>
            <button onClick={onFinish} className="btn-cute btn-cute-primary text-xs px-5 py-2.5">
              <span>Selesai</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ==========================================
// 2. GAME: GUESS THE PRODUCT
// ==========================================
const GuessProductGame = ({ onFinish }) => {
  const { recordGameResult } = useGame();
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [gameOver, setGameOver] = useState(false);

  const question = GUESS_PRODUCT_QUESTIONS[qIdx];

  const handleSelectAnswer = (option) => {
    if (selectedOption) return;
    setSelectedOption(option);

    if (option === question.correctAnswer) {
      sound.playSuccess();
      setScore(prev => prev + 30);
    } else {
      sound.playWrong();
    }
  };

  const nextQuestion = () => {
    setSelectedOption(null);
    if (qIdx + 1 < GUESS_PRODUCT_QUESTIONS.length) {
      setQIdx(qIdx + 1);
    } else {
      const earnedCoins = Math.min(150, score * 2);
      recordGameResult('guessProduct', score, earnedCoins);
      setGameOver(true);
    }
  };

  return (
    <div className="glass-card max-w-xl mx-auto p-6 sm:p-8 space-y-6 bg-white">
      <div className="flex items-center justify-between border-b border-pink-100 pb-3">
        <h2 className="font-heading font-bold text-gray-800 text-lg flex items-center gap-2">
          <span>🔍</span>
          <span>Guess The Product</span>
        </h2>
        <span className="text-xs font-bold text-pink-600 bg-pink-50 px-2.5 py-1 rounded-full">
          Soal {qIdx + 1} / {GUESS_PRODUCT_QUESTIONS.length}
        </span>
      </div>

      {!gameOver ? (
        <div className="space-y-5">
          {/* Mystery Clue Box */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100 text-center space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-white shadow-md flex items-center justify-center text-3xl mx-auto text-purple-600">
              🎁
            </div>
            <p className="text-xs uppercase font-bold text-purple-600 tracking-wider">
              Petunjuk Misterius:
            </p>
            <p className="text-sm font-semibold text-gray-800 leading-relaxed max-w-md mx-auto">
              "{question.clue}"
            </p>
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {question.options.map((opt, i) => {
              const isSelected = selectedOption === opt;
              const isCorrect = opt === question.correctAnswer;
              let btnClass = 'border-pink-100 bg-white hover:border-pink-300 text-gray-700';

              if (selectedOption) {
                if (isCorrect) {
                  btnClass = 'border-green-500 bg-green-50 text-green-800 font-bold';
                } else if (isSelected) {
                  btnClass = 'border-rose-500 bg-rose-50 text-rose-800 font-bold';
                }
              }

              return (
                <button
                  key={i}
                  disabled={!!selectedOption}
                  onClick={() => handleSelectAnswer(opt)}
                  className={`p-3.5 rounded-xl border-2 text-left text-xs transition-all flex items-center justify-between ${btnClass}`}
                >
                  <span>{opt}</span>
                  {selectedOption && isCorrect && <CheckCircle2 size={16} className="text-green-600" />}
                  {selectedOption && isSelected && !isCorrect && <XCircle size={16} className="text-rose-600" />}
                </button>
              );
            })}
          </div>

          {/* Explanation if answered */}
          {selectedOption && (
            <div className="bg-pink-50 p-3.5 rounded-xl border border-pink-200 text-xs text-pink-900 space-y-1 animate-in fade-in">
              <span className="font-bold">Penjelasan:</span>
              <p>{question.explanation}</p>
            </div>
          )}

          {selectedOption && (
            <div className="flex justify-end pt-2">
              <button onClick={nextQuestion} className="btn-cute btn-cute-primary text-xs px-6 py-2.5">
                <span>{qIdx + 1 < GUESS_PRODUCT_QUESTIONS.length ? 'Soal Berikutnya' : 'Lihat Hasil'}</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4 text-center py-4">
          <div className="text-5xl">🎉</div>
          <h3 className="text-2xl font-bold font-heading text-gray-800">
            Tebakan Selesai!
          </h3>
          <p className="text-sm text-gray-600">
            Kamu berhasil menyelesaikan semua misteri produk kosmetik!
          </p>

          <div className="bg-pink-50 p-4 rounded-2xl max-w-xs mx-auto border border-pink-200">
            <p className="text-xs uppercase font-bold text-pink-600">Skor Kamu</p>
            <p className="text-3xl font-black font-heading text-pink-700">{score}</p>
            <p className="text-xs font-bold text-amber-600 mt-1">
              +{Math.min(150, score * 2)} Koin Ditambahkan!
            </p>
          </div>

          <button onClick={onFinish} className="btn-cute btn-cute-primary text-xs px-6 py-2.5">
            Selesai
          </button>
        </div>
      )}
    </div>
  );
};

// ==========================================
// 3. GAME: MAKEUP QUIZ
// ==========================================
const BeautyQuizGame = ({ onFinish }) => {
  const { recordGameResult } = useGame();
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [completed, setCompleted] = useState(false);

  const q = BEAUTY_QUIZ_QUESTIONS[idx];

  const handleAnswer = (choiceIdx) => {
    if (isAnswered) return;
    setSelectedIdx(choiceIdx);
    setIsAnswered(true);

    if (choiceIdx === q.correct) {
      sound.playSuccess();
      setScore(prev => prev + 25);
    } else {
      sound.playWrong();
    }
  };

  const handleNext = () => {
    setSelectedIdx(null);
    setIsAnswered(false);
    if (idx + 1 < BEAUTY_QUIZ_QUESTIONS.length) {
      setIdx(idx + 1);
    } else {
      const earnedCoins = Math.min(200, score * 2);
      recordGameResult('quiz', score, earnedCoins);
      setCompleted(true);
    }
  };

  return (
    <div className="glass-card max-w-xl mx-auto p-6 sm:p-8 space-y-6 bg-white">
      <div className="flex items-center justify-between border-b border-pink-100 pb-3">
        <h2 className="font-heading font-bold text-gray-800 text-lg flex items-center gap-2">
          <span>💡</span>
          <span>Makeup & Skincare Quiz</span>
        </h2>
        <span className="text-xs font-bold text-pink-600 bg-pink-50 px-2.5 py-1 rounded-full">
          Pertanyaan {idx + 1} / {BEAUTY_QUIZ_QUESTIONS.length}
        </span>
      </div>

      {!completed ? (
        <div className="space-y-5">
          <div className="bg-pink-50/60 p-4 rounded-2xl border border-pink-100">
            <h3 className="text-sm sm:text-base font-bold text-gray-800 leading-snug">
              {q.question}
            </h3>
          </div>

          <div className="space-y-2.5">
            {q.options.map((opt, i) => {
              let optClass = 'border-pink-100 bg-white hover:border-pink-300 text-gray-700';
              if (isAnswered) {
                if (i === q.correct) {
                  optClass = 'border-green-500 bg-green-50 text-green-800 font-bold';
                } else if (i === selectedIdx) {
                  optClass = 'border-rose-500 bg-rose-50 text-rose-800 font-bold';
                }
              }

              return (
                <button
                  key={i}
                  disabled={isAnswered}
                  onClick={() => handleAnswer(i)}
                  className={`w-full p-3.5 rounded-xl border-2 text-left text-xs transition-all flex items-center justify-between ${optClass}`}
                >
                  <span>{opt}</span>
                  {isAnswered && i === q.correct && <CheckCircle2 size={16} className="text-green-600" />}
                  {isAnswered && i === selectedIdx && i !== q.correct && <XCircle size={16} className="text-rose-600" />}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="bg-amber-50 p-3.5 rounded-xl border border-amber-200 text-xs text-amber-900 animate-in fade-in">
              <span className="font-bold">Fakta Kecantikan:</span> {q.fact}
            </div>
          )}

          {isAnswered && (
            <div className="flex justify-end pt-2">
              <button onClick={handleNext} className="btn-cute btn-cute-primary text-xs px-6 py-2.5">
                <span>{idx + 1 < BEAUTY_QUIZ_QUESTIONS.length ? 'Pertanyaan Berikutnya' : 'Selesai & Lihat Skor'}</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4 text-center py-4">
          <div className="text-5xl">🎓</div>
          <h3 className="text-2xl font-bold font-heading text-gray-800">
            Kuis Berhasil Diselesaikan!
          </h3>
          <p className="text-sm text-gray-600">
            Wawasan seputar makeup dan skincaremu luar biasa!
          </p>

          <div className="bg-pink-50 p-4 rounded-2xl max-w-xs mx-auto border border-pink-200">
            <p className="text-xs uppercase font-bold text-pink-600">Total Skor</p>
            <p className="text-3xl font-black font-heading text-pink-700">{score}</p>
            <p className="text-xs font-bold text-amber-600 mt-1">
              +{Math.min(200, score * 2)} Koin Ditambahkan!
            </p>
          </div>

          <button onClick={onFinish} className="btn-cute btn-cute-primary text-xs px-6 py-2.5">
            Kembali
          </button>
        </div>
      )}
    </div>
  );
};

// ==========================================
// 4. GAME: FIND THE MAKEUP
// ==========================================
const FindMakeupGame = ({ onFinish }) => {
  const { recordGameResult } = useGame();
  const [targetItem, setTargetItem] = useState(FIND_MAKEUP_ITEMS[0]);
  const [foundCount, setFoundCount] = useState(0);
  const [requiredCount] = useState(4);
  const [timeLeft, setTimeLeft] = useState(25);
  const [gameGrid, setGameGrid] = useState([]);
  const [gameWon, setGameWon] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  // Initialize scattered desk grid
  useEffect(() => {
    const pickedTarget = FIND_MAKEUP_ITEMS[Math.floor(Math.random() * FIND_MAKEUP_ITEMS.length)];
    setTargetItem(pickedTarget);

    const items = [];
    // insert 4 target items
    for (let i = 0; i < requiredCount; i++) {
      items.push({ ...pickedTarget, instanceId: `target_${i}`, isTarget: true, found: false });
    }
    // fill with 16 distractor items
    for (let i = 0; i < 16; i++) {
      const distractor = FIND_MAKEUP_ITEMS.filter(item => item.id !== pickedTarget.id)[
        Math.floor(Math.random() * (FIND_MAKEUP_ITEMS.length - 1))
      ];
      items.push({ ...distractor, instanceId: `dist_${i}`, isTarget: false, found: false });
    }
    // Shuffle
    setGameGrid(items.sort(() => Math.random() - 0.5));
  }, []);

  // Timer countdown
  useEffect(() => {
    if (gameWon || gameOver) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setGameOver(true);
          sound.playWrong();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [gameWon, gameOver]);

  const handleItemClick = (item) => {
    if (gameOver || gameWon || item.found) return;

    if (item.isTarget) {
      sound.playSparkle();
      const updated = gameGrid.map(g => (g.instanceId === item.instanceId ? { ...g, found: true } : g));
      setGameGrid(updated);

      const nextFound = foundCount + 1;
      setFoundCount(nextFound);

      if (nextFound >= requiredCount) {
        sound.playSuccess();
        setGameWon(true);
        confetti({ particleCount: 70, spread: 60 });
        recordGameResult('findMakeup', 100, 180);
      }
    } else {
      sound.playClick();
    }
  };

  return (
    <div className="glass-card max-w-xl mx-auto p-6 sm:p-8 space-y-6 text-center bg-white">
      <div className="flex items-center justify-between border-b border-pink-100 pb-3">
        <h2 className="font-heading font-bold text-gray-800 text-lg flex items-center gap-2">
          <span>🔎</span>
          <span>Find The Makeup</span>
        </h2>
        <div className="flex items-center gap-2 text-xs font-bold">
          <span className="flex items-center gap-1 text-pink-600 bg-pink-50 px-2.5 py-1 rounded-full">
            <Clock size={14} />
            <span>{timeLeft}s</span>
          </span>
          <span className="text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full">
            Ditemukan: {foundCount} / {requiredCount}
          </span>
        </div>
      </div>

      {!gameWon && !gameOver ? (
        <div className="space-y-4">
          <div className="bg-pink-50/80 p-3.5 rounded-2xl border border-pink-200">
            <p className="text-xs font-bold text-gray-600 uppercase">Misi Meja Rias:</p>
            <p className="text-base font-extrabold text-pink-600 mt-0.5">
              Temukan {requiredCount} buah <span className="underline">{targetItem.name} {targetItem.icon}</span> di meja rias!
            </p>
          </div>

          {/* Vanity Table Grid */}
          <div className="grid grid-cols-5 gap-2.5 p-4 rounded-3xl bg-pink-50/40 border border-pink-100">
            {gameGrid.map((item) => (
              <button
                key={item.instanceId}
                onClick={() => handleItemClick(item)}
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center text-2xl border-2 transition-all ${
                  item.found
                    ? 'bg-green-100 border-green-400 opacity-40 scale-90'
                    : 'bg-white border-pink-100 hover:border-pink-300 hover:scale-105 active:scale-95 shadow-sm'
                }`}
              >
                {item.icon}
              </button>
            ))}
          </div>
        </div>
      ) : gameWon ? (
        <div className="space-y-4 py-4 animate-in zoom-in">
          <div className="text-5xl">🏆</div>
          <h3 className="text-2xl font-bold font-heading text-gray-800">
            Mata Super Tajam!
          </h3>
          <p className="text-sm text-gray-600">
            Semua kosmetik pesanan berhasil ditemukan sebelum waktu habis!
          </p>
          <div className="bg-pink-50 p-4 rounded-2xl max-w-xs mx-auto border border-pink-200">
            <p className="text-xs font-bold text-amber-600">+180 Koin Diperoleh!</p>
          </div>
          <button onClick={onFinish} className="btn-cute btn-cute-primary text-xs px-6 py-2.5">
            Kembali
          </button>
        </div>
      ) : (
        <div className="space-y-4 py-4">
          <div className="text-5xl">⏰</div>
          <h3 className="text-2xl font-bold font-heading text-gray-800">
            Waktu Habis!
          </h3>
          <p className="text-sm text-gray-600">
            Jangan menyerah! Coba latih kejelian matamu lagi.
          </p>
          <button onClick={onFinish} className="btn-cute btn-cute-primary text-xs px-6 py-2.5">
            Tutup
          </button>
        </div>
      )}
    </div>
  );
};

// ==========================================
// 5. GAME: BEAUTY TILE PUZZLE
// ==========================================
const BeautyPuzzleGame = ({ onFinish }) => {
  const { recordGameResult } = useGame();
  const [level] = useState(PUZZLE_LEVELS[0]);
  const [tiles, setTiles] = useState([]);
  const [moves, setMoves] = useState(0);
  const [isSolved, setIsSolved] = useState(false);

  // Initialize and shuffle 3x3 tiles
  useEffect(() => {
    const solvedOrder = [...level.tiles];
    // Create solvable shuffled state
    let shuffled = [...solvedOrder];
    for (let i = 0; i < 20; i++) {
      const emptyIdx = shuffled.indexOf(null);
      const neighbors = getValidMoves(emptyIdx);
      const randNeighbor = neighbors[Math.floor(Math.random() * neighbors.length)];
      shuffled[emptyIdx] = shuffled[randNeighbor];
      shuffled[randNeighbor] = null;
    }
    setTiles(shuffled);
  }, [level]);

  const getValidMoves = (emptyIdx) => {
    const valid = [];
    const row = Math.floor(emptyIdx / 3);
    const col = emptyIdx % 3;
    if (row > 0) valid.push(emptyIdx - 3); // Up
    if (row < 2) valid.push(emptyIdx + 3); // Down
    if (col > 0) valid.push(emptyIdx - 1); // Left
    if (col < 2) valid.push(emptyIdx + 1); // Right
    return valid;
  };

  const handleTileClick = (idx) => {
    if (isSolved || tiles[idx] === null) return;
    const emptyIdx = tiles.indexOf(null);
    const validMoves = getValidMoves(emptyIdx);

    if (validMoves.includes(idx)) {
      sound.playClick();
      const updated = [...tiles];
      updated[emptyIdx] = updated[idx];
      updated[idx] = null;
      setTiles(updated);
      setMoves(prev => prev + 1);

      // Check win condition
      const isWin = level.tiles.every((t, i) => t === updated[i]);
      if (isWin) {
        sound.playSuccess();
        setIsSolved(true);
        confetti({ particleCount: 90, spread: 70 });
        recordGameResult('puzzle', 100, level.reward);
      }
    }
  };

  return (
    <div className="glass-card max-w-md mx-auto p-6 sm:p-8 space-y-6 text-center bg-white">
      <div className="flex items-center justify-between border-b border-pink-100 pb-3">
        <h2 className="font-heading font-bold text-gray-800 text-lg flex items-center gap-2">
          <span>🧩</span>
          <span>Beauty Tile Puzzle</span>
        </h2>
        <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full">
          Langkah: {moves}
        </span>
      </div>

      <p className="text-xs text-gray-500">
        Geser kotak kosmetik hingga tersusun rapi membentuk pola kecantikan impian!
      </p>

      {/* 3x3 Puzzle Grid */}
      <div className="grid grid-cols-3 gap-2.5 p-3 rounded-3xl bg-pink-50/70 border-2 border-pink-200 max-w-[280px] mx-auto">
        {tiles.map((tile, idx) => (
          <button
            key={idx}
            disabled={tile === null || isSolved}
            onClick={() => handleTileClick(idx)}
            className={`w-20 h-20 rounded-2xl text-3xl flex items-center justify-center font-bold transition-all ${
              tile === null
                ? 'bg-transparent border border-dashed border-pink-200'
                : 'bg-white border-2 border-pink-200 hover:border-pink-400 active:scale-95 shadow-md'
            }`}
          >
            {tile}
          </button>
        ))}
      </div>

      {isSolved && (
        <div className="space-y-3 py-2 animate-in zoom-in">
          <h3 className="text-xl font-bold font-heading text-pink-600">
            🎉 Puzzle Berhasil Terpecahkan!
          </h3>
          <p className="text-xs text-gray-600">
            Luar biasa! Kamu menyelesaikannya dalam {moves} langkah.
          </p>
          <div className="bg-pink-50 p-3 rounded-xl border border-pink-200 font-bold text-amber-600 text-sm">
            +{level.reward} Koin Hadiah Diterima! 🪙
          </div>
        </div>
      )}

      <div className="flex justify-center gap-2">
        <button onClick={onFinish} className="btn-cute btn-cute-primary text-xs px-6 py-2.5">
          Tutup Game
        </button>
      </div>
    </div>
  );
};
