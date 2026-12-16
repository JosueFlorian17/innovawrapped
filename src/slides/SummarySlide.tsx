import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, PartyPopper, RotateCcw } from 'lucide-react';
import { InnovaLogo } from '../components/InnovaLogo';
import { WRAPPED_DATA } from '../data/wrappedData';
import { assetUrl } from '../utils/asset';

interface SummarySlideProps {
  onRestart: () => void;
  onJumpToMember: (idx: number) => void;
  celebrations: number;
  onCelebrate: () => void;
  isSober?: boolean;
}

type CardPattern = 'checker' | 'stripes' | 'spiral' | 'dots';

interface BurstPiece {
  id: number;
  startX: number;
  targetX: number;
  targetY: number;
  rot: number;
  size: number;
  isRound: boolean;
  color: string;
}

const PATTERN_OPTIONS: { id: CardPattern; label: string; accent: string }[] = [
  { id: 'checker', label: 'Ajedrez', accent: '#66d8c1' },
  { id: 'stripes', label: 'Rayas', accent: '#c4a7f5' },
  { id: 'spiral', label: 'Espiral', accent: '#27ba97' },
  { id: 'dots', label: 'Puntos', accent: '#9ef01a' },
];

export const SummarySlide: React.FC<SummarySlideProps> = ({
  onRestart,
  onJumpToMember,
  celebrations,
  onCelebrate,
  isSober = false,
}) => {
  const [bursts, setBursts] = useState<BurstPiece[]>([]);
  const [pattern, setPattern] = useState<CardPattern>('checker');
  const [downloading, setDownloading] = useState(false);
  const prevCelebrationsRef = useRef(celebrations);

  const activeAccent = isSober
    ? '#66d8c1'
    : PATTERN_OPTIONS.find((p) => p.id === pattern)?.accent ?? '#66d8c1';

  // Stack confetti whenever ANY user in the room triggers a celebration!
  useEffect(() => {
    if (celebrations <= prevCelebrationsRef.current) {
      prevCelebrationsRef.current = celebrations;
      return;
    }
    const delta = Math.min(5, celebrations - prevCelebrationsRef.current);
    prevCelebrationsRef.current = celebrations;

    const palette = isSober
      ? ['#66d8c1', '#0d6c5c', '#f7fffc']
      : ['#66d8c1', '#27ba97', '#c4a7f5', '#f7fffc'];
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    const base = Date.now() + Math.floor(Math.random() * 10000);
    const count = delta * 65;

    const newPieces: BurstPiece[] = Array.from({ length: count }, (_, i) => {
      const origin = i % 3 === 0 ? -vw * 0.35 : i % 3 === 1 ? 0 : vw * 0.35;
      return {
        id: base + i,
        startX: origin,
        targetX: (Math.random() - 0.5) * vw * 1.2,
        targetY: -(vh * (0.35 + Math.random() * 0.72)),
        rot: (Math.random() - 0.5) * 720,
        size: 9 + Math.random() * 10,
        isRound: i % 4 === 0,
        color: palette[i % palette.length],
      };
    });

    setBursts((prev) => [...prev.slice(-260), ...newPieces]);

    const cleanupId = window.setTimeout(() => {
      const ids = new Set(newPieces.map((p) => p.id));
      setBursts((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 2600);

    return () => window.clearTimeout(cleanupId);
  }, [celebrations, isSober]);

  const handleCelebrate = (e: React.MouseEvent) => {
    e.stopPropagation();
    onCelebrate();
  };

  const handleDownloadCard = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (downloading) return;
    setDownloading(true);

    try {
      const W = 800;
      const H = 1140;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Base card background
      ctx.fillStyle = '#111d1c';
      ctx.fillRect(0, 0, W, H);

      // Top banner background
      const bannerH = 440;
      ctx.fillStyle = '#063b3b';
      ctx.fillRect(0, 0, W, bannerH);

      // Pattern inside banner
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, bannerH);
      ctx.clip();
      if (pattern === 'checker') {
        ctx.fillStyle = '#0d6c5c';
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 14; c++) {
            if ((r + c) % 2 === 0) ctx.fillRect(c * 64, r * 64, 64, 64);
          }
        }
      } else if (pattern === 'stripes') {
        for (let i = 0; i < 20; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#0d6c5c' : activeAccent;
          ctx.globalAlpha = i % 2 === 0 ? 0.9 : 0.28;
          ctx.fillRect(i * 46, 0, 22, bannerH);
        }
        ctx.globalAlpha = 1;
      } else if (pattern === 'spiral') {
        [80, 140, 200, 260, 320, 380].forEach((r, i) => {
          ctx.beginPath();
          ctx.arc(440, 220, r, 0, Math.PI * 2);
          ctx.strokeStyle = i % 2 === 0 ? '#0d6c5c' : activeAccent;
          ctx.lineWidth = 22;
          ctx.globalAlpha = 0.7;
          ctx.stroke();
        });
        ctx.globalAlpha = 1;
      } else {
        ctx.fillStyle = activeAccent;
        ctx.globalAlpha = 0.35;
        for (let r = 0; r < 6; r++) {
          for (let c = 0; c < 12; c++) {
            ctx.beginPath();
            ctx.arc(c * 72 + (r % 2 === 0 ? 24 : 56), r * 72 + 32, 20, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
      }
      ctx.restore();

      // Vertical "2026" on left
      ctx.save();
      ctx.translate(64, bannerH - 36);
      ctx.rotate(-Math.PI / 2);
      ctx.fillStyle = activeAccent;
      ctx.font = '900 72px Outfit, sans-serif';
      ctx.fillText(String(WRAPPED_DATA.year), 0, 0);
      ctx.restore();

      // Load and draw group-final.jpg
      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise<void>((resolve) => {
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = assetUrl('photos/group-final.jpg');
      });

      const px = 104;
      const py = 36;
      const pw = W - 140;
      const ph = bannerH - 72;
      if (img.naturalWidth > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(px, py, pw, ph, 24);
        ctx.clip();
        const scale = Math.max(pw / img.naturalWidth, ph / img.naturalHeight);
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        ctx.drawImage(img, px + (pw - dw) / 2, py + (ph - dh) / 2, dw, dh);
        ctx.restore();
      }
      ctx.strokeStyle = activeAccent;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(px, py, pw, ph, 24);
      ctx.stroke();

      // Editorial Lists
      const listY = bannerH + 58;
      ctx.fillStyle = activeAccent;
      ctx.font = '700 22px Plus Jakarta Sans, sans-serif';
      ctx.fillText('Top Grants & Líneas', 48, listY);
      ctx.fillText('Top Hitos 2026', 420, listY);

      const leftList = [
        '1. Wellcome Trust',
        '2. NIH / Fogarty D43',
        '3. IDRC Canada',
        '4. Análisis Espacial',
        '5. IA en Salud',
      ];
      const rightList = [
        `1. ${WRAPPED_DATA.papers.total} Papers (${WRAPPED_DATA.papers.q1Count} Q1)`,
        `2. ${WRAPPED_DATA.papers.citations}+ Citas`,
        `3. ${WRAPPED_DATA.impact.genomes} Genomas`,
        `4. ${WRAPPED_DATA.impact.campusGraduates} Campus`,
        `5. ${WRAPPED_DATA.cores.closedCount} Cores Cerrados`,
      ];

      ctx.fillStyle = '#f7fffc';
      ctx.font = '700 26px Plus Jakarta Sans, sans-serif';
      leftList.forEach((line, i) => ctx.fillText(line, 48, listY + 46 + i * 42));
      rightList.forEach((line, i) => ctx.fillText(line, 420, listY + 46 + i * 42));

      // Divider
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(48, 790);
      ctx.lineTo(W - 48, 790);
      ctx.stroke();

      // Big Bottom Split Stat
      ctx.fillStyle = 'rgba(247,255,252,0.68)';
      ctx.font = '700 22px Plus Jakarta Sans, sans-serif';
      ctx.fillText('Fondos Captados', 48, 842);
      ctx.fillText('Equipo InnovaLab', 420, 842);

      ctx.fillStyle = activeAccent;
      ctx.font = '900 58px Outfit, sans-serif';
      ctx.fillText(WRAPPED_DATA.grants.totalFunding, 48, 910);

      ctx.fillStyle = '#f7fffc';
      ctx.fillText(`${WRAPPED_DATA.team.length} personas`, 420, 910);

      // Footer
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.beginPath();
      ctx.moveTo(48, 975);
      ctx.lineTo(W - 48, 975);
      ctx.stroke();

      ctx.fillStyle = '#f7fffc';
      ctx.font = '800 32px Outfit, sans-serif';
      ctx.fillText('InnovaLab', 48, 1052);
      ctx.fillStyle = activeAccent;
      ctx.font = '700 22px Plus Jakarta Sans, sans-serif';
      ctx.fillText(`WRAPPED ${WRAPPED_DATA.year}`, W - 220, 1050);

      const link = document.createElement('a');
      link.download = `InnovaWrap-${WRAPPED_DATA.year}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className="wrapped-split no-scrollbar"
      data-interactive="true"
      style={{ position: 'relative', maxHeight: '100%', overflowY: 'auto', paddingBlock: 4 }}
    >
      {/* Full-screen Confetti burst layer */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 50,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {bursts.map((p) => (
          <motion.div
            key={p.id}
            initial={{ x: p.startX, y: 20, scale: 1.1, opacity: 1, rotate: 0 }}
            animate={{ x: p.targetX, y: p.targetY, scale: 0.85, opacity: 0, rotate: p.rot }}
            transition={{ duration: 2.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute',
              bottom: '2%',
              width: p.size,
              height: p.isRound ? p.size : p.size * 0.65,
              borderRadius: p.isRound ? '50%' : 3,
              background: p.color,
            }}
          />
        ))}
      </div>

      {/* Left: Spotify Wrapped 2025 Style Collectible Recap Poster */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55 }}
        style={{
          width: '100%',
          maxWidth: 400,
          marginInline: 'auto',
          borderRadius: 24,
          overflow: 'hidden',
          background: '#111d1c',
          color: '#f7fffc',
          border: `1.5px solid ${activeAccent}66`,
          boxShadow: '0 26px 60px rgba(0,0,0,0.55)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Top Graphic Banner with vertical "2026" & real group-final.jpg */}
        <div
          style={{
            position: 'relative',
            height: 'clamp(138px, 21vh, 175px)',
            background: '#063b3b',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '12px 14px 12px 46px',
          }}
        >
          <svg
            viewBox="0 0 400 180"
            preserveAspectRatio="xMidYMid slice"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.88 }}
          >
            {pattern === 'checker' &&
              Array.from({ length: 6 }).map((_, r) =>
                Array.from({ length: 14 }).map((__, c) =>
                  (r + c) % 2 === 0 ? (
                    <rect key={`${r}-${c}`} x={c * 32} y={r * 32} width="32" height="32" fill="#0d6c5c" />
                  ) : null
                )
              )}
            {pattern === 'stripes' &&
              Array.from({ length: 18 }).map((_, i) => (
                <rect
                  key={i}
                  x={i * 24}
                  y={0}
                  width="11"
                  height="180"
                  fill={i % 2 === 0 ? '#0d6c5c' : activeAccent}
                  opacity={i % 2 === 0 ? 0.9 : 0.28}
                />
              ))}
            {pattern === 'spiral' &&
              [40, 70, 100, 130, 160, 190].map((r, i) => (
                <circle
                  key={r}
                  cx="220"
                  cy="90"
                  r={r}
                  fill="none"
                  stroke={i % 2 === 0 ? '#0d6c5c' : activeAccent}
                  strokeWidth="12"
                  opacity="0.7"
                />
              ))}
            {pattern === 'dots' &&
              Array.from({ length: 5 }).map((_, r) =>
                Array.from({ length: 12 }).map((__, c) => (
                  <circle
                    key={`${r}-${c}`}
                    cx={c * 36 + (r % 2 === 0 ? 12 : 28)}
                    cy={r * 36 + 16}
                    r="11"
                    fill={activeAccent}
                    opacity="0.35"
                  />
                ))
              )}
          </svg>

          <div
            className="font-display"
            style={{
              position: 'absolute',
              left: 8,
              top: 10,
              bottom: 10,
              writingMode: 'vertical-rl',
              transform: 'rotate(180deg)',
              fontSize: '2.1rem',
              fontWeight: 900,
              lineHeight: 0.9,
              color: activeAccent,
              letterSpacing: '-0.04em',
              zIndex: 2,
            }}
          >
            {WRAPPED_DATA.year}
          </div>

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              width: '100%',
              height: '100%',
              borderRadius: 12,
              overflow: 'hidden',
              border: `2px solid ${activeAccent}`,
              boxShadow: '0 12px 30px rgba(0,0,0,0.45)',
            }}
          >
            <img
              src={assetUrl('photos/group-final.jpg')}
              alt="Equipo InnovaLab 2026"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
        </div>

        {/* Bottom 2-Column Editorial Top Lists */}
        <div style={{ padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, fontSize: '0.73rem' }}>
            <div>
              <div style={{ color: activeAccent, fontWeight: 700, fontSize: '0.66rem', marginBottom: 4 }}>
                Top Grants & Líneas
              </div>
              <ol style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 2, fontWeight: 700 }}>
                <li>1. Wellcome Trust</li>
                <li>2. NIH / Fogarty D43</li>
                <li>3. IDRC Canada</li>
                <li>4. Análisis Espacial</li>
                <li>5. IA en Salud</li>
              </ol>
            </div>

            <div>
              <div style={{ color: activeAccent, fontWeight: 700, fontSize: '0.66rem', marginBottom: 4 }}>
                Top Hitos 2026
              </div>
              <ol style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 2, fontWeight: 700 }}>
                <li>1. {WRAPPED_DATA.papers.total} Papers ({WRAPPED_DATA.papers.q1Count} Q1)</li>
                <li>2. {WRAPPED_DATA.papers.citations}+ Citas</li>
                <li>3. {WRAPPED_DATA.impact.genomes} Genomas</li>
                <li>4. {WRAPPED_DATA.impact.campusGraduates} Campus</li>
                <li>5. {WRAPPED_DATA.cores.closedCount} Cores Cerrados</li>
              </ol>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 14,
              paddingTop: 10,
              borderTop: '1px solid rgba(255,255,255,0.14)',
            }}
          >
            <div>
              <div style={{ fontSize: '0.66rem', color: 'rgba(247,255,252,0.68)', fontWeight: 700 }}>
                Fondos Captados
              </div>
              <div className="font-display" style={{ fontSize: '1.45rem', fontWeight: 900, color: activeAccent, lineHeight: 1.05 }}>
                {WRAPPED_DATA.grants.totalFunding}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.66rem', color: 'rgba(247,255,252,0.68)', fontWeight: 700 }}>
                Equipo InnovaLab
              </div>
              <div className="font-display" style={{ fontSize: '1.45rem', fontWeight: 900, color: '#f7fffc', lineHeight: 1.05 }}>
                {WRAPPED_DATA.team.length} personas
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: 8,
              borderTop: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            <InnovaLogo variant="light" size="sm" />
            <div style={{ display: 'flex', alignItems: 'center' }}>
              {WRAPPED_DATA.team.slice(0, 6).map((m, idx) => (
                <img
                  key={m.id}
                  src={m.photo}
                  alt={m.name}
                  onClick={(e) => {
                    e.stopPropagation();
                    onJumpToMember(idx);
                  }}
                  style={{
                    cursor: 'pointer',
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '1.5px solid #111d1c',
                    marginLeft: idx === 0 ? 0 : -7,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Right: Closing + Pattern Switcher + Download + Celebrate + Replay */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18 }}
        style={{ display: 'flex', flexDirection: 'column', gap: 13 }}
      >
        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(1.65rem, 4vw, 2.8rem)',
            fontWeight: 900,
            lineHeight: 1.04,
            color: '#f7fffc',
          }}
        >
          Gracias por hacer ciencia con impacto en{' '}
          <span style={{ color: '#66d8c1' }}>{WRAPPED_DATA.year}</span>.
        </h2>

        <p style={{ fontSize: 'clamp(0.84rem, 1.5vw, 0.96rem)', color: 'rgba(247,255,252,0.78)', lineHeight: 1.5 }}>
          Personaliza el patrón de tu tarjeta, descárgala o celebra el año con todo el equipo.
        </p>

        {/* Pattern style switcher */}
        <div
          data-interactive="true"
          onClick={(e) => e.stopPropagation()}
          style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}
        >
          {PATTERN_OPTIONS.map((opt) => {
            const active = pattern === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPattern(opt.id)}
                style={{
                  cursor: 'pointer',
                  padding: '6px 13px',
                  borderRadius: 999,
                  border: active ? `1.5px solid ${activeAccent}` : '1px solid rgba(255,255,255,0.22)',
                  background: active ? `${activeAccent}28` : 'rgba(255,255,255,0.06)',
                  color: active ? activeAccent : 'rgba(247,255,252,0.75)',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
          <button
            onClick={handleCelebrate}
            style={{
              cursor: 'pointer',
              padding: '12px 20px',
              borderRadius: 999,
              border: 'none',
              background: '#66d8c1',
              color: '#063b3b',
              fontWeight: 800,
              fontSize: '0.88rem',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <PartyPopper size={16} />
            ¡Celebrar!{celebrations > 0 ? ` (${celebrations})` : ''}
          </button>

          <button
            onClick={handleDownloadCard}
            disabled={downloading}
            className="liquid-pill"
            style={{
              cursor: 'pointer',
              padding: '12px 20px',
              borderRadius: 999,
              color: '#f7fffc',
              fontWeight: 700,
              fontSize: '0.88rem',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <Download size={16} />
            {downloading ? 'Generando...' : 'Descargar tarjeta'}
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onRestart();
            }}
            className="liquid-pill"
            style={{
              cursor: 'pointer',
              padding: '12px 18px',
              borderRadius: 999,
              color: '#f7fffc',
              fontWeight: 700,
              fontSize: '0.88rem',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <RotateCcw size={15} />
            Volver a ver
          </button>
        </div>
      </motion.div>
    </div>
  );
};
