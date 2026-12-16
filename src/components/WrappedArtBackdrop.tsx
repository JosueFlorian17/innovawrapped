import React from 'react';
import { motion } from 'framer-motion';

export type PaletteMode = 'glass' | 'sober';

export type ArtVariant =
  | 'waiting'
  | 'countdown'
  | 'intro'
  | 'teaser'
  | 'papers'
  | 'impact'
  | 'grants'
  | 'cores'
  | 'personality'
  | 'team'
  | 'summary';

interface WrappedArtBackdropProps {
  variant: ArtVariant;
  palette: PaletteMode;
  accentColor?: string;
}

const UNIFORM_GLASS_BG = 'linear-gradient(150deg, #072d28 0%, #116258 45%, #24455d 100%)';
const UNIFORM_SOBER_BG = '#063b3b';

export const WrappedArtBackdrop: React.FC<WrappedArtBackdropProps> = ({
  variant,
  palette,
  accentColor = '#66d8c1',
}) => {
  const isSober = palette === 'sober';
  const bg = isSober ? UNIFORM_SOBER_BG : UNIFORM_GLASS_BG;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        background: bg,
        transition: 'background 0.65s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          opacity: isSober ? 0.92 : 0.85,
          transition: 'opacity 0.5s ease',
        }}
      >
        <defs>
          <linearGradient id="ribbonEmerald" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#66d8c1" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#27ba97" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#063b3b" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="ribbonViolet" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c4a7f5" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#624683" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#263954" stopOpacity="0.05" />
          </linearGradient>
          <radialGradient id="softGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={isSober ? '#66d8c1' : accentColor} stopOpacity={isSober ? '0.14' : '0.32'} />
            <stop offset="100%" stopColor={isSober ? '#063b3b' : accentColor} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sweeping curves */}
        <motion.path
          d="M-120,240 C220,60 460,420 820,220 C1120,55 1300,260 1560,120 L1560,-100 L-120,-100 Z"
          fill={isSober ? '#0d6c5c' : 'url(#ribbonEmerald)'}
          opacity={isSober ? 0.65 : 1}
          animate={{
            d: [
              'M-120,240 C220,60 460,420 820,220 C1120,55 1300,260 1560,120 L1560,-100 L-120,-100 Z',
              'M-120,180 C260,340 520,90 860,270 C1150,410 1320,140 1560,210 L1560,-100 L-120,-100 Z',
              'M-120,240 C220,60 460,420 820,220 C1120,55 1300,260 1560,120 L1560,-100 L-120,-100 Z',
            ],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.path
          d="M-120,760 C240,560 560,860 920,640 C1180,480 1340,700 1560,580 L1560,1020 L-120,1020 Z"
          fill={isSober ? '#0d6c5c' : 'url(#ribbonViolet)'}
          opacity={isSober ? 0.52 : 1}
          animate={{
            d: [
              'M-120,760 C240,560 560,860 920,640 C1180,480 1340,700 1560,580 L1560,1020 L-120,1020 Z',
              'M-120,670 C280,820 580,530 940,720 C1210,860 1350,560 1560,690 L1560,1020 L-120,1020 Z',
              'M-120,760 C240,560 560,860 920,640 C1180,480 1340,700 1560,580 L1560,1020 L-120,1020 Z',
            ],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Sober palette geometric thin accent arc */}
        {isSober && (
          <circle
            cx="720"
            cy="450"
            r="390"
            stroke="#66d8c1"
            strokeOpacity="0.16"
            strokeWidth="2"
            fill="none"
          />
        )}

        {(variant === 'grants' || variant === 'summary') && (
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '720px', originY: '450px' }}
            opacity={isSober ? 0.22 : 0.18}
          >
            <circle cx="720" cy="450" r="310" stroke="#66d8c1" strokeWidth="2" strokeDasharray="18 22" fill="none" />
            <circle
              cx="720"
              cy="450"
              r="420"
              stroke={isSober ? '#66d8c1' : '#c4a7f5'}
              strokeWidth="1.5"
              strokeDasharray="8 26"
              fill="none"
            />
          </motion.g>
        )}

        <circle cx="720" cy="450" r="420" fill="url(#softGlow)" />
      </svg>

      {/* Atmospheric glass orbs (only in 'glass' palette) */}
      {!isSober && (
        <>
          <motion.div
            animate={{ x: [0, 35, -20, 0], y: [0, -25, 25, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              top: '-10%',
              right: '-8%',
              width: '44vw',
              height: '44vw',
              minWidth: 260,
              minHeight: 260,
              borderRadius: '50%',
              background: 'rgba(102, 216, 193, 0.22)',
              filter: 'blur(95px)',
              pointerEvents: 'none',
            }}
          />
          <motion.div
            animate={{ x: [0, -30, 20, 0], y: [0, 30, -20, 0] }}
            transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              bottom: '-14%',
              left: '-10%',
              width: '48vw',
              height: '48vw',
              minWidth: 280,
              minHeight: 280,
              borderRadius: '50%',
              background: 'rgba(155, 114, 214, 0.24)',
              filter: 'blur(105px)',
              pointerEvents: 'none',
            }}
          />
        </>
      )}
    </div>
  );
};
