import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { MemberMotif, TeamMember } from '../data/wrappedData';
import { assetUrl } from '../utils/asset';
import { usePalette } from '../theme/palettes';

interface MemberSlideProps {
  member: TeamMember;
  index: number;
  total: number;
  allMembers: TeamMember[];
  onSelectMember: (memberIdx: number) => void;
  isSober?: boolean;
  isMaster?: boolean;
}

type IntroKind = 'plane' | 'rings' | 'grad' | 'book' | 'wave';

function getIntroKind(member: TeamMember): IntroKind {
  if (member.id === 'gabriel' || member.id === 'yoma') return 'plane';
  if (member.motif === 'love') return 'rings';
  if (member.motif === 'thesis' || member.motif === 'honor') return 'grad';
  if (member.motif === 'hydro' || member.motif === 'welcome') return 'wave';
  return 'book';
}

const RING_THEMES: Record<
  string,
  {
    leftStops: [string, string, string];
    rightStops: [string, string, string];
    gemFill: string;
    gemStroke: string;
    sparkle: string;
    backdropLeft: string;
    backdropRight: string;
  }
> = {
  penny: {
    leftStops: ['#ffe4ec', '#f472b6', '#be185d'],
    rightStops: ['#fff7d6', '#fbbf24', '#b45309'],
    gemFill: '#fff1f7',
    gemStroke: '#f472b6',
    sparkle: '#fde68a',
    backdropLeft: '#f472b6',
    backdropRight: '#fbbf24',
  },
  jl: {
    leftStops: ['#e0f2fe', '#60a5fa', '#1d4ed8'],
    rightStops: ['#ecfdf5', '#34d399', '#047857'],
    gemFill: '#eff6ff',
    gemStroke: '#60a5fa',
    sparkle: '#bae6fd',
    backdropLeft: '#60a5fa',
    backdropRight: '#34d399',
  },
};

