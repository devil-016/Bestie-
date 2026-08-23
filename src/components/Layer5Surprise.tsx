import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { TeddyArt } from './TeddyArt';
import { BestieSettings } from '../types';
import { sound } from '../utils/audio';
import { Gift, Heart, Sparkles, Award, Lock, Unlock, Key, RefreshCw, Trophy } from 'lucide-react';

interface Layer5SurpriseProps {
  onRestart: () => void;
  settings: BestieSettings;
}

export const Layer5Surprise: React.FC<Layer5SurpriseProps> = ({
  onRestart,
  settings,
}) => {
  const [isOpened, setIsOpened] = useState(false);
  const [messageStep, setMessageStep] = useState<number>(0);
  const [showCertificate, setShowCertificate] = useState(false);
  const [showSecretVault, setShowSecretVault] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [vaultUnlocked, setVaultUnlocked] = useState(false);
  const [vaultError, setVaultError] = useState(false);

  // Trigger celebration explosion
  const handleOpenSurprise = () => {
    sound.playPop();
    sound.playMagicSwoosh();
    setIsOpened(true);

    // Confetti Cannon Explosion
    const end = Date.now() + 2.5 * 1000;
    const colors = ['#FF758F', '#FFB703', '#FB8500', '#FF4D6D', '#A2D2FF', '#CDB4DB'];

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();

    // Sequence the emotional messages
    setTimeout(() => {
      setMessageStep(1); // "One last thing…"
      sound.playHeartBeat();
    }, 600);

    setTimeout(() => {
      setMessageStep(2); // "No matter how much we grow up…"
      sound.playChime(1.1);
    }, 2400);

    setTimeout(() => {
      setMessageStep(3); // "You'll always have your annoying teddy bestie. 🧸❤️"
      sound.playHeartBeat();
    }, 4500);

    setTimeout(() => {
      setMessageStep(4); // "THANK YOU FOR BEING MY BEST FRIEND 💗"
      sound.playChime(1.4);
      // second celebratory burst
      confetti({
        particleCount: 80,
        spread: 90,
        origin: { y: 0.6 },
      });
    }, 6800);
  };

  const handleUnlockVault = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanInput = passcodeInput.trim().toLowerCase();
    const cleanPass = (settings.secretPasscode || 'bestie').toLowerCase();

    if (cleanInput === cleanPass || cleanInput === 'bestie' || cleanInput === 'forever' || cleanInput === 'love') {
      sound.playChime(1.5);
      setVaultUnlocked(true);
      setVaultError(false);
    } else {
      sound.playBoing();
      setVaultError(true);
    }
  };

  return (
    <div className="relative min-h-[92vh] flex flex-col items-center justify-between px-4 py-6 max-w-4xl mx-auto text-center">
      {/* Top Header Badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/90 text-pink-700 font-semibold text-xs sm:text-sm border border-pink-200 shadow-sm mb-2"
      >
        <Gift className="w-4 h-4 text-pink-500" />
        <span>Layer 5: The Grand Final Surprise</span>
        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
      </motion.div>

      {/* Main Content Area */}
      <div className="w-full flex flex-col items-center my-auto">
        {!isOpened ? (
          /* Initial State: Giant Teddy sitting beside Huge Present Box */
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            {/* Teddy beside the Gift Box */}
            <div className="flex items-center justify-center gap-2 sm:gap-6 flex-wrap my-2">
              <TeddyArt pose="holding-heart" size="lg" />

              {/* Giant 3D-styled Present Box */}
              <motion.div
                animate={{
                  rotate: [-2, 2, -2],
                  y: [0, -6, 0],
                }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="relative cursor-pointer group"
                onClick={handleOpenSurprise}
              >
                <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl bg-gradient-to-br from-pink-400 via-rose-500 to-pink-600 p-2 shadow-2xl border-4 border-yellow-300 relative flex items-center justify-center">
                  {/* Golden Ribbon Cross */}
                  <div className="absolute inset-y-0 w-8 bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-400 left-1/2 -translate-x-1/2 shadow-inner" />
                  <div className="absolute inset-x-0 h-8 bg-gradient-to-b from-yellow-300 via-amber-200 to-yellow-400 top-1/2 -translate-y-1/2 shadow-inner" />

                  {/* Golden Satin Bow on top */}
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2 text-4xl filter drop-shadow-md">
                    🎀
                  </div>

                  <span className="text-4xl z-10 filter drop-shadow animate-pulse">
                    ✨
                  </span>
                </div>
              </motion.div>
            </div>

            <p className="text-sm font-hand text-pink-700 font-bold mt-2">
              A little box holding all my biggest appreciation for you!
            </p>

            {/* OPEN SURPRISE BUTTON */}
            <motion.button
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleOpenSurprise}
              className="mt-6 px-9 py-4 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 hover:from-pink-600 hover:to-rose-600 text-white font-fredoka font-bold text-lg rounded-full shadow-xl shadow-pink-500/40 border-2 border-white/80 flex items-center gap-3 cursor-pointer"
            >
              <span className="text-2xl animate-bounce">🎀</span>
              <span>OPEN YOUR SURPRISE</span>
              <Sparkles className="w-5 h-5 fill-yellow-300 text-yellow-300 animate-spin" />
            </motion.button>
          </motion.div>
        ) : (
          /* Opened State with Emotional Message Sequences */
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full flex flex-col items-center space-y-4"
          >
            {/* 5 Tiny Mini Teddies Bouncing out */}
            <div className="flex items-center justify-center gap-1 sm:gap-3 flex-wrap">
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  initial={{ y: 80, opacity: 0, scale: 0 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  transition={{
                    type: 'spring',
                    bounce: 0.6,
                    delay: i * 0.12,
                    duration: 0.8,
                  }}
                  className="flex flex-col items-center"
                >
                  <TeddyArt pose="mini" size="sm" />
                  <span className="text-xs">{['🎉', '💖', '⭐', '🎈', '🌸'][i]}</span>
                </motion.div>
              ))}
            </div>

            {/* The Climax Hug Duo Art */}
            {messageStep >= 3 && (
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, type: 'spring' }}
                className="my-1"
              >
                <TeddyArt pose="hug-duo" size="xl" />
              </motion.div>
            )}

            {/* Emotional Staggered Quotes Card */}
            <div className="w-full max-w-xl bg-white/95 rounded-3xl p-6 sm:p-8 border-4 border-pink-200 shadow-2xl card-soft-shadow text-center space-y-3">
              {messageStep >= 1 && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-base sm:text-lg font-hand font-bold text-pink-500"
                >
                  “One last thing…” 💭
                </motion.p>
              )}

              {messageStep >= 2 && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xl sm:text-2xl font-caveat font-bold text-[#5C3D4E] leading-relaxed"
                >
                  “No matter how much we grow up…”
                </motion.p>
              )}

              {messageStep >= 3 && (
                <motion.p
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-2xl sm:text-3xl font-caveat font-bold text-rose-600 leading-snug"
                >
                  “You'll always have your annoying teddy bestie. 🧸❤️”
                </motion.p>
              )}

              {messageStep >= 4 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', bounce: 0.5 }}
                  className="pt-3 border-t-2 border-pink-100 space-y-2"
                >
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-fredoka font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-rose-500 to-purple-600 tracking-tight">
                    THANK YOU FOR BEING MY BEST FRIEND 💗
                  </h2>
                  <p className="text-sm font-hand text-[#85586F] font-bold">
                    — From {settings.senderName || 'Your Bestie'} to {settings.bestieName || 'Bestie'} Forever —
                  </p>
                </motion.div>
              )}
            </div>

            {/* Special Badges / Certificates & Vault */}
            {messageStep >= 4 && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap items-center justify-center gap-3 pt-2"
              >
                {/* Bestie Certificate Button */}
                <button
                  onClick={() => {
                    sound.playChime(1.3);
                    setShowCertificate(true);
                  }}
                  className="px-5 py-2.5 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 font-fredoka font-bold text-xs sm:text-sm flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <Award className="w-4 h-4 text-amber-600" />
                  <span>View Official Bestie Certificate</span>
                  <span>📜</span>
                </button>

                {/* Secret VIP Vault */}
                <button
                  onClick={() => {
                    sound.playChime(1.1);
                    setShowSecretVault(true);
                  }}
                  className="px-5 py-2.5 rounded-full bg-purple-100 hover:bg-purple-200 text-purple-900 border border-purple-300 font-fredoka font-bold text-xs sm:text-sm flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <Lock className="w-4 h-4 text-purple-600" />
                  <span>Secret Bestie Vault</span>
                  <span>🔐</span>
                </button>

                {/* Replay Tour */}
                <button
                  onClick={() => {
                    sound.playPop();
                    onRestart();
                  }}
                  className="px-5 py-2.5 rounded-full bg-pink-100 hover:bg-pink-200 text-pink-800 border border-pink-300 font-fredoka font-bold text-xs sm:text-sm flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4 text-pink-600" />
                  <span>Replay Teddy World</span>
                  <span>🧸</span>
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>

      {/* Certificate Modal */}
      <AnimatePresence>
        {showCertificate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              className="relative w-full max-w-lg bg-[#FFFDF5] border-8 border-amber-300 rounded-3xl p-6 sm:p-8 shadow-2xl text-center text-[#58311E]"
            >
              <div className="flex justify-center mb-2">
                <Trophy className="w-10 h-10 text-amber-500 animate-bounce" />
              </div>
              <p className="text-xs uppercase tracking-widest font-bold text-amber-700">
                Official Lifetime Award
              </p>
              <h3 className="text-2xl sm:text-3xl font-fredoka font-bold text-[#6D2E46] my-1">
                BEST FRIEND OF THE UNIVERSE
              </h3>
              <p className="text-sm font-hand text-[#85586F] mb-4">
                This certificate proudly certifies that
              </p>

              <div className="py-2 px-4 my-2 border-b-2 border-dashed border-amber-400 inline-block font-caveat text-3xl sm:text-4xl font-bold text-rose-600">
                {settings.bestieName || 'My Amazing Bestie'} 🧸💖
              </div>

              <p className="text-xs sm:text-sm font-caveat text-base text-[#6A381F] my-3 leading-relaxed">
                has officially proven to be the most caring, funny, loyal, and irreplaceable human being on Earth.
              </p>

              <div className="mt-6 pt-3 border-t border-amber-200 flex items-center justify-between text-xs font-semibold text-amber-900">
                <div>
                  <p className="text-[10px] text-amber-600">Certified by:</p>
                  <p className="font-caveat text-lg">{settings.senderName || 'Your Teddy Bestie'}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-amber-400 text-white font-bold flex items-center justify-center text-xs shadow-md border-2 border-white">
                  100% REAL
                </div>
              </div>

              <button
                onClick={() => setShowCertificate(false)}
                className="mt-6 w-full py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-fredoka font-bold rounded-xl shadow-md cursor-pointer"
              >
                Close Certificate 📜
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Secret Passcode Vault Modal */}
      <AnimatePresence>
        {showSecretVault && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              className="relative w-full max-w-md bg-purple-950 border-2 border-purple-400/80 rounded-3xl p-6 sm:p-7 shadow-2xl text-center text-purple-100"
            >
              {!vaultUnlocked ? (
                <>
                  <div className="w-12 h-12 rounded-full bg-purple-800 flex items-center justify-center mx-auto mb-3 text-2xl text-purple-200">
                    🔐
                  </div>
                  <h3 className="text-xl sm:text-2xl font-fredoka font-bold text-purple-200 mb-1">
                    Secret Teddy Vault
                  </h3>
                  <p className="text-xs text-purple-300 font-hand text-sm mb-4">
                    Enter the secret password to unlock a hidden message! (Hint: try "bestie" or "forever")
                  </p>

                  <form onSubmit={handleUnlockVault} className="space-y-3">
                    <input
                      type="password"
                      value={passcodeInput}
                      onChange={(e) => {
                        setPasscodeInput(e.target.value);
                        setVaultError(false);
                      }}
                      placeholder="Enter secret word..."
                      className="w-full px-4 py-3 rounded-xl bg-purple-900/80 border border-purple-500 text-white placeholder-purple-400 text-center font-bold text-base focus:outline-none focus:ring-2 focus:ring-purple-300"
                      autoFocus
                    />
                    {vaultError && (
                      <p className="text-xs text-rose-300 font-semibold">
                        Oops! Incorrect password. Try typing "bestie"! 🧸
                      </p>
                    )}

                    <div className="flex gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setShowSecretVault(false)}
                        className="flex-1 py-2.5 rounded-xl bg-purple-900 hover:bg-purple-800 text-purple-300 text-sm font-semibold transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-fredoka font-bold text-sm shadow-md flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Key className="w-4 h-4" /> Unlock Vault
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                /* Unlocked Vault Content */
                <div className="space-y-4">
                  <div className="text-4xl animate-bounce">🔓✨</div>
                  <h3 className="text-2xl font-fredoka font-bold text-yellow-300">
                    Vault Unlocked! 🎉
                  </h3>
                  <div className="bg-purple-900/90 p-4 rounded-2xl border border-purple-500/60 text-left font-caveat text-xl text-purple-100 leading-relaxed">
                    <p className="text-yellow-300 font-bold mb-1">
                      Secret Note for {settings.bestieName || 'Bestie'}:
                    </p>
                    <p>
                      “Even when we don't talk every single day, or when life gets super busy, remember that you are forever locked in my heart. If you ever need me at 4 AM or anytime, I will always pick up. Promise!” 🧸💖
                    </p>
                  </div>
                  <button
                    onClick={() => setShowSecretVault(false)}
                    className="w-full py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-fredoka font-bold rounded-xl shadow-md cursor-pointer"
                  >
                    Close Vault 🔐
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
