import { describe, expect, it } from 'vitest';
import { applyTweaks, DEFAULT_TWEAKS, parseTweaks } from '../src/utils/tweaks';

describe('tweaks, font size, and visual settings persistence', () => {
  it('sanitizes invalid tweaks and applies CSS font-size/line-height tokens', () => {
    const parsed = parseTweaks({
      accent: 'pine',
      fontSize: 'xl',
      lineHeight: 'relaxed',
      fontStyle: 'sans',
      bootSplash: 'off',
      pet: 'dragon',
    });
    expect(parsed.accent).toBe('pine');
    expect(parsed.fontSize).toBe('xl');
    expect(parsed.lineHeight).toBe('relaxed');
    expect(parsed.fontStyle).toBe('sans');
    expect(parsed.bootSplash).toBe('off');

    applyTweaks(parsed, false);
    expect(document.documentElement.style.getPropertyValue('--font-size-base')).toBe('20px');
    expect(document.documentElement.style.getPropertyValue('--line-height-base')).toBe('2.05');
    expect(document.documentElement.dataset.fontStyle).toBe('sans');

    applyTweaks(DEFAULT_TWEAKS, false);
    expect(document.documentElement.style.getPropertyValue('--font-size-base')).toBe('16px');
  });
});
