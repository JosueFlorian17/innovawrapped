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
            color: '#f7fffc',
          }}
        >
          Postulamos a{' '}
          <span style={{ color: 'rgba(247, 255, 252, 0.72)' }}>
            <AnimatedCounter value={grants.applied} /> grants.
          </span>
          <br />
          <span style={{ color: '#66d8c1' }}>
            ¡Récord! Y ganamos <AnimatedCounter value={grants.won} />.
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
              background: '#66d8c1',
              color: '#063b3b',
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
              <span style={{ color: 'rgba(247,255,252,0.76)' }}>Postulaciones enviadas</span>
              <span>{grants.applied}</span>
            </div>
            <div style={{ height: 11, borderRadius: 999, background: 'rgba(255,255,255,0.14)', overflow: 'hidden' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.9, delay: 0.25 }}
                style={{ height: '100%', borderRadius: 999, background: 'rgba(247,255,252,0.78)' }}
              />
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 700, marginBottom: 7 }}>
              <span style={{ color: '#66d8c1' }}>Adjudicados este año</span>
              <span style={{ color: '#66d8c1' }}>{grants.won}</span>
            </div>
            <div style={{ height: 11, borderRadius: 999, background: 'rgba(255,255,255,0.14)', overflow: 'hidden' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(grants.won / grants.applied) * 100}%` }}
                transition={{ duration: 1.05, delay: 0.35 }}
                style={{
                  height: '100%',
                  borderRadius: 999,
                  background: isSober ? '#66d8c1' : 'linear-gradient(90deg, #0d6c5c, #66d8c1)',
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
            color: 'rgba(247, 255, 252, 0.8)',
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
              ? '#66d8c1'
              : 'linear-gradient(135deg, #66d8c1 0%, #27ba97 48%, #624683 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: isSober
              ? '0 0 0 10px rgba(102, 216, 193, 0.16)'
              : '0 0 65px rgba(102, 216, 193, 0.38), inset 0 2px 14px rgba(255,255,255,0.45)',
          }}
        >
          <span
            className="font-display"
            style={{
              fontSize: 'clamp(2.3rem, 4.6vw, 3.1rem)',
              fontWeight: 900,
              color: '#063b3b',
              lineHeight: 1,
            }}
          >
            <AnimatedCounter value={grants.successRate} decimals={1} suffix="%" />
          </span>
          <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#063b3b', marginTop: 4 }}>
            tasa de éxito
          </span>
        </div>

        <div
          className="font-display"
          style={{
            fontSize: 'clamp(2rem, 4.2vw, 2.9rem)',
            fontWeight: 900,
            color: '#f7fffc',
            lineHeight: 1,
          }}
        >
          {grants.totalFunding}
        </div>
        <p style={{ fontSize: '0.9rem', color: 'rgba(247,255,252,0.78)', marginTop: 6 }}>
          en financiamiento competitivo · {grants.inReview} en evaluación
        </p>
      </motion.div>
    </div>
  );
};
