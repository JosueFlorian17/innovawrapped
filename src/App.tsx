import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Crown,
  Home,
  KeyRound,
  Maximize2,
  Minimize2,
  Palette,
  PartyPopper,
  Radio,
  Volume2,
  VolumeX,
  X,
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
import { ThreeGabrielsSlide } from './slides/ThreeGabrielsSlide';
import { MemberSlide } from './slides/MemberSlide';
import { SummarySlide } from './slides/SummarySlide';
import { innovaAudio } from './utils/sound';

type AppPhase = 'waiting' | 'countdown' | 'playing';

const FALLBACK_PASSWORD = 'campusx100pre';
const CLIENT_ID_STORAGE_KEY = 'innovawrap_client_id_v1';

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

interface SyncState {
  phase: AppPhase;
  countdownEndAt: number | null;
  currentIndex: number;
  palette: PaletteMode;
  masterId: string | null;
  connectedCount: number;
  grantVotes: Record<string, number>;
  toolsVotes: Record<string, number>;
  toolsFirstVoteAt: number | null;
  toolsRevealed: boolean;
  celebrations: number;
  updatedAt: number;
  serverNow?: number;
}

function getOrCreateClientId(): string {
  try {
    const existing = window.sessionStorage.getItem(CLIENT_ID_STORAGE_KEY);
    if (existing) return existing;
    const created =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `client-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    window.sessionStorage.setItem(CLIENT_ID_STORAGE_KEY, created);
    return created;
  } catch {
    return `client-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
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
      { id: 'three-gabriels', variant: 'team' },
      { id: 'teaser-team', variant: 'teaser' },
      { id: 'team-overview', variant: 'team' },
      ...memberSlides,
      { id: 'paintball-honor', variant: 'team' },
      { id: 'teaser-finale', variant: 'teaser' },
      { id: 'summary', variant: 'summary' },
    ];
  }, []);

  const firstMemberSlideIdx = useMemo(
    () => slides.findIndex((s) => s.id.startsWith('member-')),
    [slides]
  );

  const clientId = useMemo(() => getOrCreateClientId(), []);

  const [phase, setPhase] = useState<AppPhase>('waiting');
  const [countdownEndAt, setCountdownEndAt] = useState<number | null>(null);
  const [palette, setPalette] = useState<PaletteMode>('glass');
  const [paletteToast, setPaletteToast] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(10);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [masterId, setMasterId] = useState<string | null>(null);
  const [connectedCount, setConnectedCount] = useState(1);
  const [syncConnected, setSyncConnected] = useState(false);

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [claimModalOpen, setClaimModalOpen] = useState(false);
  const [claimPassword, setClaimPassword] = useState('');
  const [claimError, setClaimError] = useState<string | null>(null);
  const [claimSubmitting, setClaimSubmitting] = useState(false);

  const [grantVotes, setGrantVotes] = useState<Record<string, number>>({
    '8': 0,
    '15': 0,
    '25': 0,
    '40': 0,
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
  const touchStartX = useRef<number | null>(null);
  const clockOffsetRef = useRef(0);
  const hasHydratedRef = useRef(false);
  const prevIndexRef = useRef(0);
  const prevPaletteRef = useRef<PaletteMode>('glass');
  const prevCelebrationsRef = useRef(0);

  const currentSlide = slides[Math.max(0, Math.min(slides.length - 1, currentIndex))];
  const isSober = palette === 'sober';

  const isMaster = masterId !== null && masterId === clientId;
  const canTogglePalette = isMaster || (phase === 'waiting' && masterId === null);

  const showToast = useCallback((message: string) => {
    setPaletteToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setPaletteToast(null), 1900);
  }, []);

  const spawnConfettiBurst = useCallback((soberMode: boolean) => {
    const paletteColors = soberMode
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
  }, []);

  const applyServerState = useCallback(
    (next: SyncState) => {
      if (typeof next.serverNow === 'number') {
        clockOffsetRef.current = next.serverNow - Date.now();
      }

      const clampedIndex = Math.max(0, Math.min(slides.length - 1, next.currentIndex ?? 0));

      if (hasHydratedRef.current) {
        if (next.phase === 'playing' && clampedIndex !== prevIndexRef.current) {
          innovaAudio.playTransition(clampedIndex);
        }
        if (next.palette !== prevPaletteRef.current) {
          showToast(next.palette === 'sober' ? 'Paleta Sobria InnovaLab' : 'Paleta Liquid Glass');
        }
        if ((next.celebrations ?? 0) > prevCelebrationsRef.current) {
          spawnConfettiBurst(next.palette === 'sober');
        }
      }

      hasHydratedRef.current = true;
      prevIndexRef.current = clampedIndex;
      prevPaletteRef.current = next.palette;
      prevCelebrationsRef.current = next.celebrations ?? 0;

      setPhase(next.phase);
      setCountdownEndAt(next.countdownEndAt ?? null);
      setCurrentIndex(clampedIndex);
      setPalette(next.palette);
      setMasterId(next.masterId ?? null);
      setConnectedCount(Math.max(1, next.connectedCount ?? 1));
      setGrantVotes(next.grantVotes ?? { '8': 0, '15': 0, '25': 0, '40': 0 });
      setToolsVotes(next.toolsVotes ?? { python: 0, r: 0, sql: 0, cafe: 0 });
      setToolsFirstVoteAt(next.toolsFirstVoteAt ?? null);
      setToolsRevealed(Boolean(next.toolsRevealed));
      setCelebrations(next.celebrations ?? 0);

      if (next.phase === 'countdown' && next.countdownEndAt) {
        const remaining = Math.max(
          0,
          Math.ceil((next.countdownEndAt - (Date.now() + clockOffsetRef.current)) / 1000)
        );
        setSecondsLeft(remaining);
      } else if (next.phase === 'waiting') {
        setSecondsLeft(10);
      }
    },
    [showToast, slides.length, spawnConfettiBurst]
  );

  // Subscribe to real-time SSE sync stream
  useEffect(() => {
    let closed = false;
    const es = new EventSource('/api/sync/stream');

    es.onopen = () => {
      if (!closed) setSyncConnected(true);
    };

    es.onmessage = (event) => {
      if (closed) return;
      try {
        const parsed = JSON.parse(event.data) as SyncState;
        setSyncConnected(true);
        applyServerState(parsed);
      } catch {
        // Ignore malformed messages
      }
    };

    es.onerror = () => {
      if (!closed) setSyncConnected(false);
    };

    return () => {
      closed = true;
      es.close();
    };
  }, [applyServerState]);

  const sendAction = useCallback(
    async (
      payload: Record<string, unknown>,
      fallbackLocal?: () => string | null
    ): Promise<{ ok: boolean; error?: string }> => {
      try {
        const res = await fetch('/api/sync/action', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...payload, clientId }),
        });

        if (res.status === 403 || res.status === 400) {
          const errData = (await res.json().catch(() => ({}))) as { error?: string };
          return { ok: false, error: errData.error || 'Contraseña incorrecta' };
        }

        if (res.ok) {
          const data = (await res.json()) as { ok?: boolean; state?: SyncState };
          setSyncConnected(true);
          if (data.state) {
            applyServerState(data.state);
          }
          return { ok: true };
        }
      } catch {
        // Server unavailable (e.g. static hosting fallback)
      }

      if (fallbackLocal) {
        const err = fallbackLocal();
        if (err) return { ok: false, error: err };
        return { ok: true };
      }

      return { ok: false, error: 'No se pudo conectar con el servidor de sincronización.' };
    },
    [applyServerState, clientId]
  );

  const startNow = useCallback(
    async (password: string): Promise<string | null> => {
      const result = await sendAction({ type: 'START_NOW', password }, () => {
        if (password !== FALLBACK_PASSWORD) return 'Contraseña incorrecta';
        setMasterId(clientId);
        setCurrentIndex(0);
        setPhase('playing');
        innovaAudio.playTransition(1);
        return null;
      });
      if (result.ok) {
        innovaAudio.playTransition(1);
        return null;
      }
      return result.error || 'Contraseña incorrecta';
    },
    [clientId, sendAction]
  );

  const startCountdown = useCallback(
    async (password: string): Promise<string | null> => {
      const result = await sendAction({ type: 'START_COUNTDOWN', password }, () => {
        if (password !== FALLBACK_PASSWORD) return 'Contraseña incorrecta';
        setMasterId(clientId);
        setSecondsLeft(10);
        setCountdownEndAt(Date.now() + 10000);
        setPhase('countdown');
        innovaAudio.playTransition(0);
        return null;
      });
      if (result.ok) {
        innovaAudio.playTransition(0);
        return null;
      }
      return result.error || 'Contraseña incorrecta';
    },
    [clientId, sendAction]
  );

  const handleClaimControl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (claimSubmitting) return;
    const trimmed = claimPassword.trim();
    if (!trimmed) {
      setClaimError('Ingresa la contraseña.');
      return;
    }

    setClaimSubmitting(true);
    setClaimError(null);
    try {
      const result = await sendAction({ type: 'CLAIM_CONTROL', password: trimmed }, () => {
        if (trimmed !== FALLBACK_PASSWORD) return 'Contraseña incorrecta';
        setMasterId(clientId);
        return null;
      });

      if (result.ok) {
        setClaimModalOpen(false);
        setClaimPassword('');
        showToast('Ahora controlas la presentación para todos');
      } else {
        setClaimError(result.error || 'Contraseña incorrecta');
      }
    } finally {
      setClaimSubmitting(false);
    }
  };

  const goToSlide = useCallback(
    (nextIdx: number) => {
      if (!isMaster) return;
      const clamped = Math.max(0, Math.min(slides.length - 1, nextIdx));
      void sendAction({ type: 'SET_SLIDE', index: clamped }, () => {
        setCurrentIndex(clamped);
        innovaAudio.playTransition(clamped);
        return null;
      });
    },
    [isMaster, sendAction, slides.length]
  );

  const handleNext = useCallback(() => {
    if (!isMaster) return;
    if (currentIndex < slides.length - 1) {
      goToSlide(currentIndex + 1);
    }
  }, [currentIndex, goToSlide, isMaster, slides.length]);

  const handlePrev = useCallback(() => {
    if (!isMaster) return;
    if (currentIndex > 0) {
      goToSlide(currentIndex - 1);
    }
  }, [currentIndex, goToSlide, isMaster]);

  const togglePalette = useCallback(() => {
    if (!canTogglePalette) return;
    void sendAction({ type: 'TOGGLE_PALETTE' }, () => {
      setPalette((prev) => {
        const next = prev === 'glass' ? 'sober' : 'glass';
        showToast(next === 'sober' ? 'Paleta Sobria InnovaLab' : 'Paleta Liquid Glass');
        return next;
      });
      return null;
    });
  }, [canTogglePalette, sendAction, showToast]);

  const handleReturnToStart = useCallback(() => {
    if (!isMaster) return;
    void sendAction({ type: 'RETURN_TO_START' }, () => {
      setPhase('waiting');
      setCountdownEndAt(null);
      setCurrentIndex(0);
      setMasterId(null);
      return null;
    });
  }, [isMaster, sendAction]);

  // Synchronized countdown ticker
  useEffect(() => {
    if (phase !== 'countdown' || !countdownEndAt) return;

    const updateTick = () => {
      const remaining = Math.max(
        0,
        Math.ceil((countdownEndAt - (Date.now() + clockOffsetRef.current)) / 1000)
      );
      setSecondsLeft((prev) => {
        if (remaining !== prev && remaining > 0) {
          innovaAudio.playTransition(remaining);
        }
        return remaining;
      });

      if (!syncConnected && remaining <= 0) {
        setPhase('playing');
        setCountdownEndAt(null);
        setCurrentIndex(0);
        innovaAudio.playTransition(1);
      }
    };

    updateTick();
    const id = window.setInterval(updateTick, 150);
    return () => window.clearInterval(id);
  }, [phase, countdownEndAt, syncConnected]);

  // Global keyboard shortcuts (master-only navigation, never capture while typing in inputs)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isEditableElement(e.target)) return;

      if (e.key.length === 1 && /^[a-zA-Z]$/.test(e.key)) {
        keyBufferRef.current = (keyBufferRef.current + e.key.toLowerCase()).slice(-12);

        if (keyBufferRef.current.endsWith('change') && canTogglePalette) {
          keyBufferRef.current = '';
          togglePalette();
          return;
        }
      }

      if (phase === 'playing' && isMaster) {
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
  }, [phase, isMaster, canTogglePalette, togglePalette, handleNext, handlePrev]);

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

  // Auto-play looped background music (and unlock smoothly on first gesture if browser blocks autoplay)
  useEffect(() => {
    innovaAudio.enabled = soundEnabled;
    if (!soundEnabled) {
      innovaAudio.stopMusic();
      return;
    }

    let unlocked = false;
    const tryStart = async () => {
      if (unlocked) return;
      const started = await innovaAudio.startMusic();
      if (started) {
        unlocked = true;
        window.removeEventListener('pointerdown', handleGesture);
        window.removeEventListener('keydown', handleGesture);
        window.removeEventListener('touchstart', handleGesture);
      }
    };
    const handleGesture = () => {
      void tryStart();
    };

    void tryStart();
    window.addEventListener('pointerdown', handleGesture, { passive: true });
    window.addEventListener('keydown', handleGesture);
    window.addEventListener('touchstart', handleGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleGesture);
      window.removeEventListener('keydown', handleGesture);
      window.removeEventListener('touchstart', handleGesture);
    };
  }, [soundEnabled]);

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
      void innovaAudio.startMusic();
    } else {
      innovaAudio.stopMusic();
    }
  };

  const triggerCelebrate = useCallback(() => {
    void sendAction({ type: 'CAST_CELEBRATE' }, () => {
      setCelebrations((c) => c + 1);
      spawnConfettiBurst(isSober);
      return null;
    });
  }, [isSober, sendAction, spawnConfettiBurst]);

  const handleRestart = () => {
    if (!isMaster) return;
    void sendAction({ type: 'RESTART' }, () => {
      setGrantVotes({ '8': 0, '15': 0, '25': 0, '40': 0 });
      setToolsVotes({ python: 0, r: 0, sql: 0, cafe: 0 });
      setToolsFirstVoteAt(null);
      setToolsRevealed(false);
      setCelebrations(0);
      setCurrentIndex(0);
      return null;
    });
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
            onVoteGuess={(guess) => {
              void sendAction({ type: 'CAST_GRANT_VOTE', guess }, () => {
                setGrantVotes((prev) => ({
                  ...prev,
                  [String(guess)]: (prev[String(guess)] ?? 0) + 1,
                }));
                return null;
              });
            }}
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
            isMaster={isMaster}
            onVote={(optionId) => {
              if (toolsRevealed) return;
              void sendAction({ type: 'CAST_TOOL_VOTE', optionId }, () => {
                if (toolsFirstVoteAt === null) setToolsFirstVoteAt(Date.now());
                setToolsVotes((prev) => ({
                  ...prev,
                  [optionId]: (prev[optionId] ?? 0) + 1,
                }));
                return null;
              });
            }}
            onReveal={() => {
              if (!isMaster) return;
              void sendAction({ type: 'REVEAL_TOOLS' }, () => {
                setToolsRevealed(true);
                return null;
              });
            }}
            onReset={() => {
              if (!isMaster) return;
              void sendAction({ type: 'RESET_TOOLS' }, () => {
                setToolsVotes({ python: 0, r: 0, sql: 0, cafe: 0 });
                setToolsFirstVoteAt(null);
                setToolsRevealed(false);
                return null;
              });
            }}
            isSober={isSober}
          />
        );
      case 'amish-family':
        return <AmishSlide isSober={isSober} />;
      case 'three-gabriels':
        return <ThreeGabrielsSlide isSober={isSober} />;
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
            isMaster={isMaster}
            onSelectMember={(mIdx) => goToSlide(firstMemberSlideIdx + mIdx)}
          />
        );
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
            isMaster={isMaster}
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
            isMaster={isMaster}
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
        if (!isMaster) return;
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (phase !== 'playing' || !isMaster || touchStartX.current === null) return;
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
          <div style={{ display: 'flex', gap: 3, width: '100%', pointerEvents: isMaster ? 'auto' : 'none' }}>
            {slides.map((s, idx) => {
              const widthPct = idx <= currentIndex ? 100 : 0;
              return (
                <div
                  key={s.id}
                  onClick={() => {
                    if (isMaster) goToSlide(idx);
                  }}
                  style={{
                    flex: 1,
                    height: 3.5,
                    borderRadius: 999,
                    background: 'rgba(255, 255, 255, 0.24)',
                    overflow: 'hidden',
                    cursor: isMaster ? 'pointer' : 'default',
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

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <div style={{ pointerEvents: 'auto', opacity: phase === 'waiting' ? 0.85 : 1 }}>
            <InnovaLogo variant="light" size="sm" />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, pointerEvents: 'auto' }}>
            {phase !== 'waiting' && (
              isMaster ? (
                <span
                  className="liquid-pill"
                  style={{
                    padding: '6px 11px',
                    borderRadius: 999,
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    color: '#66d8c1',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <Crown size={13} />
                  Presentador
                </span>
              ) : (
                <>
                  <span
                    className="liquid-pill"
                    style={{
                      padding: '6px 11px',
                      borderRadius: 999,
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: 'rgba(247, 255, 252, 0.88)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                    }}
                  >
                    <Radio size={12} color="#66d8c1" />
                    En vivo
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setClaimError(null);
                      setClaimPassword('');
                      setClaimModalOpen(true);
                    }}
                    aria-label="Tomar control como presentador"
                    title="Tomar control como presentador"
                    className="liquid-pill"
                    style={{
                      cursor: 'pointer',
                      width: 34,
                      height: 34,
                      borderRadius: '50%',
                      color: '#f7fffc',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <KeyRound size={14} />
                  </button>
                </>
              )
            )}

            {canTogglePalette && phase !== 'waiting' && (
              <button
                type="button"
                onClick={togglePalette}
                aria-label="Cambiar paleta de colores"
                title="Cambiar paleta de colores"
                className="liquid-pill"
                style={{
                  cursor: 'pointer',
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  color: '#66d8c1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Palette size={15} />
              </button>
            )}

            {isMaster && phase === 'playing' && (
              <button
                type="button"
                onClick={handleReturnToStart}
                aria-label="Volver a la pantalla de inicio"
                title="Volver a la pantalla de inicio"
                className="liquid-pill"
                style={{
                  cursor: 'pointer',
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  color: '#f7fffc',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Home size={14} />
              </button>
            )}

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

      {/* Subtle Palette / Status Toast */}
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

      {/* Reclaim Presenter Control Modal */}
      <AnimatePresence>
        {claimModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setClaimModalOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 70,
              background: 'rgba(3, 18, 18, 0.72)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 20,
            }}
          >
            <motion.form
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={(e) => void handleClaimControl(e)}
              className="liquid-surface"
              style={{
                width: '100%',
                maxWidth: 360,
                borderRadius: 22,
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 800, fontSize: '0.92rem', color: '#66d8c1' }}>
                  Tomar control de presentación
                </span>
                <button
                  type="button"
                  onClick={() => setClaimModalOpen(false)}
                  aria-label="Cerrar"
                  style={{
                    cursor: 'pointer',
                    background: 'transparent',
                    border: 'none',
                    color: '#f7fffc',
                    display: 'flex',
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              <input
                type="password"
                autoFocus
                value={claimPassword}
                onChange={(e) => {
                  setClaimPassword(e.target.value);
                  if (claimError) setClaimError(null);
                }}
                placeholder="Contraseña de presentador"
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  borderRadius: 12,
                  border: claimError ? '1.5px solid #ff8b8b' : '1px solid rgba(255,255,255,0.25)',
                  background: 'rgba(6, 30, 30, 0.55)',
                  color: '#f7fffc',
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  outline: 'none',
                  userSelect: 'text',
                }}
              />

              {claimError && (
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#ffb4b4' }}>
                  {claimError}
                </div>
              )}

              <button
                type="submit"
                disabled={claimSubmitting}
                style={{
                  cursor: claimSubmitting ? 'wait' : 'pointer',
                  padding: '11px 18px',
                  borderRadius: 999,
                  border: 'none',
                  background: '#66d8c1',
                  color: '#063b3b',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                }}
              >
                {claimSubmitting ? 'Verificando...' : 'Confirmar y tomar control'}
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      {phase !== 'playing' ? (
        <WaitingStage
          mode={phase}
          secondsLeft={secondsLeft}
          palette={palette}
          onTogglePalette={togglePalette}
          onStartNow={startNow}
          onStartCountdown={startCountdown}
          connectedCount={connectedCount}
          syncConnected={syncConnected}
        />
      ) : (
        <>
          {/* Tap zones (Presenter only: Left 28% / Right 72%) */}
          {isMaster && (
            <>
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
            </>
          )}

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

          {/* Navigation Arrow Controls (Presenter) + Global Celebrate Button */}
          <div
            style={{
              position: 'fixed',
              bottom: 'max(12px, env(safe-area-inset-bottom))',
              left: 0,
              right: 0,
              zIndex: 35,
              padding: '0 clamp(14px, 3vw, 28px)',
              display: 'flex',
              justifyContent: isMaster ? 'space-between' : 'center',
              alignItems: 'center',
              pointerEvents: 'none',
            }}
          >
            {isMaster && (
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
            )}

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

            {isMaster && (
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
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
