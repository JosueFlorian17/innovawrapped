import React from 'react';
import { motion } from 'framer-motion';
import { InnovaLogo } from '../components/InnovaLogo';
import { WRAPPED_DATA } from '../data/wrappedData';

interface IntroSlideProps {
  isSober?: boolean;
}

export const IntroSlide: React.FC<IntroSlideProps> = ({ isSober = false }) => {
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
        gap: 'clamp(16px, 3vh, 28px)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.86 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <InnovaLogo variant="light" size="lg" />
      </motion.div>

      <div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="font-display"
          style={{
            fontSize: 'clamp(3.1rem, 11vw, 6.4rem)',
            fontWeight: 900,
            lineHeight: 0.92,
            letterSpacing: '-0.04em',
            color: 'var(--innova-white)',
          }}
        >
          {WRAPPED_DATA.year}
          <br />
          {isSober ? (
            <span style={{ color: 'var(--innova-accent)' }}>Wrapped</span>
          ) : (
            <span
              style={{
                background: 'linear-gradient(95deg, var(--innova-lavender-soft) 0%, var(--innova-accent) 50%, var(--innova-lavender) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Wrapped
            </span>
          )}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          style={{
            marginTop: 18,
            fontSize: 'clamp(0.95rem, 2.2vw, 1.28rem)',
            lineHeight: 1.5,
            color: 'rgba(var(--innova-white-rgb), 0.84)',
            maxWidth: 520,
            marginInline: 'auto',
          }}
        >
          {WRAPPED_DATA.tagline}.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 8,
          maxWidth: 620,
        }}
      >
        {WRAPPED_DATA.pillars.map((p) => (
          <span
            key={p.num}
            className="liquid-pill"
            style={{
              padding: '7px 14px',
              borderRadius: 999,
              fontSize: 'clamp(0.72rem, 1.5vw, 0.84rem)',
              fontWeight: 600,
              color: 'var(--innova-white)',
            }}
          >
            {p.label}
          </span>
        ))}
      </motion.div>
    </div>
  );
};
