export interface AvlNode {
  val: number;
  left: AvlNode | null;
  right: AvlNode | null;
  height: number;
}

export type RotationKind = 'NONE' | 'LL' | 'RR' | 'LR' | 'RL';

export interface AvlLayoutNode {
  val: number;
  x: number; // 0..640 SVG coordinate
  y: number;
  height: number;
  bf: number;
  parentX?: number;
  parentY?: number;
  isFocus?: boolean;
  isUnbalanced?: boolean;
}

export interface AvlStep {
  stepNo: number;
  title: string;
  description: string;
  rotationKind: RotationKind;
  insertedVal?: number;
  unbalancedVal?: number;
  nodes: AvlLayoutNode[];
  inorder: number[];
}

function getHeight(node: AvlNode | null): number {
  return node ? node.height : 0;
}

function getBf(node: AvlNode | null): number {
  return node ? getHeight(node.left) - getHeight(node.right) : 0;
}

function updateHeight(node: AvlNode): void {
  node.height = Math.max(getHeight(node.left), getHeight(node.right)) + 1;
}

function cloneTree(node: AvlNode | null): AvlNode | null {
  if (!node) return null;
  return {
    val: node.val,
    height: node.height,
    left: cloneTree(node.left),
    right: cloneTree(node.right),
  };
}

export function inorderValues(node: AvlNode | null, out: number[] = []): number[] {
  if (!node) return out;
  inorderValues(node.left, out);
  out.push(node.val);
  inorderValues(node.right, out);
  return out;
}

function rotateRight(y: AvlNode): AvlNode {
  const x = y.left!;
  const t2 = x.right;
  x.right = y;
  y.left = t2;
  updateHeight(y);
  updateHeight(x);
  return x;
}

function rotateLeft(x: AvlNode): AvlNode {
  const y = x.right!;
  const t2 = y.left;
  y.left = x;
  x.right = t2;
  updateHeight(x);
  updateHeight(y);
  return y;
}

export function layoutTree(
  root: AvlNode | null,
  focusVal?: number,
  unbalancedVal?: number,
): AvlLayoutNode[] {
  const out: AvlLayoutNode[] = [];
  if (!root) return out;

  const visit = (
    node: AvlNode,
    depth: number,
    xMin: number,
    xMax: number,
    parentX?: number,
    parentY?: number,
  ) => {
    const x = (xMin + xMax) / 2;
    const y = 38 + depth * 64;
    out.push({
      val: node.val,
      x,
      y,
      height: node.height,
      bf: getBf(node),
      parentX,
      parentY,
      isFocus: node.val === focusVal,
      isUnbalanced: node.val === unbalancedVal || Math.abs(getBf(node)) > 1,
    });
    if (node.left) visit(node.left, depth + 1, xMin, x, x, y);
    if (node.right) visit(node.right, depth + 1, x, xMax, x, y);
  };

  visit(root, 0, 24, 616);
  return out;
}

function rawBstInsert(node: AvlNode | null, val: number): AvlNode {
  if (!node) return { val, left: null, right: null, height: 1 };
  if (val < node.val) node.left = rawBstInsert(node.left, val);
  else if (val > node.val) node.right = rawBstInsert(node.right, val);
  updateHeight(node);
  return node;
}

function findLowestUnbalanced(node: AvlNode | null): AvlNode | null {
  if (!node) return null;
  const leftFound = findLowestUnbalanced(node.left);
  if (leftFound) return leftFound;
  const rightFound = findLowestUnbalanced(node.right);
  if (rightFound) return rightFound;
  return Math.abs(getBf(node)) > 1 ? node : null;
}

function rebalanceOnce(
  root: AvlNode | null,
  targetVal: number,
  mode: 'first-half' | 'full',
): { root: AvlNode | null; kind: RotationKind; pivotVal?: number } {
  if (!root) return { root: null, kind: 'NONE' };

  const helper = (node: AvlNode | null): { node: AvlNode | null; kind: RotationKind; pivotVal?: number } => {
    if (!node) return { node: null, kind: 'NONE' };
    if (node.val === targetVal) {
      const bf = getBf(node);
      if (bf > 1) {
        if (getBf(node.left) >= 0) {
          return { node: rotateRight(node), kind: 'LL', pivotVal: node.val };
        }
        if (mode === 'first-half') {
          node.left = rotateLeft(node.left!);
          updateHeight(node);
          return { node, kind: 'LR', pivotVal: node.left.val };
        }
        node.left = rotateLeft(node.left!);
        return { node: rotateRight(node), kind: 'LR', pivotVal: node.val };
      }
      if (bf < -1) {
        if (getBf(node.right) <= 0) {
          return { node: rotateLeft(node), kind: 'RR', pivotVal: node.val };
        }
        if (mode === 'first-half') {
          node.right = rotateRight(node.right!);
          updateHeight(node);
          return { node, kind: 'RL', pivotVal: node.right.val };
        }
        node.right = rotateRight(node.right!);
        return { node: rotateLeft(node), kind: 'RL', pivotVal: node.val };
      }
      return { node, kind: 'NONE' };
    }

    if (targetVal < node.val) {
      const res = helper(node.left);
      node.left = res.node;
      updateHeight(node);
      return { node, kind: res.kind, pivotVal: res.pivotVal };
    }
    const res = helper(node.right);
    node.right = res.node;
    updateHeight(node);
    return { node, kind: res.kind, pivotVal: res.pivotVal };
  };

  const res = helper(root);
  return { root: res.node, kind: res.kind, pivotVal: res.pivotVal };
}

