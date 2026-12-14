import type { CodeTracerScenario } from '../types/engr';

export const ENGR_TRACERS: readonly CodeTracerScenario[] = [
  // ==================== Tracer 1: PointerDemo ====================
  {
    id: 'pointer-demo',
    tabLabel: 'PointerDemo · 堆栈与悬空指针',
    title: 'PointerDemo()：动态数组分配、累加、delete[] 与置空',
    sourceFile: 'FinalReview/FinalReview.cpp',
    summary:
      '追踪栈指针 d_arr 如何指向堆数组 0xH00、逐轮读入并累加 10 + 20 + 30 = 60，以及 delete[] 后指针瞬间变成悬空指针再被置为 nullptr 的完整生命周期。',
    presetInput: 'n = 3，输入元素：10 20 30',
    codeLines: [
      'void PointerDemo() {',
      '    int n;',
      '    cin >> n;                        // 缺 n <= 0 校验',
      '    int* d_arr = new int[n];         // 在堆上分配 n 个 int',
      '    int _sum = 0;',
      '    for (int i = 0; i < n; i++) {',
      '        cin >> d_arr[i];',
      '        _sum += d_arr[i];',
      '    }',
      '    cout << "The Sume of elements is : " << _sum << endl;',
      '    delete[] d_arr;                  // 必须配对 delete[]',
      '    d_arr = nullptr;                 // 置空防悬空指针',
      '}',
    ],
    steps: [
      {
        step: 1,
        activeLines: [2, 3],
        title: '读入动态数组长度 n = 3',
        explanation:
          '在栈帧中声明 n 并从标准输入读入 3。注意 FinalReview.cpp 注释要求正整数，但源码漏写了 while (n <= 0) 防御校验。',
        stack: [
          { label: 'n', value: '3', address: '0xS00', tone: 'accent' },
          { label: 'd_arr', value: '未声明', address: '0xS08', tone: 'muted' },
          { label: '_sum', value: '未声明', address: '0xS10', tone: 'muted' },
        ],
        heap: [],
        watch: [{ name: 'n', value: '3', changed: true }],
        badge: '缺少 n<=0 校验',
        badgeTone: 'warn',
      },
      {
        step: 2,
        activeLines: [4],
        title: 'new int[3] 在堆上开辟连续 12 字节',
        explanation:
          'new int[3] 在堆（Heap / Freestore）首址 0xH00 分配 3 个未初始化的 int，并把首地址写入栈变量 d_arr。',
        stack: [
          { label: 'n', value: '3', address: '0xS00', tone: 'normal' },
          {
            label: 'd_arr',
            value: '0xH00',
            address: '0xS08',
            tone: 'accent',
            pointsTo: 'heap-0',
          },
          { label: '_sum', value: '未声明', address: '0xS10', tone: 'muted' },
        ],
        heap: [
          { label: 'd_arr[0]', value: '?', address: '0xH00', tone: 'muted' },
          { label: 'd_arr[1]', value: '?', address: '0xH04', tone: 'muted' },
          { label: 'd_arr[2]', value: '?', address: '0xH08', tone: 'muted' },
        ],
        watch: [
          { name: 'n', value: '3' },
          { name: 'd_arr', value: '0xH00', changed: true },
        ],
        badge: 'Heap 分配 12B',
        badgeTone: 'normal',
      },
      {
        step: 3,
        activeLines: [5],
        title: '初始化累加器 _sum = 0',
        explanation: '将栈上局部变量 _sum 显式清零，避免读取未初始化栈内存中的垃圾值。',
        stack: [
          { label: 'n', value: '3', address: '0xS00', tone: 'normal' },
          {
            label: 'd_arr',
            value: '0xH00',
            address: '0xS08',
            tone: 'normal',
            pointsTo: 'heap-0',
          },
          { label: '_sum', value: '0', address: '0xS10', tone: 'accent' },
        ],
        heap: [
          { label: 'd_arr[0]', value: '?', address: '0xH00', tone: 'muted' },
          { label: 'd_arr[1]', value: '?', address: '0xH04', tone: 'muted' },
          { label: 'd_arr[2]', value: '?', address: '0xH08', tone: 'muted' },
        ],
        watch: [
          { name: 'd_arr', value: '0xH00' },
          { name: '_sum', value: '0', changed: true },
        ],
      },
      {
        step: 4,
        activeLines: [6, 7, 8],
        title: '第 1 轮循环（i = 0）：读入 10 并累加',
        explanation: '向堆槽 0xH00（d_arr[0]）写入 10，_sum 由 0 更新为 10。',
        stack: [
          { label: 'n', value: '3', address: '0xS00', tone: 'normal' },
          {
            label: 'd_arr',
            value: '0xH00',
            address: '0xS08',
            tone: 'normal',
            pointsTo: 'heap-0',
          },
          { label: '_sum', value: '10', address: '0xS10', tone: 'accent' },
          { label: 'i', value: '0', address: '0xS14', tone: 'accent' },
        ],
        heap: [
          { label: 'd_arr[0]', value: '10', address: '0xH00', tone: 'accent' },
          { label: 'd_arr[1]', value: '?', address: '0xH04', tone: 'muted' },
          { label: 'd_arr[2]', value: '?', address: '0xH08', tone: 'muted' },
        ],
        watch: [
          { name: 'i', value: '0', changed: true },
          { name: 'd_arr[0]', value: '10', changed: true },
          { name: '_sum', value: '10', changed: true },
        ],
      },
      {
        step: 5,
        activeLines: [6, 7, 8],
        title: '第 2 轮循环（i = 1）：读入 20 并累加',
        explanation: '按偏移量 0xH00 + 1*4 = 0xH04 写入 d_arr[1] = 20，_sum 更新为 10 + 20 = 30。',
        stack: [
          { label: 'n', value: '3', address: '0xS00', tone: 'normal' },
          {
            label: 'd_arr',
            value: '0xH00',
            address: '0xS08',
            tone: 'normal',
            pointsTo: 'heap-0',
          },
          { label: '_sum', value: '30', address: '0xS10', tone: 'accent' },
          { label: 'i', value: '1', address: '0xS14', tone: 'accent' },
        ],
        heap: [
          { label: 'd_arr[0]', value: '10', address: '0xH00', tone: 'normal' },
          { label: 'd_arr[1]', value: '20', address: '0xH04', tone: 'accent' },
          { label: 'd_arr[2]', value: '?', address: '0xH08', tone: 'muted' },
        ],
        watch: [
          { name: 'i', value: '1', changed: true },
          { name: 'd_arr[1]', value: '20', changed: true },
          { name: '_sum', value: '30', changed: true },
        ],
      },
      {
        step: 6,
        activeLines: [6, 7, 8],
        title: '第 3 轮循环（i = 2）：读入 30 并累加后退出',
        explanation: '向 0xH08（d_arr[2]）写入 30，_sum 更新为 60；随后 i++ 变为 3，3 < 3 为假，跳出 for 循环。',
        stack: [
          { label: 'n', value: '3', address: '0xS00', tone: 'normal' },
          {
            label: 'd_arr',
            value: '0xH00',
            address: '0xS08',
            tone: 'normal',
            pointsTo: 'heap-0',
          },
          { label: '_sum', value: '60', address: '0xS10', tone: 'accent' },
          { label: 'i', value: '2 → 3(退出)', address: '0xS14', tone: 'muted' },
        ],
        heap: [
          { label: 'd_arr[0]', value: '10', address: '0xH00', tone: 'normal' },
          { label: 'd_arr[1]', value: '20', address: '0xH04', tone: 'normal' },
          { label: 'd_arr[2]', value: '30', address: '0xH08', tone: 'accent' },
        ],
        watch: [
          { name: 'i', value: '2 (下轮退出)', changed: true },
          { name: 'd_arr[2]', value: '30', changed: true },
          { name: '_sum', value: '60', changed: true },
        ],
      },
      {
        step: 7,
        activeLines: [10],
        title: '打印累加结果 60',
        explanation: '输出 "The Sume of elements is : 60"（保留原码拼写 Sume），此时堆数组 0xH00 仍处于已分配状态。',
        output: 'The Sume of elements is : 60',
        stack: [
          { label: 'n', value: '3', address: '0xS00', tone: 'normal' },
          {
            label: 'd_arr',
            value: '0xH00',
            address: '0xS08',
            tone: 'normal',
            pointsTo: 'heap-0',
          },
          { label: '_sum', value: '60', address: '0xS10', tone: 'success' },
        ],
        heap: [
          { label: 'd_arr[0]', value: '10', address: '0xH00', tone: 'normal' },
          { label: 'd_arr[1]', value: '20', address: '0xH04', tone: 'normal' },
          { label: 'd_arr[2]', value: '30', address: '0xH08', tone: 'normal' },
        ],
        watch: [{ name: '_sum', value: '60' }],
        badge: '输出 60',
        badgeTone: 'success',
      },
      {
        step: 8,
        activeLines: [11],
        title: 'delete[] d_arr 归还堆块 → d_arr 变为悬空指针！',
        explanation:
          'delete[] 将 0xH00 起 3 个 int 归还给堆管理器，但不会自动修改栈上 d_arr 的值！此刻 d_arr 仍保存旧址 0xH00，成为悬空指针（dangling pointer），若像 PointersDemo_2 那样继续解引用就是 Use-After-Free (UB)。',
        output: 'The Sume of elements is : 60',
        stack: [
          { label: 'n', value: '3', address: '0xS00', tone: 'normal' },
          {
            label: 'd_arr',
            value: '0xH00 (悬空!)',
            address: '0xS08',
            tone: 'danger',
            pointsTo: 'heap-freed',
          },
          { label: '_sum', value: '60', address: '0xS10', tone: 'normal' },
        ],
        heap: [
          { label: '0xH00..0xH0B', value: '已释放 (freed)', address: '0xH00', tone: 'freed' },
        ],
        watch: [
          { name: 'd_arr', value: '0xH00 (dangling)', changed: true },
          { name: 'heap[0xH00]', value: 'freed', changed: true },
        ],
        badge: '悬空指针危险窗口',
        badgeTone: 'danger',
      },
      {
        step: 9,
        activeLines: [12, 13],
        title: 'd_arr = nullptr 安全收尾并退出函数',
        explanation:
          '显式把 d_arr 置为 nullptr 切断悬空地址，避免后续误解引用或二次释放；函数返回时栈帧自动回收，无内存泄漏。',
        output: 'The Sume of elements is : 60',
        stack: [
          { label: 'n', value: '3', address: '0xS00', tone: 'normal' },
          { label: 'd_arr', value: 'nullptr', address: '0xS08', tone: 'success' },
          { label: '_sum', value: '60', address: '0xS10', tone: 'normal' },
        ],
        heap: [
          { label: '0xH00..0xH0B', value: '已释放 (安全)', address: '0xH00', tone: 'freed' },
        ],
        watch: [{ name: 'd_arr', value: 'nullptr', changed: true }],
        badge: '安全置空 · 零泄漏',
        badgeTone: 'success',
      },
    ],
  },

  // ==================== Tracer 2: formatCode ====================
  {
    id: 'format-code',
    tabLabel: 'formatCode · 逐字符过滤',
    title: 'formatCode("CS 101!")：数字跳过、空格替下划线与结果演化',
    sourceFile: 'FinalReview/FinalReview.cpp',
    summary:
      '逐字符观察 range-for 遍历 "CS 101!" 时 isdigit(static_cast<unsigned char>(c)) 的判定、continue 跳转、空格替换 \'_\' 以及标点 \'!\' 保留的全过程，最终返回 "CS_!"。',
    presetInput: 'str = "CS 101!"',
    codeLines: [
      'string formatCode(string str) {',
      '    string result = "";',
      '    for (char c : str) {',
      '        if (isdigit(static_cast<unsigned char>(c))) {',
      '            continue;',
      '        } else if (c == \' \') {',
      '            result += \'_\';',
      '        } else {',
      '            result += c;',
      '        }',
      '    }',
      '    return result;',
      '}',
    ],
    steps: [
      {
        step: 1,
        activeLines: [1, 2],
        title: '初始化：按值接收 str 并建空串 result',
        explanation:
          '形参 str 接收实参拷贝 "CS 101!"（长度 7），初始化 result = ""。注意使用 isdigit 须包含 <cctype>，且强转 unsigned char 可防有符号负 char 触发 UB。',
        stack: [
          { label: 'str', value: '"CS 101!"', tone: 'normal' },
          { label: 'result', value: '""', tone: 'accent' },
          { label: 'c', value: '—', tone: 'muted' },
        ],
        watch: [
          { name: 'index', value: 'init' },
          { name: 'result', value: '""', changed: true },
        ],
        badge: '缺 #include <cctype>',
        badgeTone: 'warn',
      },
      {
        step: 2,
        activeLines: [3, 8, 9],
        title: '索引 0：c = \'C\' → 命中 else 保留',
        explanation: 'isdigit(\'C\') 为 false，\'C\' == \' \' 为 false，进入 else 分支，result 拼接 \'C\' 变为 "C"。',
        stack: [
          { label: 'str', value: '"[C]S 101!"', tone: 'normal' },
          { label: 'c', value: "'C'", tone: 'accent' },
          { label: 'result', value: '"C"', tone: 'accent' },
        ],
        watch: [
          { name: 'c', value: "'C'", changed: true },
          { name: 'isdigit', value: 'false' },
          { name: '分支', value: 'else (保留)' },
          { name: 'result', value: '"C"', changed: true },
        ],
      },
      {
        step: 3,
        activeLines: [3, 8, 9],
        title: '索引 1：c = \'S\' → 命中 else 保留',
        explanation: '非数字且非空格，进入 else 分支，result 拼接 \'S\' 变为 "CS"。',
        stack: [
          { label: 'str', value: '"C[S] 101!"', tone: 'normal' },
          { label: 'c', value: "'S'", tone: 'accent' },
          { label: 'result', value: '"CS"', tone: 'accent' },
        ],
        watch: [
          { name: 'c', value: "'S'", changed: true },
          { name: 'isdigit', value: 'false' },
          { name: '分支', value: 'else (保留)' },
          { name: 'result', value: '"CS"', changed: true },
        ],
      },
      {
        step: 4,
        activeLines: [3, 6, 7],
        title: '索引 2：c = \' \'（空格）→ 替换为 \'_\'',
        explanation: 'isdigit(\' \') 为 false，命中 else if (c == \' \')，向 result 追加下划线 \'_\'，变为 "CS_"。',
        stack: [
          { label: 'str', value: '"CS[ ]101!"', tone: 'normal' },
          { label: 'c', value: "' ' (空格)", tone: 'accent' },
          { label: 'result', value: '"CS_"', tone: 'success' },
        ],
        watch: [
          { name: 'c', value: "' '", changed: true },
          { name: 'isdigit', value: 'false' },
          { name: '分支', value: "else if (c == ' ')", changed: true },
          { name: 'result', value: '"CS_"', changed: true },
        ],
        badge: "空格 → '_'",
        badgeTone: 'success',
      },
      {
        step: 5,
        activeLines: [3, 4, 5],
        title: '索引 3：c = \'1\' → 命中 isdigit 执行 continue',
        explanation: 'isdigit(\'1\') 返回非零（true），执行 continue 直接跳过后续分支进入下轮迭代，result 维持 "CS_"。',
        stack: [
          { label: 'str', value: '"CS [1]01!"', tone: 'normal' },
          { label: 'c', value: "'1'", tone: 'danger' },
          { label: 'result', value: '"CS_"', tone: 'normal' },
        ],
        watch: [
          { name: 'c', value: "'1'", changed: true },
          { name: 'isdigit', value: 'true', changed: true },
          { name: '分支', value: 'continue (跳过)', changed: true },
          { name: 'result', value: '"CS_"' },
        ],
        badge: 'continue 跳过数字',
        badgeTone: 'warn',
      },
      {
        step: 6,
        activeLines: [3, 4, 5],
        title: '索引 4：c = \'0\' → 命中 isdigit 执行 continue',
        explanation: '字符 \'0\' 属于十进制数字，再次命中 continue 跳过，result 仍为 "CS_"。',
        stack: [
          { label: 'str', value: '"CS 1[0]1!"', tone: 'normal' },
          { label: 'c', value: "'0'", tone: 'danger' },
          { label: 'result', value: '"CS_"', tone: 'normal' },
        ],
        watch: [
          { name: 'c', value: "'0'", changed: true },
          { name: 'isdigit', value: 'true' },
          { name: '分支', value: 'continue (跳过)' },
          { name: 'result', value: '"CS_"' },
        ],
        badge: 'continue 跳过数字',
        badgeTone: 'warn',
      },
      {
        step: 7,
        activeLines: [3, 4, 5],
        title: '索引 5：c = \'1\' → 命中 isdigit 执行 continue',
        explanation: '字符 \'1\' 同样被跳过，三个连续数字全部过滤完毕，result 保持 "CS_"。',
        stack: [
          { label: 'str', value: '"CS 10[1]!"', tone: 'normal' },
          { label: 'c', value: "'1'", tone: 'danger' },
          { label: 'result', value: '"CS_"', tone: 'normal' },
        ],
        watch: [
          { name: 'c', value: "'1'", changed: true },
          { name: 'isdigit', value: 'true' },
          { name: '分支', value: 'continue (跳过)' },
          { name: 'result', value: '"CS_"' },
        ],
        badge: 'continue 跳过数字',
        badgeTone: 'warn',
      },
      {
        step: 8,
        activeLines: [3, 8, 9, 12],
        title: '索引 6：c = \'!\' 保留，循环结束返回 "CS_!"',
        explanation:
          '标点 \'!\' 既非数字又非空格，进入 else 保留并拼成 "CS_!"（常错点：formatCode 不会删除标点或改大小写）。遍历结束，return "CS_!"。',
        output: '返回值: "CS_!"',
        stack: [
          { label: 'str', value: '"CS 101[!]"', tone: 'normal' },
          { label: 'c', value: "'!'", tone: 'accent' },
          { label: 'result', value: '"CS_!"', tone: 'success' },
        ],
        watch: [
          { name: 'c', value: "'!'", changed: true },
          { name: 'isdigit', value: 'false', changed: true },
          { name: '分支', value: 'else (保留) → return', changed: true },
          { name: 'result', value: '"CS_!"', changed: true },
        ],
        badge: '返回 "CS_!"',
        badgeTone: 'success',
      },
    ],
  },

  // ==================== Tracer 3: CallByReferenceDemo ====================
  {
    id: 'call-by-ref',
    tabLabel: 'CallByRef · 值传递 vs 引用传递',
    title: 'CallByReferenceDemo：独立栈槽副本 vs 原地址别名',
    sourceFile: 'CallByReferenceDemo/CallByReferenceDemo.cpp',
    summary:
      '对比 foo(int x) 在新栈槽 0x1020 上修改局部副本，与 foo1(int& x) 直接绑定 main::x 原址 0x1000 写回本体，同时识破原码第 162 行错标 "by value" 的文案陷阱。',
    codeLines: [
      'void foo(int x) {          // 值传递：新栈槽 0x1020',
      '    x = x - 15;',
      '}',
      'void foo1(int& x) {        // 引用传递：别名绑定 0x1000',
      '    x = x - 5;',
      '}',
      'int main() {',
      '    int x = 20;            // 栈地址 0x1000',
      '    foo(x);',
      '    cout << x << endl;     // 输出 20',
      '    foo1(x);',
      '    cout << x << endl;     // 输出 15（原码文案误标 by value）',
      '}',
    ],
    steps: [
      {
        step: 1,
        activeLines: [7, 8],
        title: 'main 初始化局部变量 x = 20（地址 0x1000）',
        explanation: '在 main 栈帧的地址 0x1000 处创建整型变量 x 并赋初值 20。',
        stack: [
          { label: 'main::x', value: '20', address: '0x1000', tone: 'accent' },
        ],
        watch: [{ name: 'main::x (0x1000)', value: '20', changed: true }],
      },
      {
        step: 2,
        activeLines: [9, 1],
        title: '进入 foo(int x)：拷贝实参到独立栈槽 0x1020',
        explanation: '值传递会在 foo 的新栈帧（0x1020）分配一份全新副本并拷入 20，与 main::x（0x1000）完全隔离。',
        stack: [
          { label: 'main::x', value: '20', address: '0x1000', tone: 'normal' },
          { label: 'foo::x (副本)', value: '20', address: '0x1020', tone: 'accent' },
        ],
        watch: [
          { name: 'main::x (0x1000)', value: '20' },
          { name: 'foo::x (0x1020)', value: '20', changed: true },
        ],
        badge: '值传递 · 独立副本',
        badgeTone: 'normal',
      },
      {
        step: 3,
        activeLines: [2],
        title: 'foo 内部执行 x = x - 15 → 只改 0x1020 副本',
        explanation: 'foo::x 从 20 变为 5，但 main::x 所在的 0x1000 毫发未损，依然是 20。',
        stack: [
          { label: 'main::x', value: '20 (未变)', address: '0x1000', tone: 'normal' },
          { label: 'foo::x (副本)', value: '5', address: '0x1020', tone: 'accent' },
        ],
        watch: [
          { name: 'main::x (0x1000)', value: '20' },
          { name: 'foo::x (0x1020)', value: '5', changed: true },
        ],
      },
      {
        step: 4,
        activeLines: [3, 10],
        title: 'foo 返回销毁栈帧，main 打印 20',
        explanation: 'foo 栈帧连同副本 0x1020 一起销毁，回到 main 执行 cout << x 输出 20。',
        output: '20',
        stack: [
          { label: 'main::x', value: '20', address: '0x1000', tone: 'success' },
          { label: 'foo::x', value: '栈帧已销毁', address: '0x1020', tone: 'freed' },
        ],
        watch: [{ name: 'main::x (0x1000)', value: '20' }],
        badge: '输出 20',
        badgeTone: 'success',
      },
      {
        step: 5,
        activeLines: [11, 4],
        title: '进入 foo1(int& x)：别名直接绑定 0x1000',
        explanation: '形参类型是 int&（引用传递），不产生值拷贝，foo1::x 成为 main::x（0x1000）的直接别名。',
        stack: [
          { label: 'main::x', value: '20', address: '0x1000', tone: 'accent' },
          {
            label: 'foo1::x (引用)',
            value: '别名 → 0x1000',
            address: '→ 0x1000',
            tone: 'accent',
            pointsTo: 'main::x',
          },
        ],
        watch: [
          { name: 'main::x (0x1000)', value: '20' },
          { name: 'foo1::x', value: 'alias of 0x1000', changed: true },
        ],
        badge: '引用传递 · 绑定原址',
        badgeTone: 'warn',
      },
      {
        step: 6,
        activeLines: [5],
        title: 'foo1 执行 x = x - 5 → 直接改写 0x1000 为 15',
        explanation: '通过引用写回原地址 0x1000，main::x 与 foo1::x 同步变为 15。',
        output: '20',
        stack: [
          { label: 'main::x', value: '15 (同步改写!)', address: '0x1000', tone: 'danger' },
          {
            label: 'foo1::x (引用)',
            value: '15 (→ 0x1000)',
            address: '→ 0x1000',
            tone: 'danger',
            pointsTo: 'main::x',
          },
        ],
        watch: [
          { name: 'main::x (0x1000)', value: '15', changed: true },
          { name: 'foo1::x', value: '15', changed: true },
        ],
        badge: '实参本体被修改',
        badgeTone: 'danger',
      },
      {
        step: 7,
        activeLines: [6, 12],
        title: 'foo1 返回，main 打印 15（识破原码文案笔误）',
        explanation:
          'foo1 结束返回后 main::x 永久保留修改后的值 15，屏幕输出第二行 15。注意原源码第 162 行误印 "after we call by value"，实际是引用传递。',
        output: '20\n15',
        stack: [
          { label: 'main::x', value: '15', address: '0x1000', tone: 'success' },
          { label: 'foo1::x', value: '栈帧已销毁', tone: 'freed' },
        ],
        watch: [{ name: 'main::x (0x1000)', value: '15' }],
        badge: '输出 15 · 原码标签有误',
        badgeTone: 'success',
      },
    ],
  },

  // ==================== Tracer 4: OOP Polymorphism ====================
  {
    id: 'oop-polymorphism',
    tabLabel: 'OOPDemo · 多态虚表分派',
    title: 'OOPDemo：vector<unique_ptr<Shape>> 运行期多态分派',
    sourceFile: 'OOPDemo/OOPDemo.cpp',
    summary:
      '观察基类智能指针容器 vector<unique_ptr<Shape>> 如何在同一循环中经虚函数表（vtable）动态调用 Rectangle、Triangle 及二级派生类 Square 的 area()/perimeter()，并在离开作用域时借由 virtual ~Shape() 自动安全析构。',
    codeLines: [
      'vector<unique_ptr<Shape>> shapes;',
      'shapes.push_back(make_unique<Rectangle>(5.0, 10.0));',
      'shapes.push_back(make_unique<Rectangle>(20.0, 4.0));',
      'shapes.push_back(make_unique<Triangle>(6.0, 8.0, 10.0));',
      'shapes.push_back(make_unique<Square>(10.0));',
      'for (const auto& shape : shapes) {',
      '    cout << "Area: " << shape->area()',
      '         << " Perimeter: " << shape->perimeter() << endl;',
      '}',
      '// 离开作用域：unique_ptr 触发 virtual ~Shape() 自动释放 4 个堆对象',
    ],
    steps: [
      {
        step: 1,
        activeLines: [1, 2, 3, 4, 5],
        title: '构造多态容器并向堆分配 4 个派生类对象',
        explanation:
          'Shape 含纯虚函数不可直接实例化，但可用 unique_ptr<Shape> 指向各派生类堆对象（需 #include <memory>，原码遗漏）。Square(10.0) 经 explicit 构造委托给 Rectangle(10.0, 10.0)。',
        stack: [
          { label: 'shapes[0]', value: 'unique_ptr → 0xA0', tone: 'accent', pointsTo: '0xA0' },
          { label: 'shapes[1]', value: 'unique_ptr → 0xB0', tone: 'accent', pointsTo: '0xB0' },
          { label: 'shapes[2]', value: 'unique_ptr → 0xC0', tone: 'accent', pointsTo: '0xC0' },
          { label: 'shapes[3]', value: 'unique_ptr → 0xD0', tone: 'accent', pointsTo: '0xD0' },
        ],
        heap: [
          { label: 'Rectangle(5, 10)', value: 'vptr → Rectangle', address: '0xA0', tone: 'normal' },
          { label: 'Rectangle(20, 4)', value: 'vptr → Rectangle', address: '0xB0', tone: 'normal' },
          { label: 'Triangle(6, 8, 10)', value: 'vptr → Triangle', address: '0xC0', tone: 'normal' },
          { label: 'Square(10)', value: 'vptr → Square(继承Rect)', address: '0xD0', tone: 'normal' },
        ],
        watch: [{ name: 'shapes.size()', value: '4', changed: true }],
        badge: '原码缺 <memory>',
        badgeTone: 'warn',
      },
      {
        step: 2,
        activeLines: [6, 7, 8],
        title: '第 1 轮分派：shapes[0] → Rectangle(5.0, 10.0)',
        explanation:
          '通过基类指针 shape->area() / perimeter() 查询 0xA0 的虚表，分派至 Rectangle::area() = 5×10 = 50 与 Rectangle::perimeter() = 2×(5+10) = 30。',
        output: 'Area: 50 Perimeter: 30',
        stack: [
          { label: 'shape (引用)', value: 'shapes[0] → 0xA0', tone: 'accent', pointsTo: '0xA0' },
        ],
        heap: [
          { label: 'Rectangle(5, 10)', value: 'A=50, P=30', address: '0xA0', tone: 'accent' },
          { label: 'Rectangle(20, 4)', value: '待访问', address: '0xB0', tone: 'muted' },
          { label: 'Triangle(6, 8, 10)', value: '待访问', address: '0xC0', tone: 'muted' },
          { label: 'Square(10)', value: '待访问', address: '0xD0', tone: 'muted' },
        ],
        watch: [
          { name: '动态类型', value: 'Rectangle', changed: true },
          { name: 'area()', value: '50', changed: true },
          { name: 'perimeter()', value: '30', changed: true },
        ],
        badge: 'vtable → Rectangle',
        badgeTone: 'normal',
      },
      {
        step: 3,
        activeLines: [6, 7, 8],
        title: '第 2 轮分派：shapes[1] → Rectangle(20.0, 4.0)',
        explanation:
          '查询 0xB0 虚表，调用 Rectangle::area() = 20×4 = 80 与 Rectangle::perimeter() = 2×(20+4) = 48。',
        output: 'Area: 50 Perimeter: 30\nArea: 80 Perimeter: 48',
        stack: [
          { label: 'shape (引用)', value: 'shapes[1] → 0xB0', tone: 'accent', pointsTo: '0xB0' },
        ],
        heap: [
          { label: 'Rectangle(5, 10)', value: '已完成', address: '0xA0', tone: 'normal' },
          { label: 'Rectangle(20, 4)', value: 'A=80, P=48', address: '0xB0', tone: 'accent' },
          { label: 'Triangle(6, 8, 10)', value: '待访问', address: '0xC0', tone: 'muted' },
          { label: 'Square(10)', value: '待访问', address: '0xD0', tone: 'muted' },
        ],
        watch: [
          { name: '动态类型', value: 'Rectangle' },
          { name: 'area()', value: '80', changed: true },
          { name: 'perimeter()', value: '48', changed: true },
        ],
        badge: 'vtable → Rectangle',
        badgeTone: 'normal',
      },
      {
        step: 4,
        activeLines: [6, 7, 8],
        title: '第 3 轮分派：shapes[2] → Triangle(6.0, 8.0, 10.0)',
        explanation:
          '查询 0xC0 虚表转入 Triangle：周长 P = 6+8+10 = 24，半周长 s = 12，海伦公式 Area = sqrt(12×6×4×2) = sqrt(576) = 24。',
        output: 'Area: 50 Perimeter: 30\nArea: 80 Perimeter: 48\nArea: 24 Perimeter: 24',
        stack: [
          { label: 'shape (引用)', value: 'shapes[2] → 0xC0', tone: 'accent', pointsTo: '0xC0' },
        ],
        heap: [
          { label: 'Rectangle(5, 10)', value: '已完成', address: '0xA0', tone: 'normal' },
          { label: 'Rectangle(20, 4)', value: '已完成', address: '0xB0', tone: 'normal' },
          { label: 'Triangle(6, 8, 10)', value: 'A=24, P=24', address: '0xC0', tone: 'accent' },
          { label: 'Square(10)', value: '待访问', address: '0xD0', tone: 'muted' },
        ],
        watch: [
          { name: '动态类型', value: 'Triangle', changed: true },
          { name: 's (半周长)', value: '12', changed: true },
          { name: 'area()', value: '24', changed: true },
          { name: 'perimeter()', value: '24', changed: true },
        ],
        badge: 'vtable → Triangle (海伦公式)',
        badgeTone: 'normal',
      },
      {
        step: 5,
        activeLines: [6, 7, 8],
        title: '第 4 轮分派：shapes[3] → Square(10.0)',
        explanation:
          'Square 继承自 Rectangle（w=10, h=10），虚表复用 Rectangle 的实现：Area = 10×10 = 100，Perimeter = 40。注意 dipslayInfo() 非虚函数，无法在此循环内通过 shape->dipslayInfo() 调用。',
        output:
          'Area: 50 Perimeter: 30\nArea: 80 Perimeter: 48\nArea: 24 Perimeter: 24\nArea: 100 Perimeter: 40',
        stack: [
          { label: 'shape (引用)', value: 'shapes[3] → 0xD0', tone: 'accent', pointsTo: '0xD0' },
        ],
        heap: [
          { label: 'Rectangle(5, 10)', value: '已完成', address: '0xA0', tone: 'normal' },
          { label: 'Rectangle(20, 4)', value: '已完成', address: '0xB0', tone: 'normal' },
          { label: 'Triangle(6, 8, 10)', value: '已完成', address: '0xC0', tone: 'normal' },
          { label: 'Square(10)', value: 'A=100, P=40', address: '0xD0', tone: 'accent' },
        ],
        watch: [
          { name: '动态类型', value: 'Square (→ Rectangle)', changed: true },
          { name: 'area()', value: '100', changed: true },
          { name: 'perimeter()', value: '40', changed: true },
        ],
        badge: 'vtable → Square (复用 Rect)',
        badgeTone: 'success',
      },
      {
        step: 6,
        activeLines: [9, 10],
        title: '离开作用域：unique_ptr + 虚析构安全释放全部堆对象',
        explanation:
          'vector 析构依次触发 4 个 unique_ptr<Shape> 析构；因为 Shape 声明了 virtual ~Shape() = default;，C++ 按动态类型完整析构各派生对象并归还堆内存，零泄漏、无 UB。',
        output:
          'Area: 50 Perimeter: 30\nArea: 80 Perimeter: 48\nArea: 24 Perimeter: 24\nArea: 100 Perimeter: 40',
        stack: [
          { label: 'shapes', value: '已析构 (RAII)', tone: 'success' },
        ],
        heap: [
          { label: '0xA0..0xD0', value: '4 个派生对象全部已释放', tone: 'freed' },
        ],
        watch: [{ name: 'heap 存活对象', value: '0', changed: true }],
        badge: 'virtual ~Shape() · 零泄漏',
        badgeTone: 'success',
      },
    ],
  },
];
