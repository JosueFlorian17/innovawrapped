import React from 'react';
import { motion } from 'framer-motion';
import { Plane } from 'lucide-react';
import { assetUrl } from '../utils/asset';

interface AbroadSlideProps {
  isSober?: boolean;
}

export const AbroadSlide: React.FC<AbroadSlideProps> = ({ isSober = false }) => {
  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 'clamp(14px, 2.6vh, 24px)',
        position: 'relative',
      }}
    >
      {/* Subtle flying airplane across top sky */}
      <div
        style={{
          position: 'fixed',
          top: '6%',
          left: 0,
          right: 0,
          height: 150,
          pointerEvents: 'none',
          zIndex: 0,
          opacity: 0.55,
          overflow: 'hidden',
        }}
      >
        <svg viewBox="0 0 1000 180" style={{ width: '100%', height: '100%' }} preserveAspectRatio="none">
          <path
            d="M-40,145 Q460,12 1040,68"
            fill="none"
            stroke="#66d8c1"
            strokeWidth="2"
            strokeDasharray="8 8"
          />
        </svg>
        <motion.img
          src={assetUrl('photos/plane-aqua.png')}
          alt=""
          animate={{ left: ['-10%', '106%'], top: ['68%', '18%'], rotate: [-14, 4] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          style={{ position: 'absolute', width: 'clamp(64px, 7vw, 92px)', height: 'auto' }}
        />
      </div>

      <div style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#66d8c1', fontWeight: 700, fontSize: '0.94rem', marginBottom: 4 }}>
          <Plane size={17} />
          <span>De Lima para el mundo</span>
        </div>
        <h2 className="font-display" style={{ fontSize: 'clamp(1.75rem, 4.4vw, 3rem)', fontWeight: 900, lineHeight: 1.04 }}>
          InnovaLab en el <span style={{ color: '#66d8c1' }}>extranjero</span>
        </h2>
      </div>

      {/* 2 Real Abroad Photos */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 'clamp(12px, 2.5vw, 24px)',
          alignItems: 'center',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.5 }}
          style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
        >
          <div
            style={{
              width: '100%',
              aspectRatio: '16 / 10',
              maxHeight: '38vh',
              borderRadius: 18,
              overflow: 'hidden',
              border: `2px solid ${isSober ? '#66d8c1' : 'rgba(255,255,255,0.32)'}`,
              boxShadow: '0 18px 40px rgba(0,0,0,0.48)',
              background: '#063b3b',
            }}
          >
            <img
              src={assetUrl('photos/extranjero-1.jpg')}
              alt="GBPN Policy Reform Workshop"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#f7fffc' }}>
            GBPN Workshop · Policy Reform
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.5 }}
          style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
        >
          <div
            style={{
              width: '100%',
              aspectRatio: '16 / 10',
              maxHeight: '38vh',
              borderRadius: 18,
              overflow: 'hidden',
              border: `2px solid ${isSober ? '#66d8c1' : 'rgba(255,255,255,0.32)'}`,
              boxShadow: '0 18px 40px rgba(0,0,0,0.48)',
              background: '#063b3b',
            }}
          >
            <img
              src={assetUrl('photos/extranjero-2.jpg')}
              alt="TropMed 26 ASTMH Annual Meeting"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#66d8c1' }}>
            TropMed 26 · ASTMH Annual Meeting
          </div>
        </motion.div>
      </div>
    </div>
  );
};
