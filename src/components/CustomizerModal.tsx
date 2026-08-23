import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BestieSettings } from '../types';
import { sound } from '../utils/audio';
import { X, Sparkles, User, Heart, Key, Check } from 'lucide-react';

interface CustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: BestieSettings;
  onSave: (newSettings: BestieSettings) => void;
}

export const CustomizerModal: React.FC<CustomizerModalProps> = ({
  isOpen,
  onClose,
  settings,
  onSave,
}) => {
  const [formData, setFormData] = useState<BestieSettings>(settings);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playChime(1.2);
    onSave(formData);
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border-4 border-pink-200 text-[#5C3D4E]"
          >
            {/* Close Button */}
            <button
              onClick={() => {
                sound.playPop();
                onClose();
              }}
              className="absolute top-4 right-4 p-2 rounded-full bg-pink-100 hover:bg-pink-200 text-pink-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="text-center mb-5">
              <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center mx-auto mb-2 text-2xl">
                🧸
              </div>
              <h3 className="text-xl sm:text-2xl font-fredoka font-bold text-[#6D2E46]">
                Personalize Teddy World
              </h3>
              <p className="text-xs text-[#85586F] font-medium font-hand text-sm">
                Make this gift 100% personalized for your best friend!
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Bestie Name */}
              <div>
                <label className="block text-xs font-bold text-pink-800 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <User className="w-3.5 h-3.5" /> Bestie's Name
                </label>
                <input
                  type="text"
                  value={formData.bestieName}
                  onChange={(e) => setFormData({ ...formData, bestieName: e.target.value })}
                  placeholder="e.g. Bestie, Ananya, Pari, Alex..."
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-200 bg-pink-50/50 text-[#5C3D4E] text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 font-medium"
                />
              </div>

              {/* Sender Name */}
              <div>
                <label className="block text-xs font-bold text-pink-800 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5" /> Your Name / Nickname
                </label>
                <input
                  type="text"
                  value={formData.senderName}
                  onChange={(e) => setFormData({ ...formData, senderName: e.target.value })}
                  placeholder="e.g. Your Teddy Bestie, Yash..."
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-200 bg-pink-50/50 text-[#5C3D4E] text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 font-medium"
                />
              </div>

              {/* Secret Passcode */}
              <div>
                <label className="block text-xs font-bold text-pink-800 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Key className="w-3.5 h-3.5" /> Secret Vault Password
                </label>
                <input
                  type="text"
                  value={formData.secretPasscode}
                  onChange={(e) => setFormData({ ...formData, secretPasscode: e.target.value })}
                  placeholder="e.g. bestie, forever..."
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-200 bg-pink-50/50 text-[#5C3D4E] text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 font-medium"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 rounded-xl bg-pink-100 hover:bg-pink-200 text-pink-800 text-sm font-semibold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-fredoka font-bold text-sm shadow-md flex items-center justify-center gap-1 cursor-pointer"
                >
                  {saved ? (
                    <>
                      <Check className="w-4 h-4" /> Saved! ✨
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" /> Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
