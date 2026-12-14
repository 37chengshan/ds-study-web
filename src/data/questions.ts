import { RAW_SOURCE_QUESTIONS, type RawSourceQuestion } from './rawQuestions.generated';
import type { BlankSpec, ChapterName, QuestionType, StudyQuestion, TopicTag } from '../types/quiz';

export const CHAPTER_LIST: readonly ChapterName[] = [
  '绪论',
  '线性表',
  '栈和队列',
  '串、数组与广义表',
  '树和二叉树',
  '查找',
  '排序',
  '跨章综合填空',
  '设计题',
];

export const QUESTION_TYPE_LIST: readonly QuestionType[] = [
  '选择',
  '判断',
  '填空',
  '代码补全',
  '计算',
  '简答',
  '设计',
];

const COMPLEXITY_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
const COMPLEXITY_CHIPS = ['O(1)', 'O(log₂n)', 'O(n)', 'O(nlog₂n)', 'O(n²)', 'O(n³)', 'O(2ⁿ)'];
const LOGIC_CHIPS = ['线性', '树型', '图形'];
const STORAGE_CHIPS = ['顺序', '链式', '混合'];

const CUSTOM_BLANKS: Record<number, BlankSpec[]> = {
  26: [{ index: 1, label: '填空作答', accepted: ['二分查找', '二分'], strictAnswer: '二分查找', options: ['顺序查找', '二分查找', '索引查找'] }],
  28: [{ index: 1, label: '填空作答', accepted: ['混式', '混合'], strictAnswer: '混式', options: STORAGE_CHIPS.map((s) => (s === '混合' ? '混式' : s)) }],
  30: [
    { index: 1, label: '① 1、2、3 旋转次数', accepted: ['1'], options: ['0', '1', '2'] },
    { index: 2, label: '② 1、3、2 旋转次数', accepted: ['2'], options: ['0', '1', '2'] },
    { index: 3, label: '③ 2、1、3 旋转次数', accepted: ['0'], options: ['0', '1', '2'] },
    { index: 4, label: '④ 2、3、1 旋转次数', accepted: ['0'], options: ['0', '1', '2'] },
    { index: 5, label: '⑤ 3、1、2 旋转次数', accepted: ['2'], options: ['0', '1', '2'] },
    { index: 6, label: '⑥ 3、2、1 旋转次数', accepted: ['1'], options: ['0', '1', '2'] },
  ],
  31: [{ index: 1, label: '填空作答', accepted: ['顺序查找', '顺序'], strictAnswer: '顺序查找', options: ['顺序查找', '二分查找', '索引查找'] }],
  32: [
    { index: 1, label: '1. 复数核心数据个数', accepted: ['2'], options: ['1', '2', '3'] },
    { index: 2, label: '1. 复数数据(1)', accepted: ['实部', '虚部'], strictAnswer: '实部', distinctGroup: 'q32-complex' },
    { index: 3, label: '1. 复数数据(2)', accepted: ['虚部', '实部'], strictAnswer: '虚部', distinctGroup: 'q32-complex' },
    { index: 4, label: '2. 矢量核心数据个数', accepted: ['2'], options: ['1', '2', '3'] },
    { index: 5, label: '2. 矢量数据(1)', accepted: ['维数n', '维数', '数据量', '首地址'], strictAnswer: '维数 n', distinctGroup: 'q32-vector' },
    { index: 6, label: '2. 矢量数据(2)', accepted: ['首地址', '维数n', '维数', '数据量'], strictAnswer: '首地址', distinctGroup: 'q32-vector' },
    { index: 7, label: '3. 矩阵核心数据个数', accepted: ['3'], options: ['1', '2', '3'] },
    { index: 8, label: '3. 矩阵数据(1)', accepted: ['首地址'], strictAnswer: '首地址' },
    { index: 9, label: '3. 矩阵数据(2)', accepted: ['行数', '列数'], strictAnswer: '行数', distinctGroup: 'q32-matrix' },
    { index: 10, label: '3. 矩阵数据(3)', accepted: ['列数', '行数'], strictAnswer: '列数', distinctGroup: 'q32-matrix' },
    { index: 11, label: '4. 多项式核心数据个数', accepted: ['1'], options: ['1', '2', '3'] },
    { index: 12, label: '4. 多项式数据(1)', accepted: ['首地址', '头指针'], strictAnswer: '首地址' },
    { index: 13, label: '5. 赫夫曼核心数据个数', accepted: ['2'], options: ['1', '2', '3'] },
    { index: 14, label: '5. 赫夫曼数据(1)', accepted: ['权值', 'n个权值'], strictAnswer: '权值' },
    { index: 15, label: '5. 赫夫曼数据(2)', accepted: ['首地址'], strictAnswer: '首地址' },
    { index: 16, label: '6. 变长数组核心数据个数', accepted: ['2'], options: ['1', '2', '3'] },
    { index: 17, label: '6. 变长数组数据(1)', accepted: ['首地址', '数据量', '长度'], strictAnswer: '首地址', distinctGroup: 'q32-array' },
    { index: 18, label: '6. 变长数组数据(2)', accepted: ['数据量', '首地址', '长度'], strictAnswer: '数据量', distinctGroup: 'q32-array' },
  ],
  33: [
    { index: 1, label: '【1】赫夫曼总结点数', accepted: ['2×m-1', '2*m-1', '2m-1'], strictAnswer: '2×m-1' },
    { index: 2, label: '【2】叶子结点总数', accepted: ['m'] },
    { index: 3, label: '【3】叶子存储结构', accepted: ['顺序'], options: STORAGE_CHIPS },
    { index: 4, label: '【4】其它结点存储结构', accepted: ['链式'], options: STORAGE_CHIPS },
    { index: 5, label: '【5】赫夫曼整体存储结构', accepted: ['混合', '混式'], strictAnswer: '混合', options: STORAGE_CHIPS },
    { index: 6, label: '【6】文件编码时间复杂度', accepted: ['O(n)'], options: COMPLEXITY_CHIPS },
  ],
  34: [{ index: 1, label: '填空作答', accepted: ['顺序查找', '顺序'], strictAnswer: '顺序查找', options: ['顺序查找', '二分查找', '索引查找'] }],
  37: [{ index: 1, label: '填空作答', accepted: ['完全二叉', '完全二叉树'], strictAnswer: '完全二叉' }],
  38: [
    {
      index: 1,
      label: '补全语句',
      accepted: ['++i,++j;', '++i, ++j;', 'i++,j++;', 'i++, j++;', '{++i;++j;}', '{i++;j++;}'],
      strictAnswer: '++i, ++j;',
      strictWarning: '语义与 i++, j++; 等价，但超星字符串判分只认前置自增「++i, ++j;」。',
    },
  ],
  41: [
    {
      index: 1,
      label: '循环条件',
      accepted: ['i<2*n', 'i<=2*n-1'],
      strictAnswer: 'i<2*n',
      strictWarning: '数学上与 i<=2*n-1 等价，超星标准答案写「i<2*n」。',
    },
  ],
  43: [{ index: 1, label: '补全语句', accepted: ['p=p->next;'], strictAnswer: 'p=p->next;' }],
  45: [{ index: 1, label: '填空作答', accepted: ['哈希表', '哈希', '哈希表查找', '散列表'], strictAnswer: '哈希表', options: ['顺序', '二分', '哈希表'] }],
  47: [{ index: 1, label: '右旋最后一句', accepted: ['T=p;'], strictAnswer: 'T=p;' }],
  48: [
    { index: 1, label: '【1】逻辑结构', accepted: ['线性'], options: LOGIC_CHIPS },
    { index: 2, label: '【2】存储结构', accepted: ['链式'], options: STORAGE_CHIPS },
    { index: 3, label: '【3】加减时间复杂度', accepted: ['O(n)'], options: COMPLEXITY_CHIPS },
    { index: 4, label: '【4】乘法时间复杂度', accepted: ['O(n^2)', 'O(n²)'], strictAnswer: 'O(n^2)', options: COMPLEXITY_CHIPS },
  ],
  51: [{ index: 1, label: '填空作答', accepted: ['后继', '直接后继', '后继结点', '后继节点'], strictAnswer: '后继' }],
  52: [
    { index: 1, label: '(1) 定义本质', accepted: ['设计'] },
    { index: 2, label: '(2) 表示本质', accepted: ['设计', '实现'], strictAnswer: '设计', strictWarning: '课件归入实现层，但超星题库两空均按「设计」判分（与 #101 一致）。' },
  ],
  55: [
    {
      index: 1,
      label: '虚部语句',
      accepted: [
        'z.i=(c1.i*c2.r-c2.i*c1.r)/x;',
        'z.i=(c1.i*c2.r-c1.r*c2.i)/x;',
        'z.i=(c2.r*c1.i-c1.r*c2.i)/x;',
        'z.i=(c2.r*c1.i-c2.i*c1.r)/x;',
      ],
      strictAnswer: 'z.i=(c1.i*c2.r-c2.i*c1.r)/x;',
    },
  ],
  57: [
    { index: 1, label: '1. 矢量加法', accepted: ['C'], options: COMPLEXITY_LETTERS },
    { index: 2, label: '2. 矢量减法', accepted: ['C'], options: COMPLEXITY_LETTERS },
    { index: 3, label: '3. 矢量标积', accepted: ['C'], options: COMPLEXITY_LETTERS },
    { index: 4, label: '4. 矩阵加法', accepted: ['E'], options: COMPLEXITY_LETTERS },
    { index: 5, label: '5. 矩阵减法', accepted: ['E'], options: COMPLEXITY_LETTERS },
    { index: 6, label: '6. 矩阵乘法', accepted: ['F'], options: COMPLEXITY_LETTERS },
    { index: 7, label: '7. 建降幂多项式', accepted: ['E'], options: COMPLEXITY_LETTERS },
    { index: 8, label: '8. 多项式加法', accepted: ['C'], options: COMPLEXITY_LETTERS },
    { index: 9, label: '9. 多项式减法', accepted: ['C'], options: COMPLEXITY_LETTERS },
    { index: 10, label: '10. 多项式乘法', accepted: ['E'], options: COMPLEXITY_LETTERS },
    { index: 11, label: '11. 建赫夫曼树', accepted: ['D'], options: COMPLEXITY_LETTERS },
    { index: 12, label: '12. 最长编码', accepted: ['C'], options: COMPLEXITY_LETTERS },
    { index: 13, label: '13. 编码', accepted: ['C'], options: COMPLEXITY_LETTERS },
    { index: 14, label: '14. 输入输出', accepted: ['C'], options: COMPLEXITY_LETTERS },
    { index: 15, label: '15. 最快排序', accepted: ['C'], options: COMPLEXITY_LETTERS },
    { index: 16, label: '16. 最快查找', accepted: ['A'], options: COMPLEXITY_LETTERS },
    { index: 17, label: '17. 普适最快查找', accepted: ['B'], options: COMPLEXITY_LETTERS },
    { index: 18, label: '18. 普适最快最优排序', accepted: ['D'], options: COMPLEXITY_LETTERS },
  ],
  58: [
    { index: 1, label: '【1】逻辑结构', accepted: ['线性'], options: LOGIC_CHIPS },
    { index: 2, label: '【2】存储结构', accepted: ['顺序'], options: STORAGE_CHIPS },
    {
      index: 3,
      label: '【3】方阵加减复杂度',
      accepted: ['n^2', 'O(n^2)', 'n²', 'O(n²)'],
      strictAnswer: 'n^2',
      strictWarning: '高危坑点：超星 96 题官方卷本空不写 O()，必须填「n^2」。',
    },
    {
      index: 4,
      label: '【4】方阵乘法复杂度',
      accepted: ['n^3', 'O(n^3)', 'n³', 'O(n³)'],
      strictAnswer: 'n^3',
      strictWarning: '高危坑点：超星 96 题官方卷本空不写 O()，必须填「n^3」。',
    },
  ],
  59: [
    {
      index: 1,
      label: 'A. 1、2、3',
      accepted: ['左旋', '逆时针', '逆时针旋转', '左旋(逆时针)', '逆时针(左旋)', '左旋(即逆时针旋转)'],
      strictAnswer: '左旋',
      options: ['左旋', '右旋', '不变', '先右旋再左旋', '先左旋再右旋'],
    },
    {
      index: 2,
      label: 'B. 3、1、2',
      accepted: ['先左旋再右旋', '先逆时针再顺时针', '先左旋(逆时针)再右旋(顺时针)'],
      strictAnswer: '先左旋再右旋',
      options: ['左旋', '右旋', '不变', '先右旋再左旋', '先左旋再右旋'],
    },
    {
      index: 3,
      label: 'C. 2、3、1',
      accepted: ['不变', '不旋转', '无需旋转', '0'],
      strictAnswer: '不变',
      options: ['左旋', '右旋', '不变', '先右旋再左旋', '先左旋再右旋'],
    },
  ],
  62: [
    { index: 1, label: '1) 建BBST排序', accepted: ['D'], options: COMPLEXITY_LETTERS },
    { index: 2, label: '2) 数组取第i个数', accepted: ['A'], options: COMPLEXITY_LETTERS },
    { index: 3, label: '3) 经典排序法', accepted: ['E'], options: COMPLEXITY_LETTERS },
    { index: 4, label: '4) 堆排序', accepted: ['D'], options: COMPLEXITY_LETTERS },
    { index: 5, label: '5) 归并排序', accepted: ['D'], options: COMPLEXITY_LETTERS },
    { index: 6, label: '6) 二位整数基数排序', accepted: ['C'], options: COMPLEXITY_LETTERS },
    { index: 7, label: '7) 单链表删已知后继', accepted: ['A'], options: COMPLEXITY_LETTERS },
    { index: 8, label: '8) 单链表删已知前驱', accepted: ['C'], options: COMPLEXITY_LETTERS },
    { index: 9, label: '9) 双链表删已知后继', accepted: ['A'], options: COMPLEXITY_LETTERS },
    { index: 10, label: '10) 双链表删已知前驱', accepted: ['A'], options: COMPLEXITY_LETTERS },
  ],
  65: [
    { index: 1, label: '1) 两n阶方阵和', accepted: ['E'], options: COMPLEXITY_LETTERS },
    { index: 2, label: '2) 两n阶方阵积', accepted: ['F'], options: COMPLEXITY_LETTERS },
    { index: 3, label: '3) 创建n项降幂多项式', accepted: ['E'], options: COMPLEXITY_LETTERS },
    { index: 4, label: '4) 两n项降幂多项式和', accepted: ['C'], options: COMPLEXITY_LETTERS },
    { index: 5, label: '5) 两n项降幂多项式积', accepted: ['E'], options: COMPLEXITY_LETTERS },
    { index: 6, label: '6) 链式有序单链表查找', accepted: ['C'], options: COMPLEXITY_LETTERS },
    { index: 7, label: '7) 链式无序单链表查找', accepted: ['C'], options: COMPLEXITY_LETTERS },
    { index: 8, label: '8) 顺序有序表二分查找', accepted: ['B'], options: COMPLEXITY_LETTERS },
    { index: 9, label: '9) 无冲突哈希表查找', accepted: ['A'], options: COMPLEXITY_LETTERS },
    { index: 10, label: '10) 两n元素无序集合求并', accepted: ['E'], options: COMPLEXITY_LETTERS },
  ],
  67: [
    { index: 1, label: '【1】复数逻辑结构', accepted: ['线性'], options: LOGIC_CHIPS },
    { index: 2, label: '【2】复数存储结构', accepted: ['顺序'], options: STORAGE_CHIPS },
    { index: 3, label: '【3】矢量逻辑结构', accepted: ['线性'], options: LOGIC_CHIPS },
    { index: 4, label: '【4】矢量存储结构', accepted: ['顺序'], options: STORAGE_CHIPS },
    { index: 5, label: '【5】矩阵逻辑结构', accepted: ['线性'], options: LOGIC_CHIPS },
    { index: 6, label: '【6】矩阵存储结构', accepted: ['顺序'], options: STORAGE_CHIPS },
    { index: 7, label: '【7】多项式逻辑结构', accepted: ['线性'], options: LOGIC_CHIPS },
    { index: 8, label: '【8】多项式存储结构', accepted: ['链式'], options: STORAGE_CHIPS },
    { index: 9, label: '【9】赫夫曼逻辑结构', accepted: ['树型'], options: LOGIC_CHIPS },
    { index: 10, label: '【10】赫夫曼存储结构', accepted: ['混合', '混式'], strictAnswer: '混合', options: STORAGE_CHIPS },
    { index: 11, label: '【11】赫夫曼叶子存储', accepted: ['顺序'], options: STORAGE_CHIPS },
    { index: 12, label: '【12】赫夫曼其它结点存储', accepted: ['链式'], options: STORAGE_CHIPS },
    { index: 13, label: '【13】变长数组逻辑结构', accepted: ['线性'], options: LOGIC_CHIPS },
    { index: 14, label: '【14】变长数组存储结构', accepted: ['顺序'], options: STORAGE_CHIPS },
  ],
  71: [
    {
      index: 1,
      label: '补全剩余 b 表接入语句',
      accepted: [
        'while(pb)AppNode(a,pb),pb=pb->next;',
        'while(pb){AppNode(a,pb);pb=pb->next;}',
        'while(pb){AppNode(a,pb);pb=pb->next;a.p->tail->next=NULL;}',
      ],
      strictAnswer: 'while(pb)AppNode(a,pb),pb=pb->next;',
    },
  ],
  73: [
    { index: 1, label: '1. 起泡排序一轮', accepted: ['123465', '123654'], strictAnswer: '123465', strictWarning: '按相邻比较交换上浮法得 123465。' },
    { index: 2, label: '2. 选择排序一轮', accepted: ['132654'] },
    { index: 3, label: '3. 插入排序一轮', accepted: ['231654'] },
    { index: 4, label: '4. 归并排序一轮', accepted: ['231645'] },
    { index: 5, label: '5. 基数排序一轮', accepted: ['123456'] },
    { index: 6, label: '6. 初建大顶堆序列', accepted: ['654321'] },
    { index: 7, label: '7. 一轮堆排序后序列', accepted: ['534126'] },
  ],
  75: [
    { index: 1, label: '【1】逻辑结构', accepted: ['线性'], options: LOGIC_CHIPS },
    { index: 2, label: '【2】可用存储结构', accepted: ['顺序'], options: STORAGE_CHIPS },
    { index: 3, label: '【3】占更多空间的结构', accepted: ['链式'], options: STORAGE_CHIPS },
    { index: 4, label: '【4】更合理的存储结构', accepted: ['顺序'], options: STORAGE_CHIPS },
  ],
  76: [
    {
      index: 1,
      label: '三重循环内累加语句',
      accepted: [
        '*(m.p+i*m.col+j)+=*(a.p+i*a.col+k)**(b.p+k*b.col+j);',
        '*(m.p+i*m.col+j)+=*(b.p+k*b.col+j)**(a.p+i*a.col+k);',
        '*(m.p+i*m.col+j)=*(m.p+i*m.col+j)+*(a.p+i*a.col+k)**(b.p+k*b.col+j);',
        'm.p[i*m.col+j]+=a.p[i*a.col+k]*b.p[k*b.col+j];',
      ],
      strictAnswer: '*(m.p+i*m.col+j)+=*(a.p+i*a.col+k)**(b.p+k*b.col+j);',
    },
  ],
  77: [
    { index: 1, label: '1) 入队', accepted: ['A'], options: COMPLEXITY_LETTERS },
    { index: 2, label: '2) 出队', accepted: ['A'], options: COMPLEXITY_LETTERS },
    { index: 3, label: '3) 入栈', accepted: ['A'], options: COMPLEXITY_LETTERS },
    { index: 4, label: '4) 出栈', accepted: ['A'], options: COMPLEXITY_LETTERS },
    { index: 5, label: '5) n个碟子汉诺塔', accepted: ['G'], options: COMPLEXITY_LETTERS },
  ],
  78: [{ index: 1, label: '堆顶写回末尾语句', accepted: ['a.p[i]=x;'], strictAnswer: 'a.p[i]=x;' }],
  79: [{ index: 1, label: '堆顶写回末尾语句', accepted: ['a.p[i]=x;'], strictAnswer: 'a.p[i]=x;' }],
  80: [{ index: 1, label: '填空作答', accepted: ['顺序查找', '顺序'], strictAnswer: '顺序查找', options: ['顺序查找', '二分查找', '索引查找'] }],
  81: [
    { index: 1, label: '【1】另一核心数据', accepted: ['首地址'], options: ['地址', '变量', '首地址'] },
    { index: 2, label: '【2】顺序查找复杂度', accepted: ['O(n)'], strictAnswer: 'O(n)', options: COMPLEXITY_CHIPS },
    {
      index: 3,
      label: '【3】二分查找复杂度',
      accepted: ['log(n)', 'O(log(n))', 'O(log2(n))', 'log2(n)', 'O(log₂n)'],
      strictAnswer: 'log(n)',
      strictWarning: '高危坑点：超星本空不写 O()，写 O(log(n)) 会判错！必须填「log(n)」。',
    },
    { index: 4, label: '【4】经典排序复杂度', accepted: ['O(n^2)', 'O(n²)'], strictAnswer: 'O(n^2)', options: COMPLEXITY_CHIPS },
    {
      index: 5,
      label: '【5】高效排序复杂度',
      accepted: ['n×log(n)', 'n*log(n)', 'O(n×log(n))', 'O(nlog2n)', 'O(nlog₂n)'],
      strictAnswer: 'n×log(n)',
      strictWarning: '高危坑点：超星本空不写 O() 且乘号用 ×，必须填「n×log(n)」。',
    },
    { index: 6, label: '【6】空间效率最高的排序', accepted: ['堆排序'], options: ['堆排序', '归并排序', '二叉平衡树'] },
    { index: 7, label: '【7】基数/哈希排序复杂度', accepted: ['O(n)'], strictAnswer: 'O(n)', options: COMPLEXITY_CHIPS },
  ],
  // 11 Calculation questions (#122..#132)
  122: [
    { index: 1, label: '空间复杂度 S(n)', accepted: ['O(n)', 'S(n)=O(n)'], strictAnswer: 'O(n)', options: COMPLEXITY_CHIPS },
    { index: 2, label: '时间复杂度 T(n)', accepted: ['O(nlog₂n)', 'O(nlog2n)', 'O(nlog(n))', 'T(n)=O(nlog₂n)'], strictAnswer: 'O(nlog₂n)', options: COMPLEXITY_CHIPS },
  ],
  123: [{ index: 1, label: '时间复杂度 T(n)', accepted: ['O(n)', 'T(n)=O(n)'], strictAnswer: 'O(n)', options: COMPLEXITY_CHIPS }],
  124: [{ index: 1, label: '时间复杂度 T(n)', accepted: ['O(log₂n)', 'O(log2n)', 'O(log(n))', 'T(n)=O(log₂n)'], strictAnswer: 'O(log₂n)', options: COMPLEXITY_CHIPS }],
  125: [{ index: 1, label: '时间复杂度 T(n)', accepted: ['O(1)', 'T(n)=O(1)'], strictAnswer: 'O(1)', options: COMPLEXITY_CHIPS }],
  126: [
    { index: 1, label: '空间复杂度 S(n)', accepted: ['O(1)', 'S(n)=O(1)'], strictAnswer: 'O(1)', options: COMPLEXITY_CHIPS },
    { index: 2, label: '时间复杂度 T(n)', accepted: ['O(n)', 'O(n+n)=O(n)', 'T(n)=O(n)'], strictAnswer: 'O(n)', options: COMPLEXITY_CHIPS },
  ],
  127: [
    { index: 1, label: '空间复杂度 S(n)', accepted: ['O(1)', 'S(n)=O(1)'], strictAnswer: 'O(1)', options: COMPLEXITY_CHIPS },
    { index: 2, label: '时间复杂度 T(n)', accepted: ['O(n²)', 'O(n^2)', 'T(n)=O(n²)'], strictAnswer: 'O(n²)', options: COMPLEXITY_CHIPS },
  ],
  128: [
    { index: 1, label: '空间复杂度 S(n)', accepted: ['O(1)', 'S(n)=O(1)'], strictAnswer: 'O(1)', options: COMPLEXITY_CHIPS },
    { index: 2, label: '时间复杂度 T(n)', accepted: ['O(nlog₂n)', 'O(nlog2n)', 'T(n)=O(nlog₂n)'], strictAnswer: 'O(nlog₂n)', options: COMPLEXITY_CHIPS },
  ],
  129: [{ index: 1, label: '时间复杂度 T(n)', accepted: ['O(n)', 'T(n)=O(n)'], strictAnswer: 'O(n)', options: COMPLEXITY_CHIPS }],
  130: [{ index: 1, label: '时间复杂度 T(n)', accepted: ['O(nlog₂n)', 'O(nlog2n)', 'T(n)=O(nlog₂n)'], strictAnswer: 'O(nlog₂n)', options: COMPLEXITY_CHIPS }],
  131: [
    { index: 1, label: '空间复杂度 S(n)', accepted: ['O(1)', 'S(n)=O(1)'], strictAnswer: 'O(1)', options: COMPLEXITY_CHIPS },
    { index: 2, label: '时间复杂度 T(n)', accepted: ['O(n²)', 'O(n^2)', 'T(n)=O(n²)'], strictAnswer: 'O(n²)', options: COMPLEXITY_CHIPS },
  ],
  132: [
    { index: 1, label: '空间复杂度 S(n)', accepted: ['O(1)', 'S(n)=O(1)'], strictAnswer: 'O(1)', options: COMPLEXITY_CHIPS },
    { index: 2, label: '时间复杂度 T(n)', accepted: ['O(n²)', 'O(n^2)', 'T(n)=O(n²)'], strictAnswer: 'O(n²)', options: COMPLEXITY_CHIPS },
  ],
};

