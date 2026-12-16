import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, Timer } from 'lucide-react';
import { InnovaLogo } from '../components/InnovaLogo';
import { WRAPPED_DATA } from '../data/wrappedData';

interface WaitingStageProps {
  mode: 'waiting' | 'countdown';
  secondsLeft: number;
  onStartNow: () => void;
  onStartCountdown: () => void;
}

export const WaitingStage: React.FC<WaitingStageProps> = ({
  mode,
  secondsLeft,
  onStartNow,
  onStartCountdown,
}) => {
  return (
    <div
      style={{
        position: 'relative',
        zIndex: 20,
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        textAlign: 'center',
      }}
    >
      <AnimatePresence mode="wait">
        {mode === 'waiting' ? (
          <motion.div
            key="waiting-view"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              maxWidth: 640,
            }}
          >
            {/* Breathing Liquid-Glass Emblem */}
            <div
              style={{
                position: 'relative',
                width: 124,
                height: 124,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 28,
              }}
            >
              <div
                className="liquid-breathe"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(135deg, rgba(102, 216, 193, 0.36) 0%, rgba(13, 108, 92, 0.22) 50%, rgba(196, 167, 245, 0.32) 100%)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.28)',
                  boxShadow:
                    '0 20px 60px rgba(102, 216, 193, 0.22), inset 0 1px 2px rgba(255, 255, 255, 0.45)',
                }}
              />
              <div style={{ position: 'relative', zIndex: 2 }}>
                <InnovaLogo variant="light" size="lg" showText={false} />
              </div>
            </div>

            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2.1rem, 6vw, 3.8rem)',
                fontWeight: 800,
                lineHeight: 1.05,
                color: '#f7fffc',
                letterSpacing: '-0.03em',
              }}
            >
              InnovaWrap {WRAPPED_DATA.year}
            </h1>

            <p
              style={{
                marginTop: 12,
                fontSize: 'clamp(0.95rem, 2.2vw, 1.15rem)',
                color: 'rgba(247, 255, 252, 0.78)',
                fontWeight: 500,
              }}
            >
              {WRAPPED_DATA.tagline}
            </p>

            {/* Start Buttons */}
            <div
              style={{
                marginTop: 28,
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: 12,
              }}
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={onStartNow}
                style={{
                  cursor: 'pointer',
                  padding: '14px 28px',
                  borderRadius: 999,
                  border: 'none',
                  background: '#66d8c1',
                  color: '#063b3b',
                  fontWeight: 800,
                  fontSize: '0.96rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 9,
                  boxShadow: '0 12px 32px rgba(102, 216, 193, 0.35)',
                }}
              >
                <Play size={17} fill="#063b3b" />
                Iniciar Wrapped
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={onStartCountdown}
                className="liquid-pill"
                style={{
                  cursor: 'pointer',
                  padding: '14px 22px',
                  borderRadius: 999,
                  color: '#f7fffc',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Timer size={16} />
                Cuenta atrás (10s)
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="countdown-view"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.18 }}
            transition={{ duration: 0.45 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                fontSize: 'clamp(0.95rem, 2.2vw, 1.2rem)',
                fontWeight: 700,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#66d8c1',
                marginBottom: 16,
              }}
            >
              Comenzamos en
            </motion.p>

            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <motion.div
                key={`ring-${secondsLeft}`}
                initial={{ scale: 0.65, opacity: 0.7 }}
                animate={{ scale: 1.7, opacity: 0 }}
                transition={{ duration: 0.92, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  width: 'clamp(140px, 28vw, 240px)',
                  height: 'clamp(140px, 28vw, 240px)',
                  borderRadius: '50%',
                  border: '2px solid #66d8c1',
                  pointerEvents: 'none',
                }}
              />

              <AnimatePresence mode="popLayout">
                <motion.span
                  key={secondsLeft}
                  initial={{ scale: 0.55, opacity: 0, y: 24 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 1.35, opacity: 0, y: -24 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display"
                  style={{
                    fontSize: 'clamp(6rem, 22vw, 12.5rem)',
                    fontWeight: 900,
                    lineHeight: 0.9,
                    background: 'linear-gradient(180deg, #ffffff 10%, #66d8c1 65%, #c4a7f5 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0 12px 40px rgba(102, 216, 193, 0.35))',
                  }}
                >
                  {secondsLeft}
                </motion.span>
              </AnimatePresence>
            </div>

            <div style={{ marginTop: 28, opacity: 0.85 }}>
              <InnovaLogo variant="light" size="md" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