const IntroEmblem: React.FC<{ kind: IntroKind; color: string; memberId: string }> = ({
  kind,
  color,
  memberId,
}) => {
  const palette = usePalette();
  const ringTheme = RING_THEMES[memberId] ?? {
    leftStops: ['#fff7d6', '#f5c96b', '#b88428'] as [string, string, string],
    rightStops: ['#ffffff', color, palette.mid] as [string, string, string],
    gemFill: palette.family === 'purple' ? '#f3e8ff' : '#e6fffb',
    gemStroke: color,
    sparkle: '#fff7d6',
    backdropLeft: color,
    backdropRight: '#f5c96b',
  };
  const leftGradId = `ringBandLeft-${memberId}`;
  const rightGradId = `ringBandRight-${memberId}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.25 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 14,
      }}
    >
      {kind === 'plane' && (
        <div style={{ position: 'relative', width: 200, height: 120 }}>
          <svg viewBox="0 0 200 120" width="200" height="120" style={{ overflow: 'visible' }}>
            <motion.path
              d="M12,96 Q95,18 182,36"
              fill="none"
              stroke="var(--innova-accent)"
              strokeWidth="3.5"
              strokeDasharray="7 7"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />
          </svg>
          <motion.img
            src={assetUrl('photos/plane-aqua.png')}
            alt="Avión"
            initial={{ x: -10, y: 66, rotate: -18, opacity: 0 }}
            animate={{ x: 118, y: 8, rotate: -4, opacity: 1 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: 82,
              height: 'auto',
              pointerEvents: 'none',
              filter: palette.planeFilter === 'none' ? undefined : palette.planeFilter,
            }}
          />
        </div>
      )}

      {kind === 'rings' && (
        <svg viewBox="0 0 200 140" width="180" height="126" style={{ overflow: 'visible' }}>
          <defs>
            <linearGradient id={leftGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={ringTheme.leftStops[0]} />
              <stop offset="45%" stopColor={ringTheme.leftStops[1]} />
              <stop offset="100%" stopColor={ringTheme.leftStops[2]} />
            </linearGradient>
            <linearGradient id={rightGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={ringTheme.rightStops[0]} />
              <stop offset="50%" stopColor={ringTheme.rightStops[1]} />
              <stop offset="100%" stopColor={ringTheme.rightStops[2]} />
            </linearGradient>
          </defs>

          {/* Left ring */}
          <motion.g
            initial={{ x: -24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <circle cx="80" cy="80" r="34" fill="none" stroke={`url(#${leftGradId})`} strokeWidth="8" />
            <circle cx="80" cy="80" r="34" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
          </motion.g>

          {/* Right ring with faceted diamond */}
          <motion.g
            initial={{ x: 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <circle cx="120" cy="80" r="34" fill="none" stroke={`url(#${rightGradId})`} strokeWidth="8" />
            <circle cx="120" cy="80" r="34" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
            {/* Faceted Diamond */}
            <motion.g
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.15, 1] }}
              transition={{ delay: 0.3, duration: 0.45 }}
              style={{ originX: '120px', originY: '36px' }}
            >
              <polygon
                points="108,34 114,26 126,26 132,34 120,46"
                fill={ringTheme.gemFill}
                stroke={ringTheme.gemStroke}
                strokeWidth="1.5"
              />
              <polyline points="108,34 132,34" stroke={ringTheme.gemStroke} strokeWidth="1.2" fill="none" />
              <polyline points="114,26 120,34 126,26" stroke={ringTheme.gemStroke} strokeWidth="1.1" fill="none" />
            </motion.g>
          </motion.g>

          {/* Sparkle rays */}
          {[
            { x1: 120, y1: 12, x2: 120, y2: 20 },
            { x1: 100, y1: 18, x2: 106, y2: 24 },
            { x1: 140, y1: 18, x2: 134, y2: 24 },
          ].map((ray, i) => (
            <motion.line
              key={i}
              x1={ray.x1}
              y1={ray.y1}
              x2={ray.x2}
              y2={ray.y2}
              stroke={ringTheme.sparkle}
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.4] }}
              transition={{ delay: 0.45 + i * 0.08, duration: 0.6 }}
            />
          ))}
        </svg>
      )}

      {kind === 'grad' && (
        <svg viewBox="0 0 140 120" width="130" height="110">
          <motion.polygon
            points="70,20 126,46 70,72 14,46"
            fill={color}
            initial={{ y: -18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.55 }}
          />
          <motion.path
            d="M34,57 L34,86 C34,94 106,94 106,86 L106,57"
            fill="none"
            stroke="var(--innova-white)"
            strokeWidth="5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          />
          <motion.line
            x1="118"
            y1="49"
            x2="118"
            y2="86"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 0.3 }}
          />
        </svg>
      )}

      {kind === 'book' && (
        <svg viewBox="0 0 150 110" width="140" height="102">
          <motion.path
            d="M75,30 C52,18 24,22 14,30 L14,88 C28,80 54,78 75,90"
            fill="none"
            stroke={color}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7 }}
          />
          <motion.path
            d="M75,30 C98,18 126,22 136,30 L136,88 C122,80 96,78 75,90 Z"
            fill="none"
            stroke="var(--innova-white)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          />
          <line x1="75" y1="30" x2="75" y2="90" stroke={color} strokeWidth="4" strokeLinecap="round" />
        </svg>
      )}

      {kind === 'wave' && (
        <svg viewBox="0 0 160 110" width="145" height="100">
          {[0, 1, 2].map((i) => (
            <motion.path
              key={i}
              d={`M15,${36 + i * 20} Q50,${18 + i * 20} 80,${36 + i * 20} T145,${36 + i * 20}`}
              fill="none"
              stroke={i === 1 ? 'var(--innova-white)' : color}
              strokeWidth="5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            />
          ))}
        </svg>
      )}
    </motion.div>
  );
};

