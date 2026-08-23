import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppLayer, BestieSettings } from './types';
import { sound } from './utils/audio';
import { BackgroundEffects } from './components/BackgroundEffects';
import { AudioPlayer } from './components/AudioPlayer';
import { Layer1Welcome } from './components/Layer1Welcome';
import { Layer2MemoryGarden } from './components/Layer2MemoryGarden';
import { Layer3TeddyLetter } from './components/Layer3TeddyLetter';
import { Layer4NightSky } from './components/Layer4NightSky';
import { Layer5Surprise } from './components/Layer5Surprise';
import { CustomizerModal } from './components/CustomizerModal';
import { Settings, Sparkles, Heart, Moon, Gift, Flower2, Mail, Home } from 'lucide-react';

export default function App() {
  const [currentLayer, setCurrentLayer] = useState<AppLayer>(1);
  const [maxUnlockedLayer, setMaxUnlockedLayer] = useState<number>(1);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const [settings, setSettings] = useState<BestieSettings>({
    bestieName: 'Bestie',
    senderName: 'Your Teddy Bestie',
    bestieNickname: 'My Favorite Person',
    specialDate: 'Forever',
    secretPasscode: 'bestie',
  });

  const goToLayer = (layer: AppLayer) => {
    sound.playPop();
    setCurrentLayer(layer);
    if (layer > maxUnlockedLayer) {
      setMaxUnlockedLayer(layer);
    }
  };

  const handleNextFromLayer = (nextLayer: AppLayer) => {
    setCurrentLayer(nextLayer);
    if (nextLayer > maxUnlockedLayer) {
      setMaxUnlockedLayer(nextLayer);
    }
  };

  const isNight = currentLayer === 4;

  const layerNames = [
    { id: 1 as AppLayer, label: 'Welcome', icon: Home, emoji: '🧸' },
    { id: 2 as AppLayer, label: 'Garden', icon: Flower2, emoji: '🌸' },
    { id: 3 as AppLayer, label: 'Letter', icon: Mail, emoji: '💌' },
    { id: 4 as AppLayer, label: 'Night Sky', icon: Moon, emoji: '🌙' },
    { id: 5 as AppLayer, label: 'Surprise', icon: Gift, emoji: '🎁' },
  ];

  return (
    <div
      className={`min-h-screen transition-colors duration-1000 relative selection:bg-pink-300 selection:text-pink-900 ${
        isNight
          ? 'bg-gradient-to-b from-[#0B0F2A] via-[#161B40] to-[#251842] text-slate-100'
          : 'bg-gradient-to-b from-[#FFF0F5] via-[#FFE4EC] to-[#FCE7F3] text-[#5C3D4E]'
      }`}
    >
      {/* Background Floating Hearts, Petals, and Cursor Trail */}
      <BackgroundEffects isNight={isNight} />

      {/* Top Floating Action Header: Audio Player + Personalize Button */}
      <header className="relative z-40 max-w-6xl mx-auto px-4 pt-3 flex items-center justify-between">
        {/* Brand / Logo */}
        <div 
          onClick={() => goToLayer(1)}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-full bg-pink-200/80 flex items-center justify-center text-lg shadow-sm group-hover:scale-110 transition-transform">
            🧸
          </div>
          <span className={`font-fredoka font-bold text-sm sm:text-base hidden sm:inline ${
            isNight ? 'text-yellow-200' : 'text-[#6D2E46]'
          }`}>
            Teddy Bestie World 💗
          </span>
        </div>

        {/* Audio Player & Settings */}
        <div className="flex items-center gap-2">
          {/* Settings / Personalize button */}
          <button
            onClick={() => {
              sound.playPop();
              setIsSettingsOpen(true);
            }}
            title="Personalize Name & Messages"
            className={`p-2 rounded-full backdrop-blur-md shadow-sm transition-all active:scale-90 cursor-pointer ${
              isNight
                ? 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 border border-slate-700'
                : 'bg-white/80 text-pink-600 hover:bg-pink-50 border border-pink-200'
            }`}
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Audio Player */}
          <AudioPlayer isNight={isNight} />
        </div>
      </header>

      {/* Main Content Multi-Layer Display with Motion Page Transitions */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {currentLayer === 1 && (
            <motion.div
              key="layer1"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.5 }}
            >
              <Layer1Welcome
                onEnter={() => handleNextFromLayer(2)}
                settings={settings}
                onOpenSettings={() => setIsSettingsOpen(true)}
              />
            </motion.div>
          )}

          {currentLayer === 2 && (
            <motion.div
              key="layer2"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5 }}
            >
              <Layer2MemoryGarden
                onNext={() => handleNextFromLayer(3)}
                settings={settings}
              />
            </motion.div>
          )}

          {currentLayer === 3 && (
            <motion.div
              key="layer3"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
            >
              <Layer3TeddyLetter
                onNext={() => handleNextFromLayer(4)}
                settings={settings}
              />
            </motion.div>
          )}

          {currentLayer === 4 && (
            <motion.div
              key="layer4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.6 }}
            >
              <Layer4NightSky
                onNext={() => handleNextFromLayer(5)}
                settings={settings}
              />
            </motion.div>
          )}

          {currentLayer === 5 && (
            <motion.div
              key="layer5"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.6 }}
            >
              <Layer5Surprise
                onRestart={() => goToLayer(1)}
                settings={settings}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Sticky Teddy Navigation Bar */}
      <footer className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 px-3 py-1.5 rounded-full backdrop-blur-xl bg-white/75 border border-pink-200/80 shadow-lg flex items-center gap-1 sm:gap-2">
        {layerNames.map((l) => {
          const isActive = currentLayer === l.id;
          const isUnlocked = l.id <= maxUnlockedLayer || l.id === 1;

          return (
            <button
              key={l.id}
              onClick={() => goToLayer(l.id)}
              className={`relative px-3 py-1.5 rounded-full text-xs font-fredoka font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md scale-105'
                  : 'text-pink-800 hover:bg-pink-100/70'
              }`}
            >
              <span className="text-sm sm:text-base">{l.emoji}</span>
              <span className="hidden md:inline">{l.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-0 bg-pink-500 rounded-full -z-10 shadow-sm"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </footer>

      {/* Settings Customizer Modal */}
      <CustomizerModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSave={(newSettings) => setSettings(newSettings)}
      />
    </div>
  );
}
