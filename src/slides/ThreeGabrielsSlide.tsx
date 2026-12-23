import React from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { WRAPPED_DATA } from '../data/wrappedData';
import { usePalette } from '../theme/palettes';

interface ThreeGabrielsSlideProps {
  isSober?: boolean;
}

export const ThreeGabrielsSlide: React.FC<ThreeGabrielsSlideProps> = ({ isSober = false }) => {
  const { threeGabriels } = WRAPPED_DATA;
  const palette = usePalette();
  const isPurple = palette.family === 'purple';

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
        gap: 'clamp(18px, 3vh, 30px)',
      }}
    >
      <div>
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '7px 16px',
            borderRadius: 999,
            background: 'var(--innova-accent)',
            color: 'var(--innova-deep)',
            fontSize: 'clamp(0.76rem, 1.5vw, 0.9rem)',
            fontWeight: 900,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            boxShadow: '0 10px 28px rgba(var(--innova-accent-rgb), 0.35)',
            marginBottom: 14,
          }}
        >
          <Trophy size={15} />
          <span>{threeGabriels.badge}</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.55 }}
          className="font-display"
          style={{
            fontSize: 'clamp(1.9rem, 5.2vw, 3.6rem)',
            fontWeight: 900,
            lineHeight: 1.04,
            color: 'var(--innova-white)',
            maxWidth: 780,
          }}
        >
          Tuvimos{' '}
          <span
            style={
              isSober
                ? { color: 'var(--innova-accent)' }
                : {
                    background: isPurple
                      ? 'linear-gradient(95deg, #c4a7f5 0%, #e0aaff 50%, #f0abfc 100%)'
                      : 'linear-gradient(95deg, #66d8c1 0%, #38bdf8 50%, #fb923c 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }
            }
          >
            3 Gabrieles
          </span>{' '}
          simultáneamente
        </motion.h2>
      </div>

      {/* 3 Photo Cards (Dill, Gabriel & Bryan as placeholders until user sends final photos) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: 'clamp(10px, 2.5vw, 26px)',
          width: '100%',
          maxWidth: 'min(760px, 86vh)',
        }}
      >
        {threeGabriels.photos.map((item, idx) => {
          const cardColor = item.id === 'g-1' ? palette.teamGabrielAccent : item.color;
          return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24, rotate: idx === 0 ? -3 : idx === 2 ? 3 : 0 }}
            animate={{ opacity: 1, y: 0, rotate: idx === 0 ? -2 : idx === 2 ? 2 : 0 }}
            transition={{ delay: 0.22 + idx * 0.12, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-surface"
            style={{
              borderRadius: 22,
              padding: 'clamp(8px, 1.4vw, 12px)',
              border: `2px solid ${cardColor}`,
              boxShadow: `0 20px 44px rgba(0,0,0,0.45), 0 0 28px ${cardColor}36`,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div
              style={{
                width: '100%',
                aspectRatio: '1 / 1',
                borderRadius: 15,
                overflow: 'hidden',
                background: 'var(--innova-deep)',
              }}
            >
              <img
                src={item.photo}
                alt={item.label}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </div>

            <div style={{ paddingBottom: 2 }}>
              <div
                className="font-display"
                style={{
                  fontSize: 'clamp(0.86rem, 1.9vw, 1.12rem)',
                  fontWeight: 900,
                  color: cardColor,
                  lineHeight: 1.1,
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontSize: 'clamp(0.72rem, 1.4vw, 0.88rem)',
                  fontWeight: 700,
                  color: 'var(--innova-white)',
                  marginTop: 2,
                }}
              >
                {item.caption}
              </div>
            </div>
          </motion.div>
          );
        })}
      </div>
    </div>
  );
};