const RISING_HEARTS = [
  { left: '8%', size: 22, delay: 0, duration: 5.8 },
  { left: '19%', size: 16, delay: 1.4, duration: 6.4 },
  { left: '32%', size: 20, delay: 0.7, duration: 5.4 },
  { left: '68%', size: 18, delay: 1.1, duration: 6.0 },
  { left: '80%', size: 24, delay: 0.3, duration: 5.6 },
  { left: '91%', size: 16, delay: 2.0, duration: 6.6 },
];

const MemberBackdropMotif: React.FC<{
  motif: MemberMotif;
  memberId: string;
  isSober: boolean;
  accent: string;
}> = ({ motif, memberId, isSober, accent }) => {
  const palette = usePalette();
  const loveTheme = RING_THEMES[memberId];
  const primary = loveTheme ? loveTheme.backdropLeft : accent;
  const secondary = loveTheme
    ? loveTheme.backdropRight
    : isSober
    ? palette.accent
    : palette.lavender;

  // Flying airplane background for international travelers (Gabriel -> Italy, Yoma -> International Congress)
  if (memberId === 'gabriel' || memberId === 'yoma') {
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
          overflow: 'hidden',
          opacity: isSober ? 0.7 : 0.62,
        }}
      >
        <svg
          viewBox="0 0 1000 500"
          style={{ width: '100%', height: '100%' }}
          preserveAspectRatio="none"
        >
          <path
            d="M-40,390 Q460,90 1040,170"
            fill="none"
            stroke="var(--innova-accent)"
            strokeWidth="2.5"
            strokeDasharray="10 10"
            opacity="0.7"
          />
        </svg>
        <motion.img
          src={assetUrl('photos/plane-aqua.png')}
          alt=""
          animate={{
            left: ['-12%', '108%'],
            top: ['72%', '24%'],
            rotate: [-16, -2],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            width: 'clamp(70px, 9vw, 110px)',
            height: 'auto',
            filter: palette.planeFilter === 'none' ? undefined : palette.planeFilter,
          }}
        />
      </div>
    );
  }

  switch (motif) {
    // Rising hearts + subtle centered rings (100% visible on narrow mobile too!)
    case 'love':
      return (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 0,
            overflow: 'hidden',
          }}
        >
          <svg
            viewBox="0 0 500 500"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: isSober ? 0.42 : 0.32 }}
            preserveAspectRatio="xMidYMid meet"
          >
            <motion.circle
              cx="220"
              cy="250"
              r="110"
              fill="none"
              stroke={secondary}
              strokeWidth="3.5"
              animate={{ cx: [216, 228, 216] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              cx="280"
              cy="250"
              r="110"
              fill="none"
              stroke={primary}
              strokeWidth="3.5"
              animate={{ cx: [284, 272, 284] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>

          {RISING_HEARTS.map((h, i) => (
            <motion.svg
              key={i}
              viewBox="0 0 32 32"
              width={h.size}
              height={h.size}
              initial={{ y: '105vh', opacity: 0 }}
              animate={{
                y: '-12vh',
                opacity: [0, 0.75, 0.75, 0],
                x: [0, i % 2 === 0 ? 12 : -12, 0],
              }}
              transition={{
                duration: h.duration,
                delay: h.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                position: 'absolute',
                left: h.left,
                top: 0,
              }}
            >
              <path
                d="M16 28 C16 28 3 19 3 10.5 C3 6.4 6.2 3.5 10 3.5 C12.6 3.5 14.8 4.9 16 7 C17.2 4.9 19.4 3.5 22 3.5 C25.8 3.5 29 6.4 29 10.5 C29 19 16 28 16 28 Z"
                fill={i % 2 === 0 ? secondary : primary}
              />
            </motion.svg>
          ))}
        </div>
      );

    case 'hydro':
      return (
        <svg
          viewBox="0 0 900 500"
          style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0, opacity: isSober ? 0.55 : 0.44 }}
          preserveAspectRatio="xMidYMid slice"
        >
          {[0, 1, 2, 3].map((waveIdx) => (
            <motion.path
              key={waveIdx}
              d={`M-50,${180 + waveIdx * 42} Q180,${90 + waveIdx * 18} 450,250 T950,${220 - waveIdx * 18}`}
              fill="none"
              stroke={waveIdx % 2 === 0 ? secondary : primary}
              strokeWidth={waveIdx === 1 ? 5 : 2.5}
              animate={{
                d: [
                  `M-50,${180 + waveIdx * 42} Q180,${90 + waveIdx * 18} 450,250 T950,${220 - waveIdx * 18}`,
                  `M-50,${230 + waveIdx * 24} Q220,${360 - waveIdx * 20} 450,250 T950,${270 + waveIdx * 14}`,
                  `M-50,${180 + waveIdx * 42} Q180,${90 + waveIdx * 18} 450,250 T950,${220 - waveIdx * 18}`,
                ],
              }}
              transition={{ duration: 8 + waveIdx * 1.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </svg>
      );

    case 'honor':
      return (
        <svg
          viewBox="0 0 600 600"
          style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0, opacity: isSober ? 0.42 : 0.34 }}
          preserveAspectRatio="xMidYMid slice"
        >
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '300px', originY: '300px' }}
          >
            {Array.from({ length: 14 }).map((_, i) => (
              <polygon
                key={i}
                points="300,300 225,-650 375,-650"
                fill={i % 2 === 0 ? secondary : primary}
                opacity={i % 2 === 0 ? 0.32 : 0.18}
                transform={`rotate(${i * (360 / 14)} 300 300)`}
              />
            ))}
          </motion.g>
        </svg>
      );

    case 'diplomacy':
      return (
        <svg
          viewBox="0 0 500 500"
          style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0, opacity: isSober ? 0.5 : 0.38 }}
          preserveAspectRatio="xMidYMid meet"
        >
          {[65, 120, 180].map((rx, i) => (
            <motion.ellipse
              key={rx}
              cx="250"
              cy="250"
              rx={rx}
              ry="180"
              fill="none"
              stroke={i % 2 === 0 ? secondary : primary}
              strokeWidth="2"
              animate={{ rx: [rx, rx + 10, rx] }}
              transition={{ duration: 7 + i, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
          <circle cx="250" cy="250" r="180" fill="none" stroke={secondary} strokeWidth="2.5" />
        </svg>
      );

    case 'teaching':
      return (
        <svg
          viewBox="0 0 800 500"
          style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0, opacity: isSober ? 0.5 : 0.36 }}
          preserveAspectRatio="xMidYMid slice"
        >
          {[-120, -20, 80, 180, 280].map((offset, i) => (
            <motion.rect
              key={offset}
              x={offset}
              y="-120"
              width="48"
              height="760"
              rx="24"
              fill={i % 2 === 0 ? primary : secondary}
              opacity={i % 2 === 0 ? 0.34 : 0.22}
              transform="rotate(-22 400 250)"
              animate={{ x: [offset, offset + 16, offset] }}
              transition={{ duration: 7 + i, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </svg>
      );

    case 'welcome':
      return (
        <svg
          viewBox="0 0 600 600"
          style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0, opacity: isSober ? 0.48 : 0.4 }}
          preserveAspectRatio="xMidYMid meet"
        >
          {[95, 145, 195, 245].map((r, i) => (
            <motion.circle
              key={r}
              cx="300"
              cy="300"
              r={r}
              fill="none"
              stroke={i % 2 === 0 ? secondary : primary}
              strokeWidth={3}
              animate={{ scale: [0.95, 1.06, 0.95], opacity: [0.35, 0.75, 0.35] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '300px', originY: '300px' }}
            />
          ))}
        </svg>
      );

    case 'dream-msc':
      return (
        <svg
          viewBox="0 0 600 600"
          style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0, opacity: isSober ? 0.48 : 0.36 }}
          preserveAspectRatio="xMidYMid meet"
        >
          {[175, 235, 295, 355].map((size, i) => (
            <motion.rect
              key={size}
              x={300 - size / 2}
              y={300 - size / 2}
              width={size}
              height={size}
              rx="22"
              fill="none"
              stroke={i % 2 === 0 ? secondary : primary}
              strokeWidth={i === 1 ? 3.5 : 2}
              transform={`rotate(${45 + i * 8} 300 300)`}
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '300px', originY: '300px' }}
            />
          ))}
        </svg>
      );

    case 'phd':
      return (
        <svg
          viewBox="0 0 600 600"
          style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0, opacity: isSober ? 0.48 : 0.38 }}
          preserveAspectRatio="xMidYMid meet"
        >
          {[115, 165, 215, 265].map((r, i) => (
            <motion.circle
              key={r}
              cx="300"
              cy="300"
              r={r}
              fill="none"
              stroke={i % 2 === 0 ? secondary : primary}
              strokeWidth={i === 0 ? 4.5 : 2.5}
              strokeDasharray={i % 2 === 1 ? '16 12' : undefined}
              animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
              transition={{ duration: 40 + i * 8, repeat: Infinity, ease: 'linear' }}
              style={{ originX: '300px', originY: '300px' }}
            />
          ))}
        </svg>
      );

    case 'fellowship':
    case 'thesis':
    default:
      return (
        <svg
          viewBox="0 0 800 800"
          style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0, opacity: isSober ? 0.34 : 0.26 }}
          preserveAspectRatio="xMidYMid slice"
        >
          {Array.from({ length: 10 }).map((_, row) =>
            Array.from({ length: 10 }).map((__, col) =>
              (row + col) % 2 === 0 ? (
                <motion.rect
                  key={`${row}-${col}`}
                  x={col * 82}
                  y={row * 82}
                  width="60"
                  height="60"
                  rx="10"
                  fill={(row * col) % 3 === 0 ? secondary : primary}
                  animate={{ opacity: [0.32, 0.72, 0.32] }}
                  transition={{ duration: 4 + ((row + col) % 3), repeat: Infinity, ease: 'easeInOut' }}
                />
              ) : null
            )
          )}
        </svg>
      );
  }
};

