export interface ComplexityRow {
  ids: string;
  algo: string;
  time: string;
  space: string;
  keyReason: string;
}

export const COMPLEXITY_CALC_ROWS: readonly ComplexityRow[] = [
  { ids: '#125 / #21 / #89', algo: '无冲突哈希表查找', time: 'O(1)', space: 'O(1)', keyReason: '由关键字直接算地址一步直达，不比大小只判相等' },
  { ids: '#124 / #86', algo: '平衡二叉排序树（BBST）查找', time: 'O(log₂n)', space: 'O(1)', keyReason: '每次比较淘汰一半子树，比较次数不超过树高 O(log₂n)' },
  { ids: '#26 / #65(8) / #81(3)', algo: '有序顺序表二分查找', time: 'O(log₂n)', space: 'O(1)', keyReason: '顺序表支持随机存取 mid；注意 #81 第 3 空机考只写 log(n)' },
  { ids: '#123', algo: '顺序存储无序表查找', time: 'O(n)', space: 'O(1)', keyReason: '数据无序，最坏扫描全部 n 个元素' },
  { ids: '#129 / #31 / #95', algo: '链式存储有序单链表查找', time: 'O(n)', space: 'O(1)', keyReason: '头号陷阱！单链表无法随机访问中点，有序也不能二分' },
  { ids: '#126 / #48(3)', algo: '两 n 项降幂多项式求和', time: 'O(n+n)=O(n)', space: 'O(1)', keyReason: '双指针 pa/pb 各走一遍；官方口径原地链回原表 a，辅助空间 O(1)' },
  { ids: '#1 / #62(6) / #81(7)', algo: '基数排序（定长位数 d）', time: 'O(n)', space: 'O(n)', keyReason: '分配-收集不比较大小，效率最高但不具普适性' },
  { ids: '#128 / #12 / #81(5)(6)', algo: '堆排序', time: 'O(nlog₂n)', space: 'O(1)', keyReason: '建堆 O(n) + (n-1) 次下沉 O(log₂n)；原地排序，时空兼顾且普适' },
  { ids: '#122 / #62(5)', algo: '归并排序', time: 'O(nlog₂n)', space: 'O(n)', keyReason: 'log₂n 层 × 每层 O(n)；全卷唯一需 O(n) 辅助数组的计算题' },
  { ids: '#130 / #62(1)', algo: '建立 n 结点 BBST（建树排序）', time: 'O(nlog₂n)', space: 'O(n)', keyReason: '插入第 i 结点耗时 O(log₂i)，累加得 O(nlog₂n)' },
  { ids: '#127 / #131 / #132', algo: '起泡 / 简单选择 / 直接插入排序', time: 'O(n²)', space: 'O(1)', keyReason: '双层循环最坏比较 n(n-1)/2 次，原地交换仅需 1 个暂存变量' },
  { ids: '#58(3) / #48(4) / #65(10)', algo: '方阵加减 / 多项式乘 / 无序集合求并', time: 'O(n²)', space: '—', keyReason: '双重循环 n×n；注意 #58 第 3 空机考不写 O() 填 n^2' },
  { ids: '#58(4) / #65(2)', algo: '两个 n 阶方阵相乘', time: 'O(n³)', space: '—', keyReason: '三重循环 i/j/k 各走 n 步；#58 第 4 空机考填 n^3' },
  { ids: '#77(5)', algo: 'n 个碟子汉诺塔问题', time: 'O(2ⁿ)', space: 'O(n)', keyReason: '递推 H(n)=2H(n-1)+1，共移动 2ⁿ−1 次' },
];

