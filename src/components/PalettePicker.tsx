import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Palette } from 'lucide-react';
import { PALETTES, PALETTE_ORDER, type PaletteMode } from '../theme/palettes';

interface PalettePickerProps {
  palette: PaletteMode;
  onSelectPalette: (next: PaletteMode) => void;
  variant?: 'pill' | 'icon';
}

const PURPLE_OPTIONS: PaletteMode[] = ['purple-glass', 'purple-sober'];
const TEAL_OPTIONS: PaletteMode[] = ['teal-glass', 'teal-sober'];

export const PalettePicker: React.FC<PalettePickerProps> = ({
  palette,
  onSelectPalette,
  variant = 'pill',
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const active = PALETTES[palette] ?? PALETTES['purple-glass'];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handlePick = (next: PaletteMode) => {
    setOpen(false);
    if (next !== palette) {
      onSelectPalette(next);
    }
  };

  const renderGroup = (title: string, items: PaletteMode[]) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div
        style={{
          fontSize: '0.66rem',
          fontWeight: 800,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'var(--innova-accent)',
          opacity: 0.9,
          padding: '2px 8px',
        }}
      >
        {title}
      </div>
      {items.map((id) => {
        const def = PALETTES[id];
        const isActive = id === palette;
        return (
          <button
            key={id}
            type="button"
            onClick={() => handlePick(id)}
            style={{
              cursor: 'pointer',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              padding: '8px 10px',
              borderRadius: 12,
              border: isActive
                ? '1.5px solid var(--innova-accent)'
                : '1px solid rgba(255, 255, 255, 0.1)',
              background: isActive
                ? 'rgba(var(--innova-accent-rgb), 0.18)'
                : 'rgba(255, 255, 255, 0.04)',
              color: 'var(--innova-white)',
              fontSize: '0.8rem',
              fontWeight: isActive ? 800 : 600,
              textAlign: 'left',
              transition: 'background 0.15s ease, border-color 0.15s ease',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  background: def.swatchGradient,
                  border: '1.5px solid rgba(255,255,255,0.65)',
                  flexShrink: 0,
                }}
              />
              <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {def.label}
              </span>
            </span>
            {isActive && <Check size={14} color="var(--innova-accent)" style={{ flexShrink: 0 }} />}
          </button>
        );
      })}
    </div>
  );

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: variant === 'pill' ? 'center' : 'flex-end',
        maxWidth: '100%',
        zIndex: 55,
      }}
    >
      {variant === 'pill' ? (
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-haspopup="menu"
          className="liquid-pill"
          style={{
            maxWidth: '100%',
            cursor: 'pointer',
            padding: '8px 14px',
            borderRadius: 999,
            color: 'var(--innova-white)',
            fontWeight: 700,
            fontSize: 'clamp(0.76rem, 1.8vw, 0.84rem)',
            display: 'inline-flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <Palette size={15} color="var(--innova-accent)" style={{ flexShrink: 0 }} />
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: '50%',
              background: active.swatchGradient,
              border: '1px solid rgba(255,255,255,0.55)',
              flexShrink: 0,
            }}
          />
          <span>Paleta: {active.label}</span>
          <span
            style={{
              fontSize: '0.68rem',
              fontWeight: 800,
              padding: '2px 8px',
              borderRadius: 999,
              background: 'rgba(var(--innova-accent-rgb), 0.22)',
              color: 'var(--innova-accent)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 3,
            }}
          >
            Cambiar
            <ChevronDown
              size={12}
              style={{
                transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease',
              }}
            />
          </span>
        </motion.button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Elegir paleta (Morada o Anteriores)"
          title={`Paleta actual: ${active.label}`}
          aria-expanded={open}
          aria-haspopup="menu"
          className="liquid-pill"
          style={{
            cursor: 'pointer',
            width: 'clamp(30px, 8vw, 34px)',
            height: 'clamp(30px, 8vw, 34px)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            color: 'var(--innova-accent)',
            position: 'relative',
          }}
        >
          <Palette size={14} />
        </button>
      )}

      <AnimatePresence>
        {open && (
          <div
            style={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              ...(variant === 'pill'
                ? { left: '50%', transform: 'translateX(-50%)' }
                : { right: 0 }),
              zIndex: 80,
            }}
          >
            <motion.div
              role="menu"
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              style={{
                width: 'min(268px, calc(100vw - 24px))',
                borderRadius: 18,
                padding: 10,
                background: 'var(--innova-deep)',
                border: '1.5px solid rgba(var(--innova-accent-rgb), 0.45)',
                boxShadow: '0 22px 50px rgba(0, 0, 0, 0.62)',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                textAlign: 'left',
              }}
            >
              {renderGroup('Paleta Morada', PURPLE_OPTIONS)}
              <div style={{ height: 1, background: 'rgba(255, 255, 255, 0.12)', marginInline: 4 }} />
              {renderGroup('Paletas Anteriores (InnovaLab)', TEAL_OPTIONS)}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: 6,
                  paddingTop: 2,
                }}
              >
                {PALETTE_ORDER.map((id) => (
                  <span
                    key={id}
                    style={{
                      width: id === palette ? 16 : 6,
                      height: 4,
                      borderRadius: 999,
                      background:
                        id === palette
                          ? 'var(--innova-accent)'
                          : 'rgba(255, 255, 255, 0.22)',
                      transition: 'all 0.2s ease',
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
