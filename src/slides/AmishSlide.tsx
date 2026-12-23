import React from 'react';
import { motion } from 'framer-motion';
import { assetUrl } from '../utils/asset';

interface AmishSlideProps {
  isSober?: boolean;
}

export const AmishSlide: React.FC<AmishSlideProps> = ({ isSober = false }) => {
  return (
    <div className="wrapped-split">
      {/* Left: Editorial Headline */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p style={{ fontSize: 'clamp(0.95rem, 2vw, 1.2rem)', fontWeight: 700, color: 'var(--innova-accent)', marginBottom: 8 }}>
          Momentos inolvidables del año
        </p>
        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(1.9rem, 4.8vw, 3.3rem)',
            fontWeight: 900,
            lineHeight: 1.03,
            color: 'var(--innova-white)',
          }}
        >
          Hicimos una sesión de fotos de una{' '}
          <span style={{ color: 'var(--innova-accent)' }}>familia Amish</span>.
        </h2>
        <p style={{ marginTop: 14, fontSize: '0.96rem', color: 'rgba(var(--innova-white-rgb), 0.8)', lineHeight: 1.5 }}>
          Todos de camisa blanca y jean combinados en el laboratorio para inmortalizar el 2026.
        </p>
      </motion.div>

      {/* Right: Real Amish Family Photo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        style={{
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: 'clamp(220px, 44vw, 330px)',
            aspectRatio: '3 / 4',
            maxHeight: '58vh',
            borderRadius: 22,
            overflow: 'hidden',
            border: `2.5px solid ${isSober ? 'var(--innova-accent)' : 'rgba(255,255,255,0.4)'}`,
            boxShadow: '0 24px 56px rgba(0, 0, 0, 0.55)',
            background: 'var(--innova-deep)',
          }}
        >
          <img
            src={assetUrl('photos/amish-family.jpg')}
            alt="Sesión familia Amish InnovaLab"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
      </motion.div>
    </div>
  );
};