export const BBST_SIX_CASES = [
  { seq: '1, 2, 3', type: 'RR 型', action: '左旋（逆时针）1 次', count: 1, qids: '#30(1), #59A' },
  { seq: '3, 2, 1 / 30, 20, 10', type: 'LL 型', action: '右旋（顺时针）1 次', count: 1, qids: '#2, #30(6)' },
  { seq: '1, 3, 2 / 10, 30, 20', type: 'RL 型', action: '先右旋（顺时针）再左旋（逆时针）', count: 2, qids: '#22, #30(2)' },
  { seq: '3, 1, 2', type: 'LR 型', action: '先左旋（逆时针）再右旋（顺时针）', count: 2, qids: '#30(5), #59B' },
  { seq: '2, 1, 3', type: '已平衡', action: '不变（BF = 0）', count: 0, qids: '#30(3)' },
  { seq: '2, 3, 1', type: '已平衡', action: '不变（BF = 0）', count: 0, qids: '#30(4), #59C' },
] as const;

export const CODE_COMPLETION_SUMMARY = [
  { id: 46, title: '引用形参阅读', answer: '1', keyPoint: 'int& x 是实参 a 的别名，直接改写 a=1' },
  { id: 16, title: '二叉树遍历阅读', answer: 'C. 后序', keyPoint: '先左、再右、最后 cout<<T->data 输出根' },
  { id: 55, title: '复数求商 Div', answer: 'z.i=(c1.i*c2.r-c2.i*c1.r)/x;', keyPoint: '分子虚部 bc - ad，分母 x=|c2|²' },
  { id: 71, title: '链式多项式求和 addPoly', answer: 'while(pb)AppNode(a,pb),pb=pb->next;', keyPoint: '收尾把剩余 b 链表结点逐个接入 a 尾部' },
  { id: 43, title: '迷宫链栈输出 PrintStack', answer: 'p=p->next;', keyPoint: '打印当前坐标后沿链栈后移，避免死循环' },
  { id: 38, title: '串 BF 模式匹配 StrBFSearch', answer: '++i, ++j;', keyPoint: '无花括号用逗号表达式；超星严格认前置自增' },
  { id: 76, title: '矩阵乘法 MulMat', answer: '*(m.p+i*m.col+j)+=*(a.p+i*a.col+k)**(b.p+k*b.col+j);', keyPoint: '一维行主序偏移 = 行×列数+列，** 为乘号+解引用' },
  { id: 41, title: '赫夫曼树表输出 OutPutHT', answer: 'i<2*n', keyPoint: '1-based 编号 1..2n-1，共 2n-1 个结点' },
  { id: 47, title: 'BBST 右旋 R_Rotate', answer: 'T=p;', keyPoint: '先算 T->h 再算 p->h，最后通过引用参数换新根' },
  { id: 78, title: '堆排序 HeapSort（同 #79）', answer: 'a.p[i]=x;', keyPoint: '将暂存的堆顶最大值 x 写回当前有序区末尾 a.p[i]' },
] as const;

export interface DesignSubProblem {
  no: number;
  title: string;
  points: string;
  checklist: string[];
  code: string;
}

