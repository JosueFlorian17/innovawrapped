import React from 'react';
import { motion } from 'framer-motion';

interface TeaserSlideProps {
  eyebrow?: string;
  headline: string;
  highlight?: string;
  subline?: string;
  styleMode?: 'steps' | 'kinetic' | 'aura';
  isSober?: boolean;
}

export const TeaserSlide: React.FC<TeaserSlideProps> = ({
  eyebrow,
  headline,
  highlight,
  subline,
  styleMode = 'kinetic',
  isSober = false,
}) => {
  const c1 = isSober ? 'var(--innova-mid)' : 'var(--innova-secondary)';
  const c2 = isSober ? 'var(--innova-accent)' : 'var(--innova-violet)';
  const c3 = 'var(--innova-accent)';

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
      {/* Cascading corner step-blocks inspired by Image 3 ("113 changes") */}
      {styleMode === 'steps' && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          {[0, 1, 2, 3].map((row) =>
            Array.from({ length: 4 - row }).map((_, col) => {
              const color = (row + col) % 2 === 0 ? c1 : c2;
              const blockSize = 'clamp(22px, 5.2vw, 48px)';
              const topOffset = `calc(${row} * ${blockSize})`;
              const leftOffset = `calc(${col} * ${blockSize})`;

              return (
                <React.Fragment key={`${row}-${col}`}>
                  {/* Top-Left staircase */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 0.92, scale: 1 }}
                    transition={{ delay: (row + col) * 0.05, duration: 0.35 }}
                    style={{
                      position: 'absolute',
                      top: topOffset,
                      left: leftOffset,
                      width: blockSize,
                      height: blockSize,
                      background: isSober
                        ? color
                        : `linear-gradient(90deg, ${color}, ${c3})`,
                    }}
                  />
                  {/* Top-Right staircase */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 0.92, scale: 1 }}
                    transition={{ delay: (row + col) * 0.05, duration: 0.35 }}
                    style={{
                      position: 'absolute',
                      top: topOffset,
                      right: leftOffset,
                      width: blockSize,
                      height: blockSize,
                      background: isSober
                        ? color
                        : `linear-gradient(270deg, ${color}, ${c3})`,
                    }}
                  />
                  {/* Bottom-Left staircase */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 0.92, scale: 1 }}
                    transition={{ delay: (row + col) * 0.05, duration: 0.35 }}
                    style={{
                      position: 'absolute',
                      bottom: topOffset,
                      left: leftOffset,
                      width: blockSize,
                      height: blockSize,
                      background: isSober
                        ? color
                        : `linear-gradient(90deg, ${color}, ${c3})`,
                    }}
                  />
                  {/* Bottom-Right staircase */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 0.92, scale: 1 }}
                    transition={{ delay: (row + col) * 0.05, duration: 0.35 }}
                    style={{
                      position: 'absolute',
                      bottom: topOffset,
                      right: leftOffset,
                      width: blockSize,
                      height: blockSize,
                      background: isSober
                        ? color
                        : `linear-gradient(270deg, ${color}, ${c3})`,
                    }}
                  />
                </React.Fragment>
              );
            })
          )}
        </div>
      )}

      {/* Subtle kinetic rings for aura / kinetic modes */}
      {styleMode === 'aura' && (
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: [0.95, 1.12, 0.95], opacity: 0.45 }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            width: 'clamp(220px, 46vw, 420px)',
            height: 'clamp(220px, 46vw, 420px)',
            borderRadius: '50%',
            background: isSober
              ? 'radial-gradient(circle, rgba(var(--innova-accent-rgb), 0.25) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(var(--innova-accent-rgb), 0.34) 0%, rgba(109, 40, 217, 0.3) 45%, transparent 72%)',
            pointerEvents: 'none',
          }}
        />
      )}

      <div style={{ position: 'relative', zIndex: 2, maxWidth: 680, paddingInline: 16 }}>
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            style={{
              fontSize: 'clamp(0.92rem, 2vw, 1.2rem)',
              fontWeight: 600,
              color: 'var(--innova-accent)',
              marginBottom: 10,
            }}
          >
            {eyebrow}
          </motion.p>
        )}

        <motion.h2
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display"
          style={{
            fontSize: 'clamp(2.1rem, 6.2vw, 4.4rem)',
            fontWeight: 900,
            lineHeight: 1.02,
            color: 'var(--innova-white)',
          }}
        >
          {headline}
          {highlight && (
            <>
              {' '}
              <span style={{ color: 'var(--innova-accent)' }}>{highlight}</span>
            </>
          )}
        </motion.h2>

        {subline && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.5 }}
            style={{
              marginTop: 14,
              fontSize: 'clamp(0.95rem, 2vw, 1.22rem)',
              color: 'rgba(var(--innova-white-rgb), 0.8)',
              fontWeight: 500,
            }}
          >
            {subline}
          </motion.p>
        )}
      </div>
    </div>
  );
};
