import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TeddyArt } from './TeddyArt';
import { Sparkles, Heart, Stars } from 'lucide-react';
import { sound } from '../utils/audio';
import { BestieSettings } from '../types';

interface Layer1WelcomeProps {
  onEnter: () => void;
  settings: BestieSettings;
  onOpenSettings: () => void;
}

export const Layer1Welcome: React.FC<Layer1WelcomeProps> = ({
  onEnter,
  settings,
  onOpenSettings,
}) => {
  const [isOpeningDoor, setIsOpeningDoor] = useState(false);

  const handleEnterClick = () => {
    sound.playHeartBeat();
    sound.playMagicSwoosh();
    setIsOpeningDoor(true);
    setTimeout(() => {
      onEnter();
    }, 1100);
  };

  return (
    <div className="relative min-h-[92vh] flex flex-col items-center justify-center px-4 py-8 text-center overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[500px] sm:h-[500px] bg-gradient-to-tr from-pink-300/40 via-purple-200/40 to-pink-100/30 rounded-full blur-3xl pointer-events-none" />

      {/* Top Cute Pill */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-pink-200 shadow-sm text-pink-600 text-xs sm:text-sm font-semibold mb-5 backdrop-blur-sm"
      >
        <Sparkles className="w-3.5 h-3.5 text-pink-500 animate-spin" />
        <span>Special Digital Teddy Gift</span>
        <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500 animate-pulse" />
      </motion.div>

      {/* Main Cute Animated Teddy */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, type: 'spring', bounce: 0.4 }}
        className="relative my-2 cursor-pointer"
        onClick={() => sound.playBoing()}
        title="Click teddy for a bounce!"
      >
        <TeddyArt pose="holding-heart" size="xl" />

        {/* Floating Sparkle Emojis around Teddy */}
        <motion.div
          animate={{ y: [0, -8, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -top-3 -right-2 text-2xl sm:text-3xl select-none filter drop-shadow"
        >
          ✨
        </motion.div>
        <motion.div
          animate={{ y: [0, 8, 0], rotate: [-10, 10, -10] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: 0.4 }}
          className="absolute -bottom-2 -left-2 text-2xl sm:text-3xl select-none filter drop-shadow"
        >
          🌸
        </motion.div>
      </motion.div>

      {/* Heartfelt Greetings */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="max-w-md mx-auto mt-3 space-y-2 z-10"
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-fredoka font-bold text-[#6D2E46] tracking-tight flex items-center justify-center gap-2 flex-wrap">
          Hey {settings.bestieName || 'Bestie'}… <span className="inline-block animate-wiggle">🧸</span><span className="text-pink-500">💗</span>
        </h1>
        <p className="text-base sm:text-lg text-[#85586F] font-medium font-hand px-2 leading-relaxed">
          “I made a tiny little world just for you…”
        </p>
      </motion.div>

      {/* Animated Action Button: 🧸 TAP TO ENTER */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-7 z-10"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleEnterClick}
          disabled={isOpeningDoor}
          className="group relative px-8 py-4 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 hover:from-pink-600 hover:to-rose-600 text-white font-fredoka font-bold text-base sm:text-lg rounded-full shadow-lg shadow-pink-400/40 border-2 border-white/60 transition-all duration-300 flex items-center gap-3 cursor-pointer"
        >
          <span className="text-2xl group-hover:rotate-12 transition-transform">🧸</span>
          <span className="tracking-wide">TAP TO ENTER</span>
          <span className="text-xl animate-pulse">✨</span>
          {/* Shimmer Effect */}
          <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        </motion.button>
      </motion.div>

      {/* Hint to customize */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-6 text-xs text-pink-700/70"
      >
        <button
          onClick={onOpenSettings}
          className="underline hover:text-pink-800 transition-colors cursor-pointer"
        >
          Personalize Name & Letter details
        </button>
      </motion.div>

      {/* Whimsical Door Open Transition Overlay */}
      <AnimatePresence>
        {isOpeningDoor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center"
          >
            {/* Left Door */}
            <motion.div
              initial={{ x: 0 }}
              animate={{ x: '-100%' }}
              transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
              className="absolute left-0 top-0 bottom-0 w-1/2 bg-gradient-to-r from-pink-300 via-pink-200 to-rose-200 border-r-4 border-pink-400/50 flex items-center justify-end pr-8"
            >
              <span className="text-6xl filter drop-shadow">🧸</span>
            </motion.div>

            {/* Right Door */}
            <motion.div
              initial={{ x: 0 }}
              animate={{ x: '100%' }}
              transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
              className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-pink-300 via-purple-200 to-pink-200 border-l-4 border-pink-400/50 flex items-center justify-start pl-8"
            >
              <span className="text-6xl filter drop-shadow">💗</span>
            </motion.div>

            {/* Center Heart Portal Burst */}
            <motion.div
              initial={{ scale: 0, rotate: 0 }}
              animate={{ scale: 8, rotate: 180 }}
              transition={{ duration: 1 }}
              className="text-7xl filter drop-shadow-xl z-10"
            >
              ✨
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
