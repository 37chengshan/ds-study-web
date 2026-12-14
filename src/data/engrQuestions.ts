import type { StudyQuestion } from '../types/quiz';

/**
 * ENGR3200 课程专属题库（70 题，ID 1001..1070）
 * - 1001..1022: L1–L4 C++ 基础（22 题）
 * - 1023..1052: L5–L8 + Pointers 进阶与面向对象（30 题）
 * - 1053..1070: Python 速成对比 + 课程真实源码精读（18 题）
 */
export const ENGR_QUESTIONS: StudyQuestion[] = [
  // =========================================================================
  // L1 C++ 入门 (1001..1004)
  // =========================================================================
  {
    id: 1001,
    course: 'engr3200',
    chapter: 'L1 C++ 入门',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L1 Slides 16, 53',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '在 C++ 将源码变为可执行程序的过程中，哪个工具负责把你编写的目标代码（.o / .obj）与预编译好的库例程（如输入输出例程）合并为 CPU 可直接运行的机器语言程序（.exe）？',
    ],
    choiceOptions: [
      { key: 'A', text: 'Editor（编辑器）' },
      { key: 'B', text: 'Preprocessor（预处理器）' },
      { key: 'C', text: 'Compiler（编译器）' },
      { key: 'D', text: 'Linker（链接器）' },
    ],
    correctChoiceKey: 'D',
    answerText: 'D. Linker（链接器）',
    tipKind: '易错警示',
    tipText: '别把“翻译成目标代码”的 Compiler 和“合并预编译库生成 .exe”的 Linker 混为一谈。',
    topics: ['pitfall'],
    deepExplanation:
      '构建流水线分三步：① Preprocessor（预处理器）处理 #include 等指令合并头文件；② Compiler（编译器）将 .cpp 源码翻译为目标代码（.o/.obj）；③ Linker（链接器）将你的目标代码与预编译库的目标代码合并，生成最终可执行文件（.exe）。对应 L1 Slide 16（Display 1.5）与 Slide 53。',
  },
  {
    id: 1002,
    course: 'engr3200',
    chapter: 'L1 C++ 入门',
    rawType: '判断',
    score: 1,
    scoreLabel: '1 分',
    sourceTag: 'L1 Slides 47–48',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '判断题：若 C++ 程序成功通过编译并正常运行完毕，但输出的计算结果与预期不符，这类错误属于 Run-time error（运行时错误）。',
    ],
    correctChoiceKey: '错',
    answerText: '错（属于 Logic error 逻辑错误）',
    tipKind: '易错警示',
    tipText: '“跑出了错误结果”是 Logic error，不是 Run-time error。',
    topics: ['pitfall'],
    deepExplanation:
      '三类错误边界：① Syntax error（语法错误）：违反语法规则，编译期由 Compiler 发现；② Run-time error（运行时错误）：运行期间触发非法条件被计算机检测到（如除零）；③ Logic error（逻辑错误）：算法本身有误，能正常编译运行但输出错误结果，计算机无法识别，最难诊断。对应 L1 Slides 47–48。',
  },
  {
    id: 1003,
    course: 'engr3200',
    chapter: 'L1 C++ 入门',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L1 Slides 37–38',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['根据 C++ 标识符（identifier）命名规则，以下哪一个是合法的变量名？'],
    choiceOptions: [
      { key: 'A', text: '12_34' },
      { key: 'B', text: '**sum' },
      { key: 'C', text: 'total weight' },
      { key: 'D', text: '_totalWeight2' },
    ],
    correctChoiceKey: 'D',
    answerText: 'D. _totalWeight2',
    tipKind: '易错警示',
    tipText: '标识符可以以下划线 _ 开头，但绝不能以数字开头、包含空格或特殊符号。',
    topics: ['code'],
    deepExplanation:
      'C++ 标识符首字符必须是字母或下划线 _，后续字符只能是字母、数字或 _，不能含空格/Tab，也不能与保留字（Keyword）重名。A 以数字开头，B 含非法符号 *，C 含空格，仅 D 合法。对应 L1 Slides 37–38。',
  },
  {
    id: 1004,
    course: 'engr3200',
    chapter: 'L1 C++ 入门',
    rawType: '代码补全',
    score: 3,
    scoreLabel: '3 分',
    sourceTag: 'L1 Slides 33, 36',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '下面程序使用高斯求和公式计算 1 到 100 之和。若故意省略 using namespace std;，请补全 (1) 与 (2) 两处：',
    ],
    codeBlock: `____(1)____
int main() {
    int sum;
    int n = 100, a = 1, b = 100;
    sum = n * (a + b) / 2;
    ____(2)____ << "Sum = " << sum << std::endl;
    return 0;
}`,
    blanks: [
      {
        index: 1,
        label: '(1) 引入输入输出头文件',
        accepted: ['#include <iostream>', '#include<iostream>'],
        strictAnswer: '#include <iostream>',
      },
      {
        index: 2,
        label: '(2) 带命名空间的输出流',
        accepted: ['std::cout'],
        strictAnswer: 'std::cout',
      },
    ],
    answerText: '(1) #include <iostream>；(2) std::cout',
    tipKind: '易错警示',
    tipText: '漏写 using namespace std; 时不能直接写裸 cout，必须加 std:: 前缀。',
    topics: ['code', 'io'],
    deepExplanation:
      '① 使用 cout/cin 必须包含预处理指令 #include <iostream>；② 未使用 using namespace std; 时，须用作用域解析运算符 :: 显式写为 std::cout；③ 公式 sum = 100 * (1 + 100) / 2 = 5050。顺带注意 L1 Slide 25 的循环示例把 1~100 误写成 i=0; i<100（实算 0..99 = 4950）。',
  },

  // =========================================================================
  // L2 基础语法与 IO (1005..1010)
  // =========================================================================
  {
    id: 1005,
    course: 'engr3200',
    chapter: 'L2 基础语法与 IO',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L2 Blocks 143, 149, 152',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['（代码追踪）执行以下代码后，q 和 r 的数值分别是多少？'],
    codeBlock: `int dividend = 5, divisor = 3;
double q = dividend / divisor;
int r = dividend % divisor;`,
    choiceOptions: [
      { key: 'A', text: 'q = 1.66667, r = 2' },
      { key: 'B', text: 'q = 1, r = 2' },
      { key: 'C', text: 'q = 1, r = 1' },
      { key: 'D', text: 'q = 2, r = 2' },
    ],
    correctChoiceKey: 'B',
    answerText: 'B. q = 1, r = 2',
    tipKind: '易错警示',
    tipText: '赋值给 double 变量不会改变右侧 int / int 已经截断的事实。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      '① 右侧 dividend 与 divisor 均为 int，5 / 3 执行整数除法，直接丢弃小数部分得到 int 值 1（不四舍五入）；② 再将 1 赋给 double q，存为 1.0（数值为 1）；③ 5 % 3 取整数余数得 2。对应 L2 Blocks 143, 149, 152。',
  },
  {
    id: 1006,
    course: 'engr3200',
    chapter: 'L2 基础语法与 IO',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L2 Block 71',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '要让 cout 输出 double 类型变量时始终采用定点表示法、始终显示小数点并固定保留 2 位小数，请补全以下三处：',
    ],
    codeBlock: `cout.setf(____(1)____);
cout.setf(____(2)____);
cout.____(3)____(2);`,
    blanks: [
      {
        index: 1,
        label: '(1) 定点表示法标志',
        accepted: ['ios::fixed', 'std::ios::fixed'],
        strictAnswer: 'ios::fixed',
      },
      {
        index: 2,
        label: '(2) 强制显示小数点标志',
        accepted: ['ios::showpoint', 'std::ios::showpoint'],
        strictAnswer: 'ios::showpoint',
      },
      {
        index: 3,
        label: '(3) 精度设置成员函数名',
        accepted: ['precision'],
        strictAnswer: 'precision',
      },
    ],
    answerText: '(1) ios::fixed；(2) ios::showpoint；(3) precision',
    tipKind: '易错警示',
    tipText: '只写 precision(2) 而漏掉 ios::fixed 时，控制的是有效数字位数而非小数位数。',
    topics: ['io', 'code'],
    deepExplanation:
      '逐条对应 L2 Block 71：setf(ios::fixed) 指定定点记法，setf(ios::showpoint) 强制显示小数点，precision(2) 指定小数点后固定保留 2 位。',
  },
  {
    id: 1007,
    course: 'engr3200',
    chapter: 'L2 基础语法与 IO',
    rawType: '判断',
    score: 1,
    scoreLabel: '1 分',
    sourceTag: 'L2 Block 119',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '判断题：执行 char symbol1, symbol2; cin >> symbol1 >> symbol2; 时，如果用户在键盘输入 J   D（中间有 3 个空格）并回车，那么 symbol2 中会存入空格字符 \' \'。',
    ],
    correctChoiceKey: '错',
    answerText: '错（symbol2 存入的是 \'D\'）',
    tipKind: '易错警示',
    tipText: '误以为 cin >> charVar 会读取分隔用的空格或回车。',
    topics: ['io', 'pitfall'],
    deepExplanation:
      'cin 的提取运算符 >> 在读取 char 时同样会跳过前导空白符（空格、Tab、换行），寻找下一个非空白字符。因此无论输入 J   D 还是 JD，结果都是 symbol1 == \'J\' 且 symbol2 == \'D\'。若要读入空白字符需使用 cin.get(ch)。对应 L2 Block 119。',
  },
  {
    id: 1008,
    course: 'engr3200',
    chapter: 'L2 基础语法与 IO',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L2 Blocks 112, 115, 123, 127',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['关于 C++ 数据类型、常量与类型兼容，以下说法错误的是？'],
    choiceOptions: [
      { key: 'A', text: '\'a\' 是 char 类型常量，"a" 是含一个字符的字符串常量' },
      { key: 'B', text: '声明和使用 string 变量前需在程序顶部写 #include <string>' },
      { key: 'C', text: '若编译器允许 int intVariable = 2.99;，其值通常被截断为 2' },
      { key: 'D', text: 'auto x = 2.4 * 10; 中 x 会被推导为 int 类型' },
    ],
    correctChoiceKey: 'D',
    answerText: 'D（x 会被推导为 double 类型）',
    tipKind: '易错警示',
    tipText: 'double * int 结果是 double，auto 推导遵循表达式结果类型而非结果是否恰为整数值。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      'A 正确（单引号 char vs 双引号 string）；B 正确（使用 std::string 须包含 <string>）；C 正确（double 赋给 int 截断小数）；D 错误：2.4 是 double，2.4 * 10 的表达式结果为 double（24.0），故 auto 将 x 推导为 double。对应 L2 Blocks 112, 115, 123, 127。',
  },
  {
    id: 1009,
    course: 'engr3200',
    chapter: 'L2 基础语法与 IO',
    rawType: '判断',
    score: 1,
    scoreLabel: '1 分',
    sourceTag: 'L2 Block 254',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '判断题：使用 const int WINDOW_COUNT = 10; 声明命名常量后，程序在后续语句中仍可以通过 WINDOW_COUNT = 20; 重新给它赋值。',
    ],
    correctChoiceKey: '错',
    answerText: '错（const 常量不可在运行期重新赋值）',
    tipKind: '易错警示',
    tipText: '不要把 const 命名常量当成普通的全大写变量对待。',
    topics: ['code'],
    deepExplanation:
      'const 修饰的命名常量一旦初始化后在程序运行期间不可修改；尝试重新赋值会触发编译错误。需要改动值时只能在声明处修改初值并重新编译。对应 L2 Block 254。',
  },
  {
    id: 1010,
    course: 'engr3200',
    chapter: 'L2 基础语法与 IO',
    rawType: '代码补全',
    score: 3,
    scoreLabel: '3 分',
    sourceTag: 'L2 Blocks 63, 160',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '按要求补全两处：① 用复合赋值运算符简写 remainder = remainder % (cnt1 + cnt2);；② 填入双引号内部的转义序列，使 cout 输出 "Hi"（带双引号）+ 制表符 + 单个反斜杠 \\ + 换行：',
    ],
    codeBlock: `remainder ____(1)____ (cnt1 + cnt2);
cout << "____(2)____";`,
    blanks: [
      {
        index: 1,
        label: '(1) 取模复合赋值运算符',
        accepted: ['%='],
        strictAnswer: '%=',
      },
      {
        index: 2,
        label: '(2) 转义字符串内容（不含外层引号）',
        accepted: ['\\"Hi\\"\\t\\\\\\n', '"\\"Hi\\"\\t\\\\\\n"'],
        strictAnswer: '\\"Hi\\"\\t\\\\\\n',
      },
    ],
    answerText: '(1) %=；(2) \\"Hi\\"\\t\\\\\\n',
    tipKind: '易错警示',
    tipText: '输出字面量反斜杠必须双写 \\\\，输出双引号必须转义 \\"。',
    topics: ['code', 'io'],
    deepExplanation:
      '① 取模复合赋值运算符为 %=；② 逐个拼接转义符：双引号 \\" + Hi + 双引号 \\" + 制表符 \\t + 单反斜杠 \\\\ + 换行 \\n，得到 \\"Hi\\"\\t\\\\\\n。对应 L2 Blocks 63, 160。',
  },

  // =========================================================================
  // L3 分支结构 (1011..1016)
  // =========================================================================
  {
    id: 1011,
    course: 'engr3200',
    chapter: 'L3 分支结构',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L3 Slides 10, 13, 22',
    isNew: false,
    isDoubt: true,
    isOfficial: true,
    stemParagraphs: [
      '在 C++ 中要正确判断数学不等式 2 < x < 5（即 x 严格大于 2 且严格小于 5），应该写哪一个条件？',
    ],
    choiceOptions: [
      { key: 'A', text: 'if (2 < x < 5)' },
      { key: 'B', text: 'if ((2 < x) && (x < 5))' },
      { key: 'C', text: 'if ((2 < x) || (x < 5))' },
      { key: 'D', text: 'if (2 < x && < 5)' },
    ],
    correctChoiceKey: 'B',
    answerText: 'B. if ((2 < x) && (x < 5))',
    tipKind: '讲义纠偏',
    tipText: '直接抄写连不等式 2 < x < 5 会编译通过但结果恒为 true。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      'C++ 不支持链式不等式：2 < x < 5 按左结合先算 (2 < x)，得到 bool 值转整型 0 或 1，两者都小于 5，因此结果永远为 true。必须拆分为 (2 < x) && (x < 5)。对应 L3 Slides 10, 13, 22。',
    strictExamNote: '高危坑 + 讲义笔误：L3 Slide 22 原题题干先给 2 < x < 5、后半句误印成 between 2 and 3；考试切忌直接写连不等式。',
  },
  {
    id: 1012,
    course: 'engr3200',
    chapter: 'L3 分支结构',
    rawType: '判断',
    score: 1,
    scoreLabel: '1 分',
    sourceTag: 'L3 Slide 14',
    isNew: false,
    isDoubt: true,
    isOfficial: true,
    stemParagraphs: [
      '判断题：在 C++ 中写出 if (x = 3) 一定会触发编译错误，因为编译器不允许把赋值运算符 = 放在 if 条件括号内。',
    ],
    correctChoiceKey: '错',
    answerText: '错（会编译通过，把 3 赋给 x 且条件恒为真）',
    tipKind: '易错警示',
    tipText: '编译期不报错的高危逻辑 Bug——相等比较必须用 ==，误写成 = 会静默篡改变量。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      'C++ 编译器允许 if (x = 3)：它先将 3 写入变量 x，整个赋值表达式返回被赋予的值 3，而在布尔上下文中任何非零整数都视为 true，导致分支恒成立。对应 L3 Slide 14（亦见 L4 Slide 28 讲义原文 Bug while ((ans = \'Y\') || (ans = \'y\'))）。',
    strictExamNote: '考试高频陷阱：if (x = 3) 不会报错，而是赋值 3 且恒真；同理 L4 Slide 28 讲义中 while ((ans = \'Y\') || (ans = \'y\')) 也是误把 == 写成 = 的真实死循环 Bug。',
  },
  {
    id: 1013,
    course: 'engr3200',
    chapter: 'L3 分支结构',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L3 Slides 21–22',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '已知 int count = 0, limit = 10;。比较以下两个布尔表达式的执行结果，下列说法正确的是？',
    ],
    codeBlock: `// ①
(limit < 15) || ((limit / count) > 7)

// ②
((limit / count) > 7) || (limit < 15)`,
    choiceOptions: [
      { key: 'A', text: '① 和 ② 都安全返回 true' },
      { key: 'B', text: '① 因短路求值安全返回 true；② 先执行除零触发运行时错误' },
      { key: 'C', text: '① 触发除零错误；② 安全返回 true' },
      { key: 'D', text: '① 和 ② 都返回 false' },
    ],
    correctChoiceKey: 'B',
    answerText: 'B. ① 因短路求值安全返回 true；② 先执行除零触发运行时错误',
    tipKind: '易错警示',
    tipText: '|| 与 && 的安全保护条件必须写在左侧，写在右侧就失去了短路保护作用。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      'C++ 采用从左到右的短路求值（Short-circuit evaluation）：|| 左侧为 true 时直接确定整体为 true，不再计算右侧。① 中 10 < 15 为 true，跳过 limit / count；② 左侧先计算 10 / 0，直接触发除零运行时错误。对应 L3 Slides 21–22。',
  },
  {
    id: 1014,
    course: 'engr3200',
    chapter: 'L3 分支结构',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L3 Slides 18, 23',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '（代码追踪）已知 int time = 36, limit = 60;。表达式 (! time > limit) 按 C++ 默认运算符优先级实际等价于 ____(1)____，其最终求值结果是 ____(2)____（填 true 或 false）。',
    ],
    blanks: [
      {
        index: 1,
        label: '(1) 实际等价表达式',
        accepted: ['(!time) > limit', '(! time) > limit', '(!time)>limit'],
        strictAnswer: '(!time) > limit',
      },
      {
        index: 2,
        label: '(2) 最终求值结果',
        accepted: ['false', '0'],
        strictAnswer: 'false',
        options: ['true', 'false'],
      },
    ],
    answerText: '(1) (!time) > limit；(2) false',
    tipKind: '易错警示',
    tipText: '一元运算符 ! 优先级高于关系运算符 >，漏加括号会把 !(a > b) 变成 (!a) > b。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      '① 优先级顺序：! 高于 >；② time = 36 为非零即 true，!time 得 false（参与与整型比较时转为 0）；③ 比较 0 > 60 得 false。若要表达“未超过上限”，须加括号写 !(time > limit)。对应 L3 Slides 18, 23。',
  },
  {
    id: 1015,
    course: 'engr3200',
    chapter: 'L3 分支结构',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L3 Slides 29, 31',
    isNew: false,
    isDoubt: true,
    isOfficial: true,
    stemParagraphs: [
      '（代码追踪）执行以下不带花括号的代码且 fuelGaugeReading = 0.5 时，屏幕输出是什么？',
    ],
    codeBlock: `if (fuelGaugeReading < 0.75)
    if (fuelGaugeReading < 0.25)
        cout << "Fuel very low.";
else
    cout << "Fuel over 3/4.";`,
    choiceOptions: [
      { key: 'A', text: '无任何输出' },
      { key: 'B', text: 'Fuel very low.' },
      { key: 'C', text: 'Fuel over 3/4.' },
      { key: 'D', text: '编译错误' },
    ],
    correctChoiceKey: 'C',
    answerText: 'C. Fuel over 3/4.',
    tipKind: '易错警示',
    tipText: '悬空 else（dangling else）永远只看就近配对规则，编译器完全忽略缩进。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      '① 编译器把 else 与最近的前一个未配对 if（即内层 if (fuelGaugeReading < 0.25)）配对；② 0.5 < 0.75 为真，进入内层 if；③ 0.5 < 0.25 为假，转入内层 else，错误打印 "Fuel over 3/4."。必须用花括号 {} 包住内层 if 才能让 else 与外层配对。对应 L3 Slides 29, 31。',
    strictExamNote: '经典高危坑（悬空 else）：C++ 缩进不影响语法归属，没写 {} 时 else 必定绑定最近的内层 if。',
  },
  {
    id: 1016,
    course: 'engr3200',
    chapter: 'L3 分支结构',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L3 Slide 44',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['（代码追踪）请按执行顺序写出以下 C++ 代码片段输出的 4 个数字（用单个空格分隔）：'],
    codeBlock: `int x = 1;
cout << x << endl;
{
    cout << x << endl;
    int x = 2;
    cout << x << endl;
}
cout << x << endl;`,
    blanks: [
      {
        index: 1,
        label: '依次输出的 4 个数字（空格分隔）',
        accepted: ['1 1 2 1', '1, 1, 2, 1', '1,1,2,1', '1121'],
        strictAnswer: '1 1 2 1',
      },
    ],
    answerText: '1 1 2 1',
    tipKind: '易错警示',
    tipText: '容易把第 2 个 cout 错看成内层 2，或把第 4 个 cout 错以为外层 x 被改成了 2。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      '① 第 1 个 cout 打印外层 x → 1；② 进入 {} 块时内层 int x = 2; 尚未声明，第 2 个 cout 仍访问外层 x → 1；③ int x = 2; 声明内层局部变量遮蔽外层 x，第 3 个 cout 打印内层 x → 2；④ 离开 } 后内层 x 销毁，第 4 个 cout 恢复访问外层 x → 1。对应 L3 Slide 44。',
  },

  // =========================================================================
  // L4 循环与校验 (1017..1022)
  // =========================================================================
  {
    id: 1017,
    course: 'engr3200',
    chapter: 'L4 循环与校验',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L4 Slide 7',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['（代码追踪）下列 for 循环完全结束后，n 的值为 ____(1)____，循环体共执行了 ____(2)____ 次：'],
    codeBlock: `int n;
for (n = 1; n <= 8; n += 3) {
    // loop body
}`,
    blanks: [
      {
        index: 1,
        label: '(1) 结束后 n 的值',
        accepted: ['10'],
        strictAnswer: '10',
      },
      {
        index: 2,
        label: '(2) 循环体执行次数',
        accepted: ['3', '3次'],
        strictAnswer: '3',
      },
    ],
    answerText: '(1) 10；(2) 3',
    tipKind: '易错警示',
    tipText: '退出循环时 n 是首次令条件为假的值 10，而不是最后一次进入循环体时的 7。',
    topics: ['code'],
    deepExplanation:
      '逐轮追踪：① n=1（1<=8 真）第 1 次执行 → n 变为 4；② n=4（4<=8 真）第 2 次执行 → n 变为 7；③ n=7（7<=8 真）第 3 次执行 → n 变为 10；④ n=10（10<=8 假）退出循环。最终 n = 10，执行 3 次。对应 L4 Slide 7。',
  },
  {
    id: 1018,
    course: 'engr3200',
    chapter: 'L4 循环与校验',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L4 Slide 8',
    isNew: false,
    isDoubt: true,
    isOfficial: true,
    stemParagraphs: ['（代码追踪）执行以下代码片段会输出什么？'],
    codeBlock: `for (int count = 1; count <= 10; count++);
    cout << "Hello\\n";`,
    choiceOptions: [
      { key: 'A', text: '输出 10 行 Hello' },
      { key: 'B', text: '输出 11 行 Hello' },
      { key: 'C', text: '输出 1 行 Hello' },
      { key: 'D', text: '编译报错' },
    ],
    correctChoiceKey: 'C',
    answerText: 'C. 输出 1 行 Hello',
    tipKind: '易错警示',
    tipText: 'for 头后面绝不能顺手加分号 ;，缩进骗不了编译器。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      'for (...) 括号后紧跟的分号 ; 构成一条空语句，成为整个 for 循环的唯一循环体。循环空转 10 次后结束，下一行缩进的 cout << "Hello\\n"; 在循环之外，因此只执行 1 次。对应 L4 Slide 8。',
    strictExamNote: '高危陷阱（for 后多余分号）：for (...); 语法合法且不报错，但循环体变为空语句，后续语句仅执行 1 次。',
  },
  {
    id: 1019,
    course: 'engr3200',
    chapter: 'L4 循环与校验',
    rawType: '判断',
    score: 1,
    scoreLabel: '1 分',
    sourceTag: 'L4 Slides 13, 15',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '判断题：do-while 循环无论初始条件是真是假，循环体都至少执行一次，且末尾 while (boolean_expression) 后面必须有分号 ;。',
    ],
    correctChoiceKey: '对',
    answerText: '对',
    tipKind: '考点提示',
    tipText: '与普通 while 相反，do-while 条件末尾必须带分号 ;。',
    topics: ['code'],
    deepExplanation:
      'do { statements } while (boolean_expression); 先执行循环体再检查条件，因此无论条件真假都至少执行 1 次（常用于输入校验），且末尾分号不可或缺。对应 L4 Slides 13, 15。',
  },
  {
    id: 1020,
    course: 'engr3200',
    chapter: 'L4 循环与校验',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L4 Slide 16',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['（代码追踪）分别写出以下两段独立代码的输出（各自两数以单个空格分隔）：'],
    codeBlock: `// 代码 A
int number = 2;
int valueProduced = 2 * (number++);
cout << number << " " << valueProduced << endl;

// 代码 B
int number = 2;
int valueProduced = 2 * (++number);
cout << number << " " << valueProduced << endl;`,
    blanks: [
      {
        index: 1,
        label: '(1) 代码 A 输出',
        accepted: ['3 4', '3, 4', '3,4'],
        strictAnswer: '3 4',
      },
      {
        index: 2,
        label: '(2) 代码 B 输出',
        accepted: ['3 6', '3, 6', '3,6'],
        strictAnswer: '3 6',
      },
    ],
    answerText: '代码 A: 3 4；代码 B: 3 6',
    tipKind: '易错警示',
    tipText: '读 cout 时看清先打印 number 还是先打印 valueProduced（Slide 17 的 -- 例题就把两者顺序反过来了）。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      '代码 A 使用后置 number++：先取旧值 2 算出 valueProduced = 2 * 2 = 4，再将 number 自增为 3，输出 3 4。代码 B 使用前置 ++number：先将 number 自增为 3，再用新值 3 算出 valueProduced = 2 * 3 = 6，输出 3 6。对应 L4 Slide 16。',
  },
  {
    id: 1021,
    course: 'engr3200',
    chapter: 'L4 循环与校验',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L4 Slides 21, 23',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['在嵌套循环中，如果内层循环体里执行了 break; 语句，程序会如何跳转？'],
    choiceOptions: [
      { key: 'A', text: '同时退出内层和外层所有循环' },
      { key: 'B', text: '只退出当前所在的这一层（内层）循环，回到外层循环继续执行' },
      { key: 'C', text: '跳过内层本次剩余代码，直接开始内层下一次迭代' },
      { key: 'D', text: '立即结束 main 函数' },
    ],
    correctChoiceKey: 'B',
    answerText: 'B. 只退出当前所在的这一层（内层）循环，回到外层循环继续执行',
    tipKind: '易错警示',
    tipText: 'break 只能跳出最内层所在循环，不会跳出外层循环；跳过本次剩余语句进入下一次迭代的是 continue。',
    topics: ['code'],
    deepExplanation:
      'break 仅终止直接包含它的那一层循环（或 switch）；选项 C 描述的是 continue 的行为。对应 L4 Slides 21, 23。',
  },
  {
    id: 1022,
    course: 'engr3200',
    chapter: 'L4 循环与校验',
    rawType: '代码补全',
    score: 3,
    scoreLabel: '3 分',
    sourceTag: 'L4 Slides 32–35',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '下面代码原本试图计算 2 到 5 的乘积（期望结束后 product == 120），但讲义初稿犯了“提前自增”与“少乘 5”的 off-by-one 错误。请按最终修正版补全 (1)–(3)：',
    ],
    codeBlock: `int next = 2, product = 1;
while (____(1)____) {
    ____(2)____
    ____(3)____
}`,
    blanks: [
      {
        index: 1,
        label: '(1) 循环条件',
        accepted: ['next <= 5', 'next<=5'],
        strictAnswer: 'next <= 5',
      },
      {
        index: 2,
        label: '(2) 累乘更新语句',
        accepted: ['product = product * next;', 'product *= next;', 'product = next * product;'],
        strictAnswer: 'product = product * next;',
      },
      {
        index: 3,
        label: '(3) 循环变量递增',
        accepted: ['next++;', '++next;', 'next = next + 1;', 'next += 1;'],
        strictAnswer: 'next++;',
      },
    ],
    answerText: '(1) next <= 5；(2) product = product * next;；(3) next++;',
    tipKind: '易错警示',
    tipText: '累加初值用 0、累乘初值用 1，且必须先乘当前 next 再自增，条件用 <= 含右端点 5。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      '逐轮验证：next=2 → product=2, next=3；next=3 → product=6, next=4；next=4 → product=24, next=5；next=5（5<=5 真）→ product=120, next=6；next=6 退出。把 next++ 放前面会漏乘 2，把条件写成 < 5 会漏乘 5。对应 L4 Slides 32–35。',
  },

  // =========================================================================
  // L5 函数与参数传递 (1023..1027)
  // =========================================================================
  {
    id: 1023,
    course: 'engr3200',
    chapter: 'L5 函数与参数传递',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L5 Part 1 Slide 21',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['给定函数声明与调用如下，会发生什么？'],
    codeBlock: `char grade(int received_par, int minScore_par);
int received = 95, minScore = 60;
cout << grade(minScore, received);`,
    choiceOptions: [
      { key: 'A', text: '编译报错，实参与形参变量名不一致' },
      { key: 'B', text: '编译报错，两个实参逻辑顺序颠倒' },
      { key: 'C', text: '编译通过，但因实参逻辑顺序颠倒会产生错误结果，编译器不会捕获' },
      { key: 'D', text: '编译器自动按变量名匹配并交换两个实参' },
    ],
    correctChoiceKey: 'C',
    answerText: 'C. 编译通过，但因实参逻辑顺序颠倒会产生错误结果，编译器不会捕获',
    tipKind: '易错警示',
    tipText: '编译器只检查实参个数、类型和位置顺序，不检查变量名或业务含义顺序。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      'C++ 按位置绑定实参与形参。此处两形参皆为 int、两实参皆为 int，签名完全匹配故编译通过；但 minScore(60) 绑定到 received_par、received(95) 绑定到 minScore_par，导致逻辑错误。对应 L5 Part 1 Slide 21。',
  },
  {
    id: 1024,
    course: 'engr3200',
    chapter: 'L5 函数与参数传递',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L5 Part 2 Slide 26',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['下列代码的输出结果是：'],
    codeBlock: `void goodStuff(int& par1, int par2, double& par3) {
    par1 = par1 + par2;
    par2 = 999;
    par3 = par1 / 4.0;
}
int main() {
    int a = 4, b = 6;
    double c = 0.0;
    goodStuff(a, b, c);
    cout << a << " " << b << " " << c;
}`,
    choiceOptions: [
      { key: 'A', text: '10 999 2.5' },
      { key: 'B', text: '4 6 0' },
      { key: 'C', text: '10 6 2.5' },
      { key: 'D', text: '10 6 2' },
    ],
    correctChoiceKey: 'C',
    answerText: 'C. 10 6 2.5',
    tipKind: '考点提示',
    tipText: '引用参数（&）直接改动实参，值参数只改局部副本；除以 4.0 执行浮点除法。',
    topics: ['code'],
    deepExplanation:
      '① par1 是 a 的引用（4），par2 是 b 的值副本（6），par3 是 c 的引用（0.0）；② par1 = 4 + 6 = 10 同步修改 a 为 10；③ par2 = 999 只改副本，b 仍为 6；④ par3 = 10 / 4.0 = 2.5 同步修改 c 为 2.5；⑤ 输出 10 6 2.5。对应 L5 Part 2 Slide 26。',
  },
  {
    id: 1025,
    course: 'engr3200',
    chapter: 'L5 函数与参数传递',
    rawType: '判断',
    score: 1,
    scoreLabel: '1 分',
    sourceTag: 'L5 Part 2 Slides 10–13',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '判断题：返回类型为 void 的函数 showResults(double f, double c) 可以在 main() 中写成 cout << showResults(32.5, 0.3);，并且其函数体内绝对不能出现 return 语句。',
    ],
    correctChoiceKey: '错',
    answerText: '错（两处说法均错误）',
    tipKind: '易错警示',
    tipText: 'void 函数不能放进 cout << 表达式里，但允许写空 return; 提前退出。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      '两处均错：① void 函数不返回值，调用必须是独立语句 showResults(32.5, 0.3);，不能嵌入 cout << ...；② void 函数体内可以写不带表达式的 return;，常用于在条件分支中提前终止函数（例如防除零）。对应 L5 Part 2 Slides 10–13。',
  },
  {
    id: 1026,
    course: 'engr3200',
    chapter: 'L5 函数与参数传递',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L5 Part 1 Slide 9',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['执行语句 double d = 11 / 2; cout << d; 后，屏幕输出结果是 ____。'],
    blanks: [
      {
        index: 1,
        label: '屏幕输出结果',
        accepted: ['5', '5.0'],
        strictAnswer: '5',
      },
    ],
    answerText: '5',
    tipKind: '易错警示',
    tipText: '左侧变量类型是 double 并不能阻止右侧两个 int 先做整数除法。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      '① 右侧 11 和 2 都是 int，先做整数除法得 5（截断 0.5）；② 再把 5 赋给 double d（存为 5.0）；③ cout 默认格式输出 5。对应 L5 Part 1 Slide 9。',
  },
  {
    id: 1027,
    course: 'engr3200',
    chapter: 'L5 函数与参数传递',
    rawType: '代码补全',
    score: 3,
    scoreLabel: '3 分',
    sourceTag: 'L5 Part 2 Slides 20, 22',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['根据注释补全下面函数的形参列表（前 3 个为输入值参数，后 2 个为输出引用参数）：'],
    codeBlock: `// 计算三个 double 的和与积，通过引用参数返回给调用者
void calc(____);`,
    blanks: [
      {
        index: 1,
        label: '形参列表',
        accepted: [
          'double firstnum, double secnum, double thirdnum, double& sum, double& product',
          'double a, double b, double c, double& sum, double& product',
          'double, double, double, double&, double&',
          'double firstnum, double secnum, double thirdnum, double &sum, double &product',
          'double a, double b, double c, double &sum, double &product',
        ],
        strictAnswer: 'double firstnum, double secnum, double thirdnum, double& sum, double& product',
      },
    ],
    answerText: 'double firstnum, double secnum, double thirdnum, double& sum, double& product',
    tipKind: '易错警示',
    tipText: '声明与定义中任一处漏写 &，都会破坏引用传出语义或引发函数签名不匹配。',
    topics: ['code'],
    deepExplanation:
      '按值传递的 3 个输入参数声明为 double；需要一次返回多个结果（sum 与 product）时使用引用参数 double&，且 & 必须同时出现在原型声明和函数定义中。对应 L5 Part 2 Slides 20, 22。',
  },

  // =========================================================================
  // L6 文件 IO 流 (1028..1032)
  // =========================================================================
  {
    id: 1028,
    course: 'engr3200',
    chapter: 'L6 文件 IO 流',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L6 Slides 22, 34',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['假设当前目录已存在文件 data1.txt，其内容为 Hello。执行下列语句后，data1.txt 的内容是：'],
    codeBlock: `ofstream fout;
fout.open("data1.txt");
fout << "World";
fout.close();`,
    choiceOptions: [
      { key: 'A', text: 'HelloWorld' },
      { key: 'B', text: 'World' },
      { key: 'C', text: 'Hello\\nWorld' },
      { key: 'D', text: '打开失败，fout.fail() 返回 true' },
    ],
    correctChoiceKey: 'B',
    answerText: 'B. World',
    tipKind: '易错警示',
    tipText: 'ofstream 默认是覆盖写（清空原文件），想保留旧内容须加 ios::app。',
    topics: ['io', 'pitfall'],
    deepExplanation:
      '默认模式下使用 ofstream 打开已存在的文件会静默清空原有内容，随后写入 "World"。若要追加保留 "Hello"，须调用 fout.open("data1.txt", ios::app);。对应 L6 Slides 22, 34。',
  },
  {
    id: 1029,
    course: 'engr3200',
    chapter: 'L6 文件 IO 流',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L6 Slides 16, 31–32',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['用 ifstream myDataFile; 打开 "data.txt" 后，下列哪段代码符合讲义规范、能在打开失败时打印提示并退出程序？'],
    choiceOptions: [
      { key: 'A', text: 'if (myDataFile.open("data.txt") == false) return;' },
      { key: 'B', text: 'if (myDataFile.fail()) { cout << "Input file opening failed.\\n"; exit(1); }' },
      { key: 'C', text: '无需检查，因为 open() 失败会自动报错并终止程序' },
      { key: 'D', text: 'if (myDataFile.good()) { exit(1); }' },
    ],
    correctChoiceKey: 'B',
    answerText: 'B. if (myDataFile.fail()) { cout << "Input file opening failed.\\n"; exit(1); }',
    tipKind: '易错警示',
    tipText: 'open() 失败默认静默继续执行，必须紧跟 fail() 检查并配合 <cstdlib> 的 exit(1)。',
    topics: ['io', 'code'],
    deepExplanation:
      'open() 返回 void，A 无法编译；默认失败不会抛异常或自动报错，程序会继续运行（C 错）；good() 为真表示流正常，D 逻辑反了；B 符合讲义标准写法。对应 L6 Slides 16, 31–32。',
  },
  {
    id: 1030,
    course: 'engr3200',
    chapter: 'L6 文件 IO 流',
    rawType: '判断',
    score: 1,
    scoreLabel: '1 分',
    sourceTag: 'L6 Slide 34',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '判断题：执行 fout.open("data1.txt", ios::app); 时，若 data1.txt 当前并不存在，打开操作必然失败。',
    ],
    correctChoiceKey: '错',
    answerText: '错（文件不存在时会自动创建新文件）',
    tipKind: '易错警示',
    tipText: '不要误以为 ios::app 只能用于已存在的文件。',
    topics: ['io', 'pitfall'],
    deepExplanation:
      'L6 Slide 34 明确说明：在追加模式 ios::app 下，若文件不存在会自动创建新文件；若文件已存在则在末尾追加而不清空原有内容。',
  },
  {
    id: 1031,
    course: 'engr3200',
    chapter: 'L6 文件 IO 流',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L6 Slides 11–12',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['要在 C++ 程序中声明和使用 ifstream 与 ofstream 文件流对象，必须包含的预处理指令是 ____。'],
    blanks: [
      {
        index: 1,
        label: '头文件包含指令',
        accepted: ['#include <fstream>', '#include<fstream>', '<fstream>'],
        strictAnswer: '#include <fstream>',
      },
    ],
    answerText: '#include <fstream>',
    tipKind: '易错警示',
    tipText: '仅包含 <iostream> 只能用 cin/cout，不能声明 ifstream/ofstream。',
    topics: ['io', 'code'],
    deepExplanation:
      '文件流类型 ifstream（读文件）与 ofstream（写文件）定义在标准库头文件 <fstream> 中，且位于 std 命名空间内。对应 L6 Slides 11–12。',
  },
  {
    id: 1032,
    course: 'engr3200',
    chapter: 'L6 文件 IO 流',
    rawType: '代码补全',
    score: 3,
    scoreLabel: '3 分',
    sourceTag: 'L6 Slide 17',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['补全下面逐个读取并输出 data.txt 全部整数的代码（假设 myDataFile 已成功打开）：'],
    codeBlock: `int num;
____(1)____             // 预读第一个整数
while (____(2)____)     // 检查流状态是否良好
{
    cout << num << " ";
    myDataFile >> num;
}
myDataFile.close();`,
    blanks: [
      {
        index: 1,
        label: '(1) 预读（priming read）语句',
        accepted: ['myDataFile >> num;', 'myDataFile>>num;'],
        strictAnswer: 'myDataFile >> num;',
      },
      {
        index: 2,
        label: '(2) 流状态检查条件',
        accepted: ['myDataFile.good()'],
        strictAnswer: 'myDataFile.good()',
      },
    ],
    answerText: '(1) myDataFile >> num;；(2) myDataFile.good()',
    tipKind: '易错警示',
    tipText: '若不先预读而把读取放循环体开头直接输出，遇 EOF 会重复打印最后一个值。',
    topics: ['io', 'code'],
    deepExplanation:
      '先在循环外预读第一个值到 num，若读取成功则 myDataFile.good() 为真，进入循环输出后再读下一个值；读到文件末尾失败时 good() 变假并立即退出，避免末尾数字重复输出。对应 L6 Slide 17。',
  },

  // =========================================================================
  // L7A 数组 (1033..1037)
  // =========================================================================
  {
    id: 1033,
    course: 'engr3200',
    chapter: 'L7A 数组',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L7A Slide 22',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['执行下列代码的输出结果是：'],
    codeBlock: `int nums[5] = {5, 7};
cout << nums[1] << " " << nums[2] << " " << nums[4];`,
    choiceOptions: [
      { key: 'A', text: '5 7 0' },
      { key: 'B', text: '7 0 0' },
      { key: 'C', text: '7 后跟两个随机垃圾值' },
      { key: 'D', text: '编译报错，初始化元素个数少于数组长度' },
    ],
    correctChoiceKey: 'B',
    answerText: 'B. 7 0 0',
    tipKind: '易错警示',
    tipText: '“部分初始化会补零”，但“完全不写初始化列表的局部数组”不会自动清零。',
    topics: ['code'],
    deepExplanation:
      '初始化列表元素少于数组声明长度时，前面依次赋值（nums[0]=5, nums[1]=7），剩余元素自动补 0（nums[2]=nums[3]=nums[4]=0）。故输出 7 0 0。对应 L7A Slide 22。',
  },
  {
    id: 1034,
    course: 'engr3200',
    chapter: 'L7A 数组',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L7A Slides 18–20 / ArrayDemo1.cpp',
    isNew: false,
    isDoubt: true,
    isOfficial: true,
    stemParagraphs: ['执行下面代码会发生什么？'],
    codeBlock: `int nums[4] = {5, 7, 1, 4};
for (int j = 0; j <= 4; j++)
    cout << nums[j] << endl;`,
    choiceOptions: [
      { key: 'A', text: '编译报错，提示 nums[4] 越界' },
      { key: 'B', text: '只打印 4 个数字后安全结束' },
      { key: 'C', text: '无越界报错提示，会越界访问非法的 nums[4]（可能打印垃圾值或踩坏邻近内存）' },
      { key: 'D', text: '数组自动扩容为 5 个元素' },
    ],
    correctChoiceKey: 'C',
    answerText: 'C. 无越界报错提示，会越界访问非法的 nums[4]（可能打印垃圾值或踩坏邻近内存）',
    tipKind: '易错警示',
    tipText: '把循环条件 < size 误写成 <= size 是最常见的数组越界 Bug。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      'nums 长度为 4，合法下标仅 0..3。j <= 4 会多访问一次 nums[4]，C++ 原生数组不做边界检查，不会编译报错也不会自动扩容。课程源码 ArrayDemo1.cpp 中 SearchCharacter/CountChracter 更是忽略形参 size 直接硬编码循环到 1000，传入小数组必越界！',
    strictExamNote: '高危坑 + 源码真 Bug：C++ 原生数组不检查越界；课程源码 ArrayDemo1.cpp 中 SearchCharacter/CountChracter 忽略形参 size 硬编码 1000，传小数组即越界。',
  },
  {
    id: 1035,
    course: 'engr3200',
    chapter: 'L7A 数组',
    rawType: '判断',
    score: 1,
    scoreLabel: '1 分',
    sourceTag: 'L7A Slide 32',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['判断题：在 C++ 中，函数可以像返回 int 一样直接以 int[] 作为返回类型返回一个普通数组。'],
    correctChoiceKey: '错',
    answerText: '错（C++ 函数不能直接返回普通数组）',
    tipKind: '易错警示',
    tipText: '函数既不能直接返回原生数组，也不能返回指向局部自动数组的指针。',
    topics: ['code', 'pointer'],
    deepExplanation:
      'L7A Slide 32 明确指出：“Functions cannot return arrays.” 后续指针章节中可以通过返回指向堆上动态数组的指针（或使用 std::vector）来传回集合数据。',
  },
  {
    id: 1036,
    course: 'engr3200',
    chapter: 'L7A 数组',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L7A Slides 29–30',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['已知函数原型 void fillUp(int a[], int size); 与数组 int score[5];，调用该函数填充全部 5 个元素的语句是 ____。'],
    blanks: [
      {
        index: 1,
        label: '函数调用语句',
        accepted: ['fillUp(score, 5);', 'fillUp(score,5);', 'fillUp(score, 5)'],
        strictAnswer: 'fillUp(score, 5);',
      },
    ],
    answerText: 'fillUp(score, 5);',
    tipKind: '易错警示',
    tipText: '传整数组时只写数组名，切勿写成 fillUp(score[], 5); 或 fillUp(score[5], 5);。',
    topics: ['code'],
    deepExplanation:
      '调用接收整个数组的函数时，直接传入数组名 score（不带方括号），并把数组长度 5 作为第二个参数传入。对应 L7A Slides 29–30（亦避开 Slide 27 误写 void myFunction(a[0]); 的笔误）。',
  },
  {
    id: 1037,
    course: 'engr3200',
    chapter: 'L7A 数组',
    rawType: '简答',
    score: 4,
    scoreLabel: '4 分',
    sourceTag: 'L7A Slides 28, 30',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '为什么把普通数组传给函数时通常要额外传递一个 size 参数？数组形参在行为上更接近 call-by-value 还是 call-by-reference？',
    ],
    rubricKeywords: [
      '不知道大小|不知道长度|确定边界|不同大小|不同长度',
      'call-by-reference|引用|直接修改|改变实参',
    ],
    answerText:
      '① 函数本身不知道实参数组的声明大小，传 size 才能确定遍历边界并兼容不同长度的数组；② 行为上非常像 call-by-reference——函数内修改 a[i] 会直接改变实参数组对应元素（讲义口径称其既非严格按值也非严格按引用）。',
    tipKind: '易错警示',
    tipText: '数组传参不会拷贝整个数组，函数内修改元素会直接反映到原数组。',
    topics: ['code', 'pointer'],
    deepExplanation:
      '① 实参数组传入后函数无法得知其长度，需要额外的 int size 指定边界，同时也让同一函数可以复用在不同大小的数组（如 fillUp(score, 5) 与 fillUp(time, 10)）；② 传递的是首元素地址信息，行为类似 call-by-reference，会直接改动原数组元素。对应 L7A Slides 28, 30。',
  },

  // =========================================================================
  // L7B 字符串与 Vector (1038..1042)
  // =========================================================================
  {
    id: 1038,
    course: 'engr3200',
    chapter: 'L7B 字符串与 Vector',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L7B Slides 16–17',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['已知 string str("Mary");，关于 str[6] 与 str.at(6) 的说法正确的是：'],
    choiceOptions: [
      { key: 'A', text: '[ ] 和 .at() 都会做越界检查并报错' },
      { key: 'B', text: '[ ] 和 .at() 都不做越界检查' },
      { key: 'C', text: '[ ] 不检查下标有效性；.at() 会检查下标有效性（索引 6 越界）' },
      { key: 'D', text: 'str[2] = \'X\'; 合法，而 str.at(2) = \'X\'; 非法' },
    ],
    correctChoiceKey: 'C',
    answerText: 'C. [ ] 不检查下标有效性；.at() 会检查下标有效性（索引 6 越界）',
    tipKind: '易错警示',
    tipText: '不要以为用了 std::string 后下标 [ ] 就会自动防越界；两者都支持读写赋值。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      'L7B Slides 16–17 明确对比：s[i] 不检查下标是否合法，s.at(i) 会检查越界并抛出异常；且两者都可以用来修改字符（如 str.at(2) = \'X\'; 完全合法）。',
  },
  {
    id: 1039,
    course: 'engr3200',
    chapter: 'L7B 字符串与 Vector',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L7B Slides 28–31',
    isNew: false,
    isDoubt: true,
    isOfficial: true,
    stemParagraphs: ['跟踪下列代码（来自 Program 7.14），最终 partnums 的元素依次是：'],
    codeBlock: `int n[] = {136, 122, 109, 146};
vector<int> partnums(n, n + 4);
partnums[3] = 144;
partnums.insert(partnums.begin() + 1, 142);
partnums.push_back(157);
sort(partnums.begin(), partnums.end());`,
    choiceOptions: [
      { key: 'A', text: '136 142 122 109 144 157' },
      { key: 'B', text: '109 122 136 142 144 157' },
      { key: 'C', text: '142 136 122 109 144 157' },
      { key: 'D', text: '109 122 136 142 146 157' },
    ],
    correctChoiceKey: 'B',
    answerText: 'B. 109 122 136 142 144 157',
    tipKind: '讲义纠偏',
    tipText: 'insert 第一参数必须是迭代器（如 begin() + 1），不能直接传整型下标 1；end() 是尾后迭代器。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      '① 初始 {136, 122, 109, 146}；② partnums[3] = 144 → {136, 122, 109, 144}；③ insert(begin()+1, 142) → {136, 142, 122, 109, 144}；④ push_back(157) → {136, 142, 122, 109, 144, 157}；⑤ sort 升序 → {109, 122, 136, 142, 144, 157}。对应 L7B Slides 29–31。',
    strictExamNote: '讲义 Slide 28 双纠偏：① vector.insert() 必须传迭代器而非整型下标；② end() 返回尾后迭代器（past-the-end），不是最后一个元素的位置。',
  },
  {
    id: 1040,
    course: 'engr3200',
    chapter: 'L7B 字符串与 Vector',
    rawType: '判断',
    score: 1,
    scoreLabel: '1 分',
    sourceTag: 'L7B Slide 34',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['判断题：对 std::list<int> lst 进行排序时，可以直接调用全局算法 std::sort(lst.begin(), lst.end());。'],
    correctChoiceKey: '错',
    answerText: '错（必须使用成员函数 lst.sort();）',
    tipKind: '易错警示',
    tipText: 'std::list 迭代器不支持随机访问，调用全局 std::sort 会编译报错。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      'L7B Slide 34 指出，std::list 是双向链表，迭代器只能 ++/-- 逐步移动，不能像 vector 那样随机跳转，因此不能使用全局 std::sort，须调用成员函数 lst.sort();（归并排序 O(N log N)）。',
  },
  {
    id: 1041,
    course: 'engr3200',
    chapter: 'L7B 字符串与 Vector',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L7B Slides 23–24',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '创建一个包含 10 个 int 且均初始化为 0 的 vector 对象 v 的声明语句是 ____(1)____；按讲义表述，v.size() 的返回类型是 ____(2)____。',
    ],
    blanks: [
      {
        index: 1,
        label: '(1) 声明语句',
        accepted: ['vector<int> v(10);', 'std::vector<int> v(10);', 'vector<int> v(10)'],
        strictAnswer: 'vector<int> v(10);',
      },
      {
        index: 2,
        label: '(2) size() 返回类型（讲义口径）',
        accepted: ['unsigned int', 'size_t', 'std::size_t'],
        strictAnswer: 'unsigned int',
      },
    ],
    answerText: '(1) vector<int> v(10);；(2) unsigned int（C++ 标准为 std::size_t）',
    tipKind: '易错警示',
    tipText: '切勿把圆括号写成方括号 vector<int> v[10];（那会声明 10 个空 vector 的数组）。',
    topics: ['code'],
    deepExplanation:
      'L7B Slide 24 给出构造语法 vector<int> v(10); 将 10 个 int 元素默认初始化为 0；Slide 23 注明 v.size() 返回 unsigned int（C++ 标准实际返回无符号整型 size_type / std::size_t）。',
  },
  {
    id: 1042,
    course: 'engr3200',
    chapter: 'L7B 字符串与 Vector',
    rawType: '简答',
    score: 4,
    scoreLabel: '4 分',
    sourceTag: 'L7B Slides 33–34',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '简述 std::list 中 remove(val) 与 unique() 的区别；若想用 unique() 删除链表里的全部重复元素，应先执行什么操作？',
    ],
    rubricKeywords: [
      '等于val|所有值等于|指定值|全部匹配',
      '连续|相邻',
      'sort|排序',
    ],
    answerText:
      '① lst.remove(val) 扫描整个链表删除所有值等于 val 的元素（O(N)）；② lst.unique() 仅删除连续相邻的重复元素；③ 要删除全部重复元素，必须先调用 lst.sort() 使相同元素相邻，再调用 lst.unique()。',
    tipKind: '易错警示',
    tipText: '不先调用 lst.sort() 直接 unique() 会漏掉不相邻的重复项。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      'remove(val) 按指定值全局删除；unique() 只做相邻去重，不感知相隔较远的重复元素。因此全链表去重的固定组合拳是 lst.sort(); lst.unique();。对应 L7B Slides 33–34。',
  },

  // =========================================================================
  // L8 结构体与类 OOP (1043..1047)
  // =========================================================================
  {
    id: 1043,
    course: 'engr3200',
    chapter: 'L8 结构体与类 OOP',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L8 Slides 23–26',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '已知类 DayOfYear 声明了 public 成员函数 void output();，并已创建对象 DayOfYear birthday;。以下类外定义与 main() 中调用的组合完全正确的是：',
    ],
    choiceOptions: [
      { key: 'A', text: '定义 void DayOfYear.output() {}；调用 DayOfYear::output();' },
      { key: 'B', text: '定义 void DayOfYear::output() {}；调用 birthday.output();' },
      { key: 'C', text: '定义 void output() {}；调用 birthday::output();' },
      { key: 'D', text: '定义 void DayOfYear::output() {}；调用 DayOfYear.output();' },
    ],
    correctChoiceKey: 'B',
    answerText: 'B. 定义 void DayOfYear::output() {}；调用 birthday.output();',
    tipKind: '易错警示',
    tipText: '作用域解析符 :: 配合类名用于类外定义，点运算符 . 配合对象名用于调用成员。',
    topics: ['oop', 'code'],
    deepExplanation:
      '类外定义成员函数须写成 void DayOfYear::output() { ... }（漏写 DayOfYear:: 会变成普通全局函数）；通过对象实例调用成员函数须用点运算符 birthday.output();。对应 L8 Slides 23–26。',
  },
  {
    id: 1044,
    course: 'engr3200',
    chapter: 'L8 结构体与类 OOP',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L8 Slide 28',
    isNew: false,
    isDoubt: true,
    isOfficial: true,
    stemParagraphs: [
      '下列判断源自 L8 Slide 28 的 DayOfYear 示例（意图检查月、日均相等）。若 today 为 5 月 3 日，birthday 为 3 月 8 日，实际输出是什么？',
    ],
    codeBlock: `if (today.month && today.day == birthday.month && birthday.day)
    cout << "Happy Birthday!" << endl;
else
    cout << "Happy Unbirthday." << endl;`,
    choiceOptions: [
      { key: 'A', text: 'Happy Unbirthday.，因为月与日都不相等' },
      { key: 'B', text: 'Happy Birthday!，因为非零的 today.month 和 birthday.day 都被当作 true，且中间比较的是 today.day == birthday.month' },
      { key: 'C', text: '编译报错，不能把 int 直接放进 &&' },
      { key: 'D', text: '运行期异常' },
    ],
    correctChoiceKey: 'B',
    answerText: 'B. Happy Birthday!（讲义 Slide 28 源码真实逻辑 Bug）',
    tipKind: '讲义纠偏',
    tipText: '逻辑运算必须写全两侧完整比较式，绝不能按英文自然语序简写。',
    topics: ['oop', 'code', 'pitfall'],
    deepExplanation:
      '按 C++ 优先级拆分：① today.month 为 5（非零 → true）；② today.day == birthday.month 为 3 == 3（true）；③ birthday.day 为 8（非零 → true）。三项 && 为真，误输出 Happy Birthday!。正确写法应为 if (today.month == birthday.month && today.day == birthday.day)。',
    strictExamNote: '讲义真 Bug（L8 Slide 28）：原文把两个比较式简写成了 today.month && today.day == birthday.month && birthday.day，正确应写 today.month == birthday.month && today.day == birthday.day。',
  },
  {
    id: 1045,
    course: 'engr3200',
    chapter: 'L8 结构体与类 OOP',
    rawType: '判断',
    score: 1,
    scoreLabel: '1 分',
    sourceTag: 'L8 Slides 32, 36',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '判断题：在 class 中置于 private: 下的成员变量只能被该类的成员函数访问；在 main() 中直接执行 today.month = 5; 会触发编译错误。',
    ],
    correctChoiceKey: '对',
    answerText: '对',
    tipKind: '考点提示',
    tipText: '访问权限控制由编译器在编译期强制拦截，不是运行期警告。',
    topics: ['oop'],
    deepExplanation:
      'L8 Slides 32, 36 明确规定 private 成员只能由类自身的成员函数访问，外部代码直接读写会直接触发编译错误。',
  },
  {
    id: 1046,
    course: 'engr3200',
    chapter: 'L8 结构体与类 OOP',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'L8 Slides 33, 37',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '当类的成员变量设为 private 后，用于读取私有成员变量值的公有成员函数称为 ____(1)____ 函数（如 getDay()），用于修改私有成员变量值的公有成员函数称为 ____(2)____ 函数（如 set(...)）。',
    ],
    blanks: [
      {
        index: 1,
        label: '(1) 读取私有成员的函数术语',
        accepted: ['Accessor', 'accessor', '访问器', 'getter'],
        strictAnswer: 'Accessor',
      },
      {
        index: 2,
        label: '(2) 修改私有成员的函数术语',
        accepted: ['Mutator', 'mutator', '修改器', 'setter'],
        strictAnswer: 'Mutator',
      },
    ],
    answerText: '(1) Accessor（访问器）；(2) Mutator（修改器）',
    tipKind: '考点提示',
    tipText: '记准英文拼写与职责：读 = Accessor，写 = Mutator。',
    topics: ['oop'],
    deepExplanation:
      'L8 Slide 33 将 set(...) 标注为 Mutator，Slide 37 将 getDay() 标注为 Accessor。通过私有数据 + 公有 Accessor/Mutator 实现信息隐藏与封装。',
  },
  {
    id: 1047,
    course: 'engr3200',
    chapter: 'L8 结构体与类 OOP',
    rawType: '简答',
    score: 4,
    scoreLabel: '4 分',
    sourceTag: 'L8 Slides 29–37',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '结合 L8 讲义说明为什么不建议把 DayOfYear 的 month 设为 public？并补充 C++ 中 struct 与 class 最核心的语法默认区别。',
    ],
    rubricKeywords: [
      '内部表示|修改|字符串|JAN|外部代码|封装|耦合',
      'struct|public',
      'class|private',
    ],
    answerText:
      '① 讲义原因：若 month 为 public，外部会直接依赖 int 类型读写 today.month；一旦内部把 month 改为 3 字符缩写（如 "JAN"），所有外部调用代码都得跟着改。设为 private 并仅暴露接口函数可隔离实现变化；② C++ 标准区别：struct 默认成员访问权限（与默认继承）为 public，class 默认为 private。',
    tipKind: '考点提示',
    tipText: '勿误以为 struct 不能有成员函数；C++ 中两者唯一核心语法默认差异就是 public vs private。',
    topics: ['oop'],
    deepExplanation:
      '封装的核心价值是解耦“内部存储表示”与“外部使用接口”（L8 Slides 29–37）；同时补全标准 C++ 中 struct（默认 public）与 class（默认 private）的访问权限差异。',
  },

  // =========================================================================
  // Pointers 指针与动态内存 (1048..1052)
  // =========================================================================
  {
    id: 1048,
    course: 'engr3200',
    chapter: 'Pointers 指针与动态内存',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'Pointers Blocks 40–48',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['执行以下代码后，屏幕输出结果是：'],
    codeBlock: `int v1 = 10, v2 = 25;
int *p1 = &v1, *p2 = &v2;
*p1 = *p2;
*p1 = 99;
cout << v1 << " " << v2 << " " << *p1;`,
    choiceOptions: [
      { key: 'A', text: '10 99 99' },
      { key: 'B', text: '99 25 99' },
      { key: 'C', text: '25 99 99' },
      { key: 'D', text: '99 99 99' },
    ],
    correctChoiceKey: 'B',
    answerText: 'B. 99 25 99',
    tipKind: '易错警示',
    tipText: '分清 *p1 = *p2;（改目标值，指向不变）与 p1 = p2;（改指向，若第 3 行如此输出才会变成 10 99 99）。',
    topics: ['pointer', 'code', 'pitfall'],
    deepExplanation:
      '① p1 指向 v1(10)，p2 指向 v2(25)；② *p1 = *p2; 把 v2 的值 25 写入 v1，p1 仍指向 v1；③ *p1 = 99; 把 v1 改为 99，v2 仍为 25；④ 输出 99 25 99。对应 Pointers Blocks 40–48。',
  },
  {
    id: 1049,
    course: 'engr3200',
    chapter: 'Pointers 指针与动态内存',
    rawType: '选择',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'Pointers Blocks 32, 81–84',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['给定 int *p1, p2; 以及 typedef int* IntPtr; IntPtr p3, p4;，下列说法正确的是：'],
    choiceOptions: [
      { key: 'A', text: 'p1, p2, p3, p4 全是 int* 指针变量' },
      { key: 'B', text: 'p1 是 int*、p2 是普通 int；p3 和 p4 都是 int*' },
      { key: 'C', text: 'p1、p2 都是 int；p3 是 int*、p4 是 int' },
      { key: 'D', text: 'typedef int* IntPtr; 语法非法' },
    ],
    correctChoiceKey: 'B',
    answerText: 'B. p1 是 int*、p2 是普通 int；p3 和 p4 都是 int*',
    tipKind: '易错警示',
    tipText: '声明多个指针时 * 只绑定紧邻的变量名，用 typedef int* IntPtr; 可避免漏写 *。',
    topics: ['pointer', 'pitfall'],
    deepExplanation:
      'int *p1, p2; 中 * 仅作用于 p1，故 p2 是普通 int；使用 typedef int* IntPtr; 定义指针类型别名后，IntPtr p3, p4; 使两者均为 int*。对应 Pointers Blocks 32, 81–84。',
  },
  {
    id: 1050,
    course: 'engr3200',
    chapter: 'Pointers 指针与动态内存',
    rawType: '判断',
    score: 1,
    scoreLabel: '1 分',
    sourceTag: 'Pointers Block 101',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['判断题：已知 int a[10]; int *p2;，可以将数组名 a 当作普通指针重新赋值，因此 a = p2; 是合法的。'],
    correctChoiceKey: '错',
    answerText: '错（数组名 a 不可重新赋值，a = p2; 编译报错）',
    tipKind: '易错警示',
    tipText: 'p2 = a; 合法，但反向 a = p2; 非法——数组名不是可修改的指针变量。',
    topics: ['pointer', 'pitfall'],
    deepExplanation:
      'Pointers Block 101 明确指出：数组名 a 保存的首地址不可修改，因此 p2 = a; 合法并可用 p2[i] 访问元素，但 a = p2; 会直接编译报错。',
  },
  {
    id: 1051,
    course: 'engr3200',
    chapter: 'Pointers 指针与动态内存',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'Pointers Blocks 68–69, 109–113',
    isNew: false,
    isDoubt: true,
    isOfficial: true,
    stemParagraphs: [
      '执行 double *d = new double[10]; 后，归还整个动态数组内存的正确语句是 ____(1)____；若释放前还有另一个指针 q 也指向这块内存，释放后 q 称为 ____(2)____ 指针。',
    ],
    blanks: [
      {
        index: 1,
        label: '(1) 释放动态数组语句',
        accepted: ['delete[] d;', 'delete [] d;', 'delete[] d', 'delete [] d'],
        strictAnswer: 'delete[] d;',
      },
      {
        index: 2,
        label: '(2) 失效指针术语',
        accepted: ['dangling', 'dangling pointer', '悬空', '悬空指针'],
        strictAnswer: 'dangling',
      },
    ],
    answerText: '(1) delete[] d;（或 delete [] d;）；(2) dangling（悬空）',
    tipKind: '讲义纠偏',
    tipText: 'new T[n] 必须与 delete[] 配对，漏写 [] 属于未定义行为（UB）。',
    topics: ['pointer', 'pitfall'],
    deepExplanation:
      '堆上动态数组必须使用带方括号的 delete[] d; 释放；指向已释放堆内存的残留指针称为悬空指针（dangling pointer），对其解引用后果不可预测，释放后应立即置 nullptr。对应 Pointers Blocks 68–69, 109–113。',
    strictExamNote: '讲义纠偏（Pointers Block 113）：原文称忘写 [] “is not legal”且漏印了 delete d; 示例；按 C++ 标准，对 new[] 错用 delete 属于未定义行为（UB）。',
  },
  {
    id: 1052,
    course: 'engr3200',
    chapter: 'Pointers 指针与动态内存',
    rawType: '代码补全',
    score: 3,
    scoreLabel: '3 分',
    sourceTag: 'Pointers Blocks 124, 133',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['补全创建并正确释放 3 × 4 动态二维 int 数组的代码（不要在空里重复写行末已有的分号）：'],
    codeBlock: `typedef int* IntArrayPtr;
IntArrayPtr *m = new IntArrayPtr[3];
for (int i = 0; i < 3; i++)
    ____(1)____;   // 为第 i 行分配 4 个 int

for (int i = 0; i < 3; i++)
    ____(2)____;   // 释放第 i 行
____(3)____;       // 释放行指针数组`,
    blanks: [
      {
        index: 1,
        label: '(1) 为第 i 行分配 4 个 int',
        accepted: ['m[i] = new int[4]', 'm[i]=new int[4]'],
        strictAnswer: 'm[i] = new int[4]',
      },
      {
        index: 2,
        label: '(2) 释放第 i 行',
        accepted: ['delete [] m[i]', 'delete[] m[i]'],
        strictAnswer: 'delete[] m[i]',
      },
      {
        index: 3,
        label: '(3) 释放行指针数组',
        accepted: ['delete [] m', 'delete[] m'],
        strictAnswer: 'delete[] m',
      },
    ],
    answerText: '(1) m[i] = new int[4]；(2) delete[] m[i]；(3) delete[] m',
    tipKind: '易错警示',
    tipText: '释放二维动态数组必须“先循环逐行 delete[] m[i]，最后 delete[] m”，顺序反了会导致内存泄漏。',
    topics: ['pointer', 'code'],
    deepExplanation:
      '每一次 new[] 必须对应一次 delete[]。若先 delete[] m;，存放各行首地址的指针数组已销毁，将永远丢失每行内存地址造成泄漏。对应 Pointers Blocks 124, 133。',
  },

  // =========================================================================
  // Python 速成与对比 (1053..1059)
  // =========================================================================
  {
    id: 1053,
    course: 'engr3200',
    chapter: 'Python 速成与对比',
    rawType: '代码补全',
    score: 3,
    scoreLabel: '3 分',
    sourceTag: 'Python/p1.py',
    isNew: false,
    isDoubt: true,
    isOfficial: true,
    stemParagraphs: [
      '课程示例 Python/p1.py 中存在一行带 # fix this 注释的真实 Bug：已知 num = 237，请写出原语句的输出，并给出修复后使等式对任意整数恒成立的表达式：',
    ],
    codeBlock: `num = 237
print(f"{num}={(num%3*3) + num//3}") # fix this`,
    blanks: [
      {
        index: 1,
        label: '(1) 原代码实际输出',
        accepted: ['237=79', '237 = 79'],
        strictAnswer: '237=79',
      },
      {
        index: 2,
        label: '(2) 修复后右侧表达式',
        accepted: [
          '(num // 3) * 3 + num % 3',
          '(num//3)*3 + num%3',
          'num // 3 * 3 + num % 3',
          '3 * (num // 3) + num % 3',
          'num % 3 + (num // 3) * 3',
          'num % 3 + num // 3 * 3',
        ],
        strictAnswer: '(num // 3) * 3 + num % 3',
      },
    ],
    answerText: '(1) 237=79；(2) (num // 3) * 3 + num % 3',
    tipKind: '讲义纠偏',
    tipText: '把 %（余数）和 //（整除商）写反了，且 Python 3 中 / 会产生浮点数 79.0。',
    topics: ['python', 'code', 'pitfall'],
    deepExplanation:
      '原式追踪：237 % 3 = 0 → 0 * 3 = 0 → 237 // 3 = 79 → 0 + 79 = 79，输出 237=79。正确恒等式是“商 × 除数 + 余数 = 被除数”，即 (num // 3) * 3 + num % 3（79 * 3 + 0 = 237）。',
    strictExamNote: '老师源码真 Bug（Python/p1.py 第 1927 行）：原代码把 // 和 % 写反且留了 # fix this，修复必须用整除 // 而非真除 /。',
  },
  {
    id: 1054,
    course: 'engr3200',
    chapter: 'Python 速成与对比',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'December_2_Lecture_Notes_Python.py',
    isNew: false,
    isDoubt: true,
    isOfficial: true,
    stemParagraphs: ['预测以下 4 条 Python f-string 语句的输出结果（若报错请填写异常类型名称）：'],
    codeBlock: `(a) print(f'{7:05d}')
(b) print(f'{1000000:,}')
(c) print(f'{0,952:.1%}')
(d) print(f'{0.952:.1%}')`,
    blanks: [
      {
        index: 1,
        label: '(a) f\'{7:05d}\' 输出',
        accepted: ['00007'],
        strictAnswer: '00007',
      },
      {
        index: 2,
        label: '(b) f\'{1000000:,}\' 输出',
        accepted: ['1,000,000'],
        strictAnswer: '1,000,000',
      },
      {
        index: 3,
        label: '(c) f\'{0,952:.1%}\' 异常类型',
        accepted: ['TypeError', 'TypeError: unsupported format string passed to tuple.__format__'],
        strictAnswer: 'TypeError',
      },
      {
        index: 4,
        label: '(d) f\'{0.952:.1%}\' 输出',
        accepted: ['95.2%'],
        strictAnswer: '95.2%',
      },
    ],
    answerText: '(a) 00007；(b) 1,000,000；(c) TypeError；(d) 95.2%',
    tipKind: '讲义纠偏',
    tipText: '欧式小数逗号 0,952 在 Python 中会被解析成二元组 (0, 952)，对 tuple 用 .1% 直接报 TypeError。',
    topics: ['python', 'code', 'pitfall'],
    deepExplanation:
      '(a) 05d 表示 5 位十进制左侧补零 → 00007；(b) , 插入千分位分隔符 → 1,000,000；(c) 0,952 是 tuple (0, 952)，不支持 .1% 格式化，抛 TypeError；(d) 0.952 × 100% 保留 1 位小数 → 95.2%。',
    strictExamNote: '课堂真实报错现场（December_2_Lecture_Notes_Python.py）：小数点误打成逗号会静默变成 tuple，触发 TypeError。',
  },
  {
    id: 1055,
    course: 'engr3200',
    chapter: 'Python 速成与对比',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'Python Slides / p4_loops_demo.py',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '已知 Python 列表 colors 如下，请依次填写切片/索引结果，以及 range(0, 100) 与 random.randint(0, 100) 能取到的最大整数：',
    ],
    codeBlock: `colors = ["red", "green", "blue", "yellow", "pink", "black", "white"]`,
    blanks: [
      {
        index: 1,
        label: '(1) colors[2:5]',
        accepted: ["['blue', 'yellow', 'pink']", '["blue", "yellow", "pink"]', "['blue','yellow','pink']", '["blue","yellow","pink"]'],
        strictAnswer: "['blue', 'yellow', 'pink']",
      },
      {
        index: 2,
        label: '(2) colors[:2]',
        accepted: ["['red', 'green']", '["red", "green"]', "['red','green']", '["red","green"]'],
        strictAnswer: "['red', 'green']",
      },
      {
        index: 3,
        label: '(3) colors[-1]',
        accepted: ["'white'", '"white"', 'white'],
        strictAnswer: "'white'",
      },
      {
        index: 4,
        label: '(4) colors[::-1] 的效果',
        accepted: ['反转列表', '倒序', '全表倒序', '反转', '逆序'],
        strictAnswer: '反转列表',
        options: ['反转列表', '原序复制', '只取末尾元素', '越界报错'],
      },
      {
        index: 5,
        label: '(5) range(0, 100) 最大值',
        accepted: ['99'],
        strictAnswer: '99',
      },
      {
        index: 6,
        label: '(6) random.randint(0, 100) 最大值',
        accepted: ['100'],
        strictAnswer: '100',
      },
    ],
    answerText: "(1) ['blue', 'yellow', 'pink']；(2) ['red', 'green']；(3) 'white'；(4) 反转列表；(5) 99；(6) 100",
    tipKind: '易错警示',
    tipText: 'range(0, 100) 左闭右开（0..99），而 random.randint(0, 100) 是双闭区间（0..100），恰好相反！',
    topics: ['python', 'code', 'pitfall'],
    deepExplanation:
      '切片 s[start:stop:step] 左闭右开：colors[2:5] 取索引 2, 3, 4；colors[:2] 取索引 0, 1；负索引 -1 取末项 \'white\'；步长 -1 反转全表。range(0, 100) 不含右端 100，而 randint(0, 100) 包含两端 0 和 100。',
  },
  {
    id: 1056,
    course: 'engr3200',
    chapter: 'Python 速成与对比',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'December_2_Lecture_Notes_Python.py',
    isNew: false,
    isDoubt: true,
    isOfficial: true,
    stemParagraphs: [
      '已知 my_list = [3, 3, 5, 1, 6, 2, 3, 5, 9, 6, 8]。先执行 my_list.remove(1)，再执行 my_list.pop([5]) 会抛出什么异常？若改为 my_list.pop(5)，返回值与最终列表分别是什么？',
    ],
    blanks: [
      {
        index: 1,
        label: '(1) my_list.pop([5]) 异常类型',
        accepted: ['TypeError'],
        strictAnswer: 'TypeError',
      },
      {
        index: 2,
        label: '(2) my_list.pop(5) 的返回值',
        accepted: ['3'],
        strictAnswer: '3',
      },
      {
        index: 3,
        label: '(3) pop(5) 后列表内容',
        accepted: ['[3, 3, 5, 6, 2, 5, 9, 6, 8]', '[3,3,5,6,2,5,9,6,8]'],
        strictAnswer: '[3, 3, 5, 6, 2, 5, 9, 6, 8]',
      },
    ],
    answerText: '(1) TypeError；(2) 3；(3) [3, 3, 5, 6, 2, 5, 9, 6, 8]',
    tipKind: '讲义纠偏',
    tipText: '文档 pop([i]) 中的方括号只表示参数可选，传入列表 [5] 会报 TypeError；区分 remove(值) 与 pop(索引)。',
    topics: ['python', 'code', 'pitfall'],
    deepExplanation:
      '① remove(1) 删除首个值为 1 的元素，列表变为 [3, 3, 5, 6, 2, 3, 5, 9, 6, 8]；② pop([5]) 把列表对象当索引传参，抛出 TypeError: \'list\' object cannot be interpreted as an integer；③ 改为 pop(5) 后，索引 0..5 依次为 3,3,5,6,2,3，弹出并返回 3，剩余 [3, 3, 5, 6, 2, 5, 9, 6, 8]。',
    strictExamNote: '课堂真实报错现场：把文档记法 pop([i]) 照抄成 pop([5]) 触发 TypeError；另外 remove(x) 按值删且无返回（不存在抛 ValueError），pop(i) 按索引删并返回元素。',
  },
  {
    id: 1057,
    course: 'engr3200',
    chapter: 'Python 速成与对比',
    rawType: '简答',
    score: 4,
    scoreLabel: '4 分',
    sourceTag: 'Python/p6_guess_my_number_game.py',
    isNew: false,
    isDoubt: true,
    isOfficial: true,
    stemParagraphs: ['指出课程示例 Python/p6_guess_my_number_game.py 以下片段中的两个逻辑 Bug：'],
    codeBlock: `counter = 1
while 0 <= human_guess and human_guess <= 100:
    counter += 1
    if human_guess < computer_number:
        ...
    elif human_guess > computer_number:
        ...
    else:
        print(f'You Guessed it in {counter} try!')
        break
    human_guess = int(input(...))
else:
    print(f'You are soo quick, you guessed {computer_number} in {counter} try')`,
    rubricKeywords: [
      'counter|+=1|2 try|提前|差1',
      'while...else|else',
      'break|越界|<0|>100|False|自然结束',
    ],
    answerText:
      '① 计数差一：counter 初值为 1 且在判断前就 += 1，导致第 1 次猜中时错误打印 2 try；② while...else 语义反转：else 仅在循环条件自然变为 False（玩家输入 <0 或 >100 越界退出）时触发，命中 break 时不会执行，却输出了恭喜猜中的文案。',
    tipKind: '讲义纠偏',
    tipText: 'Python 的 while...else 只有在没有被 break 中断、条件自然变假时才会执行 else。',
    topics: ['python', 'code', 'pitfall'],
    deepExplanation:
      '① 第一次猜中时 counter 已经从 1 加到 2，应将 counter 初始化为 0（或在未猜中时再加 1）；② while...else 的 else 分支恰恰在 break 未触发、即玩家输入越界数字退出循环时执行，恭喜文案与真实逻辑完全相反。',
    strictExamNote: '老师源码双 Bug（p6_guess_my_number_game.py）：counter 提前自增导致首次猜中报 2 try；while...else 误解导致越界退出反而输出恭喜语。',
  },
  {
    id: 1058,
    course: 'engr3200',
    chapter: 'Python 速成与对比',
    rawType: '简答',
    score: 4,
    scoreLabel: '4 分',
    sourceTag: 'Python/p5_string_demo.py & p4_loops_demo.py',
    isNew: false,
    isDoubt: true,
    isOfficial: true,
    stemParagraphs: [
      '指出 p5_string_demo.py（_str = _str.lower(); print(_str.count(_c))）与 p4_loops_demo.py（用 while _num < 0: 校验用户输入正数）各自的逻辑缺陷。',
    ],
    rubricKeywords: [
      '_c.lower|lower|大写|转小写|查询字符',
      '<= 0|<=0|0|非负|正数',
    ],
    answerText:
      '① p5 只把主串 _str 转成小写，漏了 _c = _c.lower()，导致用户输入大写字母（如 \'A\'）查询时计数恒为 0；② p4 要求正数（> 0）但条件写 while _num < 0: 放过了 0，输入 0 会错误输出 \'0 is a positive number!!\'，应改为 while _num <= 0:。',
    tipKind: '讲义纠偏',
    tipText: '忽略大小写匹配必须同时转换主串和目标字符；校验正数必须把 0 拦在循环条件内（<= 0）。',
    topics: ['python', 'code', 'pitfall'],
    deepExplanation:
      '① Python 字符串大小写敏感，_str.lower() 后串内全为小写，若不将 _c 也转小写，搜任何大写字母永远匹配不到；② 0 不是正数，while _num < 0: 只拦截负数，同源 C++ 程序 FunctionsMore Examples.cpp 的 get_input() 也犯了同样的 while (num < 0) 漏 0 错误，甚至会令 hailstone(0) 死循环。',
    strictExamNote: '老师源码边界双 Bug（p5 & p4）：p5 漏 _c.lower()；p4 漏 _num == 0（与 C++ 的 FunctionsMore Examples.cpp 同款缺陷）。',
  },
  {
    id: 1059,
    course: 'engr3200',
    chapter: 'Python 速成与对比',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'AddNumbers.cpp vs Python/p1.py',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '跨语言除法对比：分别给出 C++（int x = 20, y = 6; cout << x / y; 与 x / 0）以及 Python（print(20 / 6, 20 // 6, 20 % 6)）的对应结果：',
    ],
    blanks: [
      {
        index: 1,
        label: '(1) C++ 表达式 20 / 6 输出',
        accepted: ['3'],
        strictAnswer: '3',
      },
      {
        index: 2,
        label: '(2) C++ 表达式 20 / 0 后果',
        accepted: ['运行时除零错误/UB', '除零错误', '运行时错误', 'UB', '未定义行为', '崩溃'],
        strictAnswer: '运行时除零错误/UB',
        options: ['运行时除零错误/UB', '输出 0', '输出 inf', '编译报错'],
      },
      {
        index: 3,
        label: '(3) Python 表达式 20 / 6 结果与类型',
        accepted: ['3.3333333333333335 (float)', '3.3333333333333335', 'float'],
        strictAnswer: '3.3333333333333335 (float)',
        options: ['3.3333333333333335 (float)', '3 (int)', '3.0 (float)', '报错'],
      },
      {
        index: 4,
        label: '(4) Python 的 20 // 6 与 20 % 6（空格分隔）',
        accepted: ['3 2', '3, 2', '3,2'],
        strictAnswer: '3 2',
      },
    ],
    answerText: '(1) 3；(2) 运行时除零错误/UB；(3) 3.3333333333333335 (float)；(4) 3 2',
    tipKind: '易错警示',
    tipText: 'Python 3 中 / 永远是浮点真除，整除必须写 //；C++ 中 int / int 默认就是整除截断。',
    topics: ['python', 'code', 'pitfall'],
    deepExplanation:
      'C++ 的 int / int 截断小数得 3，整数除零为运行时错误/UB（AddNumbers.cpp 第 44 行故意演示 x / t, t=0）；Python 3 中 / 永远返回 float（3.3333333333333335），// 向下取整除得 3，% 取余得 2。',
  },

  // =========================================================================
  // 课程源码精读 (1060..1070)
  // =========================================================================
  {
    id: 1060,
    course: 'engr3200',
    chapter: '课程源码精读',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'ListDemo/ListDemo.cpp',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['追踪课程源码 ListDemo.cpp 的链表操作，写出最终 sort() 后的完整输出（8 个名字以单个空格分隔）：'],
    codeBlock: `list<string> names = {"Alex", "emma", "John", "David", "AJ"};
names.push_back("Chen");
names.push_front("Liu");
auto it = names.begin();
advance(it, 3);
names.insert(it, "Bill");
names.sort();`,
    blanks: [
      {
        index: 1,
        label: '最终排序结果（空格分隔）',
        accepted: [
          'AJ Alex Bill Chen David John Liu emma',
          'AJ, Alex, Bill, Chen, David, John, Liu, emma',
        ],
        strictAnswer: 'AJ Alex Bill Chen David John Liu emma',
      },
    ],
    answerText: 'AJ Alex Bill Chen David John Liu emma',
    tipKind: '易错警示',
    tipText: '默认字符串排序按 ASCII 码区分大小写，所有大写字母（65–90）都排在小写字母（97–122）之前，所以 emma 排最后！',
    topics: ['code', 'pitfall'],
    deepExplanation:
      '① push_back("Chen") → Alex emma John David AJ Chen；② push_front("Liu") → Liu Alex emma John David AJ Chen；③ advance(it, 3) 指向索引 3（John），insert 插在 John 之前；④ sort() 按 ASCII 字典序排列，\'A\'(65)..\'L\'(76) 全小于 \'e\'(101)，最终输出 AJ Alex Bill Chen David John Liu emma。',
    strictExamNote: 'ASCII 排序陷阱：首字母小写的 "emma" 不会排在 "David" 和 "John" 之间，而是排在所有大写开头的名字之后。',
  },
  {
    id: 1061,
    course: 'engr3200',
    chapter: '课程源码精读',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'CallByReferenceDemo/CallByReferenceDemo.cpp',
    isNew: false,
    isDoubt: true,
    isOfficial: true,
    stemParagraphs: [
      '追踪课程源码 CallByReferenceDemo.cpp：依次调用 foo(x) 和 foo1(x) 后，main 中 x 的值各为多少？',
    ],
    codeBlock: `void foo(int x) { x = x - 15; }
void foo1(int& x) { x = x - 5; }
int main() {
    int x = 20;
    foo(x);
    // (1) 此时 x 的值
    foo1(x);
    // (2) 此时 x 的值
}`,
    blanks: [
      {
        index: 1,
        label: '(1) 调用 foo(x) 后 x 的值',
        accepted: ['20'],
        strictAnswer: '20',
      },
      {
        index: 2,
        label: '(2) 调用 foo1(x) 后 x 的值',
        accepted: ['15'],
        strictAnswer: '15',
      },
    ],
    answerText: '(1) 20；(2) 15',
    tipKind: '讲义纠偏',
    tipText: '源码第 162 行在 foo1(x) 后错把输出文案复制成 "after we call by value"，读代码必须以函数签名 int& 为准。',
    topics: ['code', 'pitfall'],
    deepExplanation:
      'foo(int x) 按值传递，只改动局部栈副本，返回后 main::x 保持 20；foo1(int& x) 按引用传递，直接绑定 main::x 原地址，执行 20 - 5 = 15 写回原变量。',
    strictExamNote: '老师源码笔误（CallByReferenceDemo.cpp 第 162 行）：调用按引用传递的 foo1(x) 后，打印提示语误写成 "by value"，切勿被打印文案误导。',
  },
  {
    id: 1062,
    course: 'engr3200',
    chapter: '课程源码精读',
    rawType: '简答',
    score: 4,
    scoreLabel: '4 分',
    sourceTag: 'ReadFileDemo.cpp & FileIODemo2.cpp',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '结合 ReadFileDemo.cpp 与 FileIODemo2.cpp 回答：① 为什么推荐用 while (getline(inFile, line)) 而不用 while (!inFile.eof())？② 把 ofstream("a.txt") 改为追加写入应传什么标志？③ FileIODemo2.cpp 中若用户输入小写 \'y\' 会发生什么？',
    ],
    rubricKeywords: [
      '重复|多打印|多处理|读取失败|越过文件尾|置位',
      'ios::app',
      '结束|退出|区分大小写|小写',
    ],
    answerText:
      '① eof() 仅在尝试越过文件尾读取失败后才置位，用 while (!eof()) 会导致最后一行重复处理一次；② 追加标志为 ios::app；③ FileIODemo2.cpp 条件写 while (c == \'Y\') 区分大小写，输入小写 \'y\' 会直接结束循环。',
    tipKind: '易错警示',
    tipText: '默认 ofstream 打开即清空（ios::trunc）；判断继续输入的字符若没处理大小写，输 \'y\' 会直接退出。',
    topics: ['io', 'code', 'pitfall'],
    deepExplanation:
      'ReadFileDemo.cpp 采用安全惯用法 while (getline(inFile, line)) 先读再判状态；打开追加写使用 ofstream out("a.txt", ios::app);；FileIODemo2.cpp 第 184 行仅判断 c == \'Y\'，且 cin >> name >> grade 不支持含空格姓名、输入 A+ 还会把 + 残留到后续 cin >> c。',
    strictExamNote: '源码细节提醒：FileIODemo2.cpp 区分大小写只认大写 \'Y\'；另外 ReadFileDemo.cpp 反复运行会不断往 example.txt 末尾重复追加相同两行。',
  },
  {
    id: 1063,
    course: 'engr3200',
    chapter: '课程源码精读',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'FinalReview/FinalReview.cpp',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '精读 FinalReview.cpp 的 main() 片段，填写 arr[1] 与 arr[3] 的值以及 f1(arr[1], arr[3]) 的输出：',
    ],
    codeBlock: `int f1(int x, int y) { return x + y; }
int main() {
    int x = 0;
    cout << " is: " << x << endl;
    cout << " & x is " << &x;
    int arr[] = {1, 3, 4, 1, 6};
    cout << f1(arr[1], arr[3]);
}`,
    blanks: [
      {
        index: 1,
        label: '(1) arr[1] 与 arr[3] 的值（空格分隔）',
        accepted: ['3 1', '3, 1', '3,1'],
        strictAnswer: '3 1',
      },
      {
        index: 2,
        label: '(2) f1(arr[1], arr[3]) 的输出值',
        accepted: ['4'],
        strictAnswer: '4',
      },
    ],
    answerText: '(1) 3 1；(2) 4',
    tipKind: '易错警示',
    tipText: '数组下标从 0 开始：arr[1] 是 3 不是 1，arr[3] 是 1 不是 4；另外打印 &x 后没换行，4 会紧贴地址末尾输出。',
    topics: ['finalreview', 'code'],
    deepExplanation:
      'arr[0]=1, arr[1]=3, arr[2]=4, arr[3]=1, arr[4]=6，因此 f1(arr[1], arr[3]) = f1(3, 1) = 4。注意源码中打印 &x 时未加 endl 或空格，导致 4 直接拼在十六进制地址字符串后面；且 pass_array/formatCode/PointerDemo 在 main() 中均未被调用。',
  },
  {
    id: 1064,
    course: 'engr3200',
    chapter: '课程源码精读',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'FinalReview/FinalReview.cpp',
    isNew: false,
    isDoubt: true,
    isOfficial: true,
    stemParagraphs: [
      '精读 FinalReview.cpp 的 formatCode 函数，写出调用 formatCode("CS 101!") 的返回值，以及在 GCC/Clang 下直接编译该文件通常因缺少哪行头文件而报错：',
    ],
    codeBlock: `string formatCode(string str) {
    string result = "";
    for (char c : str) {
        if (isdigit(static_cast<unsigned char>(c))) {
            continue;
        } else if (c == ' ') {
            result += '_';
        } else {
            result += c;
        }
    }
    return result;
}`,
    blanks: [
      {
        index: 1,
        label: '(1) formatCode("CS 101!") 返回值',
        accepted: ['CS_!', '"CS_!"'],
        strictAnswer: 'CS_!',
      },
      {
        index: 2,
        label: '(2) 缺失的头文件包含指令',
        accepted: ['#include <cctype>', '#include<cctype>', '<cctype>', 'cctype'],
        strictAnswer: '#include <cctype>',
      },
    ],
    answerText: '(1) "CS_!"；(2) #include <cctype>',
    tipKind: '讲义纠偏',
    tipText: 'formatCode 只跳过数字并把空格换下划线，保留字母与标点；static_cast<unsigned char>(c) 可防负 char 传给 isdigit 触发 UB。',
    topics: ['finalreview', 'code', 'pitfall'],
    deepExplanation:
      '逐字符追踪：\'C\'→"C"、\'S\'→"CS"、\' \'→"CS_"、\'1\'/\'0\'/\'1\' 命中 isdigit 执行 continue 跳过、\'!\'→"CS_!"。源码只包含了 <iostream> 和 <string>，依赖 MSVC 间接包含，在 GCC/Clang 下需显式补上 #include <cctype>。',
    strictExamNote: '源码缺头文件（FinalReview.cpp）：使用了 isdigit() 却未写 #include <cctype>；手写 C++ 代码时涉及 isdigit/tolower/isalpha 务必显式包含 <cctype>。',
  },
  {
    id: 1065,
    course: 'engr3200',
    chapter: '课程源码精读',
    rawType: '简答',
    score: 4,
    scoreLabel: '4 分',
    sourceTag: 'FinalReview/FinalReview.cpp',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '在 FinalReview.cpp 的 pass_array(int a[], int size) 函数中，能否去掉 size 参数改在函数体内用 sizeof(a) / sizeof(a[0]) 计算数组长度？请说明原因。',
    ],
    rubricKeywords: [
      '不能|不可以|不行|否',
      '退化|指针|int*',
      'sizeof|指针大小|指针字节|8',
    ],
    answerText:
      '不能。数组作为函数形参时会退化为指向首元素的指针（int*），函数内部 sizeof(a) 得到的是指针本身的字节数（64 位平台通常为 8 字节），而不是整个数组占用的总字节数。',
    tipKind: '易错警示',
    tipText: 'sizeof(arr)/sizeof(arr[0]) 仅在数组原始定义作用域内有效，传入函数后立即失效。',
    topics: ['finalreview', 'pointer', 'code'],
    deepExplanation:
      '在函数参数列表中 int a[] 与 int* a 完全等价，数组长度信息在传参时丢失，因此必须在形参中显式传入 int size。',
  },
  {
    id: 1066,
    course: 'engr3200',
    chapter: '课程源码精读',
    rawType: '代码补全',
    score: 3,
    scoreLabel: '3 分',
    sourceTag: 'FinalReview/FinalReview.cpp',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '补全 FinalReview.cpp 中 PointerDemo() 末尾释放堆数组并置空指针的两行安全代码：',
    ],
    codeBlock: `void PointerDemo() {
    int n;
    cin >> n;
    int* d_arr = new int[n];
    int _sum = 0;
    for (int i = 0; i < n; i++) {
        cin >> d_arr[i];
        _sum += d_arr[i];
    }
    cout << "The Sume of elements is : " << _sum << endl;
    ____(1)____   // 释放动态数组
    ____(2)____   // 置空防悬空指针
}`,
    blanks: [
      {
        index: 1,
        label: '(1) 释放动态数组',
        accepted: ['delete[] d_arr;', 'delete [] d_arr;'],
        strictAnswer: 'delete[] d_arr;',
      },
      {
        index: 2,
        label: '(2) 指针置空',
        accepted: ['d_arr = nullptr;', 'd_arr=nullptr;'],
        strictAnswer: 'd_arr = nullptr;',
      },
    ],
    answerText: '(1) delete[] d_arr;；(2) d_arr = nullptr;',
    tipKind: '易错警示',
    tipText: '切勿漏写 [] 写成 delete d_arr;；另外 PointerDemo() 相比 PointersDemo_2 少了输入校验 while (n <= 0)，但多了安全置空 nullptr。',
    topics: ['finalreview', 'pointer', 'code', 'pitfall'],
    deepExplanation:
      'new int[n] 必须与 delete[] d_arr; 成对出现，随后立即 d_arr = nullptr; 避免悬空指针。对比 PointersDemo_2.cpp：PointerDemo() 少做了 n <= 0 正数校验，但正确做了置空且没有释放后继续解引用。',
    strictExamNote: '源码对比提醒：PointerDemo() 注释要求输入正整数 n 但代码漏了 while (n <= 0) 校验（且输出字符串把 Sum 拼成了 Sume）。',
  },
  {
    id: 1067,
    course: 'engr3200',
    chapter: '课程源码精读',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'PointersDemo_1/PointersDemo_1.cpp',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: ['追踪 PointersDemo_1.cpp 的指针别名双向修改，依次填写三处结果：'],
    codeBlock: `int x = 44;
int* ptr = &x;
*ptr = 55;
// (1) 此时 x 的值
x = 100;
// (2) 此时 x 的值；(3) 此时 *ptr 的值`,
    blanks: [
      {
        index: 1,
        label: '(1) *ptr = 55 后 x 的值',
        accepted: ['55'],
        strictAnswer: '55',
      },
      {
        index: 2,
        label: '(2) x = 100 后 x 的值',
        accepted: ['100'],
        strictAnswer: '100',
      },
      {
        index: 3,
        label: '(3) x = 100 后 *ptr 的值',
        accepted: ['100'],
        strictAnswer: '100',
      },
    ],
    answerText: '(1) 55；(2) 100；(3) 100',
    tipKind: '易错警示',
    tipText: 'ptr 存放的是 x 的地址而不是值的拷贝，修改 x 或 *ptr 读写的是同一块内存。',
    topics: ['pointer', 'code'],
    deepExplanation:
      'int* ptr = &x; 使 ptr 指向栈变量 x。执行 *ptr = 55; 直接把 x 的内存改为 55；再执行 x = 100; 后，解引用 *ptr 读到的也是 100。',
  },
  {
    id: 1068,
    course: 'engr3200',
    chapter: '课程源码精读',
    rawType: '简答',
    score: 4,
    scoreLabel: '4 分',
    sourceTag: 'PointersDemo_2/PointersDemo_2.cpp',
    isNew: false,
    isDoubt: true,
    isOfficial: true,
    stemParagraphs: [
      '精读 PointersDemo_2.cpp 以下片段（假设输入 size = 3）：① 释放前输出什么？② delete []arr; 后再循环输出 *(p + j) 属于什么错误？③ 应如何修复？',
    ],
    codeBlock: `typedef int* IntPtr;
IntPtr arr = new int[size];
IntPtr p = arr;
for (int i = 0; i < size; i++) arr[i] = i * i;
// 打印 arr[i] / p[j] / *(p + j) ...
delete []arr;
for (int j = 0; j < size; j++)
    cout << *(p + j) << " ";`,
    rubricKeywords: [
      '0 1 4|0,1,4|014',
      'Use-After-Free|UAF|悬空指针|dangling|未定义行为|UB',
      '删除|删掉|不再读取|nullptr',
    ],
    answerText:
      '① 释放前三次遍历均输出 0 1 4；② delete []arr; 后 arr 与 p 指向的同一块堆内存已归还系统，继续解引用 *(p + j) 属于 Use-After-Free（悬空指针读取 / 未定义行为 UB）；③ 删除释放后的循环读取，并将 arr = nullptr; p = nullptr;。',
    tipKind: '讲义纠偏',
    tipText: 'p 和 arr 是同一堆块的别名，delete[] arr 后 p 也立刻失效，绝不能再通过 p 读取。',
    topics: ['pointer', 'code', 'pitfall'],
    deepExplanation:
      'i = 0, 1, 2 时 i * i 依次为 0, 1, 4。p = arr 仅拷贝了堆首地址，并未分配新内存；因此 delete []arr; 释放堆块后，arr 与 p 同时变成悬空指针，后续解引用 *(p + j) 是典型的 Use-After-Free 严重 UB。',
    strictExamNote: '老师源码严重 UB（PointersDemo_2.cpp 第 1526–1529 行）：delete []arr; 后未置空且继续读 *(p + j)，考试见到释放后解引用一律判 Use-After-Free / 悬空指针。',
  },
  {
    id: 1069,
    course: 'engr3200',
    chapter: '课程源码精读',
    rawType: '填空',
    score: 2,
    scoreLabel: '2 分',
    sourceTag: 'OOPDemo/OOPDemo.cpp',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '计算 OOPDemo.cpp 中多态容器 vector<unique_ptr<Shape>> shapes 依次遍历 4 个对象时输出的 Area 与 Perimeter 数值（每空按「Area Perimeter」以空格分隔）：',
    ],
    codeBlock: `shapes.push_back(make_unique<Rectangle>(5.0, 10.0));
shapes.push_back(make_unique<Rectangle>(20.0, 4));
shapes.push_back(make_unique<Triangle>(6.0, 8.0, 10.0));
shapes.push_back(make_unique<Square>(10.0));
for (const auto& shape : shapes) {
    cout << "Area: " << shape->area() << " Perimeter: " << shape->perimeter() << endl;
}`,
    blanks: [
      {
        index: 1,
        label: '(1) Rectangle(5.0, 10.0) 的 Area Perimeter',
        accepted: ['50 30', 'Area: 50 Perimeter: 30', '50, 30', '50,30'],
        strictAnswer: '50 30',
      },
      {
        index: 2,
        label: '(2) Rectangle(20.0, 4) 的 Area Perimeter',
        accepted: ['80 48', 'Area: 80 Perimeter: 48', '80, 48', '80,48'],
        strictAnswer: '80 48',
      },
      {
        index: 3,
        label: '(3) Triangle(6.0, 8.0, 10.0) 的 Area Perimeter',
        accepted: ['24 24', 'Area: 24 Perimeter: 24', '24, 24', '24,24'],
        strictAnswer: '24 24',
      },
      {
        index: 4,
        label: '(4) Square(10.0) 的 Area Perimeter',
        accepted: ['100 40', 'Area: 100 Perimeter: 40', '100, 40', '100,40'],
        strictAnswer: '100 40',
      },
    ],
    answerText: '(1) 50 30；(2) 80 48；(3) 24 24；(4) 100 40',
    tipKind: '考点提示',
    tipText: 'Shape 含纯虚函数 area()=0 / perimeter()=0 不可直接实例化，但可通过基类指针容器实现运行时多态分派。',
    topics: ['oop', 'code', 'finalreview'],
    deepExplanation:
      '① Rectangle(5, 10)：Area = 5×10 = 50，Perimeter = 2×(5+10) = 30；② Rectangle(20, 4)：Area = 80，Perimeter = 48；③ Triangle(6, 8, 10) 是直角三角形（或海伦公式 s=12, √(12×6×4×2)=24）：Area = 24，Perimeter = 24；④ Square(10) 委托构造 Rectangle(10, 10)：Area = 100，Perimeter = 40。',
  },
  {
    id: 1070,
    course: 'engr3200',
    chapter: '课程源码精读',
    rawType: '简答',
    score: 4,
    scoreLabel: '4 分',
    sourceTag: 'OOPDemo/Shape.h, Square.h, OOPDemo.cpp',
    isNew: false,
    isDoubt: false,
    isOfficial: true,
    stemParagraphs: [
      '结合 OOPDemo 多文件工程回答：① Shape 基类中 virtual ~Shape() = default; 为什么必需？② explicit Square(double side) 禁止了哪种写法？③ 能否在 for (const auto& shape : shapes) 循环里调用 shape->dipslayInfo()？',
    ],
    rubricKeywords: [
      '析构|部分析构|派生类|UB|未定义',
      '隐式转换|隐式构造|Square s = 5|Square s=5',
      '不能|不可以|非虚|未声明|virtual',
    ],
    answerText:
      '① 虚析构函数确保通过基类指针（如 unique_ptr<Shape>）销毁派生对象时能正确调用派生类析构函数，避免部分析构/UB；② explicit 禁止单参数隐式类型转换（如 Square s = 5.0;）；③ 不能，因为 Shape 基类未声明 virtual dipslayInfo()（且源码拼写确实为 dipslayInfo），非虚接口不能经基类指针多态调用。',
    tipKind: '易错警示',
    tipText: '基类指针只能调用基类声明过的虚接口；此外 OOPDemo 源码漏写了 #include <memory>（unique_ptr）与 <cstdlib>（exit）。',
    topics: ['oop', 'code', 'pitfall'],
    deepExplanation:
      '① 多态基类必须声明 virtual 析构函数；② explicit 强制显式构造 Square s(5.0);；③ dipslayInfo() 仅定义在 Rectangle/Triangle 中且非虚函数，shape 静态类型是 const unique_ptr<Shape>&，编译器在 Shape 中找不到该方法会直接报错。',
    strictExamNote: '源码细节提醒：OOPDemo 工程中 Rectangle/Triangle 函数名拼写为 dipslayInfo()，且 OOPDemo.cpp 缺 #include <memory>、Rectangle/Triangle 缺 #include <cstdlib>。',
  },
];

export const ENGR_QUESTION_BY_ID = new Map<number, StudyQuestion>(
  ENGR_QUESTIONS.map((q) => [q.id, q]),
);
