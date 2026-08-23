import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TeddyArt } from './TeddyArt';
import { BestieSettings, WishItem } from '../types';
import { sound } from '../utils/audio';
import { Moon, Sparkles, Star, ArrowRight, Wand2, Send, Check } from 'lucide-react';

interface Layer4NightSkyProps {
  onNext: () => void;
  settings: BestieSettings;
}

export const Layer4NightSky: React.FC<Layer4NightSkyProps> = ({
  onNext,
  settings,
}) => {
  const [constellationActive, setConstellationActive] = useState(false);
  const [shootingStar, setShootingStar] = useState(false);
  const [showWishModal, setShowWishModal] = useState(false);
  const [wishInput, setWishInput] = useState('');
  const [wishes, setWishes] = useState<WishItem[]>([
    {
      id: '1',
      text: 'May we travel together and never run out of goofy memories! ✈️',
      date: 'Forever',
      starColor: '#FDE047',
    },
  ]);
  const [wishSuccess, setWishSuccess] = useState(false);

  // Auto trigger constellation connect after 1.8 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setConstellationActive(true);
      sound.playChime(1.3);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const triggerShootingStar = () => {
    sound.playMagicSwoosh();
    setShootingStar(true);
    setTimeout(() => {
      setShootingStar(false);
    }, 1600);
  };

  const handleMakeWish = () => {
    triggerShootingStar();
    setShowWishModal(true);
  };

  const submitWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishInput.trim()) return;
    sound.playChime(1.5);
    const newWish: WishItem = {
      id: Date.now().toString(),
      text: wishInput.trim(),
      date: 'Just now',
      starColor: '#F472B6',
    };
    setWishes((prev) => [newWish, ...prev]);
    setWishInput('');
    setWishSuccess(true);
    setTimeout(() => {
      setWishSuccess(false);
      setShowWishModal(false);
    }, 1200);
  };

  return (
    <div className="relative min-h-[92vh] flex flex-col items-center justify-between px-4 py-6 max-w-5xl mx-auto text-center text-slate-100 overflow-hidden">
      {/* Background Star Twinkles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 45 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              top: `${(i * 19) % 95}%`,
              left: `${(i * 23) % 98}%`,
              width: `${(i % 3) + 2}px`,
              height: `${(i % 3) + 2}px`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.8, 1.3, 0.8],
            }}
            transition={{
              duration: (i % 4) + 2,
              repeat: Infinity,
              delay: (i % 5) * 0.4,
            }}
          />
        ))}
      </div>

      {/* Shooting Star Animation Overlay */}
      <AnimatePresence>
        {shootingStar && (
          <motion.div
            initial={{ x: '-10vw', y: '10vh', opacity: 1, scale: 0.8 }}
            animate={{ x: '110vw', y: '60vh', opacity: 0, scale: 1.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            className="fixed z-50 pointer-events-none flex items-center"
          >
            <div className="w-48 h-1 bg-gradient-to-r from-transparent via-yellow-200 to-white rounded-full shadow-[0_0_20px_#fff]" />
            <span className="text-2xl -ml-2 filter drop-shadow-[0_0_15px_#FDE047]">⭐</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Header Badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-indigo-950/80 text-yellow-300 font-semibold text-xs sm:text-sm border border-indigo-700/60 shadow-lg backdrop-blur-md z-10"
      >
        <Moon className="w-4 h-4 text-yellow-400 fill-yellow-400" />
        <span>Layer 4: Teddy Night Sky</span>
        <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
      </motion.div>

      {/* Centerpiece: Sleeping Teddy on Glowing Moon */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, type: 'spring' }}
        className="relative my-2 z-10 cursor-pointer"
        onClick={triggerShootingStar}
        title="Tap the moon to summon a shooting star!"
      >
        <TeddyArt pose="sleeping-moon" size="giant" />
      </motion.div>

      {/* Poetic Night Sky Quote */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="max-w-xl mx-auto space-y-2 z-10"
      >
        <p className="text-2xl sm:text-3xl md:text-4xl font-fredoka font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-pink-200 to-yellow-100">
          “If friendship had a sky… you'd be my brightest star.” ⭐
        </p>
      </motion.div>

      {/* Constellation: "BESTIE ❤️" */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        className="my-4 p-4 sm:p-5 rounded-3xl bg-indigo-950/60 border border-indigo-500/30 backdrop-blur-md shadow-2xl max-w-lg w-full z-10"
      >
        <div className="flex items-center justify-center gap-2 mb-2 text-xs font-bold text-yellow-300">
          <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
          <span>Star Constellation for {settings.bestieName || 'Bestie'}</span>
          <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
        </div>

        {/* Constellation Connected Stars Display */}
        <div className="relative py-3 flex items-center justify-center gap-2 sm:gap-4 flex-wrap">
          {['B', 'E', 'S', 'T', 'I', 'E', '❤️'].map((letter, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0, opacity: 0 }}
              animate={
                constellationActive
                  ? { scale: [1, 1.2, 1], opacity: 1 }
                  : { scale: 0, opacity: 0 }
              }
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative flex flex-col items-center"
            >
              {/* Star Node */}
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-yellow-300 to-amber-500 flex items-center justify-center text-slate-950 font-fredoka font-bold text-sm sm:text-base shadow-[0_0_15px_rgba(253,224,71,0.7)] border-2 border-white/80">
                {letter}
              </div>
              {/* Glowing sparkle under star */}
              <span className="text-[10px] text-yellow-200 mt-1">✨</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Interactive Feature: ✨ Make a Wish Button */}
      <div className="flex flex-wrap items-center justify-center gap-3 z-10 mt-1">
        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          onClick={handleMakeWish}
          className="px-6 py-3 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-500 hover:to-yellow-500 text-slate-950 font-fredoka font-bold rounded-full shadow-[0_0_20px_rgba(251,191,36,0.4)] flex items-center gap-2 cursor-pointer border border-yellow-200"
        >
          <Wand2 className="w-4 h-4 text-slate-900" />
          <span>✨ Make a Wish</span>
          <span className="text-base">🌠</span>
        </motion.button>

        {/* Proceed to Grand Surprise Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            sound.playChime(1.4);
            onNext();
          }}
          className="px-6 py-3 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-fredoka font-bold rounded-full shadow-lg shadow-pink-500/30 flex items-center gap-2 cursor-pointer border border-white/40"
        >
          <span>The Final Surprise</span>
          <span className="text-lg">🎁</span>
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Make a Wish Modal */}
      <AnimatePresence>
        {showWishModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              className="relative w-full max-w-md bg-indigo-950/90 border-2 border-yellow-400/60 rounded-3xl p-6 shadow-2xl text-center text-slate-100"
            >
              <div className="text-4xl mb-2">🌠</div>
              <h3 className="text-2xl font-fredoka font-bold text-yellow-300 mb-1">
                Make a Wish Upon the Stars ✨
              </h3>
              <p className="text-xs text-indigo-200 mb-4 font-hand text-sm">
                A shooting star just crossed! Type your wish for our friendship:
              </p>

              <form onSubmit={submitWish} className="space-y-4">
                <input
                  type="text"
                  value={wishInput}
                  onChange={(e) => setWishInput(e.target.value)}
                  placeholder="e.g. Always stay by my side, go on trips together..."
                  className="w-full px-4 py-3 rounded-2xl bg-indigo-900/80 border border-indigo-500 text-white placeholder-indigo-400 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 font-medium"
                  autoFocus
                />

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowWishModal(false)}
                    className="flex-1 py-2.5 rounded-xl bg-indigo-900 hover:bg-indigo-800 text-indigo-300 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-slate-950 font-fredoka font-bold text-sm shadow-md flex items-center justify-center gap-1 cursor-pointer"
                  >
                    {wishSuccess ? (
                      <>
                        <Check className="w-4 h-4" /> Wish Sent! ⭐
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" /> Send to Stars 🌟
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Wish History in Jar */}
              {wishes.length > 0 && (
                <div className="mt-4 pt-3 border-t border-indigo-800 text-left">
                  <p className="text-xs font-semibold text-yellow-200 mb-1.5 flex items-center gap-1">
                    <span>🌟 Stars in our Wish Jar:</span>
                  </p>
                  <div className="space-y-1.5 max-h-28 overflow-y-auto pr-1">
                    {wishes.map((w) => (
                      <div key={w.id} className="text-xs bg-indigo-900/60 p-2 rounded-lg border border-indigo-700/50 flex items-start gap-1.5">
                        <span className="text-yellow-400 text-sm">⭐</span>
                        <span className="text-indigo-100">{w.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
