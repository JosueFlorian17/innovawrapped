import React from 'react';
import { motion } from 'framer-motion';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { WRAPPED_DATA } from '../data/wrappedData';
import { usePalette } from '../theme/palettes';

interface PersonalitySlideProps {
  isSober?: boolean;
}

export const PersonalitySlide: React.FC<PersonalitySlideProps> = ({ isSober = false }) => {
  const { personality, grants } = WRAPPED_DATA;
  const palette = usePalette();
  const isPurple = palette.family === 'purple';

  const backCard1 = isSober ? palette.mid : palette.violet;
  const backCard2 = isSober ? palette.accent : isPurple ? '#a855f7' : palette.accentSecondary;
  const mainCardBg = isSober
    ? palette.mid
    : isPurple
    ? 'linear-gradient(155deg, rgba(76, 29, 149, 0.88) 0%, rgba(36, 15, 74, 0.92) 100%)'
    : 'linear-gradient(155deg, rgba(38, 57, 84, 0.9) 0%, rgba(9, 60, 54, 0.9) 100%)';

  return (
    <div className="wrapped-split">
      {/* Left: Stacked Rotated Cards + Spiral Sunburst (Image 2 "The Voyager" style!) */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display"
          style={{
            fontSize: 'clamp(1.1rem, 2.4vw, 1.55rem)',
            fontWeight: 800,
            color: 'var(--innova-white)',
            marginBottom: 14,
          }}
        >
          El ADN InnovaLab {WRAPPED_DATA.year}
        </motion.p>

        <div
          style={{
            position: 'relative',
            width: 'clamp(220px, 38vw, 310px)',
            padding: '10px',
          }}
        >
          {/* Rotated back cards */}
          <motion.div
            initial={{ rotate: 0, opacity: 0 }}
            animate={{ rotate: -6, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              position: 'absolute',
              inset: 8,
              borderRadius: 24,
              background: backCard1,
            }}
          />
          <motion.div
            initial={{ rotate: 0, opacity: 0 }}
            animate={{ rotate: 5, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            style={{
              position: 'absolute',
              inset: 8,
              borderRadius: 24,
              background: backCard2,
            }}
          />

          {/* Front card with Spiral Starburst */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            style={{
              position: 'relative',
              zIndex: 2,
              borderRadius: 24,
              padding: 'clamp(18px, 3vw, 26px) 18px',
              background: mainCardBg,
              border: '1.5px solid rgba(255, 255, 255, 0.28)',
              boxShadow: '0 24px 50px rgba(0,0,0,0.45)',
              textAlign: 'center',
            }}
          >
            {/* Rotating Spiral Starburst SVG */}
            <motion.svg
              viewBox="0 0 180 180"
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              style={{ width: 'clamp(105px, 18vw, 138px)', height: 'clamp(105px, 18vw, 138px)', margin: '0 auto 10px' }}
            >
              <defs>
                <linearGradient id="starGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={palette.accent} />
                  <stop offset="100%" stopColor={isSober ? palette.deep : palette.lavender} />
                </linearGradient>
              </defs>
              {Array.from({ length: 16 }).map((_, i) => (
                <polygon
                  key={i}
                  points="90,14 103,72 90,90"
                  fill="url(#starGrad)"
                  opacity={0.9}
                  transform={`rotate(${i * 22.5} 90 90)`}
                />
              ))}
              <circle cx="90" cy="90" r="16" fill={palette.white} />
            </motion.svg>

            <h3 className="font-display" style={{ fontSize: 'clamp(1.2rem, 2.4vw, 1.55rem)', fontWeight: 900, color: 'var(--innova-white)' }}>
              {personality.title}
            </h3>
            <p style={{ fontSize: '0.78rem', color: 'rgba(var(--innova-white-rgb), 0.84)', marginTop: 6, lineHeight: 1.45 }}>
              {personality.description}
            </p>

            <div
              style={{
                display: 'inline-block',
                marginTop: 12,
                padding: '4px 14px',
                borderRadius: 999,
                background: 'var(--innova-accent)',
                color: 'var(--innova-deep)',
                fontWeight: 800,
                fontSize: '0.72rem',
                letterSpacing: '0.1em',
              }}
            >
              {personality.code}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right: Grants Hunting & Submission DNA highlight */}
      <motion.div
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.26, duration: 0.55 }}
      >
        <p style={{ fontSize: 'clamp(0.9rem, 1.8vw, 1.12rem)', fontWeight: 700, color: 'var(--innova-accent)' }}>
          Si algo definió nuestro ritmo este año...
        </p>

        <div
          className="font-display"
          style={{
            fontSize: 'clamp(3.8rem, 10vw, 6.2rem)',
            fontWeight: 900,
            lineHeight: 0.9,
            color: 'var(--innova-white)',
            marginTop: 10,
          }}
        >
          <AnimatedCounter value={grants.applied} />
        </div>

        <h3
          className="font-display"
          style={{
            fontSize: 'clamp(1.35rem, 3vw, 2rem)',
            fontWeight: 800,
            color: 'var(--innova-accent)',
            marginTop: 4,
          }}
        >
          grants buscados y enviados
        </h3>

        <p style={{ marginTop: 12, fontSize: '0.92rem', color: 'rgba(var(--innova-white-rgb), 0.8)', lineHeight: 1.5, maxWidth: 420 }}>
          Entre convocatorias, presupuestos, cartas de apoyo y envíos contra reloj: buscar financiamiento y postular sin miedo ya es parte de nuestro ADN.
        </p>
      </motion.div>
    </div>
  );
};
