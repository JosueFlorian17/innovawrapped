import React, { useEffect, useRef } from 'react';

export type CanvasScene = 'intro' | 'papers' | 'grants' | 'cores' | 'team' | 'summary';

interface GenerativeCanvasProps {
  scene: CanvasScene;
  orientation: 'vertical' | 'horizontal';
  isPaused: boolean;
}

export const GenerativeCanvas: React.FC<GenerativeCanvasProps> = ({
  scene,
  orientation,
  isPaused,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({ scene, orientation, isPaused });

  useEffect(() => {
    stateRef.current = { scene, orientation, isPaused };
  }, [scene, orientation, isPaused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cw = 0;
    let ch = 0;
    let rafId = 0;

    const particles = Array.from({ length: 50 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.4 + Math.random() * 3,
      vx: (Math.random() - 0.5) * 0.0011,
      vy: -0.0005 - Math.random() * 0.0014,
      alpha: 0.25 + Math.random() * 0.6,
      color: Math.random() > 0.35 ? '#46f0c8' : '#c4a7f5',
    }));

    const confetti = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 4 + Math.random() * 6,
      speedY: 0.0011 + Math.random() * 0.002,
      wobble: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI,
      color: ['#46f0c8', '#27ba97', '#c4a7f5', '#f2fffb'][Math.floor(Math.random() * 4)],
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = rect.width;
      ch = rect.height;
      canvas.width = cw * dpr;
      canvas.height = ch * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const drawIntroTopo = (t: number) => {
      const pulse = 1 + Math.sin(t * 1.6) * 0.12;
      const g1 = ctx.createRadialGradient(
        cw * 0.35,
        ch * 0.42,
        10,
        cw * 0.35,
        ch * 0.42,
        Math.max(cw, ch) * 0.72 * pulse
      );
      g1.addColorStop(0, 'rgba(39, 186, 151, 0.38)');
      g1.addColorStop(0.5, 'rgba(38, 57, 84, 0.28)');
      g1.addColorStop(1, 'rgba(4, 27, 24, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, cw, ch);

      const g2 = ctx.createRadialGradient(
        cw * 0.82,
        ch * 0.75,
        10,
        cw * 0.82,
        ch * 0.75,
        Math.max(cw, ch) * 0.55
      );
      g2.addColorStop(0, 'rgba(98, 70, 131, 0.38)');
      g2.addColorStop(1, 'rgba(4, 27, 24, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, cw, ch);

      // Curvas topográficas líquidas (Análisis Espacial)
      const lines = 12;
      for (let i = 0; i < lines; i++) {
        ctx.beginPath();
        const ratio = i / lines;
        ctx.strokeStyle =
          i % 3 === 0
            ? `rgba(70, 240, 200, ${0.09 + ratio * 0.2})`
            : i % 3 === 1
            ? `rgba(196, 167, 245, ${0.07 + ratio * 0.14})`
            : `rgba(39, 186, 151, ${0.08 + ratio * 0.18})`;
        ctx.lineWidth = 1.5;

        for (let x = 0; x <= cw + 20; x += 18) {
          const yBase = ch * (0.14 + ratio * 0.74);
          const wave1 = Math.sin(x * 0.0075 + t * 1.15 + i * 0.55) * 26;
          const wave2 = Math.cos(x * 0.014 - t * 0.8 + i * 0.32) * 14;
          const y = yBase + wave1 + wave2;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const drawPapersRipples = (t: number) => {
      const cx = stateRef.current.orientation === 'horizontal' ? cw * 0.28 : cw * 0.5;
      const cy = stateRef.current.orientation === 'horizontal' ? ch * 0.48 : ch * 0.34;

      const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(cw, ch) * 0.65);
      glow.addColorStop(0, 'rgba(39, 186, 151, 0.34)');
      glow.addColorStop(0.55, 'rgba(38, 57, 84, 0.22)');
      glow.addColorStop(1, 'rgba(4, 27, 24, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, cw, ch);

      // Ondas concéntricas de impacto científico
      for (let r = 0; r < 5; r++) {
        const radius = (t * 62 + r * 95) % (Math.max(cw, ch) * 0.85);
        const alpha = Math.max(0, 0.28 * (1 - radius / (Math.max(cw, ch) * 0.85)));
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle =
          r % 2 === 0 ? `rgba(70, 240, 200, ${alpha})` : `rgba(196, 167, 245, ${alpha * 0.8})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }

      // Barras sutiles de datos abajo
      const barCount = Math.max(18, Math.floor(cw / 18));
      const barW = (cw / barCount) * 0.56;
      for (let i = 0; i < barCount; i++) {
        const energy =
          Math.abs(Math.sin(t * 3.1 + i * 0.38)) * 0.55 +
          Math.abs(Math.cos(t * 2.1 - i * 0.22)) * 0.45;
        const barH = ch * 0.22 * energy + 12;
        const x = i * (cw / barCount) + 4;
        const y = ch - barH;
        const bGrad = ctx.createLinearGradient(0, y, 0, ch);
        bGrad.addColorStop(0, 'rgba(70, 240, 200, 0.28)');
        bGrad.addColorStop(1, 'rgba(39, 186, 151, 0.03)');
        ctx.fillStyle = bGrad;
        ctx.fillRect(x, y, barW, barH);
      }
    };

    const drawGrantsAurora = (t: number) => {
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        ctx.moveTo(0, ch);
        for (let x = 0; x <= cw; x += 20) {
          const y =
            ch * (0.26 + layer * 0.16) +
            Math.sin(x * 0.006 + t * (0.75 + layer * 0.22) + layer) * 52 +
            Math.cos(x * 0.012 - t * 0.55) * 24;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(cw, ch);
        ctx.closePath();

        const aGrad = ctx.createLinearGradient(0, ch * 0.12, 0, ch);
        if (layer === 0) {
          aGrad.addColorStop(0, 'rgba(98, 70, 131, 0.34)');
          aGrad.addColorStop(1, 'rgba(4, 27, 24, 0)');
        } else if (layer === 1) {
          aGrad.addColorStop(0, 'rgba(39, 186, 151, 0.28)');
          aGrad.addColorStop(1, 'rgba(9, 60, 54, 0.2)');
        } else {
          aGrad.addColorStop(0, 'rgba(70, 240, 200, 0.2)');
          aGrad.addColorStop(1, 'rgba(4, 27, 24, 0.65)');
        }
        ctx.fillStyle = aGrad;
        ctx.fill();
      }

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < 0) p.y = 1;
        if (p.x < 0) p.x = 1;
        if (p.x > 1) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x * cw, p.y * ch, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * (0.6 + 0.4 * Math.sin(t * 2.8 + p.x * 10));
        ctx.fill();
        ctx.globalAlpha = 1;
      });
    };

    const drawCoresPerspective = (t: number) => {
      const horizonY = ch * 0.3;
      const vpX = cw * 0.5;

      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      skyGrad.addColorStop(0, 'rgba(9, 60, 54, 0.72)');
      skyGrad.addColorStop(1, 'rgba(98, 70, 131, 0.24)');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, cw, horizonY);

      ctx.strokeStyle = 'rgba(70, 240, 200, 0.16)';
      ctx.lineWidth = 1.1;

      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(vpX + i * 24, horizonY);
        ctx.lineTo(vpX + i * (cw * 0.16), ch);
        ctx.stroke();
      }

      const offset = (t * 40) % 40;
      for (let y = horizonY; y < ch; y += 26) {
        const prog = (y - horizonY) / (ch - horizonY);
        const yPos = horizonY + Math.pow(prog, 1.45) * (ch - horizonY) + offset * prog;
        if (yPos > ch) continue;
        ctx.beginPath();
        ctx.moveTo(0, yPos);
        ctx.lineTo(cw, yPos);
        ctx.strokeStyle = `rgba(196, 167, 245, ${0.07 + prog * 0.2})`;
        ctx.stroke();
      }
    };

    const drawTeamOrbit = (t: number) => {
      const cx = stateRef.current.orientation === 'horizontal' ? cw * 0.27 : cw * 0.5;
      const cy = stateRef.current.orientation === 'horizontal' ? ch * 0.52 : ch * 0.33;

      const halo = ctx.createRadialGradient(cx, cy, 15, cx, cy, Math.max(cw, ch) * 0.58);
      halo.addColorStop(0, 'rgba(39, 186, 151, 0.42)');
      halo.addColorStop(0.5, 'rgba(98, 70, 131, 0.22)');
      halo.addColorStop(1, 'rgba(4, 27, 24, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, cw, ch);

      for (let i = 1; i <= 5; i++) {
        const rad = 68 + i * 42;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * (i % 2 === 0 ? 0.32 : -0.22) + i);
        ctx.beginPath();
        ctx.arc(0, 0, rad, 0, Math.PI * 1.45);
        ctx.strokeStyle =
          i % 2 === 0 ? 'rgba(70, 240, 200, 0.28)' : 'rgba(196, 167, 245, 0.22)';
        ctx.lineWidth = i === 2 ? 2.2 : 1.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(rad, 0, 3, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? '#46f0c8' : '#c4a7f5';
        ctx.fill();
        ctx.restore();
      }
    };

    const drawSummaryCelebration = (t: number) => {
      const cx = cw * 0.5;
      const cy = ch * 0.46;
      const burst = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(cw, ch) * 0.72);
      burst.addColorStop(0, 'rgba(39, 186, 151, 0.34)');
      burst.addColorStop(0.5, 'rgba(98, 70, 131, 0.25)');
      burst.addColorStop(1, 'rgba(4, 27, 24, 0)');
      ctx.fillStyle = burst;
      ctx.fillRect(0, 0, cw, ch);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.1);
      for (let i = 0; i < 12; i++) {
        ctx.rotate(Math.PI / 6);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(70, 240, 200, 0.045)' : 'rgba(196, 167, 245, 0.045)';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-22, -Math.max(cw, ch));
        ctx.lineTo(22, -Math.max(cw, ch));
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      confetti.forEach((c) => {
        c.y += c.speedY;
        if (c.y > 1.05) {
          c.y = -0.05;
          c.x = Math.random();
        }
        const xPos = c.x * cw + Math.sin(t * 2 + c.wobble) * 18;
        const yPos = c.y * ch;
        ctx.save();
        ctx.translate(xPos, yPos);
        ctx.rotate(t * 1.8 + c.rot);
        ctx.fillStyle = c.color;
        ctx.globalAlpha = 0.65;
        ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size * 0.55);
        ctx.restore();
      });
    };

    const render = (now: number) => {
      const t = now * 0.001;
      ctx.fillStyle = '#041b18';
      ctx.fillRect(0, 0, cw, ch);

      switch (stateRef.current.scene) {
        case 'intro':
          drawIntroTopo(t);
          break;
        case 'papers':
          drawPapersRipples(t);
          break;
        case 'grants':
          drawGrantsAurora(t);
          break;
        case 'cores':
          drawCoresPerspective(t);
          break;
        case 'team':
          drawTeamOrbit(t);
          break;
        case 'summary':
          drawSummaryCelebration(t);
          break;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
        display: 'block',
      }}
    />
  );
};
