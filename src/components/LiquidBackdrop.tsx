import React from 'react';
import { motion } from 'framer-motion';

export type SlideTheme =
  | 'intro'
  | 'papers'
  | 'grants'
  | 'cores'
  | 'team-emerald'
  | 'team-slate'
  | 'team-violet'
  | 'summary';

const THEME_PALETTES: Record<
  SlideTheme,
  {
    bg: string;
    blob1: string;
    blob2: string;
    blob3: string;
  }
> = {
  intro: {
    bg: 'radial-gradient(circle at 20% 20%, #0d594f 0%, #072c27 50%, #1a233a 100%)',
    blob1: 'rgba(39, 186, 151, 0.48)',
    blob2: 'rgba(98, 70, 131, 0.45)',
    blob3: 'rgba(70, 240, 200, 0.25)',
  },
  papers: {
    bg: 'radial-gradient(circle at 80% 15%, #167a68 0%, #093c36 52%, #1d2f49 100%)',
    blob1: 'rgba(70, 240, 200, 0.36)',
    blob2: 'rgba(39, 186, 151, 0.45)',
    blob3: 'rgba(67, 132, 212, 0.28)',
  },
  grants: {
    bg: 'linear-gradient(135deg, #093c36 0%, #23435e 48%, #5f447e 100%)',
    blob1: 'rgba(140, 92, 194, 0.48)',
    blob2: 'rgba(39, 186, 151, 0.44)',
    blob3: 'rgba(240, 196, 100, 0.22)',
  },
  cores: {
    bg: 'linear-gradient(155deg, #072c27 0%, #10554d 45%, #2a3c58 100%)',
    blob1: 'rgba(39, 186, 151, 0.5)',
    blob2: 'rgba(98, 70, 131, 0.4)',
    blob3: 'rgba(59, 232, 190, 0.3)',
  },
  'team-emerald': {
    bg: 'linear-gradient(135deg, #1b8c74 0%, #0a423c 55%, #243b55 100%)',
    blob1: 'rgba(70, 240, 200, 0.42)',
    blob2: 'rgba(39, 186, 151, 0.48)',
    blob3: 'rgba(98, 70, 131, 0.32)',
  },
  'team-slate': {
    bg: 'linear-gradient(135deg, #0d5049 0%, #263954 55%, #514074 100%)',
    blob1: 'rgba(56, 189, 178, 0.4)',
    blob2: 'rgba(116, 86, 166, 0.48)',
    blob3: 'rgba(39, 186, 151, 0.28)',
  },
  'team-violet': {
    bg: 'linear-gradient(135deg, #1b6d63 0%, #2c415d 45%, #5f447e 100%)',
    blob1: 'rgba(140, 92, 194, 0.52)',
    blob2: 'rgba(39, 186, 151, 0.38)',
    blob3: 'rgba(92, 145, 224, 0.28)',
  },
  summary: {
    bg: 'linear-gradient(135deg, #27ba97 0%, #125852 38%, #263954 68%, #624683 100%)',
    blob1: 'rgba(70, 240, 200, 0.4)',
    blob2: 'rgba(140, 92, 194, 0.5)',
    blob3: 'rgba(9, 60, 54, 0.6)',
  },
};

interface LiquidBackdropProps {
  theme: SlideTheme;
}

export const LiquidBackdrop: React.FC<LiquidBackdropProps> = ({ theme }) => {
  const palette = THEME_PALETTES[theme];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        background: palette.bg,
        transition: 'background 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Animated liquid blobs */}
      <motion.div
        key={`b1-${theme}`}
        className="blob-a"
        animate={{
          x: [0, 35, -20, 0],
          y: [0, -25, 30, 0],
          scale: [1, 1.1, 0.96, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '-12%',
          left: '-8%',
          width: '52vw',
          height: '52vw',
          minWidth: 340,
          minHeight: 340,
          background: palette.blob1,
          filter: 'blur(90px)',
          opacity: 0.78,
        }}
      />

      <motion.div
        key={`b2-${theme}`}
        className="blob-b"
        animate={{
          x: [0, -40, 25, 0],
          y: [0, 35, -25, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '-18%',
          right: '-10%',
          width: '56vw',
          height: '56vw',
          minWidth: 360,
          minHeight: 360,
          background: palette.blob2,
          filter: 'blur(105px)',
          opacity: 0.82,
        }}
      />

      <motion.div
        animate={{
          x: [0, 25, -35, 0],
          y: [0, 40, -15, 0],
        }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '34%',
          left: '36%',
          width: '32vw',
          height: '32vw',
          minWidth: 220,
          minHeight: 220,
          borderRadius: '50%',
          background: palette.blob3,
          filter: 'blur(85px)',
          opacity: 0.65,
        }}
      />

      {/* Subtle architectural grid lines inspired by geospatial & data science */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(circle at center, black 35%, transparent 90%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 35%, transparent 90%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};
