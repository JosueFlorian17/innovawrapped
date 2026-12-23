import { createContext, useContext } from 'react';

export type PaletteMode = 'purple-glass' | 'purple-sober' | 'teal-glass' | 'teal-sober';

export interface PaletteDefinition {
  id: PaletteMode;
  family: 'purple' | 'teal';
  isSober: boolean;
  label: string;
  shortLabel: string;
  toastLabel: string;
  groupLabel: string;
  themeColor: string;
  swatchGradient: string;
  deep: string;
  deepCard: string;
  mid: string;
  midSoft: string;
  accent: string;
  accentSecondary: string;
  lavender: string;
  lavenderSoft: string;
  violet: string;
  white: string;
  logoDark: string;
  glassBg: string;
  soberBg: string;
  ribbon1Stops: [string, string, string];
  ribbon2Stops: [string, string, string];
  orb1Bg: string;
  orb2Bg: string;
  confettiSober: string[];
  confettiGlass: string[];
  planeFilter: string;
  cardAccents: {
    checker: string;
    stripes: string;
    spiral: string;
    dots: string;
  };
  teamGabrielAccent: string;
}

export const PALETTE_ORDER: PaletteMode[] = [
  'purple-glass',
  'purple-sober',
  'teal-glass',
  'teal-sober',
];