/**
 * Generates step-by-step AVL insertion & rotation snapshots for visualization and testing.
 */
export function simulateAvlSequence(values: number[]): { steps: AvlStep[]; finalTree: AvlNode | null; totalRotations: number } {
  const uniqueValues = Array.from(new Set(values));
  let root: AvlNode | null = null;
  const steps: AvlStep[] = [];
  let totalRotations = 0;

  steps.push({
    stepNo: 0,
    title: '初始空树',
    description: `准备按顺序插入：[${uniqueValues.join(', ')}]。每次插入后检查从插入点向上的最小不平衡子树。`,
    rotationKind: 'NONE',
    nodes: [],
    inorder: [],
  });

  for (const val of uniqueValues) {
    root = rawBstInsert(root, val);
    const unbal = findLowestUnbalanced(root);

    if (!unbal) {
      steps.push({
        stepNo: steps.length,
        title: `插入 ${val}（已平衡）`,
        description: `将 ${val} 按 BST 规则插入后，所有结点 |BF| ≤ 1，无需旋转调整。`,
        rotationKind: 'NONE',
        insertedVal: val,
        nodes: layoutTree(root, val),
        inorder: inorderValues(root),
      });
      continue;
    }

    const bf = getBf(unbal);
    let kind: RotationKind = 'NONE';
    if (bf > 1) kind = getBf(unbal.left) >= 0 ? 'LL' : 'LR';
    else if (bf < -1) kind = getBf(unbal.right) <= 0 ? 'RR' : 'RL';

    steps.push({
      stepNo: steps.length,
      title: `插入 ${val} → 触发 ${kind} 失衡`,
      description: `最小不平衡根为 ${unbal.val}（BF = ${bf > 0 ? `+${bf}` : bf}），判定为 ${kind} 型，需要${kind === 'LL' || kind === 'RR' ? '单旋（1 次）' : '双旋（2 次）'}。`,
      rotationKind: kind,
      insertedVal: val,
      unbalancedVal: unbal.val,
      nodes: layoutTree(root, val, unbal.val),
      inorder: inorderValues(root),
    });

    if (kind === 'LR' || kind === 'RL') {
      const midTree = cloneTree(root);
      const half = rebalanceOnce(midTree, unbal.val, 'first-half');
      totalRotations += 1;
      steps.push({
        stepNo: steps.length,
        title: `${kind} 第 1 步：对子树${kind === 'LR' ? '左旋（逆时针）' : '右旋（顺时针）'}`,
        description:
          kind === 'LR'
            ? `先把 ${unbal.val} 的左子树做左旋（逆时针），把折线掰直成标准 LL 型。`
            : `先把 ${unbal.val} 的右子树做右旋（顺时针），把折线掰直成标准 RR 型。`,
        rotationKind: kind,
        unbalancedVal: unbal.val,
        nodes: layoutTree(half.root, half.pivotVal, unbal.val),
        inorder: inorderValues(half.root),
      });

      const full = rebalanceOnce(root, unbal.val, 'full');
      root = full.root;
      totalRotations += 1;
      steps.push({
        stepNo: steps.length,
        title: `${kind} 第 2 步：对根 ${unbal.val} ${kind === 'LR' ? '右旋（顺时针）' : '左旋（逆时针）'}`,
        description: `完成第 2 次旋转后全树恢复平衡，中序遍历仍严格递增：[${inorderValues(root).join(', ')}]。`,
        rotationKind: kind,
        nodes: layoutTree(root),
        inorder: inorderValues(root),
      });
    } else {
      const full = rebalanceOnce(root, unbal.val, 'full');
      root = full.root;
      totalRotations += 1;
      steps.push({
        stepNo: steps.length,
        title: `${kind} 单旋：对 ${unbal.val} ${kind === 'LL' ? '右旋（顺时针）' : '左旋（逆时针）'}`,
        description:
          kind === 'LL'
            ? `执行 R_Rotate(${unbal.val})（顺时针右旋 1 次），树恢复平衡！中序：[${inorderValues(root).join(', ')}]。`
            : `执行 L_Rotate(${unbal.val})（逆时针左旋 1 次），树恢复平衡！中序：[${inorderValues(root).join(', ')}]。`,
        rotationKind: kind,
        nodes: layoutTree(root),
        inorder: inorderValues(root),
      });
    }
  }

  return { steps, finalTree: root, totalRotations };
}

export const AVL_PRESETS = [
  { id: 'q2', label: '#2 · 30, 20, 10 (LL右旋)', values: [30, 20, 10] },
  { id: 'q22', label: '#22 · 10, 30, 20 (RL双旋)', values: [10, 30, 20] },
  { id: 'q59a', label: '#59A · 1, 2, 3 (RR左旋)', values: [1, 2, 3] },
  { id: 'q59b', label: '#59B · 3, 1, 2 (LR双旋)', values: [3, 1, 2] },
  { id: 'q30c', label: '#59C · 2, 3, 1 (天然平衡)', values: [2, 3, 1] },
  { id: 'multi', label: '综合 · 10,20,30,40,50,25', values: [10, 20, 30, 40, 50, 25] },
] as const;