export const MemberSlide: React.FC<MemberSlideProps> = ({
  member,
  index,
  allMembers,
  onSelectMember,
  isSober = false,
  isMaster = true,
}) => {
  const [showIntro, setShowIntro] = useState(true);
  const palette = usePalette();
  const memberAccent = member.id === 'gabriel' ? palette.teamGabrielAccent : member.accentColor;
  const accentText = isSober ? 'var(--innova-accent)' : memberAccent;
  const introKind = getIntroKind(member);

  useEffect(() => {
    setShowIntro(true);
    const timer = window.setTimeout(() => setShowIntro(false), 1150);
    return () => window.clearTimeout(timer);
  }, [member.id]);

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
        gap: 'clamp(10px, 2vh, 18px)',
        position: 'relative',
      }}
    >
      {/* Achievement-matched animated background motif */}
      <MemberBackdropMotif
        motif={member.motif}
        memberId={member.id}
        isSober={isSober}
        accent={memberAccent}
      />

      <AnimatePresence mode="wait">
        {showIntro ? (
          <IntroEmblem key={`intro-${member.id}`} kind={introKind} color={memberAccent} memberId={member.id} />
        ) : (
          <motion.div
            key={`content-${member.id}`}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 'clamp(10px, 2vh, 18px)',
              width: '100%',
            }}
          >
            {/* Top heading */}
            <div>
              <div
                className="font-display"
                style={{
                  fontSize: 'clamp(1.1rem, 2.6vw, 1.6rem)',
                  fontWeight: 800,
                  color: 'var(--innova-accent)',
                  lineHeight: 1.1,
                }}
              >
                Logros del Equipo
              </div>
              <div
                className="font-display"
                style={{
                  fontSize: 'clamp(1.65rem, 4.2vw, 2.6rem)',
                  fontWeight: 900,
                  color: 'var(--innova-white)',
                  lineHeight: 1.1,
                  marginTop: 2,
                }}
              >
                {member.name}
              </div>
              <div
                style={{
                  fontSize: 'clamp(0.78rem, 1.4vw, 0.92rem)',
                  fontWeight: 600,
                  color: accentText,
                  marginTop: 3,
                }}
              >
                {member.role}
              </div>
            </div>

            {/* Clean Editorial Square Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{
                width: 'clamp(118px, min(32vw, 25vh), 220px)',
                height: 'clamp(118px, min(32vw, 25vh), 220px)',
                borderRadius: 18,
                overflow: 'hidden',
                border: `2px solid ${isSober ? 'var(--innova-accent)' : 'rgba(255,255,255,0.34)'}`,
                boxShadow: isSober
                  ? '0 22px 48px rgba(0, 0, 0, 0.55)'
                  : `0 24px 55px rgba(0, 0, 0, 0.55), 0 0 42px ${memberAccent}30`,
                background: 'var(--innova-deep)',
              }}
            >
              <img
                src={member.photo}
                alt={member.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </motion.div>

            {/* Bottom Joji-style stacked metrics */}
            <div style={{ maxWidth: 600, paddingInline: 8 }}>
              <div style={{ fontSize: 'clamp(0.84rem, 1.5vw, 0.96rem)', fontWeight: 600, color: 'var(--innova-accent)' }}>
                {member.topMetricLabel}
              </div>
              <div
                className="font-display"
                style={{
                  fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                  fontWeight: 900,
                  color: accentText,
                  lineHeight: 1.05,
                  marginTop: 2,
                }}
              >
                {member.topMetricValue}
              </div>

              <div
                style={{
                  fontSize: 'clamp(0.76rem, 1.4vw, 0.88rem)',
                  fontWeight: 600,
                  color: 'var(--innova-accent)',
                  marginTop: 10,
                }}
              >
                Logro 2026
              </div>
              <div
                className="font-display"
                style={{
                  fontSize: 'clamp(0.95rem, 2.1vw, 1.28rem)',
                  fontWeight: 900,
                  color: 'var(--innova-white)',
                  lineHeight: 1.22,
                  letterSpacing: '-0.01em',
                  marginTop: 2,
                }}
              >
                {member.headlineAchievement}
              </div>
            </div>

            {/* Compact counter + scrollable quick-jump member portraits (18 members) */}
            <div
              data-interactive="true"
              className="no-scrollbar"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                marginTop: 2,
                maxWidth: '100%',
                overflowX: 'auto',
                paddingInline: 8,
              }}
            >
              <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--innova-accent)', marginRight: 4, flexShrink: 0 }}>
                {index + 1}/{allMembers.length}
              </span>
              {allMembers.map((m, mIdx) => {
                const active = mIdx === index;
                const dotAccent = m.id === 'gabriel' ? palette.teamGabrielAccent : m.accentColor;
                return (
                  <button
                    key={m.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isMaster) onSelectMember(mIdx);
                    }}
                    title={m.name}
                    style={{
                      cursor: isMaster ? 'pointer' : 'default',
                      padding: 0,
                      width: active ? 28 : 20,
                      height: active ? 28 : 20,
                      borderRadius: '50%',
                      overflow: 'hidden',
                      border: active ? `2.5px solid ${dotAccent}` : `1.5px solid ${dotAccent}88`,
                      opacity: active ? 1 : 0.5,
                      transition: 'all 0.2s ease',
                      background: 'var(--innova-deep)',
                      flexShrink: 0,
                    }}
                  >
                    <img src={m.photo} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
