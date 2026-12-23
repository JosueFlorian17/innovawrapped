import React from 'react';
import { motion } from 'framer-motion';
import { Target } from 'lucide-react';
import { assetUrl } from '../utils/asset';

const FALLING_STICKERS = [
  { left: '6%', size: 68, delay: 0, duration: 6.2, rot: -12 },
  { left: '18%', size: 54, delay: 1.5, duration: 7.0, rot: 14 },
  { left: '30%', size: 62, delay: 0.7, duration: 5.8, rot: -8 },
  { left: '66%', size: 60, delay: 1.1, duration: 6.4, rot: 10 },
  { left: '79%', size: 70, delay: 0.3, duration: 5.9, rot: -15 },
  { left: '90%', size: 52, delay: 2.1, duration: 6.8, rot: 12 },
];

export const PaintballHonorSlide: React.FC = () => {
  const stickerSrc = assetUrl('photos/dillman-paintball.png');

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        position: 'relative',
      }}
    >
      {/* Falling Dillman paintball stickers in the background */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
          overflow: 'hidden',
        }}
      >
        {FALLING_STICKERS.map((s, i) => (
          <motion.img
            key={i}
            src={stickerSrc}
            alt=""
            initial={{ y: '-22vh', opacity: 0, rotate: s.rot }}
            animate={{
              y: '112vh',
              opacity: [0, 0.75, 0.75, 0],
              x: [0, i % 2 === 0 ? 16 : -16, 0],
              rotate: [s.rot, -s.rot, s.rot],
            }}
            transition={{
              duration: s.duration,
              delay: s.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{
              position: 'absolute',
              left: s.left,
              top: 0,
              width: s.size,
              height: 'auto',
            }}
          />
        ))}
      </div>

      {/* Foreground Honor Spotlight */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'clamp(12px, 2.2vh, 20px)',
          maxWidth: 620,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            color: 'var(--innova-accent)',
            fontWeight: 700,
            fontSize: 'clamp(0.9rem, 1.8vw, 1.1rem)',
          }}
        >
          <Target size={18} />
          <span>Mención Honorífica 2026</span>
        </motion.div>

        <motion.img
          src={stickerSrc}
          alt="Dillman Paintball"
          initial={{ scale: 0.75, opacity: 0, rotate: -6 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.6, delay: 0.1, type: 'spring', stiffness: 150 }}
          style={{
            width: 'clamp(170px, 34vw, 240px)',
            height: 'auto',
            filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.45))',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22, duration: 0.5 }}
        >
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(2.2rem, 5.6vw, 3.8rem)',
              fontWeight: 900,
              lineHeight: 0.98,
              color: 'var(--innova-white)',
            }}
          >
            Dillman
          </h2>
          <p
            className="font-display"
            style={{
              marginTop: 8,
              fontSize: 'clamp(1.1rem, 2.6vw, 1.65rem)',
              fontWeight: 800,
              color: 'var(--innova-accent)',
              lineHeight: 1.2,
            }}
          >
            La persona que más disparos de paintball recibió.
          </p>
        </motion.div>
      </div>
    </div>
  );
};
