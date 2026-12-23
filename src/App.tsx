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
  PartyPopper,
  Radio,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  WrappedArtBackdrop,
  type ArtVariant,
} from './components/WrappedArtBackdrop';
import { InnovaLogo } from './components/InnovaLogo';
import { PalettePicker } from './components/PalettePicker';
import {
  PALETTES,
  PaletteContext,
  getNextPalette,
  normalizePalette,
  type PaletteMode,
} from './theme/palettes';
import { WRAPPED_DATA } from './data/wrappedData';
import { WaitingStage } from './slides/WaitingStage';
import { IntroSlide } from './slides/IntroSlide';
import { TeaserSlide } from './slides/TeaserSlide';
import { PapersSlide } from './slides/PapersSlide';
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
import { CloudMqttClient, getRoomTopicPrefix } from './utils/cloudSync';

type AppPhase = 'waiting' | 'countdown' | 'playing';
type SyncTransport = 'detecting' | 'local' | 'cloud';

const PRESENTER_PASSWORD = 'campusx100pre';
const CLIENT_ID_STORAGE_KEY = 'innovawrap_client_id_v1';
const STALE_SESSION_MS = 4 * 60 * 60 * 1000; // 4 hours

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
  countdownRemainingMs?: number | null;
  currentIndex: number;
  palette: PaletteMode;
  masterId: string | null;
  connectedCount?: number;
  grantVotes: Record<string, number>;
  toolsVotes: Record<string, number>;
  toolsFirstVoteAt: number | null;
  toolsRevealed: boolean;
  celebrations: number;
  updatedAt: number;
  serverNow?: number;
}

interface CloudEvent {
  type: 'PRESENCE' | 'PRESENCE_HELLO' | 'PRESENCE_LEAVE' | 'CAST_GRANT_VOTE' | 'CAST_TOOL_VOTE' | 'CAST_CELEBRATE';
  clientId: string;
  eventId?: string;
  guess?: number;
  optionId?: string;
}

function createFreshVotes() {
  return {
    grantVotes: { '8': 0, '15': 0, '25': 0, '40': 0 },
    toolsVotes: { python: 0, r: 0, sql: 0, cafe: 0 },
    toolsFirstVoteAt: null as number | null,
    toolsRevealed: false,
    celebrations: 0,
  };
}

