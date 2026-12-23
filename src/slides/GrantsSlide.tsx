import React from 'react';
import { motion } from 'framer-motion';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { WRAPPED_DATA } from '../data/wrappedData';

interface GrantsSlideProps {
  isSober?: boolean;
  grantVotes?: Record<string, number>;
}

export const GrantsSlide: React.FC<GrantsSlideProps> = ({
  isSober = false,
  grantVotes,
}) => {
  const { grants } = WRAPPED_DATA;

  let topGuess: number | null = null;
  let topCount = 0;
  if (grantVotes) {
    for (const [k, v] of Object.entries(grantVotes)) {
      if (v > topCount) {
        topCount = v;
        topGuess = Number(k);
      }
    }
  }

  let guessFeedback = '';
  const realRate = Math.round(grants.successRate);
  if (topGuess !== null && topCount > 0) {
    if (topGuess === realRate) {
      guessFeedback = `¡Le atinaron! Apostaron por ${topGuess}% de éxito`;
    } else if (realRate > topGuess) {
      guessFeedback = `Apostaron por ${topGuess}% · ¡Superamos la apuesta (${realRate}%)!`;
    } else {
      guessFeedback = `Apostaron por ${topGuess}% · ¡Casi, fue ${realRate}% (${grants.won} grants)!`;
    }
  }

  return (
    <div className="wrapped-split">
      {/* Left: Crisp Spotify Wrapped narrative */}
      <div>
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="font-display"
          style={{
            fontSize: 'clamp(1.9rem, 4.8vw, 3.35rem)',
            fontWeight: 900,
            lineHeight: 1.02,
            color: 'var(--innova-white)',
          }}
        >
          Postulamos a{' '}
          <span style={{ color: 'rgba(var(--innova-white-rgb), 0.72)' }}>
            <AnimatedCounter value={grants.applied} /> grants.
          </span>
          <br />
          <span style={{ color: 'var(--innova-accent)' }}>
            Y ganamos <AnimatedCounter value={grants.won} />.
          </span>
        </motion.h2>

        {guessFeedback && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{
              marginTop: 10,
              display: 'inline-block',
              padding: '5px 14px',
              borderRadius: 999,
              background: 'var(--innova-accent)',
              color: 'var(--innova-deep)',
              fontSize: '0.8rem',
              fontWeight: 800,
            }}
          >
            {guessFeedback}
          </motion.div>
        )}

        {/* Thick open comparison bars */}
        <div style={{ marginTop: 'clamp(18px, 3vh, 28px)', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 700, marginBottom: 7 }}>
              <span style={{ color: 'rgba(var(--innova-white-rgb), 0.76)' }}>Postulaciones enviadas</span>
              <span>{grants.applied}</span>
            </div>
            <div style={{ height: 11, borderRadius: 999, background: 'rgba(255,255,255,0.14)', overflow: 'hidden' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.9, delay: 0.25 }}
                style={{ height: '100%', borderRadius: 999, background: 'rgba(var(--innova-white-rgb), 0.78)' }}
              />
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 700, marginBottom: 7 }}>
              <span style={{ color: 'var(--innova-accent)' }}>Adjudicados este año</span>
              <span style={{ color: 'var(--innova-accent)' }}>{grants.won}</span>
            </div>
            <div style={{ height: 11, borderRadius: 999, background: 'rgba(255,255,255,0.14)', overflow: 'hidden' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(grants.won / grants.applied) * 100}%` }}
                transition={{ duration: 1.05, delay: 0.35 }}
                style={{
                  height: '100%',
                  borderRadius: 999,
                  background: isSober ? 'var(--innova-accent)' : 'linear-gradient(90deg, var(--innova-violet), var(--innova-accent))',
                }}
              />
            </div>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          style={{
            marginTop: 18,
            fontSize: 'clamp(0.8rem, 1.4vw, 0.92rem)',
            color: 'rgba(var(--innova-white-rgb), 0.8)',
            lineHeight: 1.55,
          }}
        >
          {grants.featuredWon.map((g) => g.funder).join(' · ')}
        </motion.p>
      </div>

      {/* Right: Floating Orb + Funding directly in open space (NO rectangle!) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.86 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.22, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: 'clamp(155px, 24vw, 220px)',
            height: 'clamp(155px, 24vw, 220px)',
            margin: '0 auto 20px',
            borderRadius: '50%',
            background: isSober
              ? 'var(--innova-accent)'
              : 'linear-gradient(135deg, var(--innova-lavender-soft) 0%, var(--innova-accent) 48%, var(--innova-violet) 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: isSober
              ? '0 0 0 10px rgba(var(--innova-accent-rgb), 0.16)'
              : '0 0 65px rgba(var(--innova-accent-rgb), 0.38), inset 0 2px 14px rgba(255,255,255,0.45)',
          }}
        >
          <span
            className="font-display"
            style={{
              fontSize: 'clamp(2.3rem, 4.6vw, 3.1rem)',
              fontWeight: 900,
              color: 'var(--innova-deep)',
              lineHeight: 1,
            }}
          >
            <AnimatedCounter value={grants.successRate} decimals={1} suffix="%" />
          </span>
          <span style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--innova-deep)', marginTop: 4 }}>
            tasa de éxito
          </span>
        </div>

        <div
          className="font-display"
          style={{
            fontSize: 'clamp(1.6rem, 3.4vw, 2.3rem)',
            fontWeight: 900,
            color: 'var(--innova-white)',
            lineHeight: 1.05,
          }}
        >
          {grants.won} proyectos nuevos
        </div>
        <p style={{ fontSize: '0.9rem', color: 'rgba(var(--innova-white-rgb), 0.78)', marginTop: 6 }}>
          {grants.featuredWon.map((g) => g.funder).join(' · ')}
        </p>
      </motion.div>
    </div>
  );
};
