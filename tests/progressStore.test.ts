import { describe, expect, it } from 'vitest';
import { DEFAULT_PROGRESS_STATE, sanitizeProgressState } from '../src/store/StudyStoreContext';

describe('progress persistence schema & backup restoration', () => {
  it('sanitizes full v2 backup payloads including resume bookmark, daily stats, and mock history', () => {
    const restored = sanitizeProgressState({
      version: 2,
      theme: 'eyecare',
      streak: 5,
      bestStreak: 9,
      records: {
        47: { status: 'mastered', attempts: 2, wrongCount: 0, inMistakeBook: false, updatedAt: 1700000000 },
        81: { status: 'review', attempts: 1, wrongCount: 1, inMistakeBook: true, updatedAt: 1700000010 },
      },
      lastSession: {
        questionId: 81,
        chapter: '跨章综合填空',
        rawType: 'all',
        scope: 'doubt',
        viewMode: 'focus',
        flashcardMode: false,
        updatedAt: 1700000020,
      },
      dailyStats: {
        '2026-12-13': { attempted: 12, correct: 10 },
      },
      mockHistory: [
        {
          id: 'mock-1',
          presetId: 'standard',
          presetTitle: '全真闭卷抽测卷',
          correctCount: 26,
          total: 30,
          pct: 87,
          durationSec: 640,
          wrongIds: [38, 58, 73, 81],
          finishedAt: 1700000030,
        },
      ],
    });

    expect(restored.theme).toBe('eyecare');
    expect(restored.bestStreak).toBe(9);
    expect(restored.lastSession?.questionId).toBe(81);
    expect(restored.dailyStats['2026-12-13']?.correct).toBe(10);
    expect(restored.mockHistory).toHaveLength(1);
    expect(restored.records[81]?.status).toBe('review');
  });

  it('falls back safely on corrupted input', () => {
    expect(sanitizeProgressState(null)).toEqual(DEFAULT_PROGRESS_STATE);
    expect(sanitizeProgressState({ theme: 'invalid-theme', streak: -3 }).theme).toBe('light');
    expect(sanitizeProgressState({ theme: 'minimal', streak: -3 }).streak).toBe(0);
  });
});
