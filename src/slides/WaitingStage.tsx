import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, EyeOff, Lock, Palette, Play, Radio, Timer, Users } from 'lucide-react';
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
      style={{
        position: 'relative',
        zIndex: 20,
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        textAlign: 'center',
        overflowY: 'auto',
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
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              maxWidth: 520,
              width: '100%',
            }}
          >
            {/* Breathing Liquid-Glass Emblem */}
            <div
              style={{
                position: 'relative',
                width: 108,
                height: 108,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 20,
              }}
            >
              <div
                className="liquid-breathe"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: isSober
                    ? '#0d6c5c'
                    : 'linear-gradient(135deg, rgba(102, 216, 193, 0.36) 0%, rgba(13, 108, 92, 0.22) 50%, rgba(196, 167, 245, 0.32) 100%)',
                  backdropFilter: isSober ? 'none' : 'blur(20px)',
                  WebkitBackdropFilter: isSober ? 'none' : 'blur(20px)',
                  border: isSober
                    ? '2px solid rgba(102, 216, 193, 0.5)'
                    : '1px solid rgba(255, 255, 255, 0.28)',
                  boxShadow: isSober
                    ? '0 16px 40px rgba(3, 25, 25, 0.45)'
                    : '0 20px 60px rgba(102, 216, 193, 0.22), inset 0 1px 2px rgba(255, 255, 255, 0.45)',
                }}
              />
              <div style={{ position: 'relative', zIndex: 2 }}>
                <InnovaLogo variant="light" size="lg" showText={false} />
              </div>
            </div>

            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2rem, 5.6vw, 3.5rem)',
                fontWeight: 800,
                lineHeight: 1.05,
                color: '#f7fffc',
                letterSpacing: '-0.03em',
              }}
            >
              InnovaWrap {WRAPPED_DATA.year}
            </h1>

            <p
              style={{
                marginTop: 10,
                fontSize: 'clamp(0.92rem, 2vw, 1.1rem)',
                color: 'rgba(247, 255, 252, 0.78)',
                fontWeight: 500,
              }}
            >
              {WRAPPED_DATA.tagline}
            </p>

            {/* Palette Switcher Button at Start */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onTogglePalette}
              className="liquid-pill"
              style={{
                marginTop: 18,
                cursor: 'pointer',
                padding: '9px 16px',
                borderRadius: 999,
                color: '#f7fffc',
                fontWeight: 700,
                fontSize: '0.84rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 9,
              }}
            >
              <Palette size={15} color="#66d8c1" />
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  background: isSober
                    ? 'linear-gradient(135deg, #063b3b 0%, #66d8c1 100%)'
                    : 'linear-gradient(135deg, #66d8c1 0%, #c4a7f5 100%)',
                  border: '1px solid rgba(255,255,255,0.55)',
                  flexShrink: 0,
                }}
              />
              <span>Paleta: {isSober ? 'Sobria InnovaLab' : 'Liquid Glass'}</span>
              <span
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: 999,
                  background: 'rgba(102, 216, 193, 0.2)',
                  color: '#66d8c1',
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
                marginTop: 20,
                width: '100%',
                maxWidth: 430,
                borderRadius: 22,
                padding: '18px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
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
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    color: '#66d8c1',
                    letterSpacing: '0.02em',
                  }}
                >
                  <Lock size={14} />
                  Control de presentación
                </span>

                {syncConnected && (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: 'rgba(247, 255, 252, 0.8)',
                      background: 'rgba(102, 216, 193, 0.14)',
                      border: '1px solid rgba(102, 216, 193, 0.3)',
                      padding: '3px 9px',
                      borderRadius: 999,
                    }}
                  >
                    <Users size={12} color="#66d8c1" />
                    {connectedCount} {connectedCount === 1 ? 'conectado' : 'conectados'}
                  </span>
                )}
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
                    padding: '12px 44px 12px 14px',
                    borderRadius: 14,
                    border: error
                      ? '1.5px solid #ff8b8b'
                      : '1px solid rgba(255, 255, 255, 0.25)',
                    background: 'rgba(6, 30, 30, 0.48)',
                    color: '#f7fffc',
                    fontSize: '0.94rem',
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
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              {error && (
                <div
                  role="alert"
                  style={{
                    fontSize: '0.78rem',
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
                  gap: 10,
                  marginTop: 2,
                }}
              >
                <motion.button
                  type="submit"
                  disabled={submitting !== null}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    flex: '1 1 165px',
                    cursor: submitting ? 'wait' : 'pointer',
                    padding: '12px 20px',
                    borderRadius: 999,
                    border: 'none',
                    background: '#66d8c1',
                    color: '#063b3b',
                    fontWeight: 800,
                    fontSize: '0.92rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    boxShadow: '0 10px 26px rgba(102, 216, 193, 0.3)',
                    opacity: submitting && submitting !== 'now' ? 0.65 : 1,
                  }}
                >
                  <Play size={16} fill="#063b3b" />
                  {submitting === 'now' ? 'Verificando...' : 'Iniciar Wrapped'}
                </motion.button>

                <motion.button
                  type="button"
                  disabled={submitting !== null}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => void handleAction('countdown')}
                  className="liquid-pill"
                  style={{
                    flex: '1 1 155px',
                    cursor: submitting ? 'wait' : 'pointer',
                    padding: '12px 16px',
                    borderRadius: 999,
                    color: '#f7fffc',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 7,
                    opacity: submitting && submitting !== 'countdown' ? 0.65 : 1,
                  }}
                >
                  <Timer size={15} />
                  {submitting === 'countdown' ? 'Verificando...' : 'Cuenta atrás (10s)'}
                </motion.button>
              </div>
            </motion.form>

            <p
              style={{
                marginTop: 14,
                fontSize: '0.78rem',
                color: 'rgba(247, 255, 252, 0.72)',
                maxWidth: 420,
                lineHeight: 1.45,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <Radio size={13} color="#66d8c1" style={{ flexShrink: 0 }} />
              <span>
                Quien ingrese la contraseña controlará la presentación para todos. Espectadores: solo esperen al inicio.
              </span>
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="countdown-view"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.18 }}
            transition={{ duration: 0.45 }}
            style={{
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
                color: '#66d8c1',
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
                  border: '2px solid #66d8c1',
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
                    fontSize: 'clamp(6rem, 22vw, 12.5rem)',
                    fontWeight: 900,
                    lineHeight: 0.9,
                    background: 'linear-gradient(180deg, #ffffff 10%, #66d8c1 65%, #c4a7f5 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0 12px 40px rgba(102, 216, 193, 0.35))',
                  }}
                >
                  {secondsLeft}
                </motion.span>
              </AnimatePresence>
            </div>

            <div style={{ marginTop: 28, opacity: 0.85 }}>
              <InnovaLogo variant="light" size="md" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