const SHORT_RUBRIC_KEYWORDS: Record<number, string[]> = {
  102: ['顺序存储|顺序', '有序表|有序'],
  103: ['线性', '树型|树形', '图形|图'],
  104: ['顺序', '链式', '混式|混合'],
  105: ['树型|树形', '链式', 'BBST|平衡|AVL'],
  106: ['逻辑', '存储', '运算'],
  107: ['线性', '顺序'],
  108: ['图形|图'],
  109: ['线性', '链式'],
  110: ['线性', '顺序', '链式'],
  111: ['线性', '顺序'],
  112: ['线性', '顺序', '有序'],
  113: ['度为2|最大度为2|度≤2|度<=2|二叉树', '中序|有序', '高度差|平衡因子|不大于1|<=1'],
  114: ['线性', '顺序'],
  115: ['数据结构', '算法设计|设计'],
  116: ['线性', '顺序', '很少删插|少删插|很少增删|不常删插|少增删|很少插入'],
  117: ['树型|树形', '链式', '平衡|BBST|AVL'],
  118: ['一对多', '树型|树形'],
  119: ['删插|插入', '查找'],
  120: ['线性', '顺序', '很少删插|少删插|很少增删|不常删插|少增删|很少插入'],
  121: ['线性', '顺序'],
  133: ['数据对象', '数据关系', '基本操作', '初始条件', '操作结果', 'class|struct'],
};

