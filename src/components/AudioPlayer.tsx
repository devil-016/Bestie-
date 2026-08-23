import React, { useState } from 'react';
import { Volume2, VolumeX, Music, Sparkles } from 'lucide-react';
import { sound } from '../utils/audio';

interface AudioPlayerProps {
  isNight?: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ isNight = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const toggleMusic = () => {
    const active = sound.toggleBGM();
    setIsPlaying(active);
    if (active) {
      sound.playChime(1.1);
    }
  };

  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    sound.setMuted(nextMute);
    if (nextMute) {
      setIsPlaying(false);
    }
  };

  return (
    <div className="fixed top-4 right-4 z-40 flex items-center gap-2">
      {/* Music Box Lullaby Button */}
      <button
        onClick={toggleMusic}
        title={isPlaying ? "Pause Music Box" : "Play Gentle Music Box"}
        className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 backdrop-blur-md shadow-md active:scale-95 ${
          isPlaying
            ? isNight
              ? 'bg-indigo-600/80 text-yellow-200 ring-2 ring-yellow-300/60 shadow-indigo-500/30'
              : 'bg-pink-500/90 text-white ring-2 ring-pink-300 shadow-pink-400/30'
            : isNight
              ? 'bg-slate-800/80 text-slate-200 hover:bg-slate-700/80 border border-slate-700/60'
              : 'bg-white/85 text-pink-700 hover:bg-pink-50 border border-pink-200/80'
        }`}
      >
        <Music className={`w-3.5 h-3.5 ${isPlaying ? 'animate-spin' : ''}`} />
        <span className="hidden sm:inline">
          {isPlaying ? 'Music Box: Playing' : 'Play Music Box'}
        </span>
        <span className="sm:hidden">
          {isPlaying ? '🎵 Playing' : '🎵 Music'}
        </span>
        {isPlaying && (
          <span className="flex gap-0.5 items-end h-3">
            <span className="w-0.5 h-2 bg-current animate-pulse"></span>
            <span className="w-0.5 h-3 bg-current animate-pulse delay-75"></span>
            <span className="w-0.5 h-1.5 bg-current animate-pulse delay-150"></span>
          </span>
        )}
      </button>

      {/* Mute Toggle */}
      <button
        onClick={toggleMute}
        title={isMuted ? "Unmute All Sounds" : "Mute Sounds"}
        className={`p-2 rounded-full backdrop-blur-md shadow-sm transition-all duration-300 active:scale-90 ${
          isNight
            ? 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700'
            : 'bg-white/85 text-pink-600 hover:bg-pink-50 border border-pink-200/80'
        }`}
      >
        {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
      </button>
    </div>
  );
};
