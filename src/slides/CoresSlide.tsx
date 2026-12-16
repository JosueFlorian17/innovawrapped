import React from 'react';
import { motion } from 'framer-motion';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { WRAPPED_DATA } from '../data/wrappedData';

interface CoresSlideProps {
  isSober?: boolean;
}

export const CoresSlide: React.FC<CoresSlideProps> = ({ isSober = false }) => {
  const { cores } = WRAPPED_DATA;

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 'clamp(16px, 2.8vh, 28px)',
      }}
    >
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display"
        style={{
          fontSize: 'clamp(1.75rem, 4.4vw, 3rem)',
          fontWeight: 900,
          lineHeight: 1.04,
          color: '#f7fffc',
        }}
      >
        <span style={{ color: '#66d8c1' }}>{cores.closedCount} cores cerrados</span> y{' '}
        <span style={{ color: isSober ? '#f7fffc' : '#c4a7f5' }}>{cores.openCount} abiertos</span> en marcha.
      </motion.h2>

      {/* Responsive open columns with thicker, bolder bars */}
      <div
        className="no-scrollbar"
        data-interactive="true"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 'clamp(20px, 3.5vw, 48px)',
          maxHeight: 'clamp(290px, 60vh, 520px)',
          overflowY: 'auto',
        }}
      >
        {/* Cores Cerrados */}
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 10,
              marginBottom: 14,
              paddingBottom: 8,
              borderBottom: '2px solid rgba(102, 216, 193, 0.35)',
            }}
          >
            <span className="font-display" style={{ fontSize: '2.1rem', fontWeight: 900, color: '#66d8c1', lineHeight: 1 }}>
              <AnimatedCounter value={cores.closedCount} />
            </span>
            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#66d8c1' }}>
              Cerrados este año
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
            {cores.closed.map((c, idx) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12 + idx * 0.06 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                  <span style={{ fontSize: '0.92rem', fontWeight: 700, color: '#f7fffc' }}>{c.name}</span>
                  <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#66d8c1' }}>100%</span>
                </div>
                <div style={{ fontSize: '0.76rem', color: 'rgba(247,255,252,0.72)', marginTop: 2 }}>
                  {c.highlight}
                </div>
                <div style={{ marginTop: 6, height: 10, borderRadius: 999, background: 'rgba(255,255,255,0.14)', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 0.85, delay: 0.2 + idx * 0.06 }}
                    style={{
                      height: '100%',
                      borderRadius: 999,
                      background: isSober ? '#66d8c1' : 'linear-gradient(90deg, #0d6c5c, #66d8c1)',
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Cores Abiertos */}
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 10,
              marginBottom: 14,
              paddingBottom: 8,
              borderBottom: `2px solid ${isSober ? 'rgba(247,255,252,0.3)' : 'rgba(196, 167, 245, 0.35)'}`,
            }}
          >
            <span
              className="font-display"
              style={{
                fontSize: '2.1rem',
                fontWeight: 900,
                color: isSober ? '#f7fffc' : '#c4a7f5',
                lineHeight: 1,
              }}
            >
              <AnimatedCounter value={cores.openCount} />
            </span>
            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: isSober ? '#f7fffc' : '#c4a7f5' }}>
              Abiertos hacia 2027
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {cores.open.map((c, idx) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.16 + idx * 0.07 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                  <span style={{ fontSize: '0.92rem', fontWeight: 700, color: '#f7fffc' }}>{c.name}</span>
                  <span style={{ fontSize: '0.76rem', fontWeight: 800, color: isSober ? '#66d8c1' : '#c4a7f5' }}>
                    {c.progress}%
                  </span>
                </div>
                <div style={{ fontSize: '0.76rem', color: 'rgba(247,255,252,0.72)', marginTop: 2 }}>
                  {c.highlight}
                </div>
                <div style={{ marginTop: 6, height: 10, borderRadius: 999, background: 'rgba(255,255,255,0.14)', overflow: 'hidden' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${c.progress}%` }}
                    transition={{ duration: 0.9, delay: 0.25 + idx * 0.07 }}
                    style={{
                      height: '100%',
                      borderRadius: 999,
                      background: isSober ? '#66d8c1' : 'linear-gradient(90deg, #624683, #c4a7f5)',
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