export const DESIGN_133_SUBPROBLEMS: readonly DesignSubProblem[] = [
  {
    no: 1,
    title: '小题 1 · 抽象数据类型 n 维空间矢量的【定义】',
    points: '15 分',
    checklist: ['写齐 D(数据对象)、R(数据关系)、P(基本操作)', '每个操作必写「初始条件」与「操作结果」', '涵盖 Init / Destroy / Input / Print / Add / Sub / Dot'],
    code: `ADT Vector {
    数据对象：
        D = { a_i | a_i ∈ ElemSet(实数集 R), i = 1, 2, ..., n, n ≥ 0 }
    数据关系：
        R = { <a_{i-1}, a_i> | a_{i-1}, a_i ∈ D, i = 2, 3, ..., n }
    基本操作：
        InitVector(&V, n)
            初始条件：n 为正整数。
            操作结果：构造 n 维空间矢量 V，分配 n 个分量空间并初始化为 0。
        DestroyVector(&V)
            初始条件：空间矢量 V 已存在。
            操作结果：销毁矢量 V，释放内存，维数置 0。
        InputVector(&V)
            初始条件：空间矢量 V 已初始化。
            操作结果：输入维数 n 及 V 的 n 个分量。
        PrintVector(V)
            初始条件：空间矢量 V 已存在。
            操作结果：输出 V 的全部 n 个分量。
        AddVector(&W, U, V)
            初始条件：U、V 已存在且维数相等 (U.n == V.n)。
            操作结果：求 U + V 存入 W，满足 W[i] = U[i] + V[i]。
        SubVector(&W, U, V)
            初始条件：U、V 已存在且维数相等 (U.n == V.n)。
            操作结果：求 U - V 存入 W，满足 W[i] = U[i] - V[i]。
        DotVector(U, V)
            初始条件：U、V 已存在且维数相等 (U.n == V.n)。
            操作结果：返回标积 Σ(U[i] * V[i]) (i = 1..n)。
} ADT Vector`,
  },
  {
    no: 2,
    title: '小题 2 · 抽象数据类型 n 维空间矢量的【表示】',
    points: '15 分',
    checklist: ['核心数据 2 个：首地址 EType *p + 维数 int n', '公有成员函数原型覆盖构造/析构/输入输出/Add/Sub/Dot', '类声明末尾分号 ; 绝不能漏'],
    code: `typedef double EType;

class Vector {
private:
    EType *p;   // 顺序存储空间的首地址
    int n;      // 空间矢量的维数

public:
    Vector();
    ~Vector();
    void ErrExit(const char *msg);
    void Init(Vector &v, int dim);
    void Destroy(Vector &v);
    void InPut(Vector &v, const char *name);
    void Print(const Vector &v, const char *name);
    void Add(Vector &w, const Vector &u, const Vector &v);
    void Sub(Vector &w, const Vector &u, const Vector &v);
    EType Dot(const Vector &u, const Vector &v);
};`,
  },
  {
    no: 3,
    title: '小题 3 · 抽象数据类型 n 维空间矢量的【表示与实现】',
    points: '20 分',
    checklist: ['先完整写出小题 2 的 class Vector 声明', 'Add/Sub/Dot 开头必检 u.n != v.n 失配', 'Add/Sub 写入结果前必先 Init(w, u.n) 申请空间', 'Dot 返回 EType 标量，sum 初始化为 0'],
    code: `// (闭卷作答时请先写上面小题 2 的 class Vector { ... }; 声明)

Vector::Vector() { p = NULL; n = 0; }
Vector::~Vector() { if (p) { delete[] p; p = NULL; } n = 0; }

void Vector::ErrExit(const char *msg) { cout << msg << endl; exit(0); }

void Vector::Init(Vector &v, int dim) {
    if (dim <= 0) ErrExit("维数必须为正整数");
    if (v.p) delete[] v.p;
    v.p = new EType[dim];
    for (int i = 0; i < dim; i++) v.p[i] = 0;
    v.n = dim;
}

void Vector::Destroy(Vector &v) {
    if (v.p) { delete[] v.p; v.p = NULL; }
    v.n = 0;
}

void Vector::InPut(Vector &v, const char *name) {
    int dim;
    cout << "请输入矢量 " << name << " 的维数 n = ";
    cin >> dim;
    Init(v, dim);
    for (int i = 0; i < v.n; i++) cin >> v.p[i];
}

void Vector::Print(const Vector &v, const char *name) {
    cout << name << " = (";
    for (int i = 0; i < v.n; i++) cout << (i ? ", " : "") << v.p[i];
    cout << ")" << endl;
}

void Vector::Add(Vector &w, const Vector &u, const Vector &v) { // T(n)=O(n)
    if (u.n != v.n || u.n <= 0) ErrExit("矢量维数失配");
    Init(w, u.n);
    for (int i = 0; i < u.n; i++) w.p[i] = u.p[i] + v.p[i];
}

void Vector::Sub(Vector &w, const Vector &u, const Vector &v) { // T(n)=O(n)
    if (u.n != v.n || u.n <= 0) ErrExit("矢量维数失配");
    Init(w, u.n);
    for (int i = 0; i < u.n; i++) w.p[i] = u.p[i] - v.p[i];
}

EType Vector::Dot(const Vector &u, const Vector &v) {          // T(n)=O(n)
    if (u.n != v.n || u.n <= 0) ErrExit("矢量维数失配");
    EType sum = 0;
    for (int i = 0; i < u.n; i++) sum += u.p[i] * v.p[i];
    return sum;
}`,
  },
  {
    no: 4,
    title: '小题 4 · 抽象数据类型变长一维数组的【定义】',
    points: '15 分',
    checklist: ['体现「变长」与顺序线性关系', '高效排序选用堆排序 HeapSort (O(nlog₂n), O(1))', '高效查找选用二分查找 BinSearch (O(log₂n))，初始条件注明数组已有序'],
    code: `ADT Array {
    数据对象：
        D = { a_i | a_i ∈ ElemSet, i = 0, 1, ..., n-1, n ≥ 0 }
    数据关系：
        R = { <a_{i-1}, a_i> | a_{i-1}, a_i ∈ D, i = 1, 2, ..., n-1 }
    基本操作：
        InitArray(&A, n)
            初始条件：n 为正整数。
            操作结果：动态申请长度为 n 的顺序存储空间，构造变长一维数组 A。
        DestroyArray(&A)
            初始条件：数组 A 已存在。
            操作结果：释放数组空间，长度置 0。
        InputArray(&A)
            初始条件：数组 A 已初始化。
            操作结果：输入数组长度 n 及 n 个元素存入 A。
        PrintArray(A)
            初始条件：数组 A 已存在。
            操作结果：依次输出 A 中所有元素。
        HeapSort(&A)
            初始条件：数组 A 已存在且非空 (n ≥ 1)。
            操作结果：采用堆排序将 A 按非递减有序排列，T(n)=O(nlog₂n)，S(n)=O(1)。
        BinSearch(A, key)
            初始条件：数组 A 已存在且按非递减有序排列。
            操作结果：采用二分查找检索 key，找到返回下标，否则返回 -1，T(n)=O(log₂n)。
} ADT Array`,
  },
  {
    no: 5,
    title: '小题 5 · 抽象数据类型变长一维数组的【表示】',
    points: '15 分',
    checklist: ['核心数据 2 个：首地址 EType *p + 长度 int n', '排序函数组：HeapAdjust / CreatHeap / HeapSort', '查找函数：BinSearch(const Array &a, EType key)'],
    code: `typedef double EType;

class Array {
private:
    EType *p;   // 顺序存储空间的首地址
    int n;      // 数组长度（数据量，可变）

public:
    Array();
    ~Array();
    void Init(Array &a, int len);
    void Destroy(Array &a);
    void InPut(Array &a, const char *name);
    void Print(const Array &a, const char *name);

    void HeapAdjust(Array &a, int s, int m); // 向下筛选调整大顶堆
    void CreatHeap(Array &a);                // 建初堆
    void HeapSort(Array &a);                 // 堆排序 O(nlog₂n), O(1)
    int BinSearch(const Array &a, EType key);// 二分查找 O(log₂n)
};`,
  },
  {
    no: 6,
    title: '小题 6 · 抽象数据类型变长一维数组的【表示与实现】',
    points: '20 分',
    checklist: ['0-based 堆下标：末非叶 n/2-1、左孩子 2*s+1、步进 j=2*j+1', '防越界：j < m && a.p[j] < a.p[j+1]', 'HeapSort 调堆上界为 i-1（同 #78/#79 考点）', 'BinSearch 循环条件 low <= high，边界更新 mid+1 / mid-1'],
    code: `// (闭卷作答时请先写上面小题 5 的 class Array { ... }; 声明)

Array::Array() { p = NULL; n = 0; }
Array::~Array() { if (p) { delete[] p; p = NULL; } n = 0; }

void Array::Init(Array &a, int len) {
    if (len <= 0) return;
    if (a.p) delete[] a.p;
    a.p = new EType[len];
    a.n = len;
}

void Array::Destroy(Array &a) {
    if (a.p) { delete[] a.p; a.p = NULL; }
    a.n = 0;
}

void Array::InPut(Array &a, const char *name) {
    int len;
    cout << "请输入数组 " << name << " 的长度 n = ";
    cin >> len;
    Init(a, len);
    for (int i = 0; i < a.n; i++) cin >> a.p[i];
}

void Array::Print(const Array &a, const char *name) {
    cout << name << " : ";
    for (int i = 0; i < a.n; i++) cout << a.p[i] << " ";
    cout << endl;
}

void Array::HeapAdjust(Array &a, int s, int m) {
    EType rc = a.p[s];
    for (int j = 2 * s + 1; j <= m; j = 2 * j + 1) {
        if (j < m && a.p[j] < a.p[j + 1]) j++;
        if (rc >= a.p[j]) break;
        a.p[s] = a.p[j];
        s = j;
    }
    a.p[s] = rc;
}

void Array::CreatHeap(Array &a) {
    for (int i = a.n / 2 - 1; i >= 0; i--)
        HeapAdjust(a, i, a.n - 1);
}

void Array::HeapSort(Array &a) {               // T(n)=O(nlog₂n), S(n)=O(1)
    if (!a.p || a.n <= 1) return;
    CreatHeap(a);
    for (int i = a.n - 1; i > 0; i--) {
        EType x = a.p[0];
        a.p[0] = a.p[i];
        a.p[i] = x;
        HeapAdjust(a, 0, i - 1);
    }
}

int Array::BinSearch(const Array &a, EType key) { // T(n)=O(log₂n), S(n)=O(1)
    if (!a.p || a.n <= 0) return -1;
    int low = 0, high = a.n - 1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (a.p[mid] == key) return mid;
        else if (a.p[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
  },
];

export const DOUBT_CONTRAST_ROWS = [
  { id: 32, type: '填空 18空', examKey: '个数 2-2-3-1-2-2；同时填首地址与数据量按题干提示顺序', note: '核心数据 = 运算时缺一不可的已知条件' },
  { id: 39, type: '填空', examKey: '+', note: 'a+b-c*d/e 按优先级最低且最靠左取 +（左结合严谨为 -），机考填 +' },
  { id: 52, type: '填空 2空', examKey: '(1) 设计 (2) 设计', note: '课件把表示归实现层，但超星两空均按「设计」判分（与 #101 一致）' },
  { id: 57, type: '填空 18空', examKey: '⑦ E (O(n²))、⑪ D (O(nlog₂n))', note: '建降幂多项式按逐项插入算 O(n²)，建赫夫曼树按堆优化算 O(nlog₂n)' },
  { id: 58, type: '填空 4空', examKey: '③ n^2、④ n^3（不写 O()！）', note: '超星 96 题官方卷写 O(n^2) 会判错，务必省略 O()' },
  { id: 59, type: '填空 3空', examKey: 'A. 左旋 B. 先左旋再右旋 C. 不变', note: '对应 RR 单左旋、LR 双旋、天然平衡' },
  { id: 67, type: '填空 14空', examKey: '多链赫混，余全线顺', note: '仅多项式链式、赫夫曼树型+混合（叶顺序其余链式），复数在「最合理」处填顺序' },
  { id: 73, type: '填空 7空', examKey: '① 123465（相邻交换上浮法）', note: '从右向左两两比较交换上浮得 123465，其余 6 空无争议' },
  { id: 81, type: '填空 7空', examKey: '③ log(n)、⑤ n×log(n)（不写 O()！）', note: '极高危：②④⑦ 要带 O()，③⑤ 不带 O() 且乘号用 ×' },
  { id: 101, type: '判断', examKey: '对', note: '与 #52 同源口径，直接选对' },
  { id: 133, type: '设计 6选1', examKey: '三段式：定义(15)/表示(15)/表示与实现(20)', note: '线下闭卷综合大题，满分代码见「代码与 #133 设计题」页签' },
] as const;
