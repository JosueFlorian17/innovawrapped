import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';

interface ToolsVoteSlideProps {
  votes: Record<string, number>;
  firstVoteAt: number | null;
  revealed: boolean;
  isMaster: boolean;
  onVote: (optionId: string) => void;
  onReveal: () => void;
  onReset: () => void;
  isSober?: boolean;
}

interface LangOption {
  id: string;
  label: string;
  realPct: number;
  realDetail: string;
  isWinner?: boolean;
}

const OPTIONS: LangOption[] = [
  { id: 'r', label: 'R', realPct: 54, realDetail: 'Geoestadística, land4health y análisis espacial', isWinner: true },
  { id: 'python', label: 'Python', realPct: 24, realDetail: 'IA, modelos predictivos y automatización' },
  { id: 'sql', label: 'SQL / PostGIS', realPct: 14, realDetail: 'Bases espaciales y vigilancia' },
  { id: 'cafe', label: 'Catedrales', realPct: 8, realDetail: 'Brindis oficiales del equipo' },
];

export const ToolsVoteSlide: React.FC<ToolsVoteSlideProps> = ({
  votes,
  firstVoteAt,
  revealed,
  isMaster,
  onVote,
  onReveal,
  onReset,
  isSober = false,
}) => {
  const [now, setNow] = useState(() => Date.now());

  const totalVotes = useMemo(
    () => Object.values(votes).reduce((acc, n) => acc + n, 0),
    [votes]
  );

  useEffect(() => {
    if (firstVoteAt === null || revealed) return;
    setNow(Date.now());
    const id = window.setInterval(() => {
      setNow(Date.now());
    }, 250);
    return () => window.clearInterval(id);
  }, [firstVoteAt, revealed]);

  const revealSecondsLeft =
    firstVoteAt === null
      ? null
      : Math.max(0, Math.ceil((firstVoteAt + 5000 - now) / 1000));

  const canReveal = totalVotes > 0 && revealSecondsLeft === 0;

  return (
    <div
      className="no-scrollbar"
      style={{
        width: '100%',
        maxHeight: '100%',
        overflowY: 'auto',
        overflowX: 'hidden',
        paddingBlock: 4,
        display: 'flex',
        flexDirection: 'column',
        gap: 'clamp(10px, 2vh, 18px)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 10 }}>
        <div>
          <p style={{ fontSize: 'clamp(0.88rem, 1.8vw, 1.1rem)', fontWeight: 700, color: 'var(--innova-accent)', marginBottom: 4 }}>
            {revealed ? 'Votación del público vs. realidad' : 'Votación en vivo — ¡Toca para votar!'}
          </p>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.65rem, 4.2vw, 2.85rem)', fontWeight: 900, lineHeight: 1.04 }}>
            ¿Cuál fue el <span style={{ color: 'var(--innova-accent)' }}>idioma más hablado</span> en 2026?
          </h2>
        </div>

        <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'rgba(var(--innova-white-rgb), 0.75)' }}>
          {totalVotes} {totalVotes === 1 ? 'voto' : 'votos'} en sala
        </div>
      </div>

      {/* Interactive Voting / Comparison List */}
      <div
        data-interactive="true"
        onClick={(e) => e.stopPropagation()}
        style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(8px, 1.4vh, 13px)' }}
      >
        {OPTIONS.map((opt) => {
          const count = votes[opt.id] ?? 0;
          const votePct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
          const isRealWinner = revealed && opt.isWinner;

          return (
            <motion.button
              key={opt.id}
              type="button"
              whileHover={!revealed ? { scale: 1.01 } : undefined}
              whileTap={!revealed ? { scale: 0.985 } : undefined}
              onClick={(e) => {
                e.stopPropagation();
                if (!revealed) onVote(opt.id);
              }}
              style={{
                cursor: revealed ? 'default' : 'pointer',
                position: 'relative',
                textAlign: 'left',
                width: '100%',
                borderRadius: 18,
                padding: 'clamp(8px, 1.3vh, 12px) clamp(12px, 2vw, 16px)',
                background: isSober
                  ? isRealWinner
                    ? 'var(--innova-mid)'
                    : 'var(--innova-mid-soft)'
                  : isRealWinner
                  ? 'rgba(var(--innova-accent-rgb), 0.18)'
                  : 'rgba(255, 255, 255, 0.08)',
                border: isRealWinner
                  ? '2.5px solid var(--innova-accent)'
                  : '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: isRealWinner ? '0 0 0 4px rgba(var(--innova-accent-rgb), 0.24)' : 'none',
                color: 'var(--innova-white)',
                transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
              }}
            >
              {isRealWinner && (
                <motion.div
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: [1, 1.02, 1], opacity: 1 }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  style={{
                    position: 'absolute',
                    inset: -5,
                    borderRadius: 22,
                    border: '2px dashed var(--innova-accent)',
                    pointerEvents: 'none',
                  }}
                />
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span className="font-display" style={{ fontSize: 'clamp(1rem, 2.2vw, 1.3rem)', fontWeight: 800 }}>
                    {opt.label}
                  </span>
                  {isRealWinner && (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        padding: '3px 10px',
                        borderRadius: 999,
                        background: 'var(--innova-accent)',
                        color: 'var(--innova-deep)',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                      }}
                    >
                      <CheckCircle2 size={13} />
                      Ganador real
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, fontSize: '0.84rem', fontWeight: 700 }}>
                  <span style={{ color: 'rgba(var(--innova-white-rgb), 0.75)' }}>
                    Votos: <strong style={{ color: 'var(--innova-white)' }}>{votePct}%</strong> ({count})
                  </span>
                  {revealed && (
                    <motion.span
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      style={{ color: 'var(--innova-accent)', fontWeight: 900, fontSize: '0.95rem' }}
                    >
                      Real: {opt.realPct}%
                    </motion.span>
                  )}
                </div>
              </div>

              <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 5 }}>
                <div style={{ height: 8, borderRadius: 999, background: 'rgba(255,255,255,0.12)', overflow: 'hidden' }}>
                  <motion.div
                    animate={{ width: `${votePct}%` }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    style={{
                      height: '100%',
                      borderRadius: 999,
                      background: 'rgba(var(--innova-white-rgb), 0.72)',
                    }}
                  />
                </div>

                {revealed && (
                  <div style={{ height: 9, borderRadius: 999, background: 'rgba(255,255,255,0.12)', overflow: 'hidden' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${opt.realPct}%` }}
                      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        height: '100%',
                        borderRadius: 999,
                        background: isRealWinner
                          ? 'var(--innova-accent)'
                          : isSober
                          ? 'rgba(var(--innova-accent-rgb), 0.55)'
                          : 'linear-gradient(90deg, var(--innova-violet), var(--innova-lavender))',
                      }}
                    />
                  </div>
                )}
              </div>

              {revealed && (
                <div style={{ fontSize: '0.73rem', color: 'rgba(var(--innova-white-rgb), 0.72)', marginTop: 5 }}>
                  {opt.realDetail}
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Master Reveal Controls */}
      <div
        data-interactive="true"
        onClick={(e) => e.stopPropagation()}
        style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', paddingBottom: 6 }}
      >
        {isMaster ? (
          !revealed ? (
            <button
              type="button"
              disabled={!canReveal}
              onClick={(e) => {
                e.stopPropagation();
                if (canReveal) onReveal();
              }}
              style={{
                cursor: canReveal ? 'pointer' : 'not-allowed',
                padding: '11px 22px',
                borderRadius: 999,
                border: 'none',
                background: canReveal ? 'var(--innova-accent)' : 'rgba(255,255,255,0.16)',
                color: canReveal ? 'var(--innova-deep)' : 'rgba(var(--innova-white-rgb), 0.65)',
                fontWeight: 800,
                fontSize: '0.88rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                transition: 'all 0.25s ease',
              }}
            >
              <Sparkles size={16} />
              {totalVotes === 0
                ? 'Vota para desbloquear'
                : revealSecondsLeft !== null && revealSecondsLeft > 0
                ? `Espera ${revealSecondsLeft}s para revelar...`
                : 'Revelar resultado real'}
            </button>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onReset();
              }}
              className="liquid-pill"
              style={{
                cursor: 'pointer',
                padding: '10px 18px',
                borderRadius: 999,
                color: 'var(--innova-white)',
                fontWeight: 700,
                fontSize: '0.84rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
              }}
            >
              <RotateCcw size={15} />
              Volver a votar
            </button>
          )
        ) : (
          <span style={{ fontSize: '0.82rem', color: 'var(--innova-accent)', fontWeight: 700 }}>
            {revealed
              ? 'Resultado revelado por el presentador'
              : totalVotes === 0
              ? 'Toca una opción para enviar tu voto'
              : revealSecondsLeft !== null && revealSecondsLeft > 0
              ? `Votación abierta (${revealSecondsLeft}s)...`
              : 'Esperando al presentador para revelar...'}
          </span>
        )}
      </div>
    </div>
  );
};
