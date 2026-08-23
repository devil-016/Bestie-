import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TeddyArt } from './TeddyArt';
import { MemoryItem, BestieSettings } from '../types';
import { sound } from '../utils/audio';
import { X, Heart, Sparkles, CheckCircle2, ArrowRight, Flower2 } from 'lucide-react';

interface Layer2MemoryGardenProps {
  onNext: () => void;
  settings: BestieSettings;
}

const DEFAULT_MEMORIES: MemoryItem[] = [
  {
    id: 'laugh',
    type: 'laugh',
    title: 'Laugh Teddy',
    tagline: 'For all our stupid jokes 😂',
    emoji: '😂',
    teddyMood: 'laughing',
    quote: 'Remember how we laugh at things nobody else finds even remotely funny?',
    story: 'No one gets our broken sense of humor quite like you do. Just one eye contact across the room and we both burst out laughing like maniacs. The late night laughing fits that made our stomachs hurt are forever my favorites!',
    accentColor: 'from-amber-400 to-orange-400',
    badge: 'bg-amber-100 text-amber-800 border-amber-300',
    cuteQuote: '“Laughter is 100x louder when it is with you.”',
    unlocked: false,
  },
  {
    id: 'secret',
    type: 'secret',
    title: 'Secret Teddy',
    tagline: 'For all the secrets you trusted me with 🤫',
    emoji: '🤫',
    teddyMood: 'secret',
    quote: 'Your secrets are locked in my teddy vault forever with a pinky promise!',
    story: 'From 2 AM life confessions to tea that we promised never to spill to anyone else. Knowing I can tell you my rawest thoughts without fear of judgment is the rarest gift. Pinky promise, always safe with me.',
    accentColor: 'from-purple-400 to-indigo-400',
    badge: 'bg-purple-100 text-purple-800 border-purple-300',
    cuteQuote: '“Pinky promises & vault-locked gossip.”',
    unlocked: false,
  },
  {
    id: 'support',
    type: 'support',
    title: 'Support Teddy',
    tagline: 'For always being there ❤️',
    emoji: '❤️',
    teddyMood: 'comfort',
    quote: 'On days when the world feels heavy, you are my safe warm shelter.',
    story: 'Thank you for never letting me feel alone. Whether it was giving me a reality check, sending me comfort memes, or simply listening when everything fell apart. You are the rock in my chaotic world.',
    accentColor: 'from-rose-400 to-pink-500',
    badge: 'bg-rose-100 text-rose-800 border-rose-300',
    cuteQuote: '“A hug wrapped in words whenever you need it.”',
    unlocked: false,
  },
  {
    id: 'crazy',
    type: 'crazy',
    title: 'Crazy Teddy',
    tagline: 'For our completely random moments 🤣',
    emoji: '🤣',
    teddyMood: 'crazy',
    quote: 'Normal is so boring when we can be weird together!',
    story: '3 AM spontaneous snack cravings, making ugly face selfies, dramatic reenactments, singing completely off-key, and doing the most unhinged things with zero shame. May we stay happily chaotic forever!',
    accentColor: 'from-pink-400 to-fuchsia-500',
    badge: 'bg-pink-100 text-pink-800 border-pink-300',
    cuteQuote: '“Never let your bestie do stupid things alone.”',
    unlocked: false,
  },
];

