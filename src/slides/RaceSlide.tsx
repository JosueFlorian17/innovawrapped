import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Flag, Trophy } from 'lucide-react';

interface RaceSlideProps {
  mode: 'pillars' | 'quarters';
  isSober?: boolean;
}

const PILLAR_RACE_STAGES = [
  [
    { name: 'Análisis Espacial', pct: 22, color: '#66d8c1' },
    { name: 'Ciencia de Datos', pct: 34, color: '#27ba97' },
    { name: 'IA en Salud', pct: 18, color: '#c4a7f5' },
    { name: 'Evidencia para el Cambio', pct: 26, color: '#f7fffc' },
  ],
  [
    { name: 'Ciencia de Datos', pct: 52, color: '#27ba97' },
    { name: 'Análisis Espacial', pct: 48, color: '#66d8c1' },
    { name: 'IA en Salud', pct: 44, color: '#c4a7f5' },
    { name: 'Evidencia para el Cambio', pct: 39, color: '#f7fffc' },
  ],
  [
    { name: 'IA en Salud', pct: 71, color: '#c4a7f5' },
    { name: 'Análisis Espacial', pct: 69, color: '#66d8c1' },
    { name: 'Ciencia de Datos', pct: 64, color: '#27ba97' },
    { name: 'Evidencia para el Cambio', pct: 55, color: '#f7fffc' },
  ],
  [
    { name: 'Análisis Espacial', pct: 86, color: '#66d8c1' },
    { name: 'IA en Salud', pct: 83, color: '#c4a7f5' },
    { name: 'Ciencia de Datos', pct: 77, color: '#27ba97' },
    { name: 'Evidencia para el Cambio', pct: 68, color: '#f7fffc' },
  ],
  [
    { name: 'Análisis Espacial', pct: 96, color: '#66d8c1', tag: '6 papers · 12 distritos' },
    { name: 'IA en Salud', pct: 91, color: '#c4a7f5', tag: '89% precisión · 3 postas' },
    { name: 'Ciencia de Datos', pct: 86, color: '#27ba97', tag: '450 genomas · 18 modelos' },
    { name: 'Evidencia para el Cambio', pct: 78, color: '#f7fffc', tag: '6 alianzas · Campus' },
  ],
];

const QUARTER_BARS = [
  { label: 'Q1 (Ene–Mar)', papers: 3, models: 4, pct: 38 },
  { label: 'Q2 (Abr–Jun)', papers: 4, models: 6, pct: 56 },
  { label: 'Q3 (Jul–Sep)', papers: 5, models: 9, pct: 76 },
  { label: 'Q4 (Oct–Dic)', papers: 6, models: 14, pct: 100 },
];

