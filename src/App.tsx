import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  PartyPopper,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  WrappedArtBackdrop,
  type ArtVariant,
  type PaletteMode,
} from './components/WrappedArtBackdrop';
import { InnovaLogo } from './components/InnovaLogo';
import { WRAPPED_DATA } from './data/wrappedData';
import { WaitingStage } from './slides/WaitingStage';
import { IntroSlide } from './slides/IntroSlide';
import { TeaserSlide } from './slides/TeaserSlide';
import { PapersSlide } from './slides/PapersSlide';
import { RaceSlide } from './slides/RaceSlide';
import { ImpactSlide } from './slides/ImpactSlide';
import { GrantsSlide } from './slides/GrantsSlide';
import { GrantGuessSlide } from './slides/GrantGuessSlide';
import { CoresSlide } from './slides/CoresSlide';
import { PersonalitySlide } from './slides/PersonalitySlide';
import { FunSlide } from './slides/FunSlide';
import { PaintballHonorSlide } from './slides/PaintballHonorSlide';
import { AmishSlide } from './slides/AmishSlide';
import { AbroadSlide } from './slides/AbroadSlide';
import { ToolsVoteSlide } from './slides/ToolsVoteSlide';
import { TeamOverviewSlide } from './slides/TeamOverviewSlide';
import { MemberSlide } from './slides/MemberSlide';
import { SummarySlide } from './slides/SummarySlide';
import { innovaAudio } from './utils/sound';

type AppPhase = 'waiting' | 'countdown' | 'playing';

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

interface StorySlideDef {
  id: string;
  variant: ArtVariant;
  accentColor?: string;
}

