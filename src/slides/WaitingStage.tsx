import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, EyeOff, Lock, Maximize2, Palette, Play, Radio, Timer, Users } from 'lucide-react';
import { InnovaLogo } from '../components/InnovaLogo';
import type { PaletteMode } from '../components/WrappedArtBackdrop';
import { WRAPPED_DATA } from '../data/wrappedData';

interface WaitingStageProps {
  mode: 'waiting' | 'countdown';
  secondsLeft: number;
  palette: PaletteMode;
  onTogglePalette: () => void;
  onStartNow: (password: string) => Promise<string | null>;
  onStartCountdown: (password: string) => Promise<string | null>;
  onEnterFullscreen: () => void;
  isFullscreen: boolean;
  supportsFullscreen: boolean;
  connectedCount: number;
  syncConnected: boolean;
}

export const WaitingStage: React.FC<WaitingStageProps> = ({
  mode,
  secondsLeft,
  palette,
  onTogglePalette,
  onStartNow,
  onStartCountdown,
  onEnterFullscreen,
  isFullscreen,
  supportsFullscreen,
  connectedCount,
  syncConnected,
}) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shakeTick, setShakeTick] = useState(0);
  const [submitting, setSubmitting] = useState<'now' | 'countdown' | null>(null);

  const isSober = palette === 'sober';

  const triggerError = (msg: string) => {
    setError(msg);
    setShakeTick((t) => t + 1);
  };

  const handleAction = async (kind: 'now' | 'countdown') => {
    if (submitting) return;
    const trimmed = password.trim();
    if (!trimmed) {
      triggerError('Ingresa la contraseña para iniciar.');
      return;
    }

    setError(null);
    // Request fullscreen synchronously inside the user gesture before awaiting async start
    if (trimmed === 'campusx100pre') {
      onEnterFullscreen();
    }
    setSubmitting(kind);
    try {
      const errMsg = kind === 'now' ? await onStartNow(trimmed) : await onStartCountdown(trimmed);
      if (errMsg) {
        triggerError(errMsg);
      }
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <div
      className="no-scrollbar"
      style={{
        position: 'relative',
        zIndex: 20,
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding:
          'max(60px, calc(env(safe-area-inset-top) + 48px)) clamp(14px, 4vw, 24px) max(18px, calc(env(safe-area-inset-bottom) + 12px))',
        textAlign: 'center',
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
    >
      <AnimatePresence mode="wait">
        {mode === 'waiting' ? (
          <motion.div
            key="waiting-view"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{
              marginBlock: 'auto',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              maxWidth: 480,
              width: '100%',
            }}
          >
            {/* Breathing Liquid-Glass Emblem */}
            <div
              style={{
                position: 'relative',
                width: 'clamp(70px, 12vh, 104px)',
                height: 'clamp(70px, 12vh, 104px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 'clamp(12px, 2.2vh, 20px)',
                flexShrink: 0,
              }}
            >
              <div
                className="liquid-breathe"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: isSober
                    ? '#3b1d6e'
                    : 'linear-gradient(135deg, rgba(196, 167, 245, 0.36) 0%, rgba(59, 29, 110, 0.32) 50%, rgba(240, 171, 252, 0.32) 100%)',
                  backdropFilter: isSober ? 'none' : 'blur(20px)',
                  WebkitBackdropFilter: isSober ? 'none' : 'blur(20px)',
                  border: isSober
                    ? '2px solid rgba(196, 167, 245, 0.5)'
                    : '1px solid rgba(255, 255, 255, 0.28)',
                  boxShadow: isSober
                    ? '0 16px 40px rgba(12, 4, 28, 0.48)'
                    : '0 20px 60px rgba(196, 167, 245, 0.25), inset 0 1px 2px rgba(255, 255, 255, 0.45)',
                }}
              />
              <div style={{ position: 'relative', zIndex: 2, transform: 'scale(0.9)' }}>
                <InnovaLogo variant="light" size="lg" showText={false} />
              </div>
            </div>

            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(1.75rem, 5.2vw, 3.2rem)',
                fontWeight: 800,
                lineHeight: 1.05,
                color: '#faf7ff',
                letterSpacing: '-0.03em',
              }}
            >
              InnovaWrap {WRAPPED_DATA.year}
            </h1>

            <p
              style={{
                marginTop: 8,
                fontSize: 'clamp(0.84rem, 1.9vw, 1.02rem)',
                color: 'rgba(250, 247, 255, 0.78)',
                fontWeight: 500,
                maxWidth: 420,
              }}
            >
              {WRAPPED_DATA.tagline}
            </p>

            {/* Palette Switcher Button at Start */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={onTogglePalette}
              className="liquid-pill"
              style={{
                marginTop: 'clamp(12px, 2vh, 18px)',
                maxWidth: '100%',
                cursor: 'pointer',
                padding: '8px 14px',
                borderRadius: 999,
                color: '#faf7ff',
                fontWeight: 700,
                fontSize: 'clamp(0.76rem, 1.8vw, 0.84rem)',
                display: 'inline-flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <Palette size={15} color="#c4a7f5" style={{ flexShrink: 0 }} />
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: '50%',
                  background: isSober
                    ? 'linear-gradient(135deg, #170a2e 0%, #c4a7f5 100%)'
                    : 'linear-gradient(135deg, #c4a7f5 0%, #f0abfc 100%)',
                  border: '1px solid rgba(255,255,255,0.55)',
                  flexShrink: 0,
                }}
              />
              <span>Paleta: {isSober ? 'Sobria Morada' : 'Liquid Glass Morado'}</span>
              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: 999,
                  background: 'rgba(196, 167, 245, 0.22)',
                  color: '#c4a7f5',
                }}
              >
                Cambiar
              </span>
            </motion.button>

            {/* Presenter Password Card */}
            <motion.form
              key={`form-${shakeTick}`}
              animate={shakeTick > 0 ? { x: [0, -8, 8, -5, 5, 0] } : undefined}
              transition={{ duration: 0.35 }}
              onSubmit={(e) => {
                e.preventDefault();
                void handleAction('now');
              }}
              className="liquid-surface"
              style={{
                marginTop: 'clamp(12px, 2.2vh, 18px)',
                width: '100%',
                maxWidth: 420,
                borderRadius: 20,
                padding: 'clamp(14px, 2.2vh, 18px) clamp(14px, 3vw, 20px)',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                textAlign: 'left',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  flexWrap: 'wrap',
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    color: '#c4a7f5',
                    letterSpacing: '0.02em',
                  }}
                >
                  <Lock size={13} />
                  Control de presentación
                </span>

                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    color: syncConnected ? 'rgba(250, 247, 255, 0.88)' : 'rgba(250, 247, 255, 0.65)',
                    background: syncConnected ? 'rgba(196, 167, 245, 0.16)' : 'rgba(255, 255, 255, 0.08)',
                    border: syncConnected
                      ? '1px solid rgba(196, 167, 245, 0.35)'
                      : '1px solid rgba(255, 255, 255, 0.18)',
                    padding: '3px 9px',
                    borderRadius: 999,
                  }}
                >
                  <Users size={11} color="#c4a7f5" />
                  {syncConnected
                    ? `En vivo · ${connectedCount} ${connectedCount === 1 ? 'conectado' : 'conectados'}`
                    : 'Conectando sala...'}
                </span>
              </div>

              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Contraseña de presentador"
                  autoComplete="off"
                  aria-label="Contraseña de presentador"
                  style={{
                    width: '100%',
                    padding: '11px 42px 11px 13px',
                    borderRadius: 13,
                    border: error
                      ? '1.5px solid #ff8b8b'
                      : '1px solid rgba(255, 255, 255, 0.25)',
                    background: 'rgba(23, 10, 46, 0.55)',
                    color: '#faf7ff',
                    fontSize: '0.92rem',
                    fontWeight: 600,
                    outline: 'none',
                    userSelect: 'text',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  style={{
                    position: 'absolute',
                    right: 10,
                    cursor: 'pointer',
                    background: 'transparent',
                    border: 'none',
                    color: 'rgba(247, 255, 252, 0.72)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 4,
                  }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {error && (
                <div
                  role="alert"
                  style={{
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    color: '#ffb4b4',
                    paddingLeft: 2,
                  }}
                >
                  {error}
                </div>
              )}

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 8,
                  marginTop: 2,
                }}
              >
                <motion.button
                  type="submit"
                  disabled={submitting !== null}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    flex: '1 1 140px',
                    minWidth: 0,
                    cursor: submitting ? 'wait' : 'pointer',
                    padding: '11px 14px',
                    borderRadius: 999,
                    border: 'none',
                    background: '#c4a7f5',
                    color: '#170a2e',
                    fontWeight: 800,
                    fontSize: '0.88rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 7,
                    boxShadow: '0 10px 26px rgba(196, 167, 245, 0.35)',
                    opacity: submitting && submitting !== 'now' ? 0.65 : 1,
                  }}
                >
                  <Play size={15} fill="#170a2e" style={{ flexShrink: 0 }} />
                  <span>{submitting === 'now' ? 'Verificando...' : 'Iniciar Wrapped'}</span>
                </motion.button>

                <motion.button
                  type="button"
                  disabled={submitting !== null}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => void handleAction('countdown')}
                  className="liquid-pill"
                  style={{
                    flex: '1 1 140px',
                    minWidth: 0,
                    cursor: submitting ? 'wait' : 'pointer',
                    padding: '11px 14px',
                    borderRadius: 999,
                    color: '#faf7ff',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 7,
                    opacity: submitting && submitting !== 'countdown' ? 0.65 : 1,
                  }}
                >
                  <Timer size={15} style={{ flexShrink: 0 }} />
                  <span>{submitting === 'countdown' ? 'Verificando...' : 'Cuenta atrás (10s)'}</span>
                </motion.button>
              </div>
            </motion.form>

            <p
              style={{
                marginTop: 10,
                fontSize: '0.74rem',
                color: 'rgba(247, 255, 252, 0.72)',
                maxWidth: 400,
                lineHeight: 1.4,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <Radio size={12} color="#c4a7f5" style={{ flexShrink: 0 }} />
              <span>
                Quien ingrese la contraseña controlará la presentación para todos. Espectadores: solo esperen al inicio.
              </span>
            </p>

            {supportsFullscreen && !isFullscreen && (
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={onEnterFullscreen}
                className="liquid-pill"
                style={{
                  marginTop: 10,
                  maxWidth: '100%',
                  cursor: 'pointer',
                  padding: '8px 16px',
                  borderRadius: 999,
                  color: '#c4a7f5',
                  fontWeight: 800,
                  fontSize: '0.78rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 7,
                }}
              >
                <Maximize2 size={14} style={{ flexShrink: 0 }} />
                <span>Espectadores: activar Pantalla Completa</span>
              </motion.button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="countdown-view"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.18 }}
            transition={{ duration: 0.45 }}
            style={{
              marginBlock: 'auto',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                fontSize: 'clamp(0.95rem, 2.2vw, 1.2rem)',
                fontWeight: 700,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#c4a7f5',
                marginBottom: 16,
              }}
            >
              Comenzamos en
            </motion.p>

            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <motion.div
                key={`ring-${secondsLeft}`}
                initial={{ scale: 0.65, opacity: 0.7 }}
                animate={{ scale: 1.7, opacity: 0 }}
                transition={{ duration: 0.92, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  width: 'clamp(140px, 28vw, 240px)',
                  height: 'clamp(140px, 28vw, 240px)',
                  borderRadius: '50%',
                  border: '2px solid #c4a7f5',
                  pointerEvents: 'none',
                }}
              />

              <AnimatePresence mode="popLayout">
                <motion.span
                  key={secondsLeft}
                  initial={{ scale: 0.55, opacity: 0, y: 24 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 1.35, opacity: 0, y: -24 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display"
                  style={{
                    fontSize: 'clamp(5.5rem, 22vw, 12rem)',
                    fontWeight: 900,
                    lineHeight: 0.9,
                    background: 'linear-gradient(180deg, #ffffff 10%, #c4a7f5 65%, #f0abfc 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0 12px 40px rgba(196, 167, 245, 0.38))',
                  }}
                >
                  {secondsLeft}
                </motion.span>
              </AnimatePresence>
            </div>

            <div style={{ marginTop: 24, opacity: 0.85 }}>
              <InnovaLogo variant="light" size="md" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