export const RaceSlide: React.FC<RaceSlideProps> = ({ mode, isSober = false }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    setStage(0);
    if (mode !== 'pillars') return;
    const timers = [
      window.setTimeout(() => setStage(1), 1100),
      window.setTimeout(() => setStage(2), 2300),
      window.setTimeout(() => setStage(3), 3600),
      window.setTimeout(() => setStage(4), 4900),
    ];
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [mode]);

  if (mode === 'quarters') {
    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'clamp(16px, 3vh, 30px)' }}>
        <div>
          <p style={{ fontSize: 'clamp(0.92rem, 1.9vw, 1.15rem)', fontWeight: 700, color: '#66d8c1', marginBottom: 6 }}>
            Ritmo imparable trimestre a trimestre
          </p>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.85rem, 4.6vw, 3.2rem)', fontWeight: 900, lineHeight: 1.03 }}>
            Aceleramos hasta el <span style={{ color: '#66d8c1' }}>gran cierre Q4</span>.
          </h2>
        </div>

        {/* Vertical rising bar race */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'clamp(10px, 2.5vw, 24px)',
            alignItems: 'end',
            height: 'clamp(210px, 38vh, 320px)',
            paddingTop: 20,
          }}
        >
          {QUARTER_BARS.map((q, idx) => {
            const isWinner = idx === QUARTER_BARS.length - 1;
            const barColor = isWinner
              ? '#66d8c1'
              : isSober
              ? '#0d6c5c'
              : idx === 2
              ? 'linear-gradient(180deg, #c4a7f5, #624683)'
              : 'linear-gradient(180deg, #27ba97, #0d6c5c)';

            return (
              <div
                key={q.label}
                style={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + idx * 0.25 }}
                  className="font-display"
                  style={{
                    fontSize: 'clamp(0.95rem, 2vw, 1.35rem)',
                    fontWeight: 900,
                    color: isWinner ? '#66d8c1' : '#f7fffc',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  {isWinner && <Trophy size={16} color="#66d8c1" />}
                  {q.papers} papers
                </motion.div>

                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${q.pct * 0.72}%` }}
                  transition={{ duration: 0.9, delay: 0.2 + idx * 0.24, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    width: '100%',
                    maxWidth: 110,
                    borderRadius: '18px 18px 8px 8px',
                    background: barColor,
                    border: isWinner ? '2px solid #f7fffc' : '1px solid rgba(255,255,255,0.2)',
                    boxShadow: isWinner ? '0 0 36px rgba(102, 216, 193, 0.38)' : 'none',
                  }}
                />

                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 'clamp(0.72rem, 1.4vw, 0.88rem)', fontWeight: 800, color: '#f7fffc' }}>
                    {q.label.split(' ')[0]}
                  </div>
                  <div style={{ fontSize: 'clamp(0.64rem, 1.1vw, 0.75rem)', color: 'rgba(247,255,252,0.68)' }}>
                    {q.models} modelos
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const runners = PILLAR_RACE_STAGES[stage];

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'clamp(16px, 3vh, 28px)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 10 }}>
        <div>
          <p style={{ fontSize: 'clamp(0.9rem, 1.8vw, 1.12rem)', fontWeight: 700, color: '#66d8c1', marginBottom: 4 }}>
            La gran carrera de InnovaLab
          </p>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.75rem, 4.4vw, 3rem)', fontWeight: 900, lineHeight: 1.04 }}>
            4 líneas compitiendo por mayor <span style={{ color: '#66d8c1' }}>impacto</span>
          </h2>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#66d8c1', fontSize: '0.8rem', fontWeight: 700 }}>
          <Flag size={16} />
          <span>META 2026</span>
        </div>
      </div>

      {/* Animated Overtaking Sprint Track */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(14px, 2.4vh, 22px)', position: 'relative' }}>
        {runners.map((r, idx) => {
          const barColor = isSober ? '#66d8c1' : r.color;
          const isLeader = stage === PILLAR_RACE_STAGES.length - 1 && idx === 0;
          return (
            <motion.div
              key={r.name}
              layout
              transition={{ type: 'spring', stiffness: 110, damping: 18 }}
              style={{ display: 'flex', flexDirection: 'column', gap: 6 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                <span
                  className="font-display"
                  style={{
                    fontSize: 'clamp(0.95rem, 2vw, 1.2rem)',
                    fontWeight: 800,
                    color: isLeader ? '#66d8c1' : '#f7fffc',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  {isLeader && <Trophy size={16} color="#66d8c1" />}
                  {r.name}
                </span>
                <span style={{ fontSize: 'clamp(0.72rem, 1.3vw, 0.84rem)', fontWeight: 700, color: 'rgba(247,255,252,0.8)' }}>
                  {'tag' in r && r.tag ? r.tag : `${r.pct}%`}
                </span>
              </div>

              <div
                style={{
                  position: 'relative',
                  height: 16,
                  borderRadius: 999,
                  background: 'rgba(255,255,255,0.12)',
                  overflow: 'hidden',
                }}
              >
                <motion.div
                  animate={{ width: `${r.pct}%` }}
                  transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    height: '100%',
                    borderRadius: 999,
                    background: barColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    paddingRight: 4,
                  }}
                >
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: '#063b3b',
                    }}
                  />
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