const COMPLEXITY_IDS = new Set([1, 3, 12, 21, 33, 48, 57, 58, 62, 63, 65, 77, 81, 86, 87, 88, 89, 91, 95, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132]);
const BBST_IDS = new Set([2, 8, 9, 22, 23, 25, 30, 47, 59, 62, 81, 86, 88, 105, 113, 117, 119, 124, 130]);
const CODE_IDS = new Set([16, 38, 41, 43, 46, 47, 55, 71, 76, 78, 79]);

const DEEP_EXPLANATIONS: Record<number, string> = {
  2: '【BBST 旋转详讲】按 30 → 20 → 10 插入，20 在 30 左边，10 在 20 左边，形成向左倾斜的一字斜线（LL 型，根 30 的 BF = +2）。只需对 30 做一次顺时针旋转（右旋 R_Rotate），中间值 20 上位当根，10 在左、30 在右，树高从 3 降到 2。',
  12: '【时空兼顾排序对比】\n• 基数排序：时间 O(d·n) 很快，但只适合整数/定长键，不具普适性；\n• 归并排序：时间 O(nlog₂n) 稳定，但需要 O(n) 额外辅助数组；\n• 快速排序：平均快，但最坏退化到 O(n²) 且栈空间 O(log₂n)~O(n)；\n• 堆排序：最坏时间也稳在 O(nlog₂n)，原地排序空间仅 O(1)，同时兼顾时间、空间与普适性！',
  22: '【BBST 双旋详讲】按 10 → 30 → 20 插入：10 为根，30 挂 10 右边，20 挂 30 左边，形成「右→左」折线（RL 型）。\n第 1 步：对右孩子 30 做顺时针旋转（右旋），掰直成 10→20→30；\n第 2 步：对根 10 做逆时针旋转（左旋），中间值 20 升为根。口诀：RL = 先右（顺时针）后左（逆时针）。',
  30: '【6 种全排列详讲 + 原文件笔误纠偏】\n无论 3 个数如何插入，平衡后永远是 2 当根、1 在左、3 在右：\n① 1,2,3 → RR 型单左旋，1 次（原题库括号误注 LL，此处已纠偏）；\n② 1,3,2 → RL 型先右后左双旋，2 次（原注 LR 为笔误）；\n③ 2,1,3 → 天然平衡，0 次；\n④ 2,3,1 → 天然平衡，0 次；\n⑤ 3,1,2 → LR 型先左后右双旋，2 次（原注 RL 为笔误）；\n⑥ 3,2,1 → LL 型单右旋，1 次（原注 RR 为笔误）。\n六个数字答案「1, 2, 0, 0, 2, 1」完全无误！',
  33: '【赫夫曼变量防混】题目中 m 是字符种数（叶子数），n 是文件总字节数（m ≪ n）。\n① 总结点 = 叶子 + 合并出的内部结点 = m + (m-1) = 2×m-1（切忌写成 2n-1）；\n③④⑤ 叶子连续存数组（顺序），内部结点链式构建，整体为「混合」存储；\n⑥ 编码只需扫一遍 n 字节文件查表输出，故时间复杂度 O(n)。',
  38: '【BF 匹配逐行剖析】cs[i] == ct[j] 说明当前字符匹配成功，主串指针 i 和子串指针 j 必须同步右移 1 位。由于 if 后无花括号，用逗号表达式写成一条语句 `++i, ++j;`。机考按字符串精确匹配，不要写成 `i++, j++;`。',
  41: '【赫夫曼树表边界】n 个叶子共有 2n-1 个结点，数组按 1-based 从 HT[1] 存到 HT[2n-1]。循环从 i=1 开始，条件 `i<2*n` 刚好遍历 1..2n-1 共 2n-1 项。',
  47: '【R_Rotate 逐行指针演化】\n初始：T 为旧根，p = T->lc 为左孩子，B = p->rc。\n1. `BBSTree p=T->lc;` 抓住即将上位的新根 p；\n2. `T->lc=p->rc;` 把 B 过继给 T 作左子树（保持 A < p < B < T < C 中序不变）；\n3. `p->rc=T;` 旧根 T 降为 p 的右孩子；\n4. `T->h=NewH(T); p->h=NewH(p);` 先算子结点 T 再算父结点 p 的新高度；\n5. `T=p;` 借助引用形参 `&T` 将外部指针切向新根 p！',
  55: '【复数除法推演】设 c1 = a+bi，c2 = c+di，同乘共轭 c-di 得：((ac+bd) + (bc-ad)i) / (c²+d²)。代码中 x = Abs2(c2) = c²+d²，实部 z.r 已给出，虚部为 `z.i=(c1.i*c2.r-c2.i*c1.r)/x;`。',
  57: '【18 空复杂度全解析】\n• 矢量加/减/标积：单层循环 0..n-1 → 全 O(n)=C；\n• n 阶方阵加/减双层循环 O(n²)=E，乘法三层循环 O(n³)=F；\n• 多项式：逐项插入建降幂表 O(n²)=E，双指针加减 O(n)=C，乘法双重循环 O(n²)=E；\n• 赫夫曼：堆优化建树 O(nlog₂n)=D，最坏单支斜树最长编码 n-1 → O(n)=C，编码/输入输出均为 O(n)=C；\n• 变长数组：最快排序基数/哈希 O(n)=C，最快查找无冲突哈希 O(1)=A，普适最快查找二分 O(log₂n)=B，普适最快最优排序堆排/归并 O(nlog₂n)=D。',
  58: '【方阵复杂度 + 超星格式坑】n 阶方阵有 n×n 个元素，加减需双重循环 O(n²)，乘法需三重循环 O(n³)。注意超星 96 题官方判分口径第 3、4 空不带 O()，只填 `n^2` 和 `n^3`！',
  59: '【BBST 调整方向判定】\n• A. 1,2,3：一路向右下挂，RR 型 → 左旋（逆时针）；\n• B. 3,1,2：3 的左孩子 1 的右孩子 2，LR 折线 → 先对左子树左旋，再对根右旋；\n• C. 2,3,1：2 为根，1 在左、3 在右，BF=0 → 不变。',
  62: '【链表删除四连击对比】\n已知结点 p 指针：\n• ⑦ 单链表删 p 之后：直接改 p->next，O(1)=A；\n• ⑧ 单链表删 p 之前：单链表无前驱指针，只能从 head 找前驱，O(n)=C；\n• ⑨⑩ 双向链表有 prior 和 next，删前后都只需改局部指针，全 O(1)=A！',
  65: '【易错空精析】\n• ⑥⑦ 有序单链表依然不能随机访问定位中点，只能顺序扫，所以无论有序无序都是 O(n)=C；\n• ⑩ 两无序集合求并：A 中每个元素都要在 B 里顺序查重一次，n×n → O(n²)=E。',
  71: '【多项式链式归并收尾】`while(pa && pb)` 退出后必有一条链未走完。前一行用逗号表达式接入剩余 pa，对称写出 `while(pb)AppNode(a,pb),pb=pb->next;` 即可。',
  76: '【一维数组行主序偏移】矩阵按行连续存在一维内存中，(r, c) 偏移为 `r * col + c`。矩阵乘累加公式 m[i][j] += a[i][k] * b[k][j]，翻译为指针写法即 `*(m.p+i*m.col+j)+=*(a.p+i*a.col+k)**(b.p+k*b.col+j);`。',
  77: '【汉诺塔递推公式】H(n) = 2H(n-1) + 1 且 H(1) = 1，解得 H(n) = 2ⁿ - 1，时间复杂度 O(2ⁿ) 选 G。入出栈/队只操作端点，全 O(1) 选 A。',
  78: '【堆排序三步交换】堆顶 a.p[0] 是当前最大值，与末尾 a.p[i] 交换的经典三步：`x=a.p[0]; a.p[0]=a.p[i]; a.p[i]=x;`，随后对前 i 个元素 `HeapAdjust(a, 0, i-1)` 恢复大顶堆。',
  79: '【与 #78 完全相同副本】本题与 #78 代码及空格完全一致，答案同样为 `a.p[i]=x;`。模拟考随机抽题时会自动去重不会同时抽中两题。',
  81: '【全卷最高危格式坑】\n• 第 3 空（二分查找）超星判分不写 O()，必须填 `log(n)`；\n• 第 5 空（高效排序）超星判分不写 O() 且乘号用 `×`，必须填 `n×log(n)`；\n• 而第 2、4、7 空必须带 O()：`O(n)`、`O(n^2)`、`O(n)`；\n• 第 6 空：归并需 O(n) 辅助数组、BBST 需指针与高度字段，只有「堆排序」原地 O(1)。',
  122: '【归并排序推导】每次对半拆共 log₂n 层，每层两两合并扫遍全部 n 个元素耗时 O(n)，总时间 T(n)=O(nlog₂n)；合并时需等长辅助数组暂存结果，故空间复杂度 S(n)=O(n)（全卷唯一 S(n)=O(n) 的计算题）。',
  126: '【多项式求和推导】pa、pb 两指针各自从头走到尾，总步数 ≤ n+n，故 T(n)=O(n+n)=O(n)。官方口径认为结果直接链回原链表 a 复用结点，只借常数个辅助指针，故 S(n)=O(1)。',
  127: '【起泡排序推导】最坏比较 (n-1)+(n-2)+...+1 = n(n-1)/2 次，T(n)=O(n²)；原地交换仅需 1 个暂存变量，S(n)=O(1)。',
  128: '【堆排序推导】建初堆 O(n) + 重复 n-1 次交换与下沉调整（每次最多沿树高 ⌊log₂n⌋+1 下沉），总时间 T(n)=O(nlog₂n)；原地调整仅用 1 个临时变量，S(n)=O(1)。',
  129: '【有序单链表陷阱】虽然数据有序，但单链表不支持 O(1) 随机存取中点，无法二分查找，只能从头顺序扫描，故 T(n)=O(n)。',
  130: '【建 BBST 推导】逐个插入 n 个结点，第 i 个结点查找插位与平衡调整耗时 O(log₂i)，总计 Σ log₂i = O(log₂(n!)) = O(nlog₂n)。',
  131: '【简单选择排序推导】每趟从剩余元素中找最小值，共比较 n(n-1)/2 次，T(n)=O(n²)；原地交换仅用常数临时变量，S(n)=O(1)。',
  132: '【直接插入排序推导】最坏逆序时第 i 个元素前移 i 次，累加得 n(n-1)/2，T(n)=O(n²)；仅用 1 个哨兵/临时变量，S(n)=O(1)。',
  133: '【#133 六小题闭卷满分模板】\n请点击顶部「专题精讲 → 代码与 #133 设计题」查看完整可默写的 6 小题满分代码（含 n 维空间矢量与变长一维数组的 ADT 定义、C++ 类表示、以及带堆排序 + 二分查找的完整函数实现）！',
};

