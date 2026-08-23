import React from 'react';
import { motion } from 'motion/react';

export type TeddyPose = 
  | 'holding-heart' 
  | 'laughing' 
  | 'secret' 
  | 'support' 
  | 'crazy' 
  | 'sleeping-moon' 
  | 'blushing' 
  | 'hug-duo'
  | 'holding-letter'
  | 'celebrating'
  | 'mini';

interface TeddyArtProps {
  pose: TeddyPose;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'giant';
  isAnimated?: boolean;
  onClick?: () => void;
}

export const TeddyArt: React.FC<TeddyArtProps> = ({
  pose,
  className = '',
  size = 'md',
  isAnimated = true,
  onClick,
}) => {
  const sizeMap = {
    sm: 'w-20 h-20 sm:w-24 sm:h-24',
    md: 'w-32 h-32 sm:w-40 sm:h-40',
    lg: 'w-48 h-48 sm:w-56 sm:h-56',
    xl: 'w-64 h-64 sm:w-72 sm:h-72',
    giant: 'w-80 h-80 sm:w-96 sm:h-96 max-w-full',
  };

  // Base Teddy Colors
  const furColor = '#D4A373';
  const furDark = '#BC8A5F';
  const furLight = '#FAEDCD';
  const snoutColor = '#FEFAE0';
  const innerEarColor = '#F4A261';
  const blushPink = '#FF8FA3';

  return (
    <div 
      className={`relative inline-flex items-center justify-center select-none ${sizeMap[size]} ${className}`}
      onClick={onClick}
    >
      {/* 1. HOLDING HEART (Layer 1 Welcome & Default) */}
      {pose === 'holding-heart' && (
        <motion.div
          animate={isAnimated ? { y: [0, -6, 0] } : undefined}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full relative"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-md">
            {/* Soft Shadow */}
            <ellipse cx="100" cy="188" rx="55" ry="9" fill="#FAD2E1" opacity="0.6" />

            {/* Left Ear */}
            <circle cx="58" cy="58" r="24" fill={furColor} />
            <circle cx="58" cy="58" r="14" fill={innerEarColor} opacity="0.8" />
            <circle cx="58" cy="58" r="10" fill="#FFCCD5" opacity="0.6" />

            {/* Right Ear */}
            <circle cx="142" cy="58" r="24" fill={furColor} />
            <circle cx="142" cy="58" r="14" fill={innerEarColor} opacity="0.8" />
            <circle cx="142" cy="58" r="10" fill="#FFCCD5" opacity="0.6" />

            {/* Body */}
            <ellipse cx="100" cy="138" rx="52" ry="46" fill={furColor} />
            <ellipse cx="100" cy="142" rx="34" ry="28" fill={snoutColor} opacity="0.75" />

            {/* Feet */}
            <circle cx="65" cy="172" r="20" fill={furColor} />
            <circle cx="65" cy="172" r="11" fill={innerEarColor} opacity="0.6" />
            <circle cx="58" cy="164" r="3.5" fill="#FFF" opacity="0.8" />
            <circle cx="65" cy="162" r="3.5" fill="#FFF" opacity="0.8" />
            <circle cx="72" cy="164" r="3.5" fill="#FFF" opacity="0.8" />

            <circle cx="135" cy="172" r="20" fill={furColor} />
            <circle cx="135" cy="172" r="11" fill={innerEarColor} opacity="0.6" />
            <circle cx="128" cy="164" r="3.5" fill="#FFF" opacity="0.8" />
            <circle cx="135" cy="162" r="3.5" fill="#FFF" opacity="0.8" />
            <circle cx="142" cy="164" r="3.5" fill="#FFF" opacity="0.8" />

            {/* Head */}
            <ellipse cx="100" cy="88" rx="54" ry="48" fill={furColor} />
            {/* Top fur fluff */}
            <path d="M 92 42 Q 100 36 108 42" stroke={furDark} strokeWidth="3" fill="none" strokeLinecap="round" />

            {/* Cheeks Blush */}
            <ellipse cx="68" cy="98" rx="11" ry="7" fill={blushPink} opacity="0.6" />
            <ellipse cx="132" cy="98" rx="11" ry="7" fill={blushPink} opacity="0.6" />

            {/* Snout */}
            <ellipse cx="100" cy="98" rx="26" ry="20" fill={snoutColor} />
            <path d="M 93 92 Q 100 87 107 92 Q 100 102 93 92 Z" fill="#58311E" />
            <path d="M 100 97 L 100 106 M 94 104 Q 100 111 106 104" stroke="#58311E" strokeWidth="2.5" strokeLinecap="round" fill="none" />

            {/* Cute Eyes with Sparkles */}
            <circle cx="76" cy="82" r="6" fill="#3D2619" />
            <circle cx="74" cy="80" r="2.5" fill="#FFFFFF" />
            <circle cx="78" cy="84" r="1" fill="#FFFFFF" />

            <circle cx="124" cy="82" r="6" fill="#3D2619" />
            <circle cx="122" cy="80" r="2.5" fill="#FFFFFF" />
            <circle cx="126" cy="84" r="1" fill="#FFFFFF" />

            {/* Arms Holding Heart */}
            <ellipse cx="64" cy="132" rx="16" ry="14" fill={furColor} transform="rotate(20 64 132)" />
            <ellipse cx="136" cy="132" rx="16" ry="14" fill={furColor} transform="rotate(-20 136 132)" />
          </svg>

          {/* Animated Glowing Pulsing Heart in paws */}
          <motion.div
            animate={{ scale: [1, 1.18, 1], rotate: [-2, 2, -2] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[56%] left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          >
            <div className="relative">
              <svg viewBox="0 0 100 100" className="w-14 h-14 sm:w-16 sm:h-16 filter drop-shadow-md">
                <defs>
                  <radialGradient id="heartGrad" cx="40%" cy="40%" r="60%">
                    <stop offset="0%" stopColor="#FF758F" />
                    <stop offset="60%" stopColor="#FF4D6D" />
                    <stop offset="100%" stopColor="#C9184A" />
                  </radialGradient>
                </defs>
                <path
                  d="M 50 85 C 15 55 5 35 20 18 C 35 2 48 15 50 25 C 52 15 65 2 80 18 C 95 35 85 55 50 85 Z"
                  fill="url(#heartGrad)"
                />
                {/* Heart highlight shine */}
                <ellipse cx="32" cy="24" rx="8" ry="4" fill="#FFFFFF" opacity="0.6" transform="rotate(-30 32 24)" />
              </svg>
              {/* Sparkle on Heart */}
              <span className="absolute -top-1 -right-1 text-xs animate-ping">✨</span>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* 2. LAUGHING TEDDY (😂 Stupid Jokes) */}
      {pose === 'laughing' && (
        <motion.div
          animate={isAnimated ? { y: [0, -8, 0], rotate: [-3, 3, -3] } : undefined}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full relative"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-md">
            <ellipse cx="100" cy="188" rx="55" ry="9" fill="#FAD2E1" opacity="0.6" />
            <circle cx="56" cy="56" r="24" fill={furColor} />
            <circle cx="56" cy="56" r="14" fill="#FFCCD5" />
            <circle cx="144" cy="56" r="24" fill={furColor} />
            <circle cx="144" cy="56" r="14" fill="#FFCCD5" />

            <ellipse cx="100" cy="138" rx="50" ry="44" fill={furColor} />
            <ellipse cx="100" cy="142" rx="30" ry="24" fill={snoutColor} />

            {/* Belly laughing paws clutching belly */}
            <circle cx="60" cy="140" r="15" fill={furColor} />
            <circle cx="140" cy="140" r="15" fill={furColor} />

            {/* Head */}
            <ellipse cx="100" cy="88" rx="54" ry="48" fill={furColor} />

            {/* Laughing curved eyes */}
            <path d="M 68 84 Q 76 74 84 84" stroke="#3D2619" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M 116 84 Q 124 74 132 84" stroke="#3D2619" strokeWidth="4" strokeLinecap="round" fill="none" />

            {/* Big Joy Tears */}
            <path d="M 62 88 Q 56 94 62 100 Q 68 94 62 88" fill="#60A5FA" opacity="0.9" />
            <path d="M 138 88 Q 144 94 138 100 Q 132 94 138 88" fill="#60A5FA" opacity="0.9" />

            {/* Cheeks */}
            <ellipse cx="66" cy="98" rx="12" ry="8" fill="#FF758F" opacity="0.75" />
            <ellipse cx="134" cy="98" rx="12" ry="8" fill="#FF758F" opacity="0.75" />

            {/* Open Laughing Mouth with Tongue */}
            <ellipse cx="100" cy="98" rx="24" ry="18" fill={snoutColor} />
            <path d="M 94 92 Q 100 88 106 92 Q 100 98 94 92 Z" fill="#58311E" />
            <path d="M 88 102 Q 100 120 112 102 Z" fill="#881337" />
            <path d="M 92 108 Q 100 118 108 108 Z" fill="#FB7185" />
          </svg>
        </motion.div>
      )}

      {/* 3. SECRET TEDDY (🤫 Trusted Secrets) */}
      {pose === 'secret' && (
        <motion.div
          animate={isAnimated ? { y: [0, -5, 0], rotate: [1, -1, 1] } : undefined}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full relative"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-md">
            <ellipse cx="100" cy="188" rx="55" ry="9" fill="#E2D9F3" opacity="0.6" />
            <circle cx="56" cy="56" r="24" fill={furColor} />
            <circle cx="56" cy="56" r="14" fill="#E8D5F7" />
            <circle cx="144" cy="56" r="24" fill={furColor} />
            <circle cx="144" cy="56" r="14" fill="#E8D5F7" />

            <ellipse cx="100" cy="138" rx="50" ry="44" fill={furColor} />
            <ellipse cx="100" cy="142" rx="30" ry="24" fill={snoutColor} />

            {/* Golden Key Necklace */}
            <path d="M 80 125 Q 100 145 120 125" stroke="#F59E0B" strokeWidth="2.5" fill="none" strokeDasharray="3,3" />
            <circle cx="100" cy="144" r="5" fill="#F59E0B" />
            <rect x="98.5" y="148" width="3" height="8" fill="#F59E0B" />
            <rect x="100" y="152" width="4" height="2" fill="#F59E0B" />

            {/* Head */}
            <ellipse cx="100" cy="88" rx="54" ry="48" fill={furColor} />
            <ellipse cx="68" cy="98" rx="10" ry="6" fill="#F472B6" opacity="0.5" />
            <ellipse cx="132" cy="98" rx="10" ry="6" fill="#F472B6" opacity="0.5" />

            {/* Sneaky Eyes looking sideways */}
            <circle cx="76" cy="82" r="6" fill="#3D2619" />
            <circle cx="78" cy="80" r="2.5" fill="#FFFFFF" />
            <circle cx="124" cy="82" r="6" fill="#3D2619" />
            <circle cx="126" cy="80" r="2.5" fill="#FFFFFF" />

            {/* Snout */}
            <ellipse cx="100" cy="98" rx="22" ry="18" fill={snoutColor} />
            <circle cx="100" cy="92" r="5" fill="#58311E" />
            
            {/* Shushing finger paw raised to mouth */}
            <ellipse cx="100" cy="104" rx="9" ry="16" fill={furColor} transform="rotate(-15 100 104)" stroke="#BC8A5F" strokeWidth="1.5" />
            <circle cx="100" cy="96" r="4.5" fill={furLight} />
          </svg>
        </motion.div>
      )}

      {/* 4. SUPPORT TEDDY (❤️ Always Being There) */}
      {pose === 'support' && (
        <motion.div
          animate={isAnimated ? { scale: [1, 1.04, 1] } : undefined}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full relative"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-md">
            <ellipse cx="100" cy="188" rx="55" ry="9" fill="#FCE7F3" opacity="0.6" />
            <circle cx="56" cy="56" r="24" fill={furColor} />
            <circle cx="56" cy="56" r="14" fill="#FECDD3" />
            <circle cx="144" cy="56" r="24" fill={furColor} />
            <circle cx="144" cy="56" r="14" fill="#FECDD3" />

            {/* Cozy Warm Scarf / Blanket */}
            <ellipse cx="100" cy="138" rx="50" ry="44" fill={furColor} />
            
            {/* Head */}
            <ellipse cx="100" cy="88" rx="54" ry="48" fill={furColor} />
            <ellipse cx="66" cy="96" rx="12" ry="8" fill="#FB7185" opacity="0.6" />
            <ellipse cx="134" cy="96" rx="12" ry="8" fill="#FB7185" opacity="0.6" />

            {/* Soft Warm Gentle Eyes */}
            <path d="M 70 82 Q 76 76 82 82" stroke="#3D2619" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <path d="M 118 82 Q 124 76 130 82" stroke="#3D2619" strokeWidth="3.5" strokeLinecap="round" fill="none" />

            {/* Snout & Sweet Smile */}
            <ellipse cx="100" cy="98" rx="24" ry="18" fill={snoutColor} />
            <circle cx="100" cy="92" r="5" fill="#58311E" />
            <path d="M 94 102 Q 100 108 106 102" stroke="#58311E" strokeWidth="2.5" strokeLinecap="round" fill="none" />

            {/* Cozy Pink Scarf */}
            <path d="M 62 114 Q 100 130 138 114 Q 100 142 62 114 Z" fill="#F43F5E" />
            <path d="M 120 124 L 126 156 L 110 156 L 112 126 Z" fill="#F43F5E" />
            <line x1="110" y1="156" x2="126" y2="156" stroke="#FFF" strokeWidth="2" strokeDasharray="3,3" />

            {/* Holding steaming warm cocoa mug */}
            <rect x="85" y="132" width="30" height="24" rx="4" fill="#FBBF24" />
            <path d="M 115 138 Q 123 144 115 150" stroke="#FBBF24" strokeWidth="3.5" fill="none" />
            <circle cx="100" cy="144" r="4" fill="#EF4444" />
            {/* Heart Steam */}
            <path d="M 98 126 Q 95 120 100 116 Q 105 120 102 126" stroke="#FB7185" strokeWidth="2" fill="none" />
          </svg>
        </motion.div>
      )}

      {/* 5. CRAZY TEDDY (🤣 Random Moments) */}
      {pose === 'crazy' && (
        <motion.div
          animate={isAnimated ? { rotate: [-8, 8, -8], y: [0, -10, 0] } : undefined}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full relative"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-md">
            <ellipse cx="100" cy="188" rx="55" ry="9" fill="#FEF08A" opacity="0.5" />
            
            {/* Crooked Party Hat */}
            <path d="M 100 18 L 122 62 L 78 62 Z" fill="#EC4899" />
            <circle cx="100" cy="16" r="6" fill="#FACC15" />
            <line x1="84" y1="50" x2="116" y2="50" stroke="#FACC15" strokeWidth="3" />
            <line x1="89" y1="36" x2="111" y2="36" stroke="#38BDF8" strokeWidth="3" />

            <circle cx="56" cy="56" r="24" fill={furColor} />
            <circle cx="56" cy="56" r="14" fill="#FDE047" />
            <circle cx="144" cy="56" r="24" fill={furColor} />
            <circle cx="144" cy="56" r="14" fill="#FDE047" />

            <ellipse cx="100" cy="138" rx="50" ry="44" fill={furColor} />
            
            {/* Head */}
            <ellipse cx="100" cy="88" rx="54" ry="48" fill={furColor} />

            {/* Silly Winking Eyes */}
            {/* Left Eye: Big Open Googly */}
            <circle cx="74" cy="82" r="9" fill="#FFFFFF" stroke="#3D2619" strokeWidth="2.5" />
            <circle cx="75" cy="82" r="4.5" fill="#3D2619" />
            <circle cx="77" cy="80" r="2" fill="#FFFFFF" />

            {/* Right Eye: Star Wink */}
            <path d="M 118 82 L 132 82 M 125 75 L 125 89" stroke="#3D2619" strokeWidth="4" strokeLinecap="round" />

            {/* Snout with Tongue Sticking Out */}
            <ellipse cx="100" cy="98" rx="24" ry="18" fill={snoutColor} />
            <circle cx="100" cy="92" r="5" fill="#58311E" />
            
            <path d="M 92 102 Q 100 108 108 102" stroke="#58311E" strokeWidth="2.5" fill="none" />
            <path d="M 96 104 Q 96 118 102 118 Q 108 118 108 104 Z" fill="#F43F5E" />
            <line x1="102" y1="105" x2="102" y2="114" stroke="#BE123C" strokeWidth="1.5" />

            {/* Paws throwing confetti */}
            <circle cx="48" cy="120" r="14" fill={furColor} />
            <circle cx="152" cy="120" r="14" fill={furColor} />
          </svg>
        </motion.div>
      )}

      {/* 6. SLEEPING TEDDY ON MOON (🌙 Layer 4 Night Sky) */}
      {pose === 'sleeping-moon' && (
        <motion.div
          animate={isAnimated ? { y: [0, -10, 0], rotate: [-2, 2, -2] } : undefined}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full relative"
        >
          <svg viewBox="0 0 240 220" className="w-full h-full filter drop-shadow-[0_0_20px_rgba(253,224,71,0.45)]">
            <defs>
              <linearGradient id="moonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="60%" stopColor="#FDE047" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
            </defs>

            {/* Glowing Golden Crescent Moon */}
            <path
              d="M 175 30 C 95 30 50 90 60 170 C 65 195 80 215 95 220 C 60 190 60 115 140 75 C 165 62 195 62 215 70 C 205 45 190 30 175 30 Z"
              fill="url(#moonGrad)"
            />

            {/* Small Hanging Star from Moon */}
            <line x1="175" y1="30" x2="175" y2="60" stroke="#FDE047" strokeWidth="1.5" strokeDasharray="2,2" />
            <polygon points="175,56 177,61 182,62 178,66 179,71 175,68 171,71 172,66 168,62 173,61" fill="#FFF" />

            {/* Sleeping Teddy Lying on the Moon curve */}
            <g transform="translate(45, 75) rotate(-15)">
              {/* Ears */}
              <circle cx="48" cy="40" r="16" fill={furColor} />
              <circle cx="48" cy="40" r="9" fill="#FFCCD5" />
              <circle cx="108" cy="40" r="16" fill={furColor} />
              <circle cx="108" cy="40" r="9" fill="#FFCCD5" />

              {/* Nightcap Hat */}
              <path d="M 52 40 Q 80 10 120 30 Q 135 60 105 52 Z" fill="#818CF8" />
              <circle cx="125" cy="45" r="7" fill="#FFFFFF" />

              {/* Head */}
              <ellipse cx="78" cy="62" rx="38" ry="32" fill={furColor} />
              <ellipse cx="55" cy="68" rx="8" ry="5" fill="#FDA4AF" opacity="0.6" />
              <ellipse cx="100" cy="68" rx="8" ry="5" fill="#FDA4AF" opacity="0.6" />

              {/* Sleeping peaceful closed curved eyes */}
              <path d="M 58 58 Q 66 65 72 58" stroke="#3D2619" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <path d="M 85 58 Q 93 65 100 58" stroke="#3D2619" strokeWidth="2.5" strokeLinecap="round" fill="none" />

              {/* Snout */}
              <ellipse cx="78" cy="70" rx="18" ry="12" fill={snoutColor} />
              <circle cx="78" cy="66" r="3.5" fill="#58311E" />
              <path d="M 74 74 Q 78 78 82 74" stroke="#58311E" strokeWidth="2" strokeLinecap="round" fill="none" />

              {/* Body curled up in blanket */}
              <ellipse cx="95" cy="98" rx="36" ry="26" fill="#C7D2FE" />
              {/* Star on blanket */}
              <polygon points="95,92 97,96 101,97 98,100 99,104 95,102 91,104 92,100 89,97 93,96" fill="#FDE047" />

              {/* Little paw clutching blanket */}
              <circle cx="68" cy="92" r="11" fill={furColor} />
            </g>

            {/* Little floating Zzz bubbles */}
            <text x="175" y="110" fill="#E0E7FF" fontSize="16" fontFamily="Fredoka" opacity="0.85">z</text>
            <text x="190" y="95" fill="#C7D2FE" fontSize="20" fontFamily="Fredoka" opacity="0.95">Z</text>
            <text x="208" y="78" fill="#A5B4FC" fontSize="24" fontFamily="Fredoka" fontWeight="bold">Z</text>
          </svg>
        </motion.div>
      )}

      {/* 7. BLUSHING TEDDY (Layer 3 Letter Ending) */}
      {pose === 'blushing' && (
        <motion.div
          animate={isAnimated ? { scale: [1, 1.05, 1] } : undefined}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full relative"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-md">
            <ellipse cx="100" cy="188" rx="55" ry="9" fill="#FCE7F3" opacity="0.6" />
            <circle cx="56" cy="56" r="24" fill={furColor} />
            <circle cx="56" cy="56" r="14" fill="#FDA4AF" />
            <circle cx="144" cy="56" r="24" fill={furColor} />
            <circle cx="144" cy="56" r="14" fill="#FDA4AF" />

            <ellipse cx="100" cy="138" rx="50" ry="44" fill={furColor} />
            <ellipse cx="100" cy="142" rx="30" ry="24" fill={snoutColor} />

            {/* Head */}
            <ellipse cx="100" cy="88" rx="54" ry="48" fill={furColor} />

            {/* Deep Glowing Rosy Cheeks */}
            <ellipse cx="64" cy="98" rx="16" ry="10" fill="#FF4D6D" opacity="0.7" className="animate-pulse" />
            <ellipse cx="136" cy="98" rx="16" ry="10" fill="#FF4D6D" opacity="0.7" className="animate-pulse" />

            {/* Shy Heart/Sparkle Eyes */}
            <ellipse cx="76" cy="82" rx="6" ry="7" fill="#3D2619" />
            <circle cx="74" cy="79" r="2.8" fill="#FFF" />
            <circle cx="78" cy="84" r="1.4" fill="#FFF" />

            <ellipse cx="124" cy="82" rx="6" ry="7" fill="#3D2619" />
            <circle cx="122" cy="79" r="2.8" fill="#FFF" />
            <circle cx="126" cy="84" r="1.4" fill="#FFF" />

            {/* Snout & Shy Smile */}
            <ellipse cx="100" cy="98" rx="22" ry="18" fill={snoutColor} />
            <circle cx="100" cy="92" r="5" fill="#58311E" />
            <path d="M 94 102 Q 100 108 106 102" stroke="#58311E" strokeWidth="2.5" strokeLinecap="round" fill="none" />

            {/* Paws shyly covering bottom cheeks */}
            <circle cx="68" cy="112" r="14" fill={furColor} stroke="#BC8A5F" strokeWidth="1.5" />
            <circle cx="132" cy="112" r="14" fill={furColor} stroke="#BC8A5F" strokeWidth="1.5" />
          </svg>
          <span className="absolute top-2 right-4 text-xl animate-bounce">🥺</span>
        </motion.div>
      )}

      {/* 8. HUG DUO / HIGH FIVE (Layer 5 Finale) */}
      {pose === 'hug-duo' && (
        <motion.div
          animate={isAnimated ? { scale: [1, 1.04, 1] } : undefined}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full relative"
        >
          <svg viewBox="0 0 240 180" className="w-full h-full filter drop-shadow-lg">
            {/* Shadow */}
            <ellipse cx="120" cy="170" rx="80" ry="10" fill="#FBCFE8" opacity="0.6" />

            {/* Left Teddy (Honey Brown) */}
            <g transform="translate(10, 10)">
              {/* Ears */}
              <circle cx="50" cy="40" r="18" fill="#D4A373" />
              <circle cx="50" cy="40" r="10" fill="#FFCCD5" />
              <circle cx="105" cy="40" r="18" fill="#D4A373" />
              <circle cx="105" cy="40" r="10" fill="#FFCCD5" />

              {/* Body */}
              <ellipse cx="80" cy="115" rx="40" ry="38" fill="#D4A373" />
              {/* Head */}
              <ellipse cx="80" cy="70" rx="42" ry="36" fill="#D4A373" />
              <ellipse cx="58" cy="78" rx="9" ry="6" fill="#FB7185" opacity="0.6" />
              <ellipse cx="102" cy="78" rx="9" ry="6" fill="#FB7185" opacity="0.6" />

              {/* Eyes happy curved */}
              <path d="M 64 66 Q 72 60 78 66" stroke="#3D2619" strokeWidth="3" strokeLinecap="round" fill="none" />
              <ellipse cx="80" cy="78" rx="16" ry="12" fill="#FEFAE0" />
              <circle cx="80" cy="74" r="3.5" fill="#58311E" />
              <path d="M 76 82 Q 80 86 84 82" stroke="#58311E" strokeWidth="2" strokeLinecap="round" fill="none" />
            </g>

            {/* Right Teddy (Caramel / Pinkish Cream) */}
            <g transform="translate(90, 10)">
              {/* Ears */}
              <circle cx="55" cy="40" r="18" fill="#E7C8A0" />
              <circle cx="55" cy="40" r="10" fill="#F472B6" />
              <circle cx="110" cy="40" r="18" fill="#E7C8A0" />
              <circle cx="110" cy="40" r="10" fill="#F472B6" />

              {/* Body */}
              <ellipse cx="80" cy="115" rx="40" ry="38" fill="#E7C8A0" />
              {/* Head */}
              <ellipse cx="80" cy="70" rx="42" ry="36" fill="#E7C8A0" />
              <ellipse cx="58" cy="78" rx="9" ry="6" fill="#FB7185" opacity="0.6" />
              <ellipse cx="102" cy="78" rx="9" ry="6" fill="#FB7185" opacity="0.6" />

              {/* Eyes happy curved */}
              <path d="M 82 66 Q 90 60 96 66" stroke="#3D2619" strokeWidth="3" strokeLinecap="round" fill="none" />
              <ellipse cx="80" cy="78" rx="16" ry="12" fill="#FFFBEB" />
              <circle cx="80" cy="74" r="3.5" fill="#58311E" />
              <path d="M 76 82 Q 80 86 84 82" stroke="#58311E" strokeWidth="2" strokeLinecap="round" fill="none" />
            </g>

            {/* Big Interlocked Hugging Arms */}
            <ellipse cx="120" cy="110" rx="30" ry="15" fill="#D4A373" transform="rotate(-15 120 110)" />
            <ellipse cx="130" cy="110" rx="30" ry="15" fill="#E7C8A0" transform="rotate(15 130 110)" />

            {/* Glowing Bursting Heart between them */}
            <g transform="translate(105, 15)">
              <path
                d="M 15 25 C 5 15 0 8 6 3 C 12 -1 15 4 15 7 C 15 4 18 -1 24 3 C 30 8 25 15 15 25 Z"
                fill="#FF0054"
                className="animate-bounce"
              />
            </g>
          </svg>
        </motion.div>
      )}

      {/* 9. MINI BOUNCING TEDDIES (For Surprise Box Pop) */}
      {pose === 'mini' && (
        <motion.div
          animate={isAnimated ? { y: [0, -12, 0], rotate: [-6, 6, -6] } : undefined}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full relative"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-sm">
            <circle cx="28" cy="28" r="12" fill={furColor} />
            <circle cx="28" cy="28" r="7" fill="#FFCCD5" />
            <circle cx="72" cy="28" r="12" fill={furColor} />
            <circle cx="72" cy="28" r="7" fill="#FFCCD5" />

            <ellipse cx="50" cy="70" rx="26" ry="22" fill={furColor} />
            <ellipse cx="50" cy="46" rx="28" ry="24" fill={furColor} />

            <circle cx="38" cy="42" r="3.5" fill="#3D2619" />
            <circle cx="62" cy="42" r="3.5" fill="#3D2619" />

            <ellipse cx="32" cy="48" rx="5" ry="3" fill="#FB7185" opacity="0.6" />
            <ellipse cx="68" cy="48" rx="5" ry="3" fill="#FB7185" opacity="0.6" />

            <ellipse cx="50" cy="50" rx="12" ry="9" fill={snoutColor} />
            <circle cx="50" cy="47" r="2.5" fill="#58311E" />
            <path d="M 46 52 Q 50 56 54 52" stroke="#58311E" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          </svg>
        </motion.div>
      )}
    </div>
  );
};
