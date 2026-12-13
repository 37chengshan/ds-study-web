import { describe, expect, it } from 'vitest';
import { inorderValues, simulateAvlSequence, type AvlNode } from '../src/engine/avl';

function checkBalanced(node: AvlNode | null): boolean {
  if (!node) return true;
  const lh = node.left ? node.left.height : 0;
  const rh = node.right ? node.right.height : 0;
  if (Math.abs(lh - rh) > 1) return false;
  return checkBalanced(node.left) && checkBalanced(node.right);
}

describe('AVL / BBST step-by-step simulator', () => {
  it('matches all 6 three-node permutations in #30, #2, #22, and #59', () => {
    const cases: Array<{ seq: number[]; expectedRotations: number; expectedKind: string }> = [
      { seq: [1, 2, 3], expectedRotations: 1, expectedKind: 'RR' },
      { seq: [1, 3, 2], expectedRotations: 2, expectedKind: 'RL' },
      { seq: [2, 1, 3], expectedRotations: 0, expectedKind: 'NONE' },
      { seq: [2, 3, 1], expectedRotations: 0, expectedKind: 'NONE' },
      { seq: [3, 1, 2], expectedRotations: 2, expectedKind: 'LR' },
      { seq: [3, 2, 1], expectedRotations: 1, expectedKind: 'LL' },
    ];

    for (const c of cases) {
      const sim = simulateAvlSequence(c.seq);
      expect(sim.totalRotations, `Rotations mismatch for ${c.seq}`).toBe(c.expectedRotations);
      expect(inorderValues(sim.finalTree)).toEqual([1, 2, 3]);
      expect(sim.finalTree?.val).toBe(2);
      expect(checkBalanced(sim.finalTree)).toBe(true);
      if (c.expectedKind !== 'NONE') {
        expect(sim.steps.some((s) => s.rotationKind === c.expectedKind)).toBe(true);
      }
    }
  });

  it('maintains AVL balance & sorted inorder on multi-node insertions', () => {
    const sim = simulateAvlSequence([10, 20, 30, 40, 50, 25]);
    expect(checkBalanced(sim.finalTree)).toBe(true);
    expect(inorderValues(sim.finalTree)).toEqual([10, 20, 25, 30, 40, 50]);
    expect(sim.finalTree?.height).toBeLessThanOrEqual(3);
  });
});