function parseInlineOptions(stem: string): string[] | undefined {
  const m = stem.match(/选项[：:]\s*([^\n。；）)]+)/);
  if (!m) return undefined;
  const parts = m[1]
    .split(/[、,，\s\u3000]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length >= 2 ? parts : undefined;
}

function enrichQuestion(raw: RawSourceQuestion): StudyQuestion {
  const topics: TopicTag[] = [];
  if (COMPLEXITY_IDS.has(raw.id)) topics.push('complexity');
  if (BBST_IDS.has(raw.id)) topics.push('bbst');
  if (CODE_IDS.has(raw.id)) topics.push('code');
  if (raw.id === 133) topics.push('design');

  let correctChoiceKey: string | undefined;
  if (raw.rawType === '选择') {
    const m = raw.answerText.match(/^([A-D])\b/);
    correctChoiceKey = m ? m[1] : raw.answerText.slice(0, 1);
  } else if (raw.rawType === '判断') {
    correctChoiceKey = raw.answerText.includes('错') ? '错' : '对';
  }

  let blanks: BlankSpec[] | undefined = CUSTOM_BLANKS[raw.id];
  if (!blanks && (raw.rawType === '填空' || raw.rawType === '代码补全' || raw.rawType === '计算')) {
    const inlineOpts = parseInlineOptions(raw.stemParagraphs.join(' '));
    const cleanAns = raw.answerText.trim();
    blanks = [
      {
        index: 1,
        label: raw.rawType === '代码补全' ? '补全语句' : '填空作答',
        accepted: [cleanAns],
        strictAnswer: cleanAns,
        options: inlineOpts,
      },
    ];
  }

  const strictExamNote =
    raw.id === 58
      ? '超星机考坑：第 3、4 空不写 O()，必须填 n^2 和 n^3。'
      : raw.id === 81
        ? '超星机考坑：第 3 空填 log(n)、第 5 空填 n×log(n)（均不写 O()），其余复杂度空带 O()。'
        : raw.id === 30
          ? '纠偏提示：原合并页括号里写反了 LL/RR 型名，实际 1,2,3 是 RR 左旋、3,2,1 是 LL 右旋；六个旋转次数 1,2,0,0,2,1 完全正确。'
        : raw.id === 79
          ? '副本标注：本题与 #78 完全相同，保留原题号以便对照 133 题总卷。'
          : raw.id === 56
            ? '与 #39 联动提醒：按标准左结合表达式树 (a+b)-(c*d/e) 计算，根为 -，树深为 4（#39 题库按右结合取 + 作根）。'
            : raw.id === 32
              ? '提示对照：题干要求按「首地址」「数据量」顺序填写，原题库参考第 6 小题曾倒序写作数据量、首地址；本站双顺序均判对（但同一组内两空不可重复）。'
              : undefined;

  return {
    id: raw.id,
    chapter: raw.chapter as ChapterName,
    rawType: raw.rawType,
    score: raw.score,
    scoreLabel: raw.scoreLabel,
    sourceTag: raw.sourceTag,
    isNew: raw.isNew,
    isDoubt: raw.isDoubt,
    isOfficial: raw.isOfficial,
    duplicateOf: raw.id === 79 ? 78 : undefined,
    stemParagraphs: raw.stemParagraphs,
    codeBlock: raw.codeBlock,
    choiceOptions: raw.choiceOptions,
    correctChoiceKey,
    blanks,
    rubricKeywords: SHORT_RUBRIC_KEYWORDS[raw.id],
    answerText: raw.answerText,
    tipKind: raw.tipKind,
    tipText: raw.tipText,
    topics,
    deepExplanation: DEEP_EXPLANATIONS[raw.id],
    strictExamNote,
  };
}

export const ALL_QUESTIONS: StudyQuestion[] = RAW_SOURCE_QUESTIONS.map(enrichQuestion);

export const QUESTION_BY_ID = new Map<number, StudyQuestion>(
  ALL_QUESTIONS.map((q) => [q.id, q]),
);

export const CHAPTER_STATS = CHAPTER_LIST.map((name) => ({
  name,
  count: ALL_QUESTIONS.filter((q) => q.chapter === name).length,
}));