export const Layer2MemoryGarden: React.FC<Layer2MemoryGardenProps> = ({
  onNext,
  settings,
}) => {
  const [memories, setMemories] = useState<MemoryItem[]>(DEFAULT_MEMORIES);
  const [activeMemory, setActiveMemory] = useState<MemoryItem | null>(null);

  const handleTeddyClick = (mem: MemoryItem) => {
    sound.playBoing();
    setActiveMemory(mem);
    setMemories((prev) =>
      prev.map((m) => (m.id === mem.id ? { ...m, unlocked: true } : m))
    );
  };

  const unlockedCount = memories.filter((m) => m.unlocked).length;

  return (
    <div className="relative min-h-[92vh] flex flex-col justify-between px-4 py-6 max-w-5xl mx-auto">
      {/* Decorative Garden Background elements */}
      {/* Floating Clouds */}
      <motion.div
        animate={{ x: [-20, 20, -20] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-6 left-4 text-4xl opacity-50 select-none pointer-events-none"
      >
        ☁️
      </motion.div>
      <motion.div
        animate={{ x: [20, -20, 20] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-12 right-6 text-4xl opacity-50 select-none pointer-events-none"
      >
        ☁️
      </motion.div>

      {/* Floating Butterflies */}
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
          rotate: [0, 15, -15, 0],
        }}
        transition={{ duration: 9, repeat: Infinity }}
        className="absolute top-28 left-12 text-3xl select-none pointer-events-none z-10"
      >
        🦋
      </motion.div>
      <motion.div
        animate={{
          x: [0, -40, 20, 0],
          y: [0, -25, 15, 0],
          rotate: [0, -15, 15, 0],
        }}
        transition={{ duration: 11, repeat: Infinity, delay: 1 }}
        className="absolute top-36 right-16 text-3xl select-none pointer-events-none z-10"
      >
        🦋
      </motion.div>

      {/* Header */}
      <div className="text-center mt-2 z-10">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-pink-100/90 text-pink-700 font-semibold text-xs sm:text-sm border border-pink-200 shadow-sm"
        >
          <Flower2 className="w-4 h-4 text-pink-500" />
          <span>Layer 2: The Teddy Memory Garden</span>
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
        </motion.div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-fredoka font-bold text-[#6D2E46] mt-3">
          Our Special Memory Garden 🌸
        </h2>
        <p className="text-sm sm:text-base text-[#85586F] font-medium max-w-lg mx-auto mt-1 font-hand">
          Tap each cute teddy to uncover the sweet little moments we share!
        </p>

        {/* Progress Tracker */}
        <div className="flex items-center justify-center gap-2 mt-3 text-xs font-semibold text-pink-600 bg-white/70 backdrop-blur-sm px-3.5 py-1.5 rounded-full inline-flex border border-pink-200/80 shadow-xs">
          <span>Teddies Explored: {unlockedCount} / {memories.length}</span>
          <div className="flex gap-1">
            {memories.map((m) => (
              <span key={m.id} className={m.unlocked ? 'text-pink-500 scale-110 transition-transform' : 'text-slate-300'}>
                🧸
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* The Teddies Garden Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 my-6 z-10">
        {memories.map((mem, index) => {
          return (
            <motion.div
              key={mem.id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              whileHover={{ y: -6, scale: 1.02 }}
              onClick={() => handleTeddyClick(mem)}
              className={`relative cursor-pointer rounded-2xl p-4 sm:p-5 flex flex-col items-center text-center transition-all duration-300 backdrop-blur-md border-2 ${
                mem.unlocked
                  ? 'bg-white/90 border-pink-300/80 shadow-md ring-2 ring-pink-200/50'
                  : 'bg-white/70 border-pink-100 hover:border-pink-300 shadow-sm'
              }`}
            >
              {/* Unlocked Checkmark */}
              {mem.unlocked && (
                <div className="absolute top-3 right-3 bg-emerald-500 text-white rounded-full p-0.5 shadow-sm">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              )}

              {/* Teddy Character Art */}
              <div className="my-1">
                {mem.id === 'laugh' && <TeddyArt pose="laughing" size="md" />}
                {mem.id === 'secret' && <TeddyArt pose="secret" size="md" />}
                {mem.id === 'support' && <TeddyArt pose="support" size="md" />}
                {mem.id === 'crazy' && <TeddyArt pose="crazy" size="md" />}
              </div>

              {/* Title & Tagline */}
              <div className="mt-2 space-y-1">
                <span className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full border ${mem.badge}`}>
                  {mem.emoji} {mem.title}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-[#5C3D4E] leading-snug">
                  {mem.tagline}
                </p>
              </div>

              {/* Interactive prompt button */}
              <div className="mt-3 text-xs font-bold text-pink-600 flex items-center gap-1 group">
                <span>{mem.unlocked ? 'Read Memory Again' : 'Tap to Open 🌸'}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Flowers at bottom garden fence */}
      <div className="flex justify-around items-end text-2xl sm:text-3xl opacity-80 pointer-events-none select-none my-1">
        <span>🌷</span>
        <span>🌸</span>
        <span>🌻</span>
        <span>🌺</span>
        <span>🌼</span>
        <span>🌷</span>
      </div>

      {/* Bottom Navigation Button: Next Layer (Letter) */}
      <div className="text-center mt-2 z-10">
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            sound.playEnvelopeOpen();
            onNext();
          }}
          className="px-7 py-3.5 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 text-white font-fredoka font-bold rounded-full shadow-lg shadow-pink-400/30 flex items-center gap-2 mx-auto cursor-pointer border border-white/50"
        >
          <span>Continue to Teddy's Letter</span>
          <span className="text-xl">💌</span>
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Modal Popup for Selected Memory Card */}
      <AnimatePresence>
        {activeMemory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border-4 border-pink-200 overflow-hidden text-center"
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  sound.playPop();
                  setActiveMemory(null);
                }}
                className="absolute top-4 right-4 p-2 rounded-full bg-pink-100 hover:bg-pink-200 text-pink-700 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Decorative Header banner */}
              <div className="flex justify-center mb-2">
                {activeMemory.id === 'laugh' && <TeddyArt pose="laughing" size="lg" />}
                {activeMemory.id === 'secret' && <TeddyArt pose="secret" size="lg" />}
                {activeMemory.id === 'support' && <TeddyArt pose="support" size="lg" />}
                {activeMemory.id === 'crazy' && <TeddyArt pose="crazy" size="lg" />}
              </div>

              <div className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-pink-100 text-pink-700 mb-2">
                {activeMemory.tagline}
              </div>

              <h3 className="text-xl sm:text-2xl font-fredoka font-bold text-[#6D2E46] mb-2">
                {activeMemory.title} {activeMemory.emoji}
              </h3>

              {/* Memory Story */}
              <p className="text-sm sm:text-base text-[#6C4B5E] leading-relaxed mb-4 px-2">
                {activeMemory.story}
              </p>

              {/* Sweet Quote Card */}
              <div className="bg-pink-50/80 rounded-2xl p-3.5 border border-pink-200/70 text-xs sm:text-sm font-hand font-bold text-pink-800 italic flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 text-pink-500 shrink-0" />
                <span>{activeMemory.cuteQuote}</span>
                <Heart className="w-4 h-4 text-pink-500 fill-pink-400 shrink-0" />
              </div>

              {/* Bottom Close / Next button */}
              <button
                onClick={() => {
                  sound.playChime(1.2);
                  setActiveMemory(null);
                }}
                className="mt-5 w-full py-3 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-fredoka font-bold rounded-xl shadow-md transition-all cursor-pointer"
              >
                Aww, Hug This Memory! 🧸💖
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
