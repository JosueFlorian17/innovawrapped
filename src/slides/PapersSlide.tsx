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
      {/* Left: Pure bold Spotify Wrapped headline & metric */}
      <div>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            fontSize: 'clamp(0.95rem, 2vw, 1.25rem)',
            fontWeight: 700,
            color: '#66d8c1',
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
            color: '#f7fffc',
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
            color: '#f7fffc',
          }}
        >
          papers publicados.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.36 }}
          style={{
            marginTop: 14,
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px 20px',
            fontSize: 'clamp(0.84rem, 1.6vw, 0.98rem)',
            color: 'rgba(247, 255, 252, 0.8)',
            fontWeight: 600,
          }}
        >
          <span>
            <strong style={{ color: '#66d8c1' }}>{papers.q1Count}</strong> en revistas Q1
          </span>
          <span>
            <strong style={{ color: isSober ? '#66d8c1' : '#c4a7f5' }}>{papers.citations}+</strong> citas
          </span>
          <span>
            <strong style={{ color: '#66d8c1' }}>{papers.coauthors}</strong> coautores
          </span>
        </motion.div>
      </div>

      {/* Right: Clean open editorial list */}
      <div
        className="no-scrollbar"
        data-interactive="true"
        style={{
          maxHeight: 'clamp(240px, 46vh, 460px)',
          overflowY: 'auto',
        }}
      >
        {papers.featured.map((paper, idx) => (
          <motion.div
            key={paper.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 + idx * 0.09, duration: 0.45 }}
            style={{
              padding: 'clamp(8px, 1.4vh, 13px) 0',
              borderBottom:
                idx < papers.featured.length - 1
                  ? '1px solid rgba(255, 255, 255, 0.16)'
                  : 'none',
            }}
          >
            <div
              style={{
                fontSize: 'clamp(0.82rem, 1.5vw, 0.96rem)',
                fontWeight: 700,
                lineHeight: 1.35,
                color: '#f7fffc',
              }}
            >
              {paper.title}
            </div>
            <div
              style={{
                marginTop: 4,
                display: 'flex',
                flexWrap: 'wrap',
                gap: '4px 12px',
                fontSize: 'clamp(0.72rem, 1.3vw, 0.8rem)',
                color: '#66d8c1',
                fontWeight: 600,
              }}
            >
              <span>{paper.journal}</span>
              <span style={{ color: isSober ? 'rgba(247,255,252,0.75)' : '#c4a7f5' }}>
                {paper.quartile} · {paper.citations} citas
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