export const PALETTES: Record<PaletteMode, PaletteDefinition> = {
  'purple-glass': {
    id: 'purple-glass',
    family: 'purple',
    isSober: false,
    label: 'Liquid Glass Morado',
    shortLabel: 'Morado Glass',
    toastLabel: 'Paleta Liquid Glass Morado',
    groupLabel: 'Paleta Morada',
    themeColor: '#170a2e',
    swatchGradient: 'linear-gradient(135deg, #c4a7f5 0%, #f0abfc 100%)',
    deep: '#170a2e',
    deepCard: '#120824',
    mid: '#3b1d6e',
    midSoft: 'rgba(59, 29, 110, 0.55)',
    accent: '#c4a7f5',
    accentSecondary: '#8b5cf6',
    lavender: '#f0abfc',
    lavenderSoft: '#e0aaff',
    violet: '#6d28d9',
    white: '#faf7ff',
    logoDark: '#1e0d3d',
    glassBg: 'linear-gradient(150deg, #16092b 0%, #341963 48%, #4c1d7a 100%)',
    soberBg: '#170a2e',
    ribbon1Stops: ['#c4a7f5', '#8b5cf6', '#170a2e'],
    ribbon2Stops: ['#f0abfc', '#6d28d9', '#2e1065'],
    orb1Bg: 'rgba(196, 167, 245, 0.24)',
    orb2Bg: 'rgba(139, 92, 246, 0.28)',
    confettiSober: ['#c4a7f5', '#3b1d6e', '#faf7ff'],
    confettiGlass: ['#c4a7f5', '#8b5cf6', '#f0abfc', '#faf7ff'],
    planeFilter: 'hue-rotate(96deg) saturate(1.15)',
    cardAccents: {
      checker: '#c4a7f5',
      stripes: '#f0abfc',
      spiral: '#a78bfa',
      dots: '#e0aaff',
    },
    teamGabrielAccent: '#c4a7f5',
  },
  'purple-sober': {
    id: 'purple-sober',
    family: 'purple',
    isSober: true,
    label: 'Sobria Morada',
    shortLabel: 'Morado Sobria',
    toastLabel: 'Paleta Sobria Morada',
    groupLabel: 'Paleta Morada',
    themeColor: '#170a2e',
    swatchGradient: 'linear-gradient(135deg, #170a2e 0%, #c4a7f5 100%)',
    deep: '#170a2e',
    deepCard: '#120824',
    mid: '#3b1d6e',
    midSoft: 'rgba(59, 29, 110, 0.55)',
    accent: '#c4a7f5',
    accentSecondary: '#8b5cf6',
    lavender: '#f0abfc',
    lavenderSoft: '#e0aaff',
    violet: '#6d28d9',
    white: '#faf7ff',
    logoDark: '#1e0d3d',
    glassBg: 'linear-gradient(150deg, #16092b 0%, #341963 48%, #4c1d7a 100%)',
    soberBg: '#170a2e',
    ribbon1Stops: ['#c4a7f5', '#8b5cf6', '#170a2e'],
    ribbon2Stops: ['#f0abfc', '#6d28d9', '#2e1065'],
    orb1Bg: 'rgba(196, 167, 245, 0.24)',
    orb2Bg: 'rgba(139, 92, 246, 0.28)',
    confettiSober: ['#c4a7f5', '#3b1d6e', '#faf7ff'],
    confettiGlass: ['#c4a7f5', '#8b5cf6', '#f0abfc', '#faf7ff'],
    planeFilter: 'hue-rotate(96deg) saturate(1.15)',
    cardAccents: {
      checker: '#c4a7f5',
      stripes: '#f0abfc',
      spiral: '#a78bfa',
      dots: '#e0aaff',
    },
    teamGabrielAccent: '#c4a7f5',
  },
  'teal-glass': {
    id: 'teal-glass',
    family: 'teal',
    isSober: false,
    label: 'Liquid Glass InnovaLab',
    shortLabel: 'InnovaLab Glass',
    toastLabel: 'Paleta Liquid Glass InnovaLab',
    groupLabel: 'Paletas Anteriores',
    themeColor: '#072c27',
    swatchGradient: 'linear-gradient(135deg, #66d8c1 0%, #c4a7f5 100%)',
    deep: '#063b3b',
    deepCard: '#111d1c',
    mid: '#0d6c5c',
    midSoft: 'rgba(13, 108, 92, 0.45)',
    accent: '#66d8c1',
    accentSecondary: '#27ba97',
    lavender: '#c4a7f5',
    lavenderSoft: '#66d8c1',
    violet: '#624683',
    white: '#f7fffc',
    logoDark: '#093c36',
    glassBg: 'linear-gradient(150deg, #072d28 0%, #116258 45%, #24455d 100%)',
    soberBg: '#063b3b',
    ribbon1Stops: ['#66d8c1', '#27ba97', '#063b3b'],
    ribbon2Stops: ['#c4a7f5', '#624683', '#263954'],
    orb1Bg: 'rgba(102, 216, 193, 0.22)',
    orb2Bg: 'rgba(155, 114, 214, 0.24)',
    confettiSober: ['#66d8c1', '#0d6c5c', '#f7fffc'],
    confettiGlass: ['#66d8c1', '#27ba97', '#c4a7f5', '#f7fffc'],
    planeFilter: 'none',
    cardAccents: {
      checker: '#66d8c1',
      stripes: '#f472b6',
      spiral: '#38bdf8',
      dots: '#fbbf24',
    },
    teamGabrielAccent: '#2dd4bf',
  },
  'teal-sober': {
    id: 'teal-sober',
    family: 'teal',
    isSober: true,
    label: 'Sobria InnovaLab',
    shortLabel: 'InnovaLab Sobria',
    toastLabel: 'Paleta Sobria InnovaLab',
    groupLabel: 'Paletas Anteriores',
    themeColor: '#063b3b',
    swatchGradient: 'linear-gradient(135deg, #063b3b 0%, #66d8c1 100%)',
    deep: '#063b3b',
    deepCard: '#111d1c',
    mid: '#0d6c5c',
    midSoft: 'rgba(13, 108, 92, 0.45)',
    accent: '#66d8c1',
    accentSecondary: '#27ba97',
    lavender: '#c4a7f5',
    lavenderSoft: '#66d8c1',
    violet: '#624683',
    white: '#f7fffc',
    logoDark: '#093c36',
    glassBg: 'linear-gradient(150deg, #072d28 0%, #116258 45%, #24455d 100%)',
    soberBg: '#063b3b',
    ribbon1Stops: ['#66d8c1', '#27ba97', '#063b3b'],
    ribbon2Stops: ['#c4a7f5', '#624683', '#263954'],
    orb1Bg: 'rgba(102, 216, 193, 0.22)',
    orb2Bg: 'rgba(155, 114, 214, 0.24)',
    confettiSober: ['#66d8c1', '#0d6c5c', '#f7fffc'],
    confettiGlass: ['#66d8c1', '#27ba97', '#c4a7f5', '#f7fffc'],
    planeFilter: 'none',
    cardAccents: {
      checker: '#66d8c1',
      stripes: '#f472b6',
      spiral: '#38bdf8',
      dots: '#fbbf24',
    },
    teamGabrielAccent: '#2dd4bf',
  },
};

export function normalizePalette(raw: unknown): PaletteMode {
  if (raw === 'purple-glass' || raw === 'purple-sober' || raw === 'teal-glass' || raw === 'teal-sober') {
    return raw;
  }
  if (raw === 'sober') return 'purple-sober';
  if (raw === 'glass') return 'purple-glass';
  return 'purple-glass';
}

export function getNextPalette(current: PaletteMode): PaletteMode {
  const idx = PALETTE_ORDER.indexOf(current);
  return PALETTE_ORDER[(idx + 1) % PALETTE_ORDER.length];
}

export const PaletteContext = createContext<PaletteDefinition>(PALETTES['purple-glass']);

export function usePalette(): PaletteDefinition {
  return useContext(PaletteContext);
}
