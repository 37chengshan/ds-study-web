import type { ActivePetKind } from '../pets/sprites';
import type { PetBadgeId } from './tweaks';

export const PET_REACTION_EVENT = 'ds-pet-reaction';
export const NIGHT_GREET_STORAGE_KEY = 'ds-study-web:night-greeted';
export const PET_MISTAKE_TEXT = '再看一遍!';
export const PET_NIGHT_TEXT = 'sleep(8h); // 明天再刷';

export type PetReactionMood = 'cheer' | 'mistake' | 'night' | 'pet';

export interface PetReactionDetail {
  mood: PetReactionMood;
  text: string;
  durationMs?: number;
  combo?: number;
}

export interface PetBadgeMeta {
  id: Exclude<PetBadgeId, 'none'>;
  label: string;
  shortLabel: string;
  unlockHint: string;
  threshold: number;
}

export const PET_BADGE_META: readonly PetBadgeMeta[] = [
  {
    id: 'pointer',
    label: '复杂度大师 O(1)',
    shortLabel: 'O(1)',
    unlockHint: '累计掌握 15 题解锁',
    threshold: 15,
  },
  {
    id: 'vptr',
    label: '平衡树皇冠 AVL',
    shortLabel: 'AVL',
    unlockHint: '累计掌握 50 题解锁',
    threshold: 50,
  },
  {
    id: 'mutex',
    label: '133 题满分锁',
    shortLabel: 'MAX',
    unlockHint: '累计掌握 100 题解锁',
    threshold: 100,
  },
];

export function getUnlockedPetBadges(masteredCount: number): Set<Exclude<PetBadgeId, 'none'>> {
  const unlocked = new Set<Exclude<PetBadgeId, 'none'>>();
  for (const badge of PET_BADGE_META) {
    if (masteredCount >= badge.threshold) unlocked.add(badge.id);
  }
  return unlocked;
}

export function resolveEffectivePetBadge(
  selected: PetBadgeId,
  unlocked: ReadonlySet<Exclude<PetBadgeId, 'none'>>,
): PetBadgeId {
  if (selected === 'none') return 'none';
  return unlocked.has(selected) ? selected : 'none';
}

export function isLateNightHour(date: Date = new Date()): boolean {
  const hour = date.getHours();
  return hour >= 22 || hour < 5;
}

const PET_CHEER_TEXTS: Record<ActivePetKind, string> = {
  crab: 'O(1) 拿下!',
  cat: '++mastery;',
  dragon: 'BF = 0!',
  whale: '满血通关!',
};

const PET_PAT_QUIPS: Record<ActivePetKind, readonly string[]> = {
  crab: ['O(1) 摸头', 'T=p; 右旋成功', '堆顶稳了', '无冲突哈希!'],
  cat: ['purr();', '++affinity;', 'AVL 平衡啦', 'log₂(n) 贴贴'],
  dragon: ['R_Rotate!', '0 失衡!', '堆排原地 O(1)', '继续冲刺!'],
  whale: ['deep_happy()', '133 题全收', 'O(1) 摸头', '期末稳过!'],
};

export function getPetCheerText(kind: ActivePetKind): string {
  return PET_CHEER_TEXTS[kind];
}

export function getPetPatQuip(kind: ActivePetKind, streak: number): string {
  const pool = PET_PAT_QUIPS[kind];
  const index = Math.max(0, streak - 2) % pool.length;
  return pool[index];
}

export function emitPetReaction(detail: PetReactionDetail): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<PetReactionDetail>(PET_REACTION_EVENT, { detail }));
}
