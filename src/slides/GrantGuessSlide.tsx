import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { WRAPPED_DATA } from '../data/wrappedData';

interface GrantGuessSlideProps {
  grantVotes: Record<string, number>;
  onVoteGuess: (guess: number) => void;
  isSober?: boolean;
}

const GUESS_CHOICES = [8, 15, 25, 40];

export const GrantGuessSlide: React.FC<GrantGuessSlideProps> = ({
  grantVotes,
  onVoteGuess,
  isSober = false,
}) => {
  const [myVote, setMyVote] = useState<number | null>(null);

  const totalVotes = useMemo(
    () => Object.values(grantVotes).reduce((acc, n) => acc + n, 0),
    [grantVotes]
  );

  const maxVotes = useMemo(
    () => Math.max(0, ...Object.values(grantVotes)),
    [grantVotes]
  );

  const handleVote = (num: number) => {
    setMyVote(num);
    onVoteGuess(num);
  };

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
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <p style={{ fontSize: 'clamp(0.95rem, 2vw, 1.2rem)', fontWeight: 700, color: 'var(--innova-accent)', marginBottom: 8 }}>
          Votación en vivo — ¡Toca tu apuesta!
        </p>
        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(1.85rem, 4.8vw, 3.3rem)',
            fontWeight: 900,
            lineHeight: 1.04,
            maxWidth: 700,
          }}
        >
          Postulamos a <span style={{ color: 'var(--innova-accent)' }}>{WRAPPED_DATA.grants.applied} grants</span>.
          <br />
          ¿Qué porcentaje crees que ganamos?
        </h2>
      </motion.div>

      <div
        data-interactive="true"
        onClick={(e) => e.stopPropagation()}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: 'clamp(8px, 2vw, 16px)',
          width: '100%',
          maxWidth: 560,
          justifyContent: 'center',
        }}
      >
        {GUESS_CHOICES.map((pctChoice, idx) => {
          const count = grantVotes[String(pctChoice)] ?? 0;
          const voteShare = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
          const isLeading = totalVotes > 0 && count === maxVotes;
          const isMyChoice = myVote === pctChoice;

          return (
            <motion.button
              key={pctChoice}
              type="button"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.14 + idx * 0.06, type: 'spring', stiffness: 180 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => handleVote(pctChoice)}
              style={{
                cursor: 'pointer',
                position: 'relative',
                padding: 'clamp(12px, 2vh, 20px) 6px',
                borderRadius: 20,
                background: isLeading
                  ? 'var(--innova-accent)'
                  : isSober
                  ? 'var(--innova-mid)'
                  : 'rgba(255, 255, 255, 0.1)',
                border: isMyChoice
                  ? '3px solid var(--innova-white)'
                  : isLeading
                  ? '2px solid rgba(var(--innova-white-rgb), 0.65)'
                  : '1.5px solid rgba(255, 255, 255, 0.24)',
                boxShadow: isMyChoice ? '0 0 0 4px rgba(var(--innova-accent-rgb), 0.4)' : 'none',
                color: isLeading ? 'var(--innova-deep)' : 'var(--innova-white)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 4,
                transition: 'all 0.2s ease',
              }}
            >
              {isMyChoice && (
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  style={{
                    position: 'absolute',
                    top: -10,
                    padding: '2px 8px',
                    borderRadius: 999,
                    background: 'var(--innova-white)',
                    color: 'var(--innova-deep)',
                    fontSize: '0.62rem',
                    fontWeight: 900,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 3,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.35)',
                  }}
                >
                  <Check size={10} strokeWidth={3} />
                  Tu voto
                </motion.span>
              )}

              <span
                className="font-display"
                style={{ fontSize: 'clamp(1.45rem, 3.4vw, 2.15rem)', fontWeight: 900, lineHeight: 1 }}
              >
                {pctChoice}%
              </span>
              <span style={{ fontSize: '0.72rem', fontWeight: 800, opacity: 0.88 }}>
                {voteShare}% ({count})
              </span>
            </motion.button>
          );
        })}
      </div>

      <p style={{ fontSize: '0.9rem', color: myVote !== null ? 'var(--innova-accent)' : 'rgba(var(--innova-white-rgb), 0.78)', fontWeight: 700 }}>
        {myVote !== null
          ? `✓ Votaste por ${myVote}% · ${totalVotes} ${totalVotes === 1 ? 'voto' : 'votos'}`
          : totalVotes > 0
          ? `${totalVotes} ${totalVotes === 1 ? 'voto' : 'votos'} · Toca un porcentaje para votar`
          : 'Toca un porcentaje para enviar tu voto'}
      </p>
    </div>
  );
};