function createDefaultState(): SyncState {
  return {
    phase: 'waiting',
    countdownEndAt: null,
    countdownRemainingMs: null,
    currentIndex: 0,
    palette: 'purple-glass',
    masterId: null,
    ...createFreshVotes(),
    updatedAt: Date.now(),
  };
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
      { id: 'abroad', variant: 'impact' },
      { id: 'grant-guess', variant: 'teaser' },
      { id: 'grants', variant: 'grants' },
      { id: 'cores', variant: 'cores' },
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
  const roomPrefix = useMemo(() => getRoomTopicPrefix(), []);
  const stateTopic = `${roomPrefix}/state`;
  const eventsTopic = `${roomPrefix}/events`;

  const [transport, setTransport] = useState<SyncTransport>('detecting');
  const [phase, setPhase] = useState<AppPhase>('waiting');
  const [countdownEndAt, setCountdownEndAt] = useState<number | null>(null);
  const [palette, setPalette] = useState<PaletteMode>('purple-glass');
  const [paletteToast, setPaletteToast] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(10);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [masterId, setMasterId] = useState<string | null>(null);
  const [connectedCount, setConnectedCount] = useState(1);
  const [syncConnected, setSyncConnected] = useState(false);

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [needsFullscreenTap, setNeedsFullscreenTap] = useState(false);
  const userExitedFullscreenRef = useRef(false);
  const prevPhaseRef = useRef<AppPhase>('waiting');

  const supportsFullscreen = useMemo(() => {
    if (typeof document === 'undefined') return false;
    const rootEl = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void>;
    };
    const doc = document as Document & { webkitFullscreenEnabled?: boolean };
    return Boolean(
      (doc.fullscreenEnabled || doc.webkitFullscreenEnabled) &&
        (rootEl.requestFullscreen || rootEl.webkitRequestFullscreen)
    );
  }, []);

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
  const prevPaletteRef = useRef<PaletteMode>('purple-glass');
  const prevCelebrationsRef = useRef(0);

  const cloudClientRef = useRef<CloudMqttClient | null>(null);
  const cloudStateRef = useRef<SyncState>(createDefaultState());
  const peersRef = useRef<Map<string, number>>(new Map());
  const seenEventsRef = useRef<Set<string>>(new Set());
  const transportRef = useRef<SyncTransport>('detecting');
  const masterCountdownTimerRef = useRef<number | null>(null);

  const currentSlide = slides[Math.max(0, Math.min(slides.length - 1, currentIndex))];
  const activePalette = PALETTES[palette] ?? PALETTES['purple-glass'];
  const isSober = activePalette.isSober;
  const isMaster = masterId !== null && masterId === clientId;
  const canTogglePalette = isMaster || (phase === 'waiting' && masterId === null);

  useEffect(() => {
    document.documentElement.style.backgroundColor = activePalette.deep;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', activePalette.themeColor);
    }
  }, [activePalette]);

  const showToast = useCallback((message: string) => {
    setPaletteToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setPaletteToast(null), 1900);
  }, []);

  const spawnConfettiBurst = useCallback((mode: PaletteMode) => {
    const def = PALETTES[mode] ?? PALETTES['purple-glass'];
    const paletteColors = def.isSober ? def.confettiSober : def.confettiGlass;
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

  const applySyncState = useCallback(
    (next: SyncState, updateConnectedCount = true) => {
      if (typeof next.serverNow === 'number') {
        clockOffsetRef.current = next.serverNow - Date.now();
      } else {
        clockOffsetRef.current = 0;
      }

      const clampedIndex = Math.max(0, Math.min(slides.length - 1, next.currentIndex ?? 0));
      const normalizedPalette = normalizePalette(next.palette);

      if (hasHydratedRef.current) {
        if (next.phase === 'playing' && clampedIndex !== prevIndexRef.current) {
          innovaAudio.playTransition(clampedIndex);
        }
        if (normalizedPalette !== prevPaletteRef.current) {
          showToast(PALETTES[normalizedPalette].toastLabel);
        }
        if ((next.celebrations ?? 0) > prevCelebrationsRef.current) {
          spawnConfettiBurst(normalizedPalette);
        }
      }

      hasHydratedRef.current = true;
      prevIndexRef.current = clampedIndex;
      prevPaletteRef.current = normalizedPalette;
      prevCelebrationsRef.current = next.celebrations ?? 0;

      // Resolve clock-skew-proof countdown end time
      let resolvedCountdownEnd: number | null = null;
      if (next.phase === 'countdown') {
        if (typeof next.countdownRemainingMs === 'number') {
          resolvedCountdownEnd = Date.now() + Math.max(0, next.countdownRemainingMs);
        } else if (typeof next.countdownEndAt === 'number') {
          resolvedCountdownEnd = next.countdownEndAt - clockOffsetRef.current;
        }
      }

      cloudStateRef.current = {
        ...next,
        palette: normalizedPalette,
        currentIndex: clampedIndex,
        countdownEndAt: resolvedCountdownEnd,
      };

      setPhase(next.phase);
      setCountdownEndAt(resolvedCountdownEnd);
      setCurrentIndex(clampedIndex);
      setPalette(normalizedPalette);
      setMasterId(next.masterId ?? null);
      if (updateConnectedCount && typeof next.connectedCount === 'number') {
        setConnectedCount(Math.max(1, next.connectedCount));
      }
      setGrantVotes(next.grantVotes ?? { '8': 0, '15': 0, '25': 0, '40': 0 });
      setToolsVotes(next.toolsVotes ?? { python: 0, r: 0, sql: 0, cafe: 0 });
      setToolsFirstVoteAt(next.toolsFirstVoteAt ?? null);
      setToolsRevealed(Boolean(next.toolsRevealed));
      setCelebrations(next.celebrations ?? 0);

      if (next.phase === 'countdown' && resolvedCountdownEnd !== null) {
        const remaining = Math.max(0, Math.ceil((resolvedCountdownEnd - Date.now()) / 1000));
        setSecondsLeft(remaining);
      } else if (next.phase === 'waiting') {
        setSecondsLeft(10);
      }
    },
    [showToast, slides.length, spawnConfettiBurst]
  );

  const publishCloudState = useCallback(
    (next: SyncState) => {
      const payload: SyncState = {
        ...next,
        updatedAt: Date.now(),
      };
      cloudStateRef.current = payload;
      applySyncState(payload, false);
      cloudClientRef.current?.publish(stateTopic, payload, true);
    },
    [applySyncState, stateTopic]
  );

  // Step 1: Detect whether local Node sync API is available; otherwise use Cloud WSS MQTT (for GitHub Pages!)
  useEffect(() => {
    let cancelled = false;
    const ac = new AbortController();
    const timer = window.setTimeout(() => ac.abort(), 1600);

    (async () => {
      try {
        const res = await fetch('/api/sync/state', { cache: 'no-store', signal: ac.signal });
        const ct = res.headers.get('content-type') || '';
        if (res.ok && ct.includes('application/json')) {
          const initial = (await res.json()) as SyncState;
          if (!cancelled) {
            transportRef.current = 'local';
            setTransport('local');
            setSyncConnected(true);
            applySyncState(initial, true);
          }
          return;
        }
      } catch {
        // Not running against local server -> switch to cloud sync
      } finally {
        window.clearTimeout(timer);
      }

      if (!cancelled) {
        transportRef.current = 'cloud';
        setTransport('cloud');
      }
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      ac.abort();
    };
  }, [applySyncState]);

  // Step 2a: Local SSE sync stream (when running with node server.mjs / vite dev)
  useEffect(() => {
    if (transport !== 'local') return;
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
        applySyncState(parsed, true);
      } catch {
        // Ignore malformed SSE payload
      }
    };

    es.onerror = () => {
      if (!closed) setSyncConnected(false);
    };

    return () => {
      closed = true;
      es.close();
    };
  }, [transport, applySyncState]);

  // Step 2b: Serverless Cloud Live Sync over WSS MQTT (works on GitHub Pages across all devices!)
  useEffect(() => {
    if (transport !== 'cloud') return;

    const prunePeers = () => {
      const now = Date.now();
      peersRef.current.set(clientId, now);
      for (const [id, lastSeen] of peersRef.current.entries()) {
        if (id !== clientId && now - lastSeen > 32000) {
          peersRef.current.delete(id);
        }
      }
      setConnectedCount(Math.max(1, peersRef.current.size));
    };

    let lastReplyAt = 0;

    const client = new CloudMqttClient({
      clientId,
      topics: [stateTopic, eventsTopic],
      onStatusChange: (connected) => {
        setSyncConnected(connected);
        if (connected) {
          client.publish(eventsTopic, { type: 'PRESENCE_HELLO', clientId } satisfies CloudEvent, false);
          prunePeers();
        }
      },
      onMessage: (topic, raw) => {
        if (!raw) return;
        let parsed: unknown;
        try {
          parsed = JSON.parse(raw);
        } catch {
          return;
        }

        if (topic === stateTopic) {
          const incoming = parsed as SyncState;
          if (!incoming || typeof incoming.phase !== 'string') return;
          // Ignore stale retained sessions older than 4 hours
          if (typeof incoming.updatedAt === 'number' && Date.now() - incoming.updatedAt > STALE_SESSION_MS) {
            return;
          }
          // Ignore out-of-order older messages
          if (
            hasHydratedRef.current &&
            typeof incoming.updatedAt === 'number' &&
            incoming.updatedAt < cloudStateRef.current.updatedAt
          ) {
            return;
          }
          applySyncState(incoming, false);
          return;
        }

        if (topic === eventsTopic) {
          const ev = parsed as CloudEvent;
          if (!ev || typeof ev.type !== 'string' || typeof ev.clientId !== 'string') return;

          if (ev.type === 'PRESENCE' || ev.type === 'PRESENCE_HELLO') {
            peersRef.current.set(ev.clientId, Date.now());
            prunePeers();
            if (ev.type === 'PRESENCE_HELLO' && ev.clientId !== clientId && Date.now() - lastReplyAt > 1500) {
              lastReplyAt = Date.now();
              client.publish(eventsTopic, { type: 'PRESENCE', clientId } satisfies CloudEvent, false);
            }
            return;
          }

          if (ev.type === 'PRESENCE_LEAVE') {
            if (ev.clientId !== clientId) {
              peersRef.current.delete(ev.clientId);
              prunePeers();
            }
            return;
          }

          // Deduplicate event IDs
          if (ev.eventId) {
            if (seenEventsRef.current.has(ev.eventId)) return;
            seenEventsRef.current.add(ev.eventId);
            if (seenEventsRef.current.size > 300) {
              const first = seenEventsRef.current.values().next().value;
              if (first) seenEventsRef.current.delete(first);
            }
          }

          // Only the authoritative presenter merges audience votes/celebrations into retained state
          const cur = cloudStateRef.current;
          if (cur.masterId !== clientId) return;

          if (ev.type === 'CAST_GRANT_VOTE') {
            const key = String(ev.guess ?? '');
            if (key in cur.grantVotes) {
              publishCloudState({
                ...cur,
                grantVotes: {
                  ...cur.grantVotes,
                  [key]: (cur.grantVotes[key] ?? 0) + 1,
                },
              });
            }
          } else if (ev.type === 'CAST_TOOL_VOTE') {
            const key = String(ev.optionId ?? '');
            if (!cur.toolsRevealed && key in cur.toolsVotes) {
              publishCloudState({
                ...cur,
                toolsFirstVoteAt: cur.toolsFirstVoteAt ?? Date.now(),
                toolsVotes: {
                  ...cur.toolsVotes,
                  [key]: (cur.toolsVotes[key] ?? 0) + 1,
                },
              });
            }
          } else if (ev.type === 'CAST_CELEBRATE') {
            publishCloudState({
              ...cur,
              celebrations: (cur.celebrations ?? 0) + 1,
            });
          }
        }
      },
    });

    cloudClientRef.current = client;
    client.start();

    const heartbeat = window.setInterval(() => {
      if (client.isConnected()) {
        client.publish(eventsTopic, { type: 'PRESENCE', clientId } satisfies CloudEvent, false);
      }
      prunePeers();
    }, 12000);

    const onUnload = () => {
      client.publish(eventsTopic, { type: 'PRESENCE_LEAVE', clientId } satisfies CloudEvent, false);
    };
    window.addEventListener('beforeunload', onUnload);

    return () => {
      window.removeEventListener('beforeunload', onUnload);
      window.clearInterval(heartbeat);
      client.stop();
      cloudClientRef.current = null;
    };
  }, [transport, clientId, stateTopic, eventsTopic, applySyncState, publishCloudState]);

  // Presenter-driven lockstep countdown in Cloud Mode (publishes every second so all phones stay synced)
  useEffect(() => {
    if (masterCountdownTimerRef.current) {
      window.clearInterval(masterCountdownTimerRef.current);
      masterCountdownTimerRef.current = null;
    }

    if (transport !== 'cloud' || !isMaster || phase !== 'countdown' || !countdownEndAt) return;

    let lastPublishedSec = Math.max(0, Math.ceil((countdownEndAt - Date.now()) / 1000));

    masterCountdownTimerRef.current = window.setInterval(() => {
      const remainingMs = Math.max(0, countdownEndAt - Date.now());
      const sec = Math.max(0, Math.ceil(remainingMs / 1000));

      if (remainingMs <= 0) {
        if (masterCountdownTimerRef.current) {
          window.clearInterval(masterCountdownTimerRef.current);
          masterCountdownTimerRef.current = null;
        }
        const cur = cloudStateRef.current;
        if (cur.phase === 'countdown' && cur.masterId === clientId) {
          publishCloudState({
            ...cur,
            phase: 'playing',
            countdownEndAt: null,
            countdownRemainingMs: null,
            currentIndex: 0,
          });
        }
        return;
      }

      if (sec !== lastPublishedSec) {
        lastPublishedSec = sec;
        const cur = cloudStateRef.current;
        if (cur.phase === 'countdown' && cur.masterId === clientId) {
          publishCloudState({
            ...cur,
            countdownRemainingMs: sec * 1000,
          });
        }
      }
    }, 200);

    return () => {
      if (masterCountdownTimerRef.current) {
        window.clearInterval(masterCountdownTimerRef.current);
        masterCountdownTimerRef.current = null;
      }
    };
  }, [transport, isMaster, phase, countdownEndAt, clientId, publishCloudState]);

  // Unified Action Dispatcher (Local Node SSE OR Cloud WSS MQTT)
  const dispatchAction = useCallback(
    async (payload: Record<string, unknown>): Promise<{ ok: boolean; error?: string }> => {
      const type = String(payload.type || '');

      if (transportRef.current === 'local') {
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
            const data = (await res.json()) as { state?: SyncState };
            setSyncConnected(true);
            if (data.state) applySyncState(data.state, true);
            return { ok: true };
          }
        } catch {
          return { ok: false, error: 'Error de conexión con el servidor local.' };
        }
      }

      // Cloud WSS MQTT mode (GitHub Pages!)
      const cloudClient = cloudClientRef.current;
      const password = typeof payload.password === 'string' ? payload.password.trim() : '';
      const cur = cloudStateRef.current;
      const curIsMaster = cur.masterId !== null && cur.masterId === clientId;

      if (type === 'START_NOW' || type === 'START_COUNTDOWN') {
        if (password !== PRESENTER_PASSWORD) {
          return { ok: false, error: 'Contraseña incorrecta' };
        }
        if (cloudClient && !cloudClient.isConnected()) {
          await cloudClient.waitUntilConnected(3000);
        }
        if (type === 'START_NOW') {
          publishCloudState({
            ...cur,
            masterId: clientId,
            phase: 'playing',
            countdownEndAt: null,
            countdownRemainingMs: null,
            currentIndex: 0,
          });
        } else {
          publishCloudState({
            ...cur,
            masterId: clientId,
            phase: 'countdown',
            countdownEndAt: Date.now() + 10000,
            countdownRemainingMs: 10000,
            currentIndex: 0,
          });
        }
        return { ok: true };
      }

      if (type === 'CLAIM_CONTROL') {
        if (password !== PRESENTER_PASSWORD) {
          return { ok: false, error: 'Contraseña incorrecta' };
        }
        if (cloudClient && !cloudClient.isConnected()) {
          await cloudClient.waitUntilConnected(3000);
        }
        publishCloudState({
          ...cur,
          masterId: clientId,
        });
        return { ok: true };
      }

      if (type === 'SET_SLIDE') {
        if (cur.phase === 'playing' && curIsMaster && typeof payload.index === 'number') {
          const clamped = Math.max(0, Math.min(slides.length - 1, Math.floor(payload.index)));
          publishCloudState({ ...cur, currentIndex: clamped });
        }
        return { ok: true };
      }

      if (type === 'TOGGLE_PALETTE') {
        const allowed = curIsMaster || (cur.phase === 'waiting' && cur.masterId === null);
        if (allowed) {
          publishCloudState({
            ...cur,
            palette: getNextPalette(normalizePalette(cur.palette)),
          });
        }
        return { ok: true };
      }

      if (type === 'SET_PALETTE') {
        const allowed = curIsMaster || (cur.phase === 'waiting' && cur.masterId === null);
        if (allowed && typeof payload.palette === 'string') {
          publishCloudState({
            ...cur,
            palette: normalizePalette(payload.palette),
          });
        }
        return { ok: true };
      }

      if (type === 'CAST_GRANT_VOTE') {
        const guess = Number(payload.guess);
        if (curIsMaster) {
          const key = String(guess);
          if (key in cur.grantVotes) {
            publishCloudState({
              ...cur,
              grantVotes: { ...cur.grantVotes, [key]: (cur.grantVotes[key] ?? 0) + 1 },
            });
          }
        } else {
          cloudClient?.publish(
            eventsTopic,
            {
              type: 'CAST_GRANT_VOTE',
              clientId,
              guess,
              eventId: `${clientId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            } satisfies CloudEvent,
            false
          );
        }
        return { ok: true };
      }

      if (type === 'CAST_TOOL_VOTE') {
        const optionId = String(payload.optionId || '');
        if (cur.toolsRevealed) return { ok: true };
        if (curIsMaster) {
          if (optionId in cur.toolsVotes) {
            publishCloudState({
              ...cur,
              toolsFirstVoteAt: cur.toolsFirstVoteAt ?? Date.now(),
              toolsVotes: { ...cur.toolsVotes, [optionId]: (cur.toolsVotes[optionId] ?? 0) + 1 },
            });
          }
        } else {
          cloudClient?.publish(
            eventsTopic,
            {
              type: 'CAST_TOOL_VOTE',
              clientId,
              optionId,
              eventId: `${clientId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            } satisfies CloudEvent,
            false
          );
        }
        return { ok: true };
      }

      if (type === 'REVEAL_TOOLS') {
        if (curIsMaster && !cur.toolsRevealed) {
          publishCloudState({ ...cur, toolsRevealed: true });
        }
        return { ok: true };
      }

      if (type === 'RESET_TOOLS') {
        if (curIsMaster) {
          publishCloudState({
            ...cur,
            toolsVotes: { python: 0, r: 0, sql: 0, cafe: 0 },
            toolsFirstVoteAt: null,
            toolsRevealed: false,
          });
        }
        return { ok: true };
      }

      if (type === 'CAST_CELEBRATE') {
        if (curIsMaster) {
          publishCloudState({ ...cur, celebrations: (cur.celebrations ?? 0) + 1 });
        } else {
          spawnConfettiBurst(normalizePalette(cur.palette));
          cloudClient?.publish(
            eventsTopic,
            {
              type: 'CAST_CELEBRATE',
              clientId,
              eventId: `${clientId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            } satisfies CloudEvent,
            false
          );
        }
        return { ok: true };
      }

      if (type === 'RESTART') {
        if (curIsMaster) {
          publishCloudState({
            ...cur,
            ...createFreshVotes(),
            phase: 'playing',
            countdownEndAt: null,
            countdownRemainingMs: null,
            currentIndex: 0,
          });
        }
        return { ok: true };
      }

      if (type === 'RETURN_TO_START') {
        if (curIsMaster) {
          publishCloudState({
            ...cur,
            ...createFreshVotes(),
            phase: 'waiting',
            countdownEndAt: null,
            countdownRemainingMs: null,
            currentIndex: 0,
            masterId: null,
          });
        }
        return { ok: true };
      }

      return { ok: true };
    },
    [applySyncState, clientId, eventsTopic, publishCloudState, slides.length, spawnConfettiBurst]
  );

  const startNow = useCallback(
    async (password: string): Promise<string | null> => {
      const result = await dispatchAction({ type: 'START_NOW', password });
      if (result.ok) {
        innovaAudio.playTransition(1);
        return null;
      }
      return result.error || 'Contraseña incorrecta';
    },
    [dispatchAction]
  );

  const startCountdown = useCallback(
    async (password: string): Promise<string | null> => {
      const result = await dispatchAction({ type: 'START_COUNTDOWN', password });
      if (result.ok) {
        innovaAudio.playTransition(0);
        return null;
      }
      return result.error || 'Contraseña incorrecta';
    },
    [dispatchAction]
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
      const result = await dispatchAction({ type: 'CLAIM_CONTROL', password: trimmed });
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
      void dispatchAction({ type: 'SET_SLIDE', index: clamped });
    },
    [dispatchAction, isMaster, slides.length]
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
    void dispatchAction({ type: 'TOGGLE_PALETTE' });
  }, [canTogglePalette, dispatchAction]);

  const selectPalette = useCallback(
    (next: PaletteMode) => {
      if (!canTogglePalette) return;
      void dispatchAction({ type: 'SET_PALETTE', palette: next });
    },
    [canTogglePalette, dispatchAction]
  );

  const handleReturnToStart = useCallback(() => {
    if (!isMaster) return;
    void dispatchAction({ type: 'RETURN_TO_START' });
  }, [dispatchAction, isMaster]);

  // Smooth local display ticker during countdown (for both presenter and viewers)
  useEffect(() => {
    if (phase !== 'countdown' || !countdownEndAt) return;

    const updateTick = () => {
      const remaining = Math.max(0, Math.ceil((countdownEndAt - Date.now()) / 1000));
      setSecondsLeft((prev) => {
        if (remaining !== prev && remaining > 0) {
          innovaAudio.playTransition(remaining);
        }
        return remaining;
      });
    };

    updateTick();
    const id = window.setInterval(updateTick, 150);
    return () => window.clearInterval(id);
  }, [phase, countdownEndAt]);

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
      const active = Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);
      setIsFullscreen(active);
      if (active) {
        setNeedsFullscreenTap(false);
      }
    };
    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('webkitfullscreenchange', syncFullscreen);
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreen);
      document.removeEventListener('webkitfullscreenchange', syncFullscreen);
    };
  }, []);

  const enterFullscreen = useCallback(async (): Promise<boolean> => {
    const doc = document as Document & { webkitFullscreenElement?: Element | null };
    if (doc.fullscreenElement || doc.webkitFullscreenElement) {
      setNeedsFullscreenTap(false);
      return true;
    }
    const rootEl = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void>;
    };
    try {
      if (rootEl.requestFullscreen) {
        await rootEl.requestFullscreen({ navigationUI: 'hide' } as FullscreenOptions);
        setNeedsFullscreenTap(false);
        return true;
      }
      if (rootEl.webkitRequestFullscreen) {
        await rootEl.webkitRequestFullscreen();
        setNeedsFullscreenTap(false);
        return true;
      }
    } catch {
      // Browser requires a direct user gesture for fullscreen
    }
    return false;
  }, []);

  const toggleFullscreen = async () => {
    const doc = document as Document & {
      webkitExitFullscreen?: () => Promise<void>;
      webkitFullscreenElement?: Element | null;
    };

    try {
      if (doc.fullscreenElement || doc.webkitFullscreenElement) {
        userExitedFullscreenRef.current = true;
        setNeedsFullscreenTap(false);
        if (doc.exitFullscreen) await doc.exitFullscreen();
        else if (doc.webkitExitFullscreen) await doc.webkitExitFullscreen();
      } else {
        userExitedFullscreenRef.current = false;
        await enterFullscreen();
      }
    } catch {
      // Ignore if browser blocks fullscreen
    }
  };

  // Automatically request fullscreen for ALL connected clients when presentation starts (countdown or playing)
  useEffect(() => {
    const prev = prevPhaseRef.current;
    prevPhaseRef.current = phase;

    if (phase === 'waiting') {
      userExitedFullscreenRef.current = false;
      return;
    }

    if (!supportsFullscreen || userExitedFullscreenRef.current) return;

    const justStarted = prev === 'waiting' && (phase === 'countdown' || phase === 'playing');
    const doc = document as Document & { webkitFullscreenElement?: Element | null };
    const alreadyFs = Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);

    if (alreadyFs) return;

    let cancelled = false;
    const armGestureFallback = () => {
      if (cancelled || userExitedFullscreenRef.current) return;
      setNeedsFullscreenTap(true);
      const onFirstGesture = () => {
        if (userExitedFullscreenRef.current) return;
        void enterFullscreen();
        window.removeEventListener('pointerdown', onFirstGesture, true);
        window.removeEventListener('keydown', onFirstGesture, true);
      };
      window.addEventListener('pointerdown', onFirstGesture, { capture: true, once: true });
      window.addEventListener('keydown', onFirstGesture, { capture: true, once: true });
      return () => {
        window.removeEventListener('pointerdown', onFirstGesture, true);
        window.removeEventListener('keydown', onFirstGesture, true);
      };
    };

    let cleanupGesture: (() => void) | undefined;

    if (justStarted) {
      void enterFullscreen().then((entered) => {
        if (!entered && !cancelled) {
          cleanupGesture = armGestureFallback();
        }
      });
    } else {
      cleanupGesture = armGestureFallback();
    }

    return () => {
      cancelled = true;
      cleanupGesture?.();
    };
  }, [phase, supportsFullscreen, enterFullscreen]);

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
    void dispatchAction({ type: 'CAST_CELEBRATE' });
  }, [dispatchAction]);

  const handleRestart = () => {
    if (!isMaster) return;
    void dispatchAction({ type: 'RESTART' });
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
      case 'abroad':
        return <AbroadSlide isSober={isSober} />;
      case 'grant-guess':
        return (
          <GrantGuessSlide
            grantVotes={grantVotes}
            onVoteGuess={(guess) => {
              void dispatchAction({ type: 'CAST_GRANT_VOTE', guess });
            }}
            isSober={isSober}
          />
        );
      case 'grants':
        return <GrantsSlide isSober={isSober} grantVotes={grantVotes} />;
      case 'cores':
        return <CoresSlide isSober={isSober} />;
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
              void dispatchAction({ type: 'CAST_TOOL_VOTE', optionId });
            }}
            onReveal={() => {
              if (!isMaster) return;
              void dispatchAction({ type: 'REVEAL_TOOLS' });
            }}
            onReset={() => {
              if (!isMaster) return;
              void dispatchAction({ type: 'RESET_TOOLS' });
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

  const hudIconBtnStyle: React.CSSProperties = {
    cursor: 'pointer',
    width: 'clamp(30px, 8vw, 34px)',
    height: 'clamp(30px, 8vw, 34px)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  };

  return (
    <PaletteContext.Provider value={activePalette}>
      <div
        className={`wrapped-stage theme-family-${activePalette.family} ${isSober ? 'theme-sober' : 'theme-glass'}`}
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
          accentColor={
            phase === 'playing'
              ? currentSlide.id === 'member-gabriel'
                ? activePalette.teamGabrielAccent
                : currentSlide.accentColor
              : activePalette.accent
          }
        />

      {/* Minimalist Top HUD (guaranteed bounded within viewport on all widths) */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          maxWidth: '100vw',
          zIndex: 40,
          padding: 'max(10px, env(safe-area-inset-top)) clamp(10px, 3vw, 24px) 8px',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          pointerEvents: 'none',
          boxSizing: 'border-box',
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
                      background: isSober ? 'var(--innova-accent)' : 'var(--innova-white)',
                      transition: 'width 0.25s ease',
                    }}
                  />
                </div>
              );
            })}
          </div>
        )}

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            width: '100%',
            minWidth: 0,
          }}
        >
          <div style={{ pointerEvents: 'auto', opacity: phase === 'waiting' ? 0.85 : 1, minWidth: 0, flexShrink: 1 }}>
            <InnovaLogo variant="light" size="sm" />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(4px, 1.4vw, 8px)',
              pointerEvents: 'auto',
              flexShrink: 0,
              maxWidth: '100%',
            }}
          >
            {phase !== 'waiting' && (
              isMaster ? (
                <span
                  className="liquid-pill"
                  title="Presentador"
                  style={{
                    padding: '5px clamp(7px, 2vw, 11px)',
                    borderRadius: 999,
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    color: 'var(--innova-accent)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    flexShrink: 0,
                  }}
                >
                  <Crown size={13} />
                  <span className="hud-role-label">Presentador</span>
                </span>
              ) : (
                <>
                  <span
                    className="liquid-pill"
                    title="Sincronizado en vivo"
                    style={{
                      padding: '5px clamp(7px, 2vw, 11px)',
                      borderRadius: 999,
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: 'rgba(var(--innova-white-rgb), 0.88)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      flexShrink: 0,
                    }}
                  >
                    <Radio size={12} color="var(--innova-accent)" />
                    <span className="hud-role-label">En vivo</span>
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
                    style={{ ...hudIconBtnStyle, color: 'var(--innova-white)' }}
                  >
                    <KeyRound size={14} />
                  </button>
                </>
              )
            )}

            {canTogglePalette && phase !== 'waiting' && (
              <PalettePicker palette={palette} onSelectPalette={selectPalette} variant="icon" />
            )}

            {isMaster && phase === 'playing' && (
              <button
                type="button"
                onClick={handleReturnToStart}
                aria-label="Volver a la pantalla de inicio"
                title="Volver a la pantalla de inicio"
                className="liquid-pill"
                style={{ ...hudIconBtnStyle, color: 'var(--innova-white)' }}
              >
                <Home size={14} />
              </button>
            )}

            <button
              onClick={toggleSound}
              aria-label={soundEnabled ? 'Silenciar audio' : 'Activar audio'}
              className="liquid-pill"
              style={{ ...hudIconBtnStyle, color: soundEnabled ? 'var(--innova-accent)' : 'var(--innova-white)' }}
            >
              {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            </button>

            <button
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
              title={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
              className="liquid-pill"
              style={{ ...hudIconBtnStyle, color: isFullscreen ? 'var(--innova-accent)' : 'var(--innova-white)' }}
            >
              {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
          </div>
        </div>
      </header>

      {/* Subtle Palette / Status Toast */}
      <AnimatePresence>
        {paletteToast && (
          <div
            style={{
              position: 'fixed',
              top: 62,
              left: 0,
              right: 0,
              zIndex: 60,
              display: 'flex',
              justifyContent: 'center',
              pointerEvents: 'none',
              paddingInline: 12,
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              style={{
                maxWidth: '100%',
                padding: '6px 14px',
                borderRadius: 999,
                background: 'var(--innova-accent)',
                color: 'var(--innova-deep)',
                fontSize: '0.75rem',
                fontWeight: 800,
                pointerEvents: 'none',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {paletteToast}
            </motion.div>
          </div>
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
              background: 'var(--innova-modal-bg)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 16,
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
                maxWidth: 'min(360px, calc(100vw - 32px))',
                maxHeight: 'calc(100dvh - 32px)',
                overflowY: 'auto',
                borderRadius: 22,
                padding: 18,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--innova-accent)' }}>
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
                    color: 'var(--innova-white)',
                    display: 'flex',
                    flexShrink: 0,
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
                  background: 'var(--innova-input-bg)',
                  color: 'var(--innova-white)',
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
                  background: 'var(--innova-accent)',
                  color: 'var(--innova-deep)',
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

      {/* Auto-Fullscreen Prompt Pill for Viewers if browser blocked programmatic fullscreen */}
      <AnimatePresence>
        {phase !== 'waiting' && supportsFullscreen && !isFullscreen && needsFullscreenTap && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            onClick={() => {
              userExitedFullscreenRef.current = false;
              void enterFullscreen();
            }}
            style={{
              position: 'fixed',
              top: 'max(58px, calc(env(safe-area-inset-top) + 48px))',
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 62,
              maxWidth: 'calc(100vw - 24px)',
              cursor: 'pointer',
              padding: '8px 16px',
              borderRadius: 999,
              border: '1.5px solid var(--innova-white)',
              background: 'var(--innova-accent)',
              color: 'var(--innova-deep)',
              fontSize: '0.78rem',
              fontWeight: 900,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              boxShadow: '0 10px 28px rgba(0, 0, 0, 0.45)',
              whiteSpace: 'nowrap',
            }}
          >
            <Maximize2 size={14} style={{ flexShrink: 0 }} />
            <span>Toca aquí para Pantalla Completa</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Main Content */}
      {phase !== 'playing' ? (
        <WaitingStage
          mode={phase}
          secondsLeft={secondsLeft}
          palette={palette}
          onSelectPalette={selectPalette}
          onStartNow={startNow}
          onStartCountdown={startCountdown}
          onEnterFullscreen={() => {
            userExitedFullscreenRef.current = false;
            void enterFullscreen();
          }}
          isFullscreen={isFullscreen}
          supportsFullscreen={supportsFullscreen}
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
                  bottom: 60,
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
                  bottom: 60,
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
                className="slide-scroll-inner no-scrollbar"
                style={{ height: '100%' }}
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
              bottom: 'max(10px, env(safe-area-inset-bottom))',
              left: 0,
              right: 0,
              maxWidth: '100vw',
              zIndex: 35,
              padding: '0 clamp(10px, 3vw, 24px)',
              display: 'flex',
              justifyContent: isMaster ? 'space-between' : 'center',
              alignItems: 'center',
              gap: 8,
              pointerEvents: 'none',
              boxSizing: 'border-box',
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
                  color: 'var(--innova-white)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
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
                maxWidth: isMaster ? 'calc(100vw - 112px)' : 'calc(100vw - 32px)',
                padding: '8px 15px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.28)',
                background: isSober ? 'var(--innova-mid)' : 'rgba(var(--innova-accent-rgb), 0.22)',
                backdropFilter: isSober ? 'none' : 'blur(14px)',
                color: 'var(--innova-white)',
                fontWeight: 800,
                fontSize: '0.8rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              <PartyPopper size={15} color="var(--innova-accent)" style={{ flexShrink: 0 }} />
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
                  color: 'var(--innova-white)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <ChevronRight size={18} />
              </button>
            )}
          </div>
        </>
      )}
    </div>
    </PaletteContext.Provider>
  );
}

export default App;
