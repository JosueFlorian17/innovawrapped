import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { WRAPPED_DATA, type TeamMember } from '../data/wrappedData';
import { assetUrl } from '../utils/asset';
import { usePalette } from '../theme/palettes';

interface TeamOverviewSlideProps {
  onSelectMember: (memberIdx: number) => void;
  isSober?: boolean;
  isMaster?: boolean;
}

export const TeamOverviewSlide: React.FC<TeamOverviewSlideProps> = ({
  onSelectMember,
  isSober = false,
  isMaster = true,
}) => {
  const [pausedScroll, setPausedScroll] = useState(false);
  const palette = usePalette();
  const isPurple = palette.family === 'purple';

  const indexedMembers = WRAPPED_DATA.team.map((m, idx) => ({ member: m, idx }));
  const row1 = indexedMembers.slice(0, 9);
  const row2 = indexedMembers.slice(9, 18);

  const renderBubble = (item: { member: TeamMember; idx: number }, dupKey: string) => {
    const { member, idx } = item;
    return (
      <button
        key={`${member.id}-${dupKey}`}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (isMaster) onSelectMember(idx);
        }}
        style={{
          cursor: isMaster ? 'pointer' : 'default',
          border: 'none',
          background: 'transparent',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 7,
          color: 'var(--innova-white)',
          width: 'clamp(92px, 14vw, 132px)',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 'clamp(74px, 11vw, 108px)',
            height: 'clamp(74px, 11vw, 108px)',
            borderRadius: '50%',
            padding: 3.5,
            background: isSober
              ? member.id === 'gabriel'
                ? palette.teamGabrielAccent
                : member.accentColor
              : `linear-gradient(135deg, ${member.id === 'gabriel' ? palette.teamGabrielAccent : member.accentColor}, #ffffff)`,
            boxShadow: isSober
              ? `0 12px 26px rgba(0,0,0,0.45), 0 0 18px ${member.id === 'gabriel' ? palette.teamGabrielAccent : member.accentColor}45`
              : `0 12px 32px rgba(0,0,0,0.48), 0 0 24px ${member.id === 'gabriel' ? palette.teamGabrielAccent : member.accentColor}50`,
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              overflow: 'hidden',
              background: 'var(--innova-deep)',
            }}
          >
            <img
              src={member.photo}
              alt={member.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
        </div>

        <div style={{ textAlign: 'center', width: '100%' }}>
          <div
            className="font-display"
            style={{
              fontSize: 'clamp(0.74rem, 1.3vw, 0.92rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {member.name.split(' ').slice(0, 2).join(' ')}
          </div>
          <div
            style={{
              fontSize: 'clamp(0.62rem, 1vw, 0.72rem)',
              color: 'var(--innova-accent)',
              fontWeight: 600,
              marginTop: 2,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {member.badge}
          </div>
        </div>
      </button>
    );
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
        position: 'relative',
      }}
    >
      {/* Full-bleed blurred group photo background */}
      <motion.div
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1.04, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed',
          inset: -24,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      >
        <img
          src={assetUrl('team/group-photo.jpg')}
          alt="Equipo InnovaLab"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(12px) brightness(0.42) saturate(1.15)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: isSober
              ? isPurple
                ? 'linear-gradient(180deg, rgba(23,10,46,0.72) 0%, rgba(23,10,46,0.86) 100%)'
                : 'linear-gradient(180deg, rgba(6,59,59,0.68) 0%, rgba(6,59,59,0.82) 100%)'
              : isPurple
              ? 'linear-gradient(160deg, rgba(23,10,46,0.62) 0%, rgba(59,29,110,0.64) 55%, rgba(109,40,217,0.66) 100%)'
              : 'linear-gradient(160deg, rgba(9,60,54,0.58) 0%, rgba(38,57,84,0.62) 55%, rgba(98,70,131,0.65) 100%)',
          }}
        />
      </motion.div>

      {/* Content over blurred group photo */}
      <div style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          style={{
            fontSize: 'clamp(0.9rem, 1.9vw, 1.15rem)',
            fontWeight: 700,
            color: 'var(--innova-accent)',
            marginBottom: 4,
          }}
        >
          {WRAPPED_DATA.team.length} mentes, un mismo propósito
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.55 }}
          className="font-display"
          style={{
            fontSize: 'clamp(1.85rem, 4.8vw, 3.2rem)',
            fontWeight: 900,
            lineHeight: 1.02,
            color: 'var(--innova-white)',
            marginBottom: 'clamp(16px, 3vh, 28px)',
          }}
        >
          Conoce al equipo <span style={{ color: 'var(--innova-accent)' }}>InnovaLab</span>
        </motion.h2>

        {/* Auto-scrolling 2-row showcase of all 18 circular portraits */}
        <div
          data-interactive="true"
          onMouseEnter={() => setPausedScroll(true)}
          onMouseLeave={() => setPausedScroll(false)}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(14px, 2.4vh, 24px)',
            overflow: 'hidden',
            width: '100%',
            maskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
          }}
        >
          {/* Row 1: Auto-scroll left */}
          <motion.div
            animate={pausedScroll ? undefined : { x: ['0%', '-50%'] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            style={{ display: 'flex', gap: 'clamp(12px, 2vw, 22px)', width: 'max-content' }}
          >
            {[...row1, ...row1].map((item, i) => renderBubble(item, `r1-${i}`))}
          </motion.div>

          {/* Row 2: Auto-scroll right */}
          <motion.div
            animate={pausedScroll ? undefined : { x: ['-50%', '0%'] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            style={{ display: 'flex', gap: 'clamp(12px, 2vw, 22px)', width: 'max-content' }}
          >
            {[...row2, ...row2].map((item, i) => renderBubble(item, `r2-${i}`))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