export function App() {
  const slides = useMemo<StorySlideDef[]>(() => {
    const memberSlides: StorySlideDef[] = WRAPPED_DATA.team.map((m) => ({
      id: `member-${m.id}`,
      variant: 'team',
      accentColor: m.accentColor,
    }));

    return [
      { id: 'intro', variant: 'intro' },
      { id: 'teaser-warm', variant: 'teaser' },
      { id: 'teaser-steps', variant: 'teaser' },
      { id: 'fun-catedrales', variant: 'intro' },
      { id: 'fun-tuesdays', variant: 'cores' },
      { id: 'papers', variant: 'papers' },
      { id: 'race-quarters', variant: 'papers' },
      { id: 'impact', variant: 'impact' },
      { id: 'abroad', variant: 'impact' },
      { id: 'fun-field', variant: 'impact' },
      { id: 'grant-guess', variant: 'teaser' },
      { id: 'grants', variant: 'grants' },
      { id: 'race-pillars', variant: 'cores' },
      { id: 'cores', variant: 'cores' },
      { id: 'fun-speed', variant: 'papers' },
      { id: 'personality', variant: 'personality' },
      { id: 'tools-vote', variant: 'intro' },
      { id: 'amish-family', variant: 'team' },
      { id: 'teaser-team', variant: 'teaser' },
      { id: 'team-overview', variant: 'team' },
      ...memberSlides,
      { id: 'fun-superlatives', variant: 'personality' },
      { id: 'paintball-honor', variant: 'team' },
      { id: 'teaser-finale', variant: 'teaser' },
      { id: 'summary', variant: 'summary' },
    ];
  }, []);

  const firstMemberSlideIdx = useMemo(
    () => slides.findIndex((s) => s.id.startsWith('member-')),
    [slides]
  );

  const [phase, setPhase] = useState<AppPhase>('waiting');
  const [palette, setPalette] = useState<PaletteMode>('glass');
  const [paletteToast, setPaletteToast] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(10);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [grantVotes, setGrantVotes] = useState<Record<string, number>>({
    '15': 0,
    '25': 0,
    '40': 0,
    '55': 0,
  });
  const [toolsVotes, setToolsVotes] = useState<Record<string, number>>({
    python: 0,
    r: 0,
    sql: 0,
    cafe: 0,
  });
  const [toolsFirstVoteAt, setToolsFirstVoteAt] = useState<number | null>(null);
  const [toolsRevealed, setToolsRevealed] = useState(false);
  const [celebrations, setCelebrations] = useState(0);
  const [bursts, setBursts] = useState<BurstPiece[]>([]);

  const keyBufferRef = useRef('');
  const toastTimerRef = useRef<number | null>(null);
  const isPausedRef = useRef(false);
  const touchStartX = useRef<number | null>(null);

  const currentSlide = slides[Math.max(0, Math.min(slides.length - 1, currentIndex))];
  const isSober = palette === 'sober';

  const startNow = useCallback(() => {
    setCurrentIndex(0);
    setPhase('playing');
    innovaAudio.playTransition(1);
  }, []);

  const startCountdown = useCallback(() => {
    setSecondsLeft(10);
    setPhase('countdown');
    innovaAudio.playTransition(0);
  }, []);

  const goToSlide = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(slides.length - 1, nextIdx));
      setCurrentIndex(clamped);
      innovaAudio.playTransition(clamped);
    },
    [slides.length]
  );

  const handleNext = useCallback(() => {
    if (currentIndex < slides.length - 1) {
      goToSlide(currentIndex + 1);
    }
  }, [currentIndex, goToSlide, slides.length]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      goToSlide(currentIndex - 1);
    }
  }, [currentIndex, goToSlide]);

  const togglePalette = useCallback(() => {
    setPalette((prev) => {
      const next = prev === 'glass' ? 'sober' : 'glass';
      setPaletteToast(next === 'sober' ? 'Paleta Sobria InnovaLab' : 'Paleta Liquid Glass');
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(() => setPaletteToast(null), 1700);
      return next;
    });
  }, []);

  // Countdown timer
  useEffect(() => {
    if (phase !== 'countdown') return;

    if (secondsLeft <= 0) {
      setPhase('playing');
      setCurrentIndex(0);
      innovaAudio.playTransition(1);
      return;
    }

    const id = window.setTimeout(() => {
      setSecondsLeft((s) => s - 1);
      innovaAudio.playTransition(secondsLeft);
    }, 1000);

    return () => window.clearTimeout(id);
  }, [phase, secondsLeft]);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.length === 1 && /^[a-zA-Z]$/.test(e.key)) {
        keyBufferRef.current = (keyBufferRef.current + e.key.toLowerCase()).slice(-12);

        if (keyBufferRef.current.endsWith('change')) {
          keyBufferRef.current = '';
          togglePalette();
          return;
        }

        if (phase === 'waiting' && keyBufferRef.current.endsWith('innova')) {
          keyBufferRef.current = '';
          startCountdown();
          return;
        }
      }

      if (phase === 'playing') {
        if (e.key === 'ArrowRight' || e.key === ' ') {
          if (e.key === ' ') e.preventDefault();
          handleNext();
        } else if (e.key === 'ArrowLeft') {
          handlePrev();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, togglePalette, startCountdown, handleNext, handlePrev]);

  // Fullscreen state tracking
  useEffect(() => {
    const syncFullscreen = () => {
      const doc = document as Document & { webkitFullscreenElement?: Element | null };
      setIsFullscreen(Boolean(doc.fullscreenElement || doc.webkitFullscreenElement));
    };
    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('webkitfullscreenchange', syncFullscreen);
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreen);
      document.removeEventListener('webkitfullscreenchange', syncFullscreen);
    };
  }, []);

  const toggleFullscreen = async () => {
    const doc = document as Document & {
      webkitExitFullscreen?: () => Promise<void>;
      webkitFullscreenElement?: Element | null;
    };
    const rootEl = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void>;
    };

    try {
      if (doc.fullscreenElement || doc.webkitFullscreenElement) {
        if (doc.exitFullscreen) await doc.exitFullscreen();
        else if (doc.webkitExitFullscreen) await doc.webkitExitFullscreen();
      } else {
        if (rootEl.requestFullscreen) {
          await rootEl.requestFullscreen({ navigationUI: 'hide' } as FullscreenOptions);
        } else if (rootEl.webkitRequestFullscreen) {
          await rootEl.webkitRequestFullscreen();
        }
      }
    } catch {
      // Ignore if browser blocks fullscreen
    }
  };

  useEffect(() => {
    return () => {
      innovaAudio.stopAmbient();
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    innovaAudio.enabled = next;
    if (next) {
      innovaAudio.playTransition(currentIndex);
      innovaAudio.startAmbient(isPausedRef);
    } else {
      innovaAudio.stopAmbient();
    }
  };

  const triggerCelebrate = useCallback(() => {
    setCelebrations((c) => c + 1);
    const paletteColors = isSober
      ? ['#66d8c1', '#0d6c5c', '#f7fffc']
      : ['#66d8c1', '#27ba97', '#c4a7f5', '#f7fffc'];
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    const base = Date.now() + Math.floor(Math.random() * 10000);
    const newPieces: BurstPiece[] = Array.from({ length: 65 }, (_, i) => {
      const origin = i % 3 === 0 ? -vw * 0.35 : i % 3 === 1 ? 0 : vw * 0.35;
      return {
        id: base + i,
        startX: origin,
        targetX: (Math.random() - 0.5) * vw * 1.2,
        targetY: -(vh * (0.35 + Math.random() * 0.72)),
        rot: (Math.random() - 0.5) * 720,
        size: 9 + Math.random() * 10,
        isRound: i % 4 === 0,
        color: paletteColors[i % paletteColors.length],
      };
    });

    setBursts((prev) => [...prev.slice(-260), ...newPieces]);
    window.setTimeout(() => {
      const ids = new Set(newPieces.map((p) => p.id));
      setBursts((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 2500);
  }, [isSober]);

  const handleRestart = () => {
    setGrantVotes({ '15': 0, '25': 0, '40': 0, '55': 0 });
    setToolsVotes({ python: 0, r: 0, sql: 0, cafe: 0 });
    setToolsFirstVoteAt(null);
    setToolsRevealed(false);
    setCelebrations(0);
    goToSlide(0);
  };

  const renderSlide = () => {
    switch (currentSlide.id) {
      case 'intro':
        return <IntroSlide isSober={isSober} />;
      case 'teaser-warm':
        return (
          <TeaserSlide
            styleMode="kinetic"
            eyebrow="Respira hondo"
            headline="¿Listos para ver todo lo que pasó"
            highlight="este año?"
            isSober={isSober}
          />
        );
      case 'teaser-steps':
        return (
          <TeaserSlide
            styleMode="steps"
            eyebrow="2026 no dio tregua"
            headline="Este año no paramos"
            highlight="ni un segundo."
            subline="De los laboratorios a la Amazonía."
            isSober={isSober}
          />
        );
      case 'fun-catedrales':
        return <FunSlide variant="catedrales" isSober={isSober} />;
      case 'fun-tuesdays':
        return <FunSlide variant="tuesdays" isSober={isSober} />;
      case 'papers':
        return <PapersSlide isSober={isSober} />;
      case 'race-quarters':
        return <RaceSlide mode="quarters" isSober={isSober} />;
      case 'impact':
        return <ImpactSlide isSober={isSober} />;
      case 'abroad':
        return <AbroadSlide isSober={isSober} />;
      case 'fun-field':
        return <FunSlide variant="field" isSober={isSober} />;
      case 'grant-guess':
        return (
          <GrantGuessSlide
            grantVotes={grantVotes}
            onVoteGuess={(guess) =>
              setGrantVotes((prev) => ({
                ...prev,
                [String(guess)]: (prev[String(guess)] ?? 0) + 1,
              }))
            }
            isSober={isSober}
          />
        );
      case 'grants':
        return <GrantsSlide isSober={isSober} grantVotes={grantVotes} />;
      case 'race-pillars':
        return <RaceSlide mode="pillars" isSober={isSober} />;
      case 'cores':
        return <CoresSlide isSober={isSober} />;
      case 'fun-speed':
        return <FunSlide variant="speed" isSober={isSober} />;
      case 'personality':
        return <PersonalitySlide isSober={isSober} />;
      case 'tools-vote':
        return (
          <ToolsVoteSlide
            votes={toolsVotes}
            firstVoteAt={toolsFirstVoteAt}
            revealed={toolsRevealed}
            isMaster={true}
            onVote={(optionId) => {
              if (toolsRevealed) return;
              if (toolsFirstVoteAt === null) setToolsFirstVoteAt(Date.now());
              setToolsVotes((prev) => ({
                ...prev,
                [optionId]: (prev[optionId] ?? 0) + 1,
              }));
            }}
            onReveal={() => setToolsRevealed(true)}
            onReset={() => {
              setToolsVotes({ python: 0, r: 0, sql: 0, cafe: 0 });
              setToolsFirstVoteAt(null);
              setToolsRevealed(false);
            }}
            isSober={isSober}
          />
        );
      case 'amish-family':
        return <AmishSlide isSober={isSober} />;
      case 'teaser-team':
        return (
          <TeaserSlide
            styleMode="aura"
            eyebrow="Detrás de cada cifra"
            headline="Nada de esto existe"
            highlight="sin nuestro equipo."
            subline="18 personas, 18 historias de impacto."
            isSober={isSober}
          />
        );
      case 'team-overview':
        return (
          <TeamOverviewSlide
            isSober={isSober}
            onSelectMember={(mIdx) => goToSlide(firstMemberSlideIdx + mIdx)}
          />
        );
      case 'fun-superlatives':
        return <FunSlide variant="superlatives" isSober={isSober} />;
      case 'paintball-honor':
        return <PaintballHonorSlide />;
      case 'teaser-finale':
        return (
          <TeaserSlide
            styleMode="steps"
            eyebrow="Y lo mejor de todo..."
            headline="2027 apenas"
            highlight="empieza."
            isSober={isSober}
          />
        );
      case 'summary':
        return (
          <SummarySlide
            isSober={isSober}
            onRestart={handleRestart}
            onJumpToMember={(mIdx) => goToSlide(firstMemberSlideIdx + mIdx)}
          />
        );
      default: {
        const memberIdx = currentIndex - firstMemberSlideIdx;
        return (
          <MemberSlide
            member={WRAPPED_DATA.team[memberIdx]}
            index={memberIdx}
            total={WRAPPED_DATA.team.length}
            allMembers={WRAPPED_DATA.team}
            onSelectMember={(mIdx) => goToSlide(firstMemberSlideIdx + mIdx)}
            isSober={isSober}
          />
        );
      }
    }
  };

  const activeVariant: ArtVariant =
    phase === 'waiting'
      ? 'waiting'
      : phase === 'countdown'
      ? 'countdown'
      : currentSlide.variant;

  return (
    <div
      className={`wrapped-stage ${isSober ? 'theme-sober' : 'theme-glass'}`}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (phase !== 'playing' || touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(delta) > 48) {
          if (delta < 0) handleNext();
          else handlePrev();
        }
        touchStartX.current = null;
      }}
    >
      <WrappedArtBackdrop
        variant={activeVariant}
        palette={palette}
        accentColor={phase === 'playing' ? currentSlide.accentColor : '#66d8c1'}
      />

      {/* Minimalist Top HUD */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 40,
          padding: 'max(12px, env(safe-area-inset-top)) clamp(14px, 3vw, 28px) 10px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          pointerEvents: 'none',
        }}
      >
        {phase === 'playing' && (
          <div style={{ display: 'flex', gap: 3, width: '100%', pointerEvents: 'auto' }}>
            {slides.map((s, idx) => {
              const widthPct = idx <= currentIndex ? 100 : 0;
              return (
                <div
                  key={s.id}
                  onClick={() => goToSlide(idx)}
                  style={{
                    flex: 1,
                    height: 3.5,
                    borderRadius: 999,
                    background: 'rgba(255, 255, 255, 0.24)',
                    overflow: 'hidden',
                    cursor: 'pointer',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${widthPct}%`,
                      borderRadius: 999,
                      background: isSober ? '#66d8c1' : '#f7fffc',
                      transition: 'width 0.25s ease',
                    }}
                  />
                </div>
              );
            })}
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ pointerEvents: 'auto', opacity: phase === 'waiting' ? 0.85 : 1 }}>
            <InnovaLogo variant="light" size="sm" />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, pointerEvents: 'auto' }}>
            <button
              onClick={toggleSound}
              aria-label={soundEnabled ? 'Silenciar audio' : 'Activar audio'}
              className="liquid-pill"
              style={{
                cursor: 'pointer',
                width: 34,
                height: 34,
                borderRadius: '50%',
                color: soundEnabled ? '#66d8c1' : '#f7fffc',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>

            <button
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
              title={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
              className="liquid-pill"
              style={{
                cursor: 'pointer',
                width: 34,
                height: 34,
                borderRadius: '50%',
                color: isFullscreen ? '#66d8c1' : '#f7fffc',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
          </div>
        </div>
      </header>

      {/* Subtle Palette Switch Toast */}
      <AnimatePresence>
        {paletteToast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            style={{
              position: 'fixed',
              top: 66,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 60,
              padding: '6px 14px',
              borderRadius: 999,
              background: '#66d8c1',
              color: '#063b3b',
              fontSize: '0.75rem',
              fontWeight: 800,
              pointerEvents: 'none',
            }}
          >
            {paletteToast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      {phase !== 'playing' ? (
        <WaitingStage
          mode={phase}
          secondsLeft={secondsLeft}
          onStartNow={startNow}
          onStartCountdown={startCountdown}
        />
      ) : (
        <>
          {/* Tap zones (Left 28% / Right 72%) */}
          <div
            onClick={handlePrev}
            style={{
              position: 'fixed',
              top: 64,
              bottom: 52,
              left: 0,
              width: '28%',
              zIndex: 15,
              cursor: 'pointer',
            }}
          />
          <div
            onClick={handleNext}
            style={{
              position: 'fixed',
              top: 64,
              bottom: 52,
              right: 0,
              width: '72%',
              zIndex: 15,
              cursor: 'pointer',
            }}
          />

          {/* Slide Stage */}
          <main className="slide-container">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center' }}
              >
                {renderSlide()}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Global Full-screen Confetti Burst Layer */}
          <div
            style={{
              position: 'fixed',
              inset: 0,
              pointerEvents: 'none',
              zIndex: 55,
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

          {/* Navigation Arrow Controls + Global Celebrate Button */}
          <div
            style={{
              position: 'fixed',
              bottom: 'max(12px, env(safe-area-inset-bottom))',
              left: 0,
              right: 0,
              zIndex: 35,
              padding: '0 clamp(14px, 3vw, 28px)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              pointerEvents: 'none',
            }}
          >
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              aria-label="Anterior"
              className="liquid-pill"
              style={{
                cursor: currentIndex === 0 ? 'default' : 'pointer',
                pointerEvents: 'auto',
                opacity: currentIndex === 0 ? 0.3 : 0.85,
                width: 36,
                height: 36,
                borderRadius: '50%',
                color: '#f7fffc',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ChevronLeft size={18} />
            </button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              onClick={triggerCelebrate}
              style={{
                cursor: 'pointer',
                pointerEvents: 'auto',
                padding: '8px 16px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.28)',
                background: isSober ? '#0d6c5c' : 'rgba(102, 216, 193, 0.22)',
                backdropFilter: isSober ? 'none' : 'blur(14px)',
                color: '#f7fffc',
                fontWeight: 800,
                fontSize: '0.8rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
              }}
            >
              <PartyPopper size={15} color="#66d8c1" />
              <span>¡Celebrar!{celebrations > 0 ? ` (${celebrations})` : ''}</span>
            </motion.button>

            <button
              onClick={handleNext}
              disabled={currentIndex === slides.length - 1}
              aria-label="Siguiente"
              className="liquid-pill"
              style={{
                cursor: currentIndex === slides.length - 1 ? 'default' : 'pointer',
                pointerEvents: 'auto',
                opacity: currentIndex === slides.length - 1 ? 0.3 : 0.85,
                width: 36,
                height: 36,
                borderRadius: '50%',
                color: '#f7fffc',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
