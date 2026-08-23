import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TeddyArt } from './TeddyArt';
import { BestieSettings } from '../types';
import { sound } from '../utils/audio';
import { Mail, Heart, Sparkles, ArrowRight, Stamp, Check } from 'lucide-react';

interface Layer3TeddyLetterProps {
  onNext: () => void;
  settings: BestieSettings;
}

export const Layer3TeddyLetter: React.FC<Layer3TeddyLetterProps> = ({
  onNext,
  settings,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [stamps, setStamps] = useState<string[]>(['🧸', '💖']);
  const [selectedSticker, setSelectedSticker] = useState<string | null>(null);

  const handleOpenEnvelope = () => {
    if (!isOpen) {
      sound.playEnvelopeOpen();
      setIsOpen(true);
    }
  };

  const addSticker = (sticker: string) => {
    sound.playPop();
    setStamps((prev) => [...prev, sticker]);
    setSelectedSticker(sticker);
    setTimeout(() => setSelectedSticker(null), 1000);
  };

  return (
    <div className="relative min-h-[92vh] flex flex-col items-center justify-center px-4 py-8 max-w-4xl mx-auto text-center">
      {/* Top Header Badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-pink-100/90 text-pink-700 font-semibold text-xs sm:text-sm border border-pink-200 shadow-sm mb-4"
      >
        <Mail className="w-4 h-4 text-pink-500" />
        <span>Layer 3: The Teddy Letter</span>
        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
      </motion.div>

      {/* Main Container */}
      <div className="w-full flex flex-col items-center">
        {/* If envelope not opened yet: Giant Teddy holding sealed envelope */}
        {!isOpen ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            {/* Teddy Holding Letter */}
            <div className="relative cursor-pointer" onClick={handleOpenEnvelope}>
              <TeddyArt pose="holding-heart" size="xl" />
            </div>

            {/* The Sealed Envelope Card */}
            <motion.div
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleOpenEnvelope}
              className="mt-4 cursor-pointer relative group bg-gradient-to-br from-amber-50 via-rose-50 to-pink-100 rounded-3xl p-6 sm:p-8 border-4 border-pink-200/90 shadow-2xl max-w-md w-full text-center transform transition-all duration-300"
            >
              {/* Wax Seal Stamp */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-rose-600 border-2 border-rose-400 shadow-md flex items-center justify-center text-white text-xl font-bold">
                🧸
              </div>

              {/* Decorative Envelope Flap Lines */}
              <div className="mt-2 space-y-2">
                <p className="text-xl sm:text-2xl font-fredoka font-bold text-[#6D2E46] flex items-center justify-center gap-2">
                  <span>Open when you're ready…</span>
                  <span className="inline-block animate-bounce">💌</span>
                </p>
                <p className="text-sm font-hand text-pink-700 font-semibold">
                  A sealed handwritten letter for {settings.bestieName || 'my favorite bestie'}
                </p>
              </div>

              {/* Click to open badge */}
              <div className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-pink-500 hover:bg-pink-600 text-white font-fredoka font-bold text-sm shadow-md transition-colors">
                <span>Tap To Unseal Letter</span>
                <Heart className="w-4 h-4 fill-white animate-pulse" />
              </div>
            </motion.div>
          </motion.div>
        ) : (
          /* Opened Letter View */
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.7, type: 'spring', bounce: 0.3 }}
            className="w-full max-w-xl flex flex-col items-center"
          >
            {/* Blushing Teddy Art at Top */}
            <div className="mb-2">
              <TeddyArt pose="blushing" size="lg" />
              <p className="text-xs font-hand text-pink-600 font-bold -mt-2">
                *Teddy is blushing shyly while you read this* 🥹💗
              </p>
            </div>

            {/* Handwritten Paper Letter Card */}
            <div className="relative w-full bg-[#FFFDF9] rounded-3xl p-6 sm:p-9 shadow-2xl border-2 border-[#E7D6C4] text-left card-soft-shadow">
              {/* Paper Texture Lines */}
              <div className="absolute top-4 right-4 flex items-center gap-1.5 opacity-90">
                {stamps.slice(-5).map((st, i) => (
                  <span key={i} className="text-xl sm:text-2xl filter drop-shadow-xs">
                    {st}
                  </span>
                ))}
              </div>

              {/* Vintage Stamp in Corner */}
              <div className="w-12 h-14 border-2 border-dashed border-rose-300 rounded-sm bg-rose-50/80 flex flex-col items-center justify-center text-xs text-rose-500 font-bold mb-4">
                <span>🧸</span>
                <span className="text-[9px]">BESTIE</span>
              </div>

              {/* Salutation */}
              <h3 className="text-2xl sm:text-3xl font-caveat font-bold text-[#542838] mb-4">
                Dear {settings.bestieName || 'Bestie'},
              </h3>

              {/* The Letter Body Text */}
              <div className="space-y-4 text-lg sm:text-xl font-caveat text-[#4A2835] leading-relaxed tracking-wide">
                <p>
                  Life gave me many people, but somehow it gave me you. ✨
                </p>
                <p>
                  Thank you for being the person I can laugh with, annoy, trust and be completely myself around.
                </p>
                <p className="font-bold text-[#831843]">
                  You're not just my best friend… you're one of my favourite parts of life. 🧸💗
                </p>
              </div>

              {/* Letter Sign-off */}
              <div className="mt-6 pt-4 border-t border-pink-200/60 flex items-center justify-between">
                <div>
                  <p className="text-base font-hand text-[#78350F]">Forever & always,</p>
                  <p className="text-2xl font-caveat font-bold text-pink-700">
                    {settings.senderName || 'Your Teddy Bestie'} 🧸
                  </p>
                </div>
                <div className="text-3xl animate-pulse select-none">
                  💌
                </div>
              </div>

              {/* Add Sticker mini-tray */}
              <div className="mt-5 pt-3 border-t border-dashed border-pink-200 flex items-center justify-between flex-wrap gap-2 text-xs">
                <span className="font-hand font-semibold text-pink-700 flex items-center gap-1">
                  <Stamp className="w-3.5 h-3.5" /> Stick cute stamps:
                </span>
                <div className="flex gap-1.5">
                  {['🧸', '💖', '✨', '🌸', '🥺', '🍫'].map((em) => (
                    <button
                      key={em}
                      onClick={() => addSticker(em)}
                      className="p-1 sm:px-2 rounded-lg bg-pink-100 hover:bg-pink-200 transition-colors text-base cursor-pointer active:scale-90"
                      title="Add sticker to letter"
                    >
                      {em}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Next Layer Button (Night Sky) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-6"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  sound.playMagicSwoosh();
                  onNext();
                }}
                className="px-8 py-3.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-700 hover:to-pink-700 text-white font-fredoka font-bold rounded-full shadow-lg shadow-indigo-500/30 flex items-center gap-2.5 cursor-pointer border border-white/40"
              >
                <span>Fly into the Teddy Night Sky</span>
                <span className="text-xl">🌙</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
