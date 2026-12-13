export type AccentId = 'vermilion' | 'indigo' | 'pine' | 'amber';
export type MotionPref = 'on' | 'off';
export type PetKind = 'off' | 'crab' | 'cat' | 'dragon' | 'whale';
export type SoundPref = 'off' | 'on';
export type PetBadgeId = 'none' | 'pointer' | 'vptr' | 'mutex';
export type FontSizePref = 'sm' | 'md' | 'lg' | 'xl';
export type LineHeightPref = 'compact' | 'normal' | 'relaxed';
export type FontStylePref = 'editorial' | 'sans';
export type BootSplashPref = 'on' | 'off';

export interface TweaksState {
  accent: AccentId;
  motion: MotionPref;
  pet: PetKind;
  sound: SoundPref;
  petBadge: PetBadgeId;
  fontSize: FontSizePref;
  lineHeight: LineHeightPref;
  fontStyle: FontStylePref;
  bootSplash: BootSplashPref;
}

export const TWEAKS_STORAGE_KEY = 'ds-study-web:tweaks';
export const TWEAKS_EVENT = 'ds-tweaks-change';
export const TWEAKS_OPEN_EVENT = 'ds-tweaks-open-change';

export const DEFAULT_TWEAKS: TweaksState = {
  accent: 'vermilion',
  motion: 'on',
  pet: 'crab',
  sound: 'on',
  petBadge: 'none',
  fontSize: 'md',
  lineHeight: 'normal',
  fontStyle: 'editorial',
  bootSplash: 'on',
};

const VALID_ACCENTS = new Set<AccentId>(['vermilion', 'indigo', 'pine', 'amber']);
const VALID_PETS = new Set<PetKind>(['off', 'crab', 'cat', 'dragon', 'whale']);
const VALID_BADGES = new Set<PetBadgeId>(['none', 'pointer', 'vptr', 'mutex']);
const VALID_FONT_SIZES = new Set<FontSizePref>(['sm', 'md', 'lg', 'xl']);
const VALID_LINE_HEIGHTS = new Set<LineHeightPref>(['compact', 'normal', 'relaxed']);
const VALID_FONT_STYLES = new Set<FontStylePref>(['editorial', 'sans']);

const FONT_SIZE_PX: Record<FontSizePref, string> = {
  sm: '14.5px',
  md: '16px',
  lg: '18px',
  xl: '20px',
};

const LINE_HEIGHT_VAL: Record<LineHeightPref, string> = {
  compact: '1.6',
  normal: '1.82',
  relaxed: '2.05',
};

export function parseTweaks(raw: unknown): TweaksState {
  if (typeof raw !== 'object' || raw === null) return { ...DEFAULT_TWEAKS };
  const obj = raw as Record<string, unknown>;
  const accent = VALID_ACCENTS.has(obj.accent as AccentId) ? (obj.accent as AccentId) : DEFAULT_TWEAKS.accent;
  const motion: MotionPref = obj.motion === 'off' ? 'off' : 'on';
  const pet = VALID_PETS.has(obj.pet as PetKind) ? (obj.pet as PetKind) : DEFAULT_TWEAKS.pet;
  const sound: SoundPref = obj.sound === 'off' ? 'off' : 'on';
  const petBadge = VALID_BADGES.has(obj.petBadge as PetBadgeId)
    ? (obj.petBadge as PetBadgeId)
    : DEFAULT_TWEAKS.petBadge;
  const fontSize = VALID_FONT_SIZES.has(obj.fontSize as FontSizePref)
    ? (obj.fontSize as FontSizePref)
    : DEFAULT_TWEAKS.fontSize;
  const lineHeight = VALID_LINE_HEIGHTS.has(obj.lineHeight as LineHeightPref)
    ? (obj.lineHeight as LineHeightPref)
    : DEFAULT_TWEAKS.lineHeight;
  const fontStyle = VALID_FONT_STYLES.has(obj.fontStyle as FontStylePref)
    ? (obj.fontStyle as FontStylePref)
    : DEFAULT_TWEAKS.fontStyle;
  const bootSplash: BootSplashPref = obj.bootSplash === 'off' ? 'off' : 'on';
  return { accent, motion, pet, sound, petBadge, fontSize, lineHeight, fontStyle, bootSplash };
}

export function loadTweaks(): TweaksState {
  try {
    const raw = globalThis.localStorage?.getItem(TWEAKS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_TWEAKS };
    return parseTweaks(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_TWEAKS };
  }
}

export function applyTweaks(next: TweaksState, persist = true): TweaksState {
  const clean = parseTweaks(next);
  if (persist) {
    try {
      globalThis.localStorage?.setItem(TWEAKS_STORAGE_KEY, JSON.stringify(clean));
    } catch {
      // ignore storage failure
    }
  }
  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    if (clean.accent === 'vermilion') {
      root.removeAttribute('data-accent');
    } else {
      root.dataset.accent = clean.accent;
    }
    root.dataset.motion = clean.motion === 'off' ? 'reduced' : 'full';
    root.dataset.fontStyle = clean.fontStyle;
    root.style.setProperty('--font-size-base', FONT_SIZE_PX[clean.fontSize]);
    root.style.setProperty('--line-height-base', LINE_HEIGHT_VAL[clean.lineHeight]);
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent<TweaksState>(TWEAKS_EVENT, { detail: clean }));
  }
  return clean;
}
