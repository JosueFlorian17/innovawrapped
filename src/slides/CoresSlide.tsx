import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Sparkles } from 'lucide-react';
import { WRAPPED_DATA } from '../data/wrappedData';
import { usePalette } from '../theme/palettes';

interface CoresSlideProps {
  isSober?: boolean;
}

export const CoresSlide: React.FC<CoresSlideProps> = ({ isSober = false }) => {
  const { coreDesign } = WRAPPED_DATA;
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
        gap: 'clamp(18px, 3.2vh, 32px)',
      }}
    >
      <div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="liquid-pill"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '7px 16px',
            borderRadius: 999,
            color: 'var(--innova-accent)',
            fontSize: 'clamp(0.78rem, 1.5vw, 0.92rem)',
            fontWeight: 800,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            marginBottom: 14,
          }}
        >
          <Sparkles size={15} />
          <span>{coreDesign.badge}</span>
          <Palette size={15} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, scale: 0.92, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display"
          style={{
            fontSize: 'clamp(2.1rem, 5.8vw, 4rem)',
            fontWeight: 900,
            lineHeight: 1.03,
            color: 'var(--innova-white)',
            maxWidth: 760,
          }}
        >
          Desbloqueamos el{' '}
          <span
            style={
              isSober
                ? { color: 'var(--innova-accent)' }
                : {
                    background: isPurple
                      ? 'linear-gradient(95deg, #c4a7f5 0%, #f0abfc 52%, #e0aaff 100%)'
                      : 'linear-gradient(95deg, #66d8c1 0%, #f472b6 52%, #fbbf24 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }
            }
          >
            {coreDesign.title}
          </span>
        </motion.h2>
      </div>

      {/* 3 Portraits: Gaby, Dill & Josué */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: 'clamp(14px, 3vw, 34px)',
          width: '100%',
          maxWidth: 740,
          alignItems: 'center',
        }}
      >
        {coreDesign.members.map((m, idx) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 24, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.2 + idx * 0.12, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 'clamp(10px, 1.8vh, 16px)',
            }}
          >
            <div
              style={{
                width: 'clamp(82px, min(22vw, 24vh), 180px)',
                height: 'clamp(82px, min(22vw, 24vh), 180px)',
                borderRadius: '50%',
                padding: 4,
                background: isSober
                  ? m.color
                  : `linear-gradient(135deg, ${m.color}, #ffffff)`,
                boxShadow: `0 18px 42px rgba(0,0,0,0.45), 0 0 32px ${m.color}48`,
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  background: 'var(--innova-deep)',
                }}
              >
                <img
                  src={m.photo}
                  alt={m.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>
            </div>

            <span
              className="font-display"
              style={{
                fontSize: 'clamp(1.05rem, 2.5vw, 1.55rem)',
                fontWeight: 900,
                color: 'var(--innova-white)',
                letterSpacing: '-0.02em',
              }}
            >
              {m.name}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
