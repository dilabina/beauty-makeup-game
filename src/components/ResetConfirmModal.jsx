import React from 'react';
import { AlertTriangle, RotateCcw, X } from 'lucide-react';
import { sound } from '../utils/audioController';

export const ResetConfirmModal = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-pink-100 text-center relative">
        <button
          onClick={() => {
            sound.playClick();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
        >
          <X size={20} />
        </button>

        <div className="w-16 h-16 rounded-full bg-red-50 text-red-500 mx-auto flex items-center justify-center mb-4">
          <AlertTriangle size={32} />
        </div>

        <h3 className="font-heading font-extrabold text-xl text-gray-800 mb-2">
          Reset Progres Permainan?
        </h3>

        <p className="text-sm text-gray-600 mb-6 leading-relaxed">
          Tindakan ini akan menghapus riwayat tantangan, koleksi hasil riasan yang disimpan, skor mini games, dan mengembalikan koin ke jumlah awal. Apakah kamu yakin?
        </p>

        <div className="flex gap-3 justify-center">
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="px-5 py-2.5 rounded-full border border-gray-300 font-heading font-bold text-gray-600 hover:bg-gray-50 text-sm transition-all"
          >
            Batal
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="px-6 py-2.5 rounded-full bg-red-500 hover:bg-red-600 font-heading font-bold text-white text-sm shadow-lg shadow-red-200 transition-all flex items-center gap-1.5"
          >
            <RotateCcw size={16} />
            <span>Ya, Reset Semua</span>
          </button>
        </div>
      </div>
    </div>
  );
};
