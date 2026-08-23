import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  rotation: number;
  type: 'heart' | 'petal' | 'sparkle';
  color: string;
}

interface CursorTrail {
  id: number;
  x: number;
  y: number;
  emoji: string;
  rotation: number;
}

interface BackgroundEffectsProps {
  isNight?: boolean;
}

export const BackgroundEffects: React.FC<BackgroundEffectsProps> = ({ isNight = false }) => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [trails, setTrails] = useState<CursorTrail[]>([]);
  const trailIdRef = useRef(0);

  // Generate initial floating ambient items
  useEffect(() => {
    const colors = isNight
      ? ['#FDE047', '#E0E7FF', '#C7D2FE', '#F472B6']
      : ['#FFB5C5', '#FF8FA3', '#FFD1DC', '#FDE2E4', '#E8D5F7'];

    const items: Particle[] = Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 14 + 10,
      speed: Math.random() * 12 + 10,
      opacity: Math.random() * 0.45 + 0.25,
      rotation: Math.random() * 360,
      type: i % 3 === 0 ? 'heart' : i % 3 === 1 ? 'petal' : 'sparkle',
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    setParticles(items);
  }, [isNight]);

  // Mouse & Touch trailing sparkles / hearts
  useEffect(() => {
    const handleMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      if (Math.random() > 0.45) {
        const emojis = isNight ? ['✨', '⭐', '🌟', '💗'] : ['💗', '✨', '🧸', '🌸', '💖'];
        const newTrail: CursorTrail = {
          id: trailIdRef.current++,
          x: clientX,
          y: clientY,
          emoji: emojis[Math.floor(Math.random() * emojis.length)],
          rotation: (Math.random() - 0.5) * 40,
        };

        setTrails((prev) => [...prev.slice(-16), newTrail]);
      }
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchmove', handleMove);

    const cleanupInterval = setInterval(() => {
      setTrails((prev) => (prev.length > 0 ? prev.slice(1) : prev));
    }, 120);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
      clearInterval(cleanupInterval);
    };
  }, [isNight]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Floating gentle particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x}vw`,
            bottom: `-5vh`,
          }}
          animate={{
            y: [0, -window.innerHeight - 100],
            x: [0, (p.id % 2 === 0 ? 1 : -1) * 35],
            rotate: [p.rotation, p.rotation + 360],
          }}
          transition={{
            duration: p.speed,
            repeat: Infinity,
            ease: 'linear',
            delay: (p.id * 0.7) % 8,
          }}
        >
          {p.type === 'heart' && (
            <svg
              viewBox="0 0 24 24"
              style={{ width: `${p.size}px`, height: `${p.size}px`, fill: p.color, opacity: p.opacity }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
          {p.type === 'petal' && (
            <div
              style={{
                width: `${p.size * 0.9}px`,
                height: `${p.size * 1.3}px`,
                backgroundColor: p.color,
                borderRadius: '50% 0 50% 50%',
                opacity: p.opacity,
              }}
            />
          )}
          {p.type === 'sparkle' && (
            <span
              style={{
                fontSize: `${p.size}px`,
                color: p.color,
                opacity: p.opacity,
              }}
              className="inline-block animate-sparkle"
            >
              ✨
            </span>
          )}
        </motion.div>
      ))}

      {/* Trailing cursor hearts/sparkles */}
      {trails.map((t) => (
        <motion.div
          key={t.id}
          initial={{ scale: 1, opacity: 0.9, x: t.x - 12, y: t.y - 12 }}
          animate={{ scale: 0.3, opacity: 0, y: t.y - 35, rotate: t.rotation }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="fixed text-sm sm:text-base pointer-events-none select-none z-50 drop-shadow-sm"
        >
          {t.emoji}
        </motion.div>
      ))}
    </div>
  );
};
