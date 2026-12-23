import React from 'react';
import { motion } from 'framer-motion';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { WRAPPED_DATA } from '../data/wrappedData';

interface ImpactSlideProps {
  isSober?: boolean;
}

export const ImpactSlide: React.FC<ImpactSlideProps> = ({ isSober = false }) => {
  const { impact } = WRAPPED_DATA;

  const stats = [
    { value: impact.districts, label: 'distritos amazónicos mapeados', accent: 'var(--innova-accent)' },
    { value: 4820, label: 'kilómetros de trabajo territorial', suffix: ' km', accent: 'var(--innova-white)' },
    { value: impact.genomes, label: 'genomas regionales secuenciados', accent: isSober ? 'var(--innova-accent)' : 'var(--innova-lavender)' },
    { value: impact.ruralClinics, label: 'postas rurales con IA offline', accent: 'var(--innova-accent)' },
  ];

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 'clamp(18px, 3.5vh, 36px)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p style={{ fontSize: 'clamp(0.95rem, 2vw, 1.2rem)', fontWeight: 700, color: 'var(--innova-accent)', marginBottom: 6 }}>
          No todo ocurrió frente a una pantalla.
        </p>
        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 900,
            lineHeight: 1.02,
            color: 'var(--innova-white)',
          }}
        >
          Nuestra ciencia cruzó el mapa.
        </h2>
      </motion.div>

      {/* Open 2x2 typographic impact grid (zero boxes!) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: 'clamp(18px, 3vh, 30px) clamp(20px, 4vw, 48px)',
        }}
      >
        {stats.map((st, idx) => (
          <motion.div
            key={st.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 + idx * 0.1, duration: 0.5 }}
            style={{
              borderLeft: `3px solid ${st.accent}`,
              paddingLeft: 16,
            }}
          >
            <div
              className="font-display"
              style={{
                fontSize: 'clamp(2.4rem, 5.5vw, 3.8rem)',
                fontWeight: 900,
                lineHeight: 0.95,
                color: st.accent,
              }}
            >
              <AnimatedCounter value={st.value} suffix={st.suffix ?? ''} />
            </div>
            <div
              style={{
                marginTop: 6,
                fontSize: 'clamp(0.84rem, 1.5vw, 1rem)',
                fontWeight: 600,
                color: 'rgba(var(--innova-white-rgb), 0.84)',
                lineHeight: 1.35,
              }}
            >
              {st.label}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
