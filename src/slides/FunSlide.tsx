import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Compass, Zap } from 'lucide-react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { WRAPPED_DATA } from '../data/wrappedData';
import { usePalette } from '../theme/palettes';

export type FunVariant = 'catedrales' | 'tuesdays' | 'field' | 'speed' | 'superlatives';

interface FunSlideProps {
  variant: FunVariant;
  isSober?: boolean;
}

export const FunSlide: React.FC<FunSlideProps> = ({ variant, isSober = false }) => {
  const palette = usePalette();
  if (variant === 'catedrales') {
    return (
      <div className="wrapped-split">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ color: 'var(--innova-accent)', fontWeight: 700, fontSize: '0.95rem', marginBottom: 8 }}
          >
            Brindis del laboratorio
          </motion.div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.14, type: 'spring', stiffness: 140 }}
            className="font-display"
            style={{
              fontSize: 'clamp(4.2rem, 13vw, 7rem)',
              fontWeight: 900,
              lineHeight: 0.9,
              color: 'var(--innova-white)',
            }}
          >
            <AnimatedCounter value={30} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="font-display"
            style={{ fontSize: 'clamp(1.6rem, 4vw, 2.55rem)', fontWeight: 800, color: 'var(--innova-accent)', marginTop: 6 }}
          >
            catedrales compartidas.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.34 }}
            className="liquid-pill"
            style={{
              marginTop: 14,
              display: 'inline-flex',
              alignItems: 'baseline',
              gap: 10,
              padding: '10px 18px',
              borderRadius: 999,
            }}
          >
            <span
              className="font-display"
              style={{
                fontSize: 'clamp(1.5rem, 3.6vw, 2.2rem)',
                fontWeight: 900,
                color: 'var(--innova-accent)',
                lineHeight: 1,
              }}
            >
              <AnimatedCounter value={300} /> L
            </span>
            <span style={{ fontSize: 'clamp(0.88rem, 1.8vw, 1.05rem)', fontWeight: 700, color: 'var(--innova-white)' }}>
              de cerveza en total
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.44 }}
            style={{ marginTop: 14, fontSize: '0.96rem', color: 'rgba(var(--innova-white-rgb), 0.8)', lineHeight: 1.5 }}
          >
            300 litros de cerveza y 30 catedrales entre celebraciones de papers, sustentaciones, bodas y cierres de año del equipo.
          </motion.p>
        </div>

        {/* Animated SVG Goblet / Copa ("Catedral") matching reference silhouette */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <svg viewBox="0 0 220 290" width="205" height="270" style={{ overflow: 'visible' }}>
            <defs>
              <clipPath id="gobletInnerClip">
                <path d="M74,26 C57,70 54,112 72,135 C84,151 98,158 110,158 C122,158 136,151 148,135 C166,112 163,70 146,26 Z" />
              </clipPath>
              <linearGradient id="catedralLiquid" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={palette.accent} />
                <stop offset="100%" stopColor={isSober ? palette.mid : palette.accentSecondary} />
              </linearGradient>
            </defs>

            {/* Wavy Liquid Fill inside the tulip bowl */}
            <g clipPath="url(#gobletInnerClip)">
              <motion.g
                initial={{ y: 95 }}
                animate={{ y: 0 }}
                transition={{ duration: 1.4, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <path
                  d="M46,72 Q78,60 110,72 T174,72 L174,170 L46,170 Z"
                  fill="url(#catedralLiquid)"
                />
              </motion.g>
              {[86, 110, 134].map((bx, i) => (
                <motion.circle
                  key={bx}
                  cx={bx}
                  r={2.8 + (i % 2) * 1.4}
                  fill="var(--innova-white)"
                  initial={{ cy: 146, opacity: 0 }}
                  animate={{ cy: [145, 76], opacity: [0, 0.85, 0] }}
                  transition={{ duration: 2 + i * 0.35, delay: 0.9 + i * 0.25, repeat: Infinity }}
                />
              ))}
            </g>

            {/* Graceful Tulip Bowl + Slender Flared Stem + Base */}
            <path
              d="M68,20 C50,70 46,118 68,144 C82,161 98,170 102,190 C105,205 104,238 101,254 C98,266 83,273 62,277 C60,278 60,282 65,283 C95,286 125,286 155,283 C160,282 160,278 158,277 C137,273 122,266 119,254 C116,238 115,205 118,190 C122,170 138,161 152,144 C174,118 170,70 152,20 L143,20 C160,68 163,112 144,136 C132,151 119,156 110,156 C101,156 88,151 76,136 C57,112 60,68 77,20 Z"
              fill="var(--innova-white)"
            />
          </svg>
        </motion.div>
      </div>
    );
  }

  if (variant === 'tuesdays') {
    return (
      <div className="wrapped-split">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--innova-accent)', fontWeight: 700, fontSize: '0.95rem', marginBottom: 8 }}
          >
            <Calendar size={18} />
            <span>Ritual semanal de InnovaLab</span>
          </motion.div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.14, type: 'spring', stiffness: 140 }}
            className="font-display"
            style={{
              fontSize: 'clamp(4.2rem, 13vw, 7rem)',
              fontWeight: 900,
              lineHeight: 0.9,
              color: 'var(--innova-white)',
            }}
          >
            ~<AnimatedCounter value={45} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="font-display"
            style={{ fontSize: 'clamp(1.6rem, 4vw, 2.5rem)', fontWeight: 800, color: 'var(--innova-accent)', marginTop: 6 }}
          >
            reuniones de los martes.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.38 }}
            style={{ marginTop: 14, fontSize: '0.96rem', color: 'rgba(var(--innova-white-rgb), 0.8)', lineHeight: 1.5 }}
          >
            Cada martes alineando avances, discutiendo papers, preparando grants y celebrando hitos del equipo.
          </motion.p>
        </div>

        {/* Animated 45 Tuesday dots matrix */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(9, 1fr)',
            gap: 'clamp(6px, 1.2vw, 10px)',
            maxWidth: 340,
            marginInline: 'auto',
          }}
        >
          {Array.from({ length: 45 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15 + i * 0.018, type: 'spring', stiffness: 220 }}
              style={{
                width: 'clamp(18px, 3vw, 26px)',
                height: 'clamp(18px, 3vw, 26px)',
                borderRadius: 6,
                background: i % 5 === 4 ? 'var(--innova-accent)' : isSober ? 'var(--innova-mid)' : 'rgba(255,255,255,0.22)',
                border: '1px solid rgba(var(--innova-accent-rgb), 0.4)',
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'field') {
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
        {/* Expanding GPS Radar Rings */}
        {[0, 1, 2].map((r) => (
          <motion.div
            key={r}
            initial={{ scale: 0.3, opacity: 0.7 }}
            animate={{ scale: 2.3, opacity: 0 }}
            transition={{ duration: 3.2, delay: r * 1.05, repeat: Infinity, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              width: 'clamp(160px, 34vw, 280px)',
              height: 'clamp(160px, 34vw, 280px)',
              borderRadius: '50%',
              border: '2px solid var(--innova-accent)',
              pointerEvents: 'none',
            }}
          />
        ))}

        <div style={{ position: 'relative', zIndex: 2, maxWidth: 640 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--innova-accent)', fontWeight: 700, marginBottom: 10 }}>
            <Compass size={18} />
            <span>Modo Todo Terreno</span>
          </div>

          <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 5.5vw, 3.8rem)', fontWeight: 900, lineHeight: 1.02 }}>
            <span style={{ color: 'var(--innova-accent)' }}>14 expediciones</span> de campo.
            <br />
            38 días bajo lluvia amazónica.
          </h2>

          <p style={{ marginTop: 14, fontSize: 'clamp(1rem, 2.2vw, 1.35rem)', fontWeight: 700, color: isSober ? 'var(--innova-accent)' : 'var(--innova-lavender)' }}>
            Y 0 excusas para frenar.
          </p>
        </div>
      </div>
    );
  }

  if (variant === 'speed') {
    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'clamp(18px, 3.2vh, 32px)' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--innova-accent)', fontWeight: 700, marginBottom: 6 }}>
            <Zap size={18} />
            <span>Velocidad récord</span>
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.85rem, 4.6vw, 3.3rem)', fontWeight: 900, lineHeight: 1.03 }}>
            Pasamos de <span style={{ color: 'rgba(var(--innova-white-rgb), 0.55)' }}>6 días</span> a{' '}
            <span style={{ color: 'var(--innova-accent)' }}>4 horas</span>.
          </h2>
          <p style={{ marginTop: 6, fontSize: '0.94rem', color: 'rgba(var(--innova-white-rgb), 0.78)' }}>
            Así corrió nuestro nuevo pipeline automatizado de análisis genómico:
          </p>
        </div>

        {/* Speed Duel Race */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: 700, marginBottom: 8 }}>
              <span style={{ color: 'rgba(var(--innova-white-rgb), 0.65)' }}>Proceso tradicional</span>
              <span style={{ color: 'rgba(var(--innova-white-rgb), 0.65)' }}>144 horas</span>
            </div>
            <div style={{ height: 18, borderRadius: 999, background: 'rgba(255,255,255,0.12)', overflow: 'hidden' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 3.2, ease: 'linear' }}
                style={{ height: '100%', borderRadius: 999, background: 'rgba(var(--innova-white-rgb), 0.45)' }}
              />
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem', fontWeight: 800, marginBottom: 8 }}>
              <span style={{ color: 'var(--innova-accent)' }}>Pipeline InnovaLab 2026</span>
              <span style={{ color: 'var(--innova-accent)' }}>4 horas · 36× más rápido</span>
            </div>
            <div style={{ height: 18, borderRadius: 999, background: 'rgba(255,255,255,0.12)', overflow: 'hidden' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.65, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  height: '100%',
                  borderRadius: 999,
                  background: isSober ? 'var(--innova-accent)' : 'linear-gradient(90deg, var(--innova-secondary), var(--innova-lavender-soft))',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 'superlatives' — Fun Team Awards with real members!
  const awards = [
    { member: WRAPPED_DATA.team[0], title: 'Fellow en Bellagio, Italia' },
    { member: WRAPPED_DATA.team[2], title: 'Recién Casada & 1er Paper' },
    { member: WRAPPED_DATA.team[3], title: 'Doble Tesis en 1 Año' },
    { member: WRAPPED_DATA.team[5], title: 'Paquete land4health + HydroBASINS' },
    { member: WRAPPED_DATA.team[6], title: 'Primer Puesto CC.SS.' },
    { member: WRAPPED_DATA.team[17], title: 'Candidatura Doctoral Aprobada' },
  ];

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'clamp(14px, 2.6vh, 24px)' }}>
      <div>
        <p style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--innova-accent)', marginBottom: 4 }}>
          Antes de cerrar el año...
        </p>
        <h2 className="font-display" style={{ fontSize: 'clamp(1.75rem, 4.2vw, 2.9rem)', fontWeight: 900, lineHeight: 1.05 }}>
          Premios extraoficiales del <span style={{ color: 'var(--innova-accent)' }}>Lab</span>
        </h2>
      </div>

      <div
        className="no-scrollbar"
        data-interactive="true"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '14px 24px',
          maxHeight: '58vh',
          overflowY: 'auto',
        }}
      >
        {awards.map((item, idx) => (
          <motion.div
            key={item.member.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.12 + idx * 0.08 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '8px 0',
              borderBottom: '1px solid rgba(255,255,255,0.14)',
            }}
          >
            <img
              src={item.member.photo}
              alt={item.member.name}
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                objectFit: 'cover',
                border: '2px solid var(--innova-accent)',
                flexShrink: 0,
              }}
            />
            <div>
              <div className="font-display" style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--innova-accent)' }}>
                {item.title}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'rgba(var(--innova-white-rgb), 0.82)', fontWeight: 600 }}>
                {item.member.name}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
