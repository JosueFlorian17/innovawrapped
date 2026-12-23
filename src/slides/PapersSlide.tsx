import React from 'react';
import { motion } from 'framer-motion';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { WRAPPED_DATA } from '../data/wrappedData';

interface PapersSlideProps {
  isSober?: boolean;
}

export const PapersSlide: React.FC<PapersSlideProps> = ({ isSober = false }) => {
  const { papers } = WRAPPED_DATA;

  return (
    <div className="wrapped-split">
      {/* Left: Pure bold Spotify Wrapped headline & general metric */}
      <div>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            fontSize: 'clamp(0.95rem, 2vw, 1.25rem)',
            fontWeight: 700,
            color: 'var(--innova-accent)',
            marginBottom: 6,
          }}
        >
          Este año, la evidencia habló fuerte.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.84 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.14, type: 'spring', stiffness: 150, damping: 16 }}
          className="font-display"
          style={{
            fontSize: 'clamp(4.4rem, 14vw, 7.6rem)',
            fontWeight: 900,
            lineHeight: 0.88,
            color: 'var(--innova-white)',
          }}
        >
          <AnimatedCounter value={papers.total} duration={1300} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="font-display"
          style={{
            fontSize: 'clamp(1.6rem, 4vw, 2.5rem)',
            fontWeight: 800,
            lineHeight: 1.05,
            marginTop: 8,
            color: 'var(--innova-white)',
          }}
        >
          papers publicados en {WRAPPED_DATA.year}.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.36 }}
          style={{
            marginTop: 12,
            fontSize: 'clamp(0.84rem, 1.5vw, 0.96rem)',
            color: 'rgba(var(--innova-white-rgb), 0.78)',
            lineHeight: 1.5,
            maxWidth: 420,
          }}
        >
          Ciencia publicada en revistas internacionales y herramientas abiertas desde InnovaLab hacia el mundo.
        </motion.p>
      </div>

      {/* Right: Real 2026 English paper titles */}
      <div
        className="no-scrollbar"
        data-interactive="true"
        style={{
          maxHeight: 'clamp(220px, 48vh, 460px)',
          overflowY: 'auto',
          paddingRight: 4,
        }}
      >
        {papers.featured.map((paper, idx) => (
          <motion.div
            key={paper.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + Math.min(idx, 6) * 0.06, duration: 0.4 }}
            style={{
              padding: 'clamp(7px, 1.2vh, 11px) 0',
              borderBottom:
                idx < papers.featured.length - 1
                  ? '1px solid rgba(255, 255, 255, 0.16)'
                  : 'none',
            }}
          >
            <div
              style={{
                fontSize: 'clamp(0.8rem, 1.45vw, 0.92rem)',
                fontWeight: 700,
                lineHeight: 1.32,
                color: 'var(--innova-white)',
              }}
            >
              {paper.title}
            </div>
            <div
              style={{
                marginTop: 3,
                display: 'flex',
                flexWrap: 'wrap',
                gap: '4px 10px',
                fontSize: 'clamp(0.7rem, 1.25vw, 0.78rem)',
                color: 'var(--innova-accent)',
                fontWeight: 600,
              }}
            >
              <span>{paper.journal}</span>
              <span style={{ color: isSober ? 'rgba(var(--innova-white-rgb), 0.72)' : 'var(--innova-lavender)' }}>
                {paper.month}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
