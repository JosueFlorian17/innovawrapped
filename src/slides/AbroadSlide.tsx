import React from 'react';
import { motion } from 'framer-motion';
import { Plane } from 'lucide-react';
import { assetUrl } from '../utils/asset';
import { usePalette } from '../theme/palettes';

interface AbroadSlideProps {
  isSober?: boolean;
}

const ABROAD_ITEMS = [
  {
    src: assetUrl('photos/extranjero-1.jpg'),
    alt: 'GBPN Policy Reform Workshop',
    caption: 'GBPN Workshop · Policy Reform',
    accent: 'var(--innova-white)',
    objectPosition: '50% 35%',
  },
  {
    src: assetUrl('photos/extranjero-2.jpg'),
    alt: 'TropMed 26 ASTMH Annual Meeting',
    caption: 'TropMed 26 · ASTMH Annual Meeting',
    accent: 'var(--innova-accent)',
    objectPosition: '50% 35%',
  },
  {
    src: assetUrl('photos/rockefeller-gabriel.png'),
    alt: 'Gabriel Carrasco en Rockefeller Foundation Bellagio Center',
    caption: 'Gabriel · Rockefeller Foundation (Bellagio)',
    accent: 'var(--innova-accent)',
    objectPosition: '50% 25%',
  },
  {
    src: assetUrl('photos/salurbal-panama.png'),
    alt: 'SALURBAL Panamá 2026',
    caption: 'SALURBAL Panamá',
    accent: 'var(--innova-white)',
    objectPosition: '50% 55%',
  },
];

export const AbroadSlide: React.FC<AbroadSlideProps> = ({ isSober = false }) => {
  const palette = usePalette();
  return (
    <div
      className="no-scrollbar"
      data-interactive="true"
      style={{
        width: '100%',
        maxHeight: '100%',
        overflowY: 'auto',
        overflowX: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        gap: 'clamp(10px, 2vh, 18px)',
        position: 'relative',
        paddingBlock: 4,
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
          opacity: 0.5,
          overflow: 'hidden',
        }}
      >
        <svg viewBox="0 0 1000 180" style={{ width: '100%', height: '100%' }} preserveAspectRatio="none">
          <path
            d="M-40,145 Q460,12 1040,68"
            fill="none"
            stroke="var(--innova-accent)"
            strokeWidth="2"
            strokeDasharray="8 8"
          />
        </svg>
        <motion.img
          src={assetUrl('photos/plane-aqua.png')}
          alt=""
          animate={{ left: ['-10%', '106%'], top: ['68%', '18%'], rotate: [-14, 4] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            width: 'clamp(64px, 7vw, 92px)',
            height: 'auto',
            filter: palette.planeFilter === 'none' ? undefined : palette.planeFilter,
          }}
        />
      </div>

      <div style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--innova-accent)', fontWeight: 700, fontSize: '0.88rem', marginBottom: 2 }}>
          <Plane size={16} />
          <span>De Lima para el mundo</span>
        </div>
        <h2 className="font-display" style={{ fontSize: 'clamp(1.55rem, 4vw, 2.7rem)', fontWeight: 900, lineHeight: 1.04 }}>
          InnovaLab en el <span style={{ color: 'var(--innova-accent)' }}>extranjero</span>
        </h2>
      </div>

      {/* 4 Real Abroad Photos (2x2 responsive grid, always bounded inside viewport) */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: 'clamp(10px, 2vw, 18px)',
          alignItems: 'start',
        }}
      >
        {ABROAD_ITEMS.map((item, idx) => (
          <motion.div
            key={item.caption}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + idx * 0.08, duration: 0.45 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 5 }}
          >
            <div
              style={{
                width: '100%',
                aspectRatio: '16 / 10',
                maxHeight: '24vh',
                borderRadius: 15,
                overflow: 'hidden',
                border: `2px solid ${isSober ? 'var(--innova-accent)' : 'rgba(255,255,255,0.32)'}`,
                boxShadow: '0 14px 30px rgba(0,0,0,0.45)',
                background: 'var(--innova-deep)',
              }}
            >
              <img
                src={item.src}
                alt={item.alt}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: item.objectPosition,
                  display: 'block',
                }}
              />
            </div>
            <div
              style={{
                fontSize: 'clamp(0.7rem, 1.35vw, 0.84rem)',
                fontWeight: 700,
                color: item.accent,
                lineHeight: 1.25,
              }}
            >
              {item.caption}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.42, duration: 0.4 }}
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          justifyContent: 'center',
          marginTop: 2,
        }}
      >
        <span
          className="liquid-pill"
          style={{
            padding: '6px 16px',
            borderRadius: 999,
            fontSize: 'clamp(0.76rem, 1.5vw, 0.88rem)',
            fontWeight: 800,
            color: 'var(--innova-accent)',
          }}
        >
          ...entre otros destinos
        </span>
      </motion.div>
    </div>
  );
};
