import type {
  EngrLectureNote,
  EngrProgramEntry,
  LangCompareRow,
} from '../types/engr';

export const ENGR_LECTURE_NOTES: readonly EngrLectureNote[] = [
  {
    id: 'l1',
    chapter: 'L1 C++ 入门',
    shortCode: 'L1',
    titleEn: 'Lecture 1: Introduction to C++',
    titleZh: 'C++ 入门与程序开发基础',
    sourceInfo: 'Lecture_1_Intro_to_C++.md（58 slides，对应教材 Ch.1 + Ch.2.1–2.2）',
    keyPoints: [
      '计算机系统五大硬件组件（Slides 4–5）：Input devices、Output devices、Processor (CPU)、Main memory（存放运行中程序）、Secondary memory（磁盘等永久存储）；Software 包含 Editors、Translators、System Managers 与 Operating System（负责资源分配与响应运行请求，Slide 10）。',
      '主存编址与二进制解释（Slides 6, 8–9）：主存按字节（byte）编号为 address，多字节数据取首字节地址并占用连续字节。同一字节 01000001（Hex 41）可被解释为字符 \'A\'、十进制 65 或指令，取决于当前指令；ASCII 是字符的数值编码。',
      '语言层级与编译链接流程（Slides 12–14, 16, 53）：Low-level（Assembly → Machine language 0/1）；High-level（C/C++/Java/Python）依次经 Preprocessor（合并头文件）→ Compiler（将 .cpp 译为 .o/.obj 目标代码）→ Linker（合并目标代码与预编译库例程生成 .exe 可执行文件）。',
      '问题求解四步法与 SDLC（Slides 20–23, 34）：区分 Algorithm（精确步骤）与 Program（语言实现）；四步为明确输入输出 → 设计算法与测试数据 → 编码并编译查错 → 样本验证（测试能发现错误，但不能保证无错）；SDLC 为 Analysis → Design → Implementation → Maintenance & Debug。',
      'C++ 最小程序结构与命名空间（Slides 33, 36）：#include <iostream> 引入 cin/cout 定义；写 using namespace std; 后可直接用 cout，否则必须借助作用域解析符 :: 写为 std::cout。',
      '变量、标识符与赋值（Slides 37–42）：变量是内存位置的名字（可覆写但无法真正擦除）；Identifier 首字符为字母或 _，后续为字母/数字/_，禁空格与关键字；初始化支持 double mpg = 26.3; 与 double mpg(26.3); 两种写法；赋值左侧只能是单个变量。',
      '三类错误与语言演进（Slides 46–48, 57–58）：Syntax error（编译期发现，报错行号未必精确）、Run-time error（运行期检测）、Logic error（算法错误，计算机无法发现、最难排查）。语言脉络：BCPL → B → C（Dennis Ritchie, 1970s）→ C++（Bjarne Stroustrup, 1980s，引入 OOP）。',
    ],
    snippetLabel: 'L1 标准最小程序与两种变量初始化（Slides 33–41）',
    snippetCode: `#include <iostream>
using namespace std; // 若省略则须写 std::cout / std::endl

int main() {
    int sum;
    int n = 100, a = 1, b = 100;
    sum = n * (a + b) / 2; // 高斯求和：5050
    cout << "Sum of first " << n << " integers is " << sum << endl;

    double mpg = 26.3, area(0.0), volume; // 等号初始化与括号初始化
    return 0;
}`,
    pitfalls: [
      'Compiler vs Linker 易混（Slides 14, 16）：Compiler 只把 .cpp 译成 .o/.obj，把目标代码与预编译库合并成 .exe 的是 Linker。',
      '错误归类高频坑（Slides 47–48）：编译通过且正常运行结束但算出错误答案，属于 Logic error，不是 Run-time error。',
      '标识符与未初始化（Slides 37–38, 41）：12_34（数字开头）、**sum（非法符号）、total weight（含空格）均非法；局部声明不初始化不会自动清零，内存保留旧值。',
      '讲义原文笔误纠偏（Slide 25）：1~100 求和 C++ 示例写成 for (i=0; i<100; i++) sum+=i;，实际只加了 0..99（得 4950 而非 5050），且 C++ 没有 Python/MATLAB 式的内置 sum()（Slide 28）。',
    ],
    comparisons: [
      {
        title: '三类程序错误对比（Slides 46–48）',
        headers: ['错误类型', '产生原因', '检测主体 / 时机', '典型示例'],
        rows: [
          ['Syntax error', '违反语言语法规则', 'Compiler / 编译期（行号可能偏移）', '漏写分号 ; 或括号不配对'],
          ['Run-time error', '运行中触发非法操作', '计算机 / 运行期', '整数除以 0（衔接 L3）'],
          ['Logic error', '算法或公式设计错误', '计算机无法发现，最难定位', '循环少算一项或公式写错'],
        ],
      },
    ],
    missingNote:
      '原提取文件缺图/空白页：Slides 7, 15, 30 为空白；Slide 17（Review on Data Storage）、26–27（Method 2/3）、31（MATLAB/Python/C++ 对比图）、32（Program Template）、39（Table 2.1 Keywords 完整表）及 Slides 50–56（Display 1.1–1.10 截图）未提取出内嵌图片，已按原文保留边界不脑补。',
  },
  {
    id: 'l2',
    chapter: 'L2 基础语法与 IO',
    shortCode: 'L2',
    titleEn: 'Chapter 2: C++ Basics',
    titleZh: '基础语法、流式 IO 与类型表达式',
    sourceInfo: 'Lecture_2_Basics.md（旧版 .ppt，333 text blocks，已滤除母版/版权/导航噪音）',
    keyPoints: [
      '变量声明与赋值含义（Blocks 15, 28, 30, 39）：变量可在 main() 开头或首次使用前声明；= 是赋值而非数学相等，numberOfBars = numberOfBars + 3; 表示取旧值加 3 覆盖自身。',
      'cout 输出与定点格式化（Blocks 51–71）：<< 为插入运算符，字符串须双引号 "..."；转义序列含 \\n、\\t、\\\\、\\"；double 默认格式不定，固定两位小数须配齐 cout.setf(ios::fixed); cout.setf(ios::showpoint); cout.precision(2);。',
      'cin 输入与空白跳过（Blocks 74–80, 119）：>> 为提取运算符，多项输入以空白分隔、按 Enter 提交；读取 char 时同样跳过空格与换行（输入 "J   D" 与 "JD" 结果完全一致）。',
      '基础数据类型与 C++11 auto（Blocks 90–123）：int 精确无小数；double 近似存储，支持科学计数法（如 3.41e1、5.89e-6，指数不可带小数点）；short/long 常为 2/4 字节，float/long double 约 7/19 位有效数字；C++11 支持定宽整数与 auto 推导（auto x = 2.4 * 10; 推为 double）；string 须 #include <string>。',
      '隐式类型转换与兼容（Blocks 127–137）：double 赋给 int 直接截断小数（2.99 → 2）；int 赋给 double 安全补小数（2 → 2.0）；char 与 int、bool 与 int（非零 → true, 0 → false）可互转但讲义不推荐。',
      '算术运算与复合赋值（Blocks 140–160）：+ - * / % 中全 int 得 int、含 double 得 double；整数 / 截断不四舍五入，% 求整数余数；简写支持 +=、*=、/=、%=（如 remainder %= (cnt1 + cnt2);）。',
      '简单控制流预览与死循环警示（Blocks 165–237）：预览 if-else、复合语句 {}、比较符（双符号间禁空格）、&&/||/!、while/do-while 与 ++/--；若步长为 2（x=1; x+=2），循环条件写 x != 12 会跳过 12 变死循环，应改 x < 12。',
      '代码风格与 const 命名常量（Blocks 242–254）：合理空行缩进、// 与 /* ... */ 注释；用 const int WINDOW_COUNT = 10; 声明只读常量（全大写惯例），运行期不可再赋值。',
    ],
    snippetLabel: 'L2 定点小数输出、科学计数法与复合赋值（Blocks 71, 96, 160）',
    snippetCode: `cout.setf(ios::fixed);
cout.setf(ios::showpoint);
cout.precision(2);

const int WINDOW_COUNT = 10;
double rate = 5.89e-6;            // 合法科学计数法（指数禁含小数点）
auto x = 2.4 * 10;                // C++11 auto 推导为 double (24.0)
remainder %= (cnt1 + cnt2);       // 等价 remainder = remainder % (cnt1 + cnt2);`,
    pitfalls: [
      '整数除法截断（Blocks 143, 149）：double q = 5 / 3; 先按 int/int 截断为 1，再转存为 1.0，绝不四舍五入。',
      '\'a\' vs "a" 与未格式化 double（Blocks 68, 112）：\'a\' 是 char、"a" 是 string 不可混用；double price = 78.5; 未设 fixed/showpoint/precision(2) 时最不可能输出 $78.50。',
      'cin >> char 跳过空格（Block 119）：cin >> c1 >> c2; 面对输入 J   D 会跳过中间空格，得到 c1=\'J\'、c2=\'D\'。',
      '双字符运算符禁插空格：= =、! =、| | 均非法（旧版 PPT 排版偶现视觉间距，但正文明确声明 No spaces allowed between the symbols!）。',
    ],
    comparisons: [
      {
        title: 'int vs double 运算与赋值规则（Blocks 127–152）',
        headers: ['表达式 / 赋值', '运算规则', '示例与结果'],
        rows: [
          ['int / int', '整数除法，直接截断小数（不四舍五入）', '5 / 3 → 1'],
          ['double / int 或 int / double', '浮点除法，保留小数', '5.0 / 3 → 1.6666…'],
          ['int % int', '整数除法的余数', '5 % 3 → 2'],
          ['double → int 赋值', '类型不匹配，截断小数部分', 'int v = 2.99; → 2'],
          ['int → double 赋值', '安全提升，补小数部分', 'double v = 2; → 2.0'],
        ],
      },
    ],
    missingNote:
      '旧版 .ppt 含大量母版与导航噪音（Blocks 1–6 及 262–333）；Block 66 待输出表格图、Block 115 C++11 定宽整数对照表及全部 Display 2.1–2.17（共 17 个）代码/字节范围/优先级表图片未提取。',
  },
  {
    id: 'l3',
    chapter: 'L3 分支结构',
    shortCode: 'L3',
    titleEn: 'Lecture 3: C++ Branches',
    titleZh: '布尔表达式、短路求值与多路分支',
    sourceInfo: 'Lecture_3_C++_Branches.md（47 slides，对应教材 Ch.2.4, Ch.3.1–3.2）',
    keyPoints: [
      '关系与逻辑运算符（Slides 9–12, 18）：关系符 ==, !=, <, <=, >, >=；逻辑符 &&（AND）、||（OR）、!（NOT）；bool 类型取值 true/false。',
      '布尔表达式默认优先级（Slide 18）：无括号时优先级从高到低依次为：!（最高）→ 关系运算符（<, >, == 等）→ && → ||（最低）。',
      '链式不等式拆分（Slides 13, 22）：数学区间 x < y < z 在 C++ 中必须拆写为 (x < y) && (y < z)，否则先求值 x < y 得 0/1 再与 z 比较导致逻辑恒真或错判。',
      '短路求值（Short-Circuit Evaluation，Slides 21–22）：&& 左假不求右，|| 左真不求右。工程中用于把防错前置，如 if ((kids != 0) && (pieces / kids >= 2)) 避免除零崩溃。',
      'bool 与 int 互通触发的 ! 优先级陷阱（Slide 23）：非零为 true、0 为 false；(! time > limit) 实际按 (!time) > limit 求值，想否定比较必须加括号写 !(time > limit)。',
      '嵌套 if-else 与悬空 else（Slides 26–36）：编译器忽略缩进，总把 else 与最近的前一个未配对 if 绑定；消除歧义或多语句分支须用 {}，互斥条件优先整理为 if / else if / else 链。',
      'switch 语句与块作用域遮蔽（Slides 37–44）：switch 控制表达式只允许 bool、整数或 char；case 后漏写 break 会顺序穿透（可用于合并 case \'A\': case \'a\':）；无匹配走 default（可省略）；Slide 44 另考查 {} 内部局部变量的遮蔽（shadowing）。',
    ],
    snippetLabel: 'L3 短路保护与 switch 穿透合并（Slides 21, 37–41）',
    snippetCode: `if ((kids != 0) && (pieces / kids >= 2)) {
    cout << "Enough pieces for everyone.\\n";
}

switch (grade) {
    case 'A':
    case 'a':
        cout << "Excellent.\\n";
        break;
    default:
        cout << "Invalid grade.\\n";
}`,
    pitfalls: [
      '= vs == 静默陷阱（Slide 14）：if (x = 3) 会顺利编译，先改写 x 为 3，表达式值 3（非零即 true）使分支恒成立。',
      '短路顺序写反直接崩（Slide 22）：count = 0 时 ((limit / count) > 7) || (limit < 15) 先算除零触发 Run-time error，必须把保护条件放左侧。',
      '悬空 else 无视缩进（Slide 29）：if (a) if (b) S1; else S2; 中 else 绑定 if (b)，哪怕排版与 if (a) 对齐。',
      '讲义原文笔误纠偏（Slide 22 第 3 题）：题干先给出区间 2 < x < 5，后半句提问却误写成 "between 2 and 3"。',
    ],
    comparisons: [
      {
        title: '=（赋值）vs ==（相等比较）（Slide 14）',
        headers: ['对比维度', '=（赋值运算符）', '==（相等比较运算符）'],
        rows: [
          ['核心作用', '把右侧值写入左侧变量', '比较左右两侧值是否相等'],
          ['表达式返回值', '被赋进去的值（非零即视为 true）', 'bool 值（true / false）'],
          ['误用于 if (x = 3)', '编译通过！篡改 x = 3 且条件恒为真', '正确写法应为 if (x == 3)'],
        ],
      },
      {
        title: 'if-else if-else vs switch（Slides 35–42）',
        headers: ['对比维度', 'if-else if-else', 'switch'],
        rows: [
          ['条件类型', '任意布尔表达式（支持范围、浮点、组合逻辑）', '仅限 bool、整数、char 的离散常量等值匹配'],
          ['分支结束行为', '命中后自动跳过其余分支', '须显式写 break，否则穿透执行下一 case'],
          ['兜底分支', 'else', 'default（省略且无匹配时什么也不做）'],
        ],
      },
    ],
    missingNote:
      '原提取文件缺图/空白页：Slide 8（程序与输出图）、Slide 13 末尾 p/r 输出例码图、Slide 16、Slide 19（Precedence Rules 完整表）、Slides 30/32（运行结果与加括号对比图）、Slides 38–39（Display 3.6 代码图）及 Slides 45–47 未提取。',
  },
  {
    id: 'l4',
    chapter: 'L4 循环与校验',
    shortCode: 'L4',
    titleEn: 'Lecture 4: C++ Loops',
    titleZh: '三种循环、自增自减、流程中断与循环调试',
    sourceInfo: 'Lecture_4_C++_Loops.md（44 slides，对应教材 Ch.3 循环专题）',
    keyPoints: [
      '循环三要素（Slides 2–3, 5, 9）：Initialization action（初始化）、Boolean expression（继续条件）、Update action（更新步进）；每次执行循环体称为一次 iteration。',
      'for 循环（Slides 4–8, 19–20）：已知次数或固定步长的计数循环首选，将初始化、条件、更新集中在 for (init; cond; update) 头部。',
      'while 循环（Slides 9, 11–12, 19–20）：先判条件后进循环体，首次条件即假时执行 0 次；update 语句必须显式写在循环体内，否则易死循环。',
      'do-while 循环（Slides 13–15, 20）：先执行循环体再判条件，保证至少执行 1 次，最适合输入合法性校验（input data validation）；结尾 while (cond); 必须带分号。',
      '前置与后置 ++/--（Slides 16–17）：单独成句无区别；在表达式中，number++ 先用旧值再自增，++number 先自增再用新值（-- 同理）。',
      'break、continue 与嵌套循环（Slides 21–24, 30）：break 立刻退出当前所在最内层循环（不退出外层）；continue 跳过本次循环体剩余语句并直接开始下轮迭代。',
      '累加累乘、终止策略与调试（Slides 25–35, 44）：sum 初值 0、product 初值 1；输入循环常见终止法为 List headed by size、Ask before iterating、Sentinel value（哨兵值读入但不处理）；针对 Off-by-one 与 Infinite loop，讲义推荐插临时 cout 追踪变量。',
    ],
    snippetLabel: 'L4 2..5 累乘最终修正版（避免提前自增与 Off-by-one，Slide 35）',
    snippetCode: `int next = 2, product = 1;
while (next <= 5) {
    product = product * next; // 先用当前 next 计算
    next++;                   // 再步进，避免漏乘 2 或漏乘 5
}
// 结束时 next == 6, product == 120`,
    pitfalls: [
      'for 头部末尾误加分号（Slide 8）：for (int count = 1; count <= 10; count++); cout << "Hello\\n"; 循环体变成空语句，最终只打印 1 次 Hello。',
      'Off-by-one 与提前自增（Slides 32–35）：先 next++ 再 product *= next 会漏乘初值 2；改为后置更新但条件仍写 next < 5 又漏乘 5，必须用 next <= 5。',
      '讲义原文严重 Bug 纠偏（Slide 28）：原文写出 while (( ans = \'Y\') || (ans = \'y\'))，误用赋值 = 替代 ==，会覆盖 ans 并导致死循环。',
      '讲义原文两处细节瑕疵（Slides 14, 29）：Slide 14 的 do-while 实际输出带尾随逗号 "0, 1, 2, 3, 4, 5, "（注释漏写末尾逗号）；Slide 29 提示非负整数循环，条件却写 while (number > 0) 导致输入 0 提前终止。',
      '讲义编号笔误（Slide 7）：第 3 小题题号在原文被误标为 30。',
    ],
    comparisons: [
      {
        title: '前置 ++n/--n vs 后置 n++/n--（Slides 16–17）',
        headers: ['表达式（初值）', '表达式求值结果', '执行后变量值', '讲义原例输出'],
        rows: [
          ['2 * (n++)（n=2）', '先用旧值 2 → 得 4', 'n = 3', 'cout << n << " " << val; → 3 4'],
          ['2 * (++n)（n=2）', '先增为 3 → 得 6', 'n = 3', 'cout << n << " " << val; → 3 6'],
          ['val = n--（n=8）', '先用旧值 8', 'n = 7', 'cout << val << " " << n; → 8 7'],
          ['val = --n（n=8）', '先减为 7', 'n = 7', 'cout << val << " " << n; → 7 7'],
        ],
      },
      {
        title: 'while vs do-while vs for（Slides 19–20）',
        headers: ['循环结构', '条件检查时机', '最少执行次数', '末尾分号', '典型适用场景'],
        rows: [
          ['while', '每次循环体前', '0 次', '无', '通用循环、哨兵值读取、可能不执行的条件'],
          ['do-while', '每次循环体后', '1 次', '必须有 ;', '输入数据合法性校验、至少执行一次菜单'],
          ['for', '每次迭代前', '0 次', '无', '已知次数或固定步长的计数循环'],
        ],
      },
      {
        title: 'break vs continue（Slides 21–24）',
        headers: ['控制语句', '适用结构', '执行效果', '嵌套循环中的作用范围'],
        rows: [
          ['break', '循环 / switch', '立即终止并跳出当前结构', '仅退出最内层所在循环，不影响外层'],
          ['continue', 'for / while / do-while', '跳过本次剩余语句，直接开始下一次迭代', '仅作用于当前所在循环'],
        ],
      },
    ],
    missingNote:
      '原提取文件缺图/空白页：Slide 6（for 多语句体例码）、Slide 10、Slides 22/24（break/continue 例码图）、Slide 26（Product for-loop 例码图）、Slide 27 文字称 4 种终止法但仅提取出 3 条、Slides 37–43 为空页码。',
  },
  {
    id: 'l5',
    chapter: 'L5 函数与参数传递',
    shortCode: 'L5',
    titleEn: 'Lecture 5: C++ Functions (Parts 1 & 2)',
    titleZh: '库函数、自定义函数、作用域与值/引用传递',
    sourceInfo: 'Lecture_5_C++_Functions(Part_1).md（34 页）+ Part_2.md（32 页）',
    keyPoints: [
      '预定义数学库函数（Part 1）：#include <cmath> 提供 sqrt、pow、ceil、floor、sin/cos/tan、exp、log/log10；sqrt 传负数返回 -nan(ind)；讲义表把 abs 归于 cstdlib（详见陷阱纠偏）。',
      '函数声明（Prototype）与定义（Definition）：声明必须在首次调用前出现，写明返回类型、函数名与形参类型列表（形参名可省略，如 int findMax(int, int);）；函数定义可放调用前或调用后。',
      '按位置匹配实参（Part 1 Slide 21）：编译器只检查实参数量、类型与顺序是否匹配，绝不校验变量名或业务逻辑顺序（如把 received 与 minScore 传反仍能编译通过）。',
      'return 语句规范：非 void 函数每条执行路径都应有 return 返回值；void 函数可写裸 return; 提前退出（如遇到除零条件时中断）。',
      '块作用域与全局命名常量：函数体内部变量及形参均为局部变量，函数外不可访问，也不要在函数体内重复声明形参；const double PI = 3.14159; 定义在所有函数外，全局可见。',
      'void 函数调用方式：void 函数调用是独立语句（如 showResults(32.5, 0.3);），不能放进 cout << ... 等需要值的表达式中。',
      '值传递 vs 引用传递（Part 2）：call-by-value 复制实参值，改形参不动实参；call-by-reference 用 &（声明与定义两处都必须写）直接绑定实参变量，可修改实参或带回多个输出，实参必须是变量（禁字面量）；两者可在同一形参表混用。',
    ],
    snippetLabel: 'L5 全局常量、混合参数原型与提前退出（Part 1 & 2）',
    snippetCode: `const double PI = 3.14159; // 全局命名常量

// 值传递与引用传递混用：sum 与 product 作为输出参数带回结果
void calc(double a, double b, double c, double& sum, double& product);
void showResults(double f_degrees, double c_degrees);

void safeDivide(double num, double den) {
    if (den == 0.0) return; // void 函数可用裸 return; 提前退出
    cout << num / den << endl;
}`,
    pitfalls: [
      '隐藏的整数除法（Part 1）：double d = 11 / 2; 先算整数除法得 5，再存入 double，输出 5 而非 5.5。',
      '同类型实参顺序颠倒无告警：grade(minScore, received) 编译完全通过但算出错误等级。',
      '把 void 函数嵌入表达式：cout << showResults(f, c); 直接报编译错误。',
      '& 遗漏与讲义标准差异纠偏：引用传递的 & 漏写在声明或定义任一处都会签名不匹配；Part 1 Slide 8 表格将 abs(double) 归于 cstdlib、pow(a1,a2) 返回写为 "Same as a1"——[C++ 标准补全] double abs(double) 在 <cmath>（<cstdlib> 仅整数重载），pow(int, int) 标准返回 double。',
    ],
    comparisons: [
      {
        title: 'call-by-value（值传递）vs call-by-reference（引用传递）',
        headers: ['维度', 'call-by-value', 'call-by-reference（T&）'],
        rows: [
          ['实参要求', '变量、常量、字面量或表达式均可', '必须是可修改变量（禁止传 5 等字面量）'],
          ['形参语法', 'int var_par', 'int& ref_par（声明与定义都必须写 &）'],
          ['是否修改实参', '否（仅修改栈上的局部副本）', '是（直接读写实参原内存地址）'],
          ['典型用途', '纯输入计算，保护调用方数据不被改写', '读取输入（getInput）或一次带回多个输出（sum, product）'],
        ],
      },
    ],
    missingNote:
      'Part 1 缺图/空白页：Slides 9, 12, 17, 22–23, 29, 31–32, 34（含 Display 4.13/4.15 截图）且 Slide 6 有 "Int" 大写笔误；Part 2 缺图/空白页：Slides 4, 6, 8, 14–16, 18, 21, 23–25（含内存对比箭头图）, 27, 30–32，Overview 列出 Global variable 但正文未独立展开。',
  },
  {
    id: 'l6',
    chapter: 'L6 文件 IO 流',
    shortCode: 'L6',
    titleEn: 'Lecture 6: C++ File I/O Streams',
    titleZh: '文件输入输出流、打开校验与追加模式',
    sourceInfo: 'Lecture_6_C++File_IO_Stream.md（35 页；首页标题误标 Lecture 7）',
    keyPoints: [
      '流对象与头文件：#include <fstream> 提供文件输入流 ifstream 与文件输出流 ofstream；同时操作多个文件时，每个文件必须有独立的文件流对象。',
      '文本文件命名与默认路径（讲义口径）：读写 ASCII 文本文件，文件名避免空格和特殊字符；仅写文件名时默认在项目目录查找或创建，否则需提供完整路径。',
      '打开绑定与读写操作符：声明流对象后调用 .open("data.txt")（或构造时直接传文件名）；连接成功后用 >> 从 ifstream 读取、用 << 向 ofstream 写入，读文件时不要输出交互提示或回显。',
      '打开失败强制校验：.open() 失败时程序通常不报错并继续运行，必须紧接 if (inFile.fail()) { ... exit(1); }（或 !inFile.is_open()）；使用 exit(1) 须 #include <cstdlib>。',
      '预读循环读完整文件：讲义展示 priming read（先预读一条数据），再以 while (myDataFile.good()) 处理当前项并读取下一项（另见 ReadFileDemo.cpp 的 while (getline(inFile, line)) 惯用法）。',
      '关闭流与防覆盖策略：读写结束调用 .close() 以防异常退出损坏文件；若后续要读取刚写入的文件必须先 close() 输出流；写入前可先用 ifstream 试探文件是否已存在再决定覆写或追加。',
    ],
    snippetLabel: 'L6 文件读循环校验与 ios::app 追加写入',
    snippetCode: `#include <fstream>
#include <cstdlib> // exit(1)

ifstream inFile;
inFile.open("data.txt");
if (inFile.fail()) {
    cout << "Input file opening failed.\\n";
    exit(1);
}
int num;
inFile >> num; // priming read
while (inFile.good()) {
    cout << num << " ";
    inFile >> num;
}
inFile.close();

ofstream outFile;
outFile.open("data1.txt", ios::app); // 追加写；省略 ios::app 会清空原文件
outFile << "Apple " << 3.99 << endl;
outFile.close();`,
    pitfalls: [
      '默认 ofstream 清空原文件：直接 outFile.open("existing.txt") 会静默清空已有内容，保留原内容必须传 ios::app（讲义 Slide 34 称 ios::app 定义在 iostream，[C++ 标准补全] 实际定义于 <ios> 并被传递包含）。',
      '未 close() 立刻回读同一文件：输出缓冲区可能尚未刷盘，导致 ifstream 读不到刚写入的完整数据。',
      '讲义原文笔误纠偏：首页标题误写成 "Lecture 7– C++ I/O Streams"；Slide 16 注释误写 // myDataFile is a string variable（实为 ifstream 对象）；Slide 23 调用 tolower() 却漏了 #include <cctype>。',
    ],
    comparisons: [
      {
        title: 'ifstream vs ofstream vs ofstream + ios::app',
        headers: ['对象 / 模式', '数据流向', '目标文件已存在时', '目标文件不存在时'],
        rows: [
          ['ifstream', '文件 → 程序（只读）', '从文件开头顺序读取', '打开失败，.fail() 返回 true'],
          ['ofstream（默认）', '程序 → 文件（覆写）', '清空原有全部内容', '新建空文件'],
          ['ofstream + ios::app', '程序 → 文件（追加）', '保留原内容，在末尾追加', '新建空文件'],
        ],
      },
    ],
    missingNote:
      '原提取文件 Slides 21, 35 为空页或截图丢失；Slide 16 含 OCR/排版噪点 "fe / # few"。',
  },
  {
    id: 'l7a',
    chapter: 'L7A 数组',
    shortCode: 'L7A',
    titleEn: 'Lecture 7A: C++ Arrays',
    titleZh: '定长数组内存布局、越界风险与数组传参',
    sourceInfo: 'Lecture_7A_C++_Arrays.md（38 页；首页标题误标 Lecture 6A）',
    keyPoints: [
      '声明语法与下标范围：数组存放同类型元素集合，语法 Type Array_Name[Declared_Size];，推荐用 const int 指定大小；合法下标范围严格为 0 到 size - 1。',
      '连续内存地址偏移：int a[6] 分配 6 块连续 int 空间，程序仅记住首元素 a[0] 地址，访问 a[i] 时按首地址加偏移量直接定位。',
      '无自动越界检查：访问非法下标（如对 int nums[4] 访问 nums[4] 或 a[7]）既不报编译错也无默认运行期报错，会读出垃圾值或静默破坏邻近变量内存。',
      '初始化规则：初始化列表元素少于数组长度时（如 int nums[10] = {5, 7};），剩余元素自动补 0；但完全不写初始化列表的局部数组不会自动清零。',
      'C++11 范围 for 遍历：for (datatype varname : array) { ... } 按顺序遍历数组全部元素，避免手写下标越界。',
      '数组作函数参数与返回值限制：单元素 a[i] 作普通参数；整数组传参形参写 int a[] 且必须额外传 int size（函数内部不知道长度），行为类似引用传递（会改原数组，讲义口径称既非严格按值也非严格按引用）；普通函数不能直接返回数组。',
    ],
    snippetLabel: 'L7A 数组初始化、range-for 与数组传参',
    snippetCode: `const int NUMELS = 10;
int values[NUMELS] = {98, 82}; // 其余 8 个元素自动补 0

for (int x : values) {
    cout << x << " ";
}

double findAvg(int nums[], int numel);      // 形参带空 [] + 长度参数
double avg = findAvg(values, NUMELS);       // 调用时只写数组名，不写 []`,
    pitfalls: [
      '差一越界（i <= size）：循环写成 for (int i = 0; i <= size; i++) 会越界读写 nums[size]，无报错但输出垃圾值或踩坏内存。',
      '声明长度 vs 最大下标：int a[5] 的长度是 5，但最后一个合法元素是 a[4]，不存在 a[5]。',
      '调用数组函数的语法错误：调用时只能传数组名 fillUp(score, 5)，不能写 fillUp(score[], 5)；也不能在调用前加返回类型。',
      '讲义原文笔误纠偏：首页标题误写 "Lecture 6A"；Slide 22 正文变量名把 nums[0] 误写为 a[0]；Slide 27 误写调用语句 void myFunction( a[0] );（多出 void）；Slide 35 误写 cout << fixed<< showpoint) << setprecision(2);（多出右括号）。',
    ],
    comparisons: [
      {
        title: '普通定长数组（Array）vs std::vector（联动 L7B）',
        headers: ['比较维度', '普通数组 T a[N]', 'std::vector<T>'],
        rows: [
          ['长度可变性', '编译期固定，运行期不可扩缩', '运行期动态增删（push_back / insert）'],
          ['长度获取', '不自带长度，传参须另传 size', '自带 .size()（讲义称 unsigned int；[C++ 标准补全] size_t）'],
          ['越界检查', '[ ] 无越界检查', '[ ] 无检查，.at(i) 提供边界检查'],
          ['所需头文件', '无需额外头文件', '#include <vector>'],
          ['作为函数返回值', '不能直接返回普通数组', '[C++ 标准补全] 可直接按值返回'],
        ],
      },
    ],
    missingNote:
      '原提取文件 Slides 11, 12, 14, 31, 33, 34, 38 为空页或截图丢失；Slide 24 范围 for 的 "An example:" 后缺例码图。',
  },
  {
    id: 'l7b',
    chapter: 'L7B 字符串与 Vector',
    shortCode: 'L7B',
    titleEn: 'Lecture 7B: Strings, Vectors & Lists',
    titleZh: 'string 整行读取、vector 模板容器与 std::list 双向链表',
    sourceInfo: 'Lecture_7B_Strings_and_Vectors_lists.md（34 页，跳过 8.1 C-string）',
    keyPoints: [
      'std::string 基础（<string>）：支持 = 赋值、+ 自动扩容拼接、默认空串构造以及字面量构造 string noun("ants");。',
      '三种字符串/字符输入方式：cin >> s 跳过前导空白并遇空白即停；读含空格整行用非成员函数 getline(cin, line);；逐字符读取（含空白）用 cin.get(next_char)。',
      '字符串长度与安全下标：.length() 返回字符数；s[i] 不检查越界，s.at(i) 检查越界，两者均支持读写单个字符。',
      'std::vector<T> 构造（<vector>）：STL 模板容器，支持空构造、指定大小默认清零 vector<int> v(10); 以及指针/迭代器区间构造 vector<int> partnums(n, n + NUMELS);。',
      'vector 常用操作与排序：push_back(elem) 尾插、insert(iter, elem) 在迭代器前插入、size() 查元素个数、at(pos) 安全访问；配合 #include <algorithm> 用 sort(v.begin(), v.end()) 排序。',
      'std::list 双向链表增删：节点由指针串联，无需整段搬移；push_front / push_back / emplace_front / emplace_back / pop_front / pop_back / insert(pos_it, val) / erase(pos_it) 均 O(1)；另有 remove(val)（O(N)）、remove_if(pred)、clear()。',
      'std::list 专用成员算法：list 迭代器仅支持 ++/--（非随机访问），不可调用全局 std::sort，必须用 lst.sort()（归并排序 O(N log N)）、lst.reverse()（O(N)）、lst.unique()（仅去相邻重复，全去重须先 sort）、lst.merge(other)（两者须先有序）、lst.splice(pos_it, other)（纯指针拼接无拷贝）。',
    ],
    snippetLabel: 'L7B string / vector / list 核心模板',
    snippetCode: `#include <string>
#include <vector>
#include <list>
#include <algorithm>

string line;
getline(cin, line);
char ch = line.at(0);                  // 越界会抛异常

vector<int> v(5);
v = {2, 3, 4, -2, 13};                 // 切勿误写成 vector<int> v[5] = {...}
v.insert(v.begin() + 1, 142);          // 第 1 参数必须是迭代器
v.push_back(157);
sort(v.begin(), v.end());              // 区间 [begin, end)

list<int> lst = {3, 1, 2, 2};
lst.sort(); lst.unique(); lst.reverse();`,
    pitfalls: [
      'vector<int> v[5] 语法灾难：方括号声明的是「包含 5 个 vector<int> 的原生数组」，正确初始化应为 vector<int> v(5); v = {...};（或 [C++ 标准补全] vector<int> v = {...};）。',
      '讲义 Slide 28 两处技术不准确纠偏：① insert() 第一参数必须是迭代器（如 v.begin() + 1，见 Slide 30），不是整型下标；② end() 返回的是尾后迭代器（past-the-end），不是最后一个元素的位置 [C++ 标准补全]。',
      'std::list 算法误用：对 list 写 std::sort(lst.begin(), lst.end()) 会编译失败；直接调用 lst.unique() 不会删除不相邻的重复元素。',
      '讲义瑕疵与符号比较告警：Slide 13 示例漏写了 <<（cout "Enter a line..."）；for (int i = 0; i < v.size(); i++) 混用有符号/无符号可能触发编译告警，讲义建议循环变量用 unsigned int 或强转 int(v.size())。',
    ],
    comparisons: [
      {
        title: 'std::vector vs std::list 关键对比',
        headers: ['比较维度', 'std::vector<T>', 'std::list<T>'],
        rows: [
          ['底层结构与访问', '连续内存，支持 [ ] / .at() 随机访问', '双向链表节点，仅支持 ++/-- 顺次遍历'],
          ['排序方式', '全局 std::sort(v.begin(), v.end())', '成员函数 lst.sort()（不可用全局 std::sort）'],
          ['中间位置增删', '需搬移后续元素 O(N)', '已知迭代器位置后 O(1) 重连指针'],
          ['去重与拼接', '配合 <algorithm> 操作', '原生 lst.unique()（仅去相邻）、lst.merge()、lst.splice()'],
        ],
      },
    ],
    missingNote:
      '原提取文件 Slides 1, 11, 18（"Other string class functions" 表格页）为空或缺图；Overview 跳过 8.1 C-string；Slides 32–34 List Operations 含粘贴时间戳 [On Mon, November 02, 2026 @ 05:37 AM] 且未写 #include <list> 与声明语句。',
  },
  {
    id: 'l8',
    chapter: 'L8 结构体与类 OOP',
    shortCode: 'L8',
    titleEn: 'Lecture 8: C++ Structures and Classes',
    titleZh: '结构体、类封装、作用域解析与访问器/修改器',
    sourceInfo: 'Lecture_8_C++_Structure_and_Classes.md（39 页，正文覆至 10.2 Classes）',
    keyPoints: [
      '结构体 struct 定义与用法：将逻辑相关但类型不同的数据打包（如 CDAccount、Date），通常定义在所有函数外；支持花括号初始化 Date today = {11, 7, 2024};、同类整体 = 赋值以及按值/按引用传参（void getdata(hurricane& data)）。',
      '点运算符与成员同名不冲突：通过对象加 . 访问成员（myAccount.balance）；不同 struct 类型可以拥有同名成员（如 superGrow.quantity 与 apples.quantity）。',
      'OOP 四大核心概念（Slide 19）：Class（封装数据与操作的用户自定义类型）、Object（类的实例）、Inheritance（继承）、Polymorphism（多态）。',
      '类定义与类外成员函数定义：class 内声明数据成员与成员函数，右花括号后必须带 ;；类外实现成员函数须用作用域解析符 :: 标明所属类（void DayOfYear::output()），外部通过对象加 . 调用。',
      '封装与访问控制（Encapsulation）：public 成员可在类外直接访问，private 成员只允许本类成员函数访问。隐藏内部数据表示可避免把 int month 改成三字符 "JAN" 时破坏所有外部调用代码。',
      'Accessor 与 Mutator 惯例：常规将成员变量全部设为 private，对外暴露 public 的 Accessor（只读访问器，如 getDay()）与 Mutator（受控修改器，如 set(int, int)）；同类对象支持整体 = 赋值。',
    ],
    snippetLabel: 'L8 struct 与封装版 DayOfYear 类（Slides 4–37）',
    snippetCode: `struct Date { int month; int day; int year; };
Date today = {11, 7, 2024};

class DayOfYear {
public:
    void set(int new_month, int new_day); // Mutator
    int getDay();                         // Accessor
    void output();
private:
    int month;
    int day;
}; // 末尾分号不可省！

void DayOfYear::output() {
    cout << "month = " << month << ", day = " << day << endl;
}`,
    pitfalls: [
      'L8 Slide 28 讲义源码存在真实逻辑 Bug：原文写出 if (today.month && today.day == birthday.month && birthday.day)，实际判断的是 (today.month != 0) && (today.day == birthday.month) && (birthday.day != 0)！正确写法必须是 if (today.month == birthday.month && today.day == birthday.day)。',
      '类外定义漏写 ClassName:: 与末尾漏 ;：漏写 DayOfYear:: 会变成普通全局函数而无法访问私有成员；struct/class 末尾漏写 ; 直接编译报错。',
      'struct vs class 默认权限与 -> 运算符（[C++ 标准补全]）：讲义未明写默认访问权限（struct 默认 public，class 默认 private）及对象指针的 -> 运算符（p->output() 等价 (*p).output()）。',
      '课件章节边界核实：虽然 Overview 列了 10.3 Abstract Data Types 与 10.4 Introduction to Inheritance，但该 PPTX 正文在 Slide 39（10.2 末尾）即结束，继承与多态实操由 OOPDemo/ 工程补全。',
    ],
    comparisons: [
      {
        title: 'struct vs class 对比',
        headers: ['比较维度', 'struct', 'class'],
        rows: [
          ['默认访问权限 [C++ 标准补全]', 'public', 'private'],
          ['默认继承方式 [C++ 标准补全]', 'public', 'private'],
          ['课程典型用途', '聚合纯数据记录（如 Date、CDAccount）', '封装 private 数据 + public Accessor/Mutator'],
        ],
      },
      {
        title: ':: vs . vs -> 运算符对比',
        headers: ['运算符', '左侧对象', '典型用法与含义'],
        rows: [
          ['::（作用域解析）', '类名 / 命名空间', 'DayOfYear::output 类外定义成员函数；std::cout'],
          ['.（点运算符）', '对象或对象引用', 'birthday.output() 访问对象成员'],
          ['->（箭头）[C++ 标准补全]', '指向对象的指针', 'p->output() 等价 (*p).output()（见 OOPDemo shape->area()）'],
        ],
      },
    ],
    missingNote:
      '原提取文件 Slides 9, 10, 15, 17, 38, 39 为空页或截图丢失；Slide 26 的 (: 为 (::) 符号转义异常；Overview 含 10.3/10.4 但无对应正文页。',
  },
  {
    id: 'pointers',
    chapter: 'Pointers 指针与动态内存',
    shortCode: 'PTR',
    titleEn: 'Pointers & Dynamic Arrays',
    titleZh: '指针语义、堆内存管理、悬空指针与动态多维数组',
    sourceInfo: 'Pointers.md（旧版 Pointers.ppt，177 text blocks，已剔除母版/导航噪音）',
    keyPoints: [
      '指针本质与两类运算符：指针变量存放另一个变量的内存地址；&x 取变量地址；* 在声明中表示指针类型（double *p;），在表达式中表示解引用（读写所指地址的值）。',
      '多变量声明陷阱与 typedef：int *p1, *p2, v1, v2; 中 * 仅修饰紧邻的一个变量（int *P1, P2; 里 P2 只是 int）。推荐 typedef int* IntPtr; 后统一写 IntPtr P1, P2;，传指针引用 void f(IntPtr& p); 也比 int*& 更清晰。',
      '改指向 vs 改目标值：p1 = p3; 让 p1 改指 p3 所指的地址；*p1 = *p3; 保持指向不变，仅把 p3 所指的值拷贝写入 p1 所指的内存单元。',
      'new 与堆（Freestore / Heap）：p1 = new int; 在堆上创建无名动态变量并返回首地址；对类类型（new MyType(32.0, 17)）同时分配内存并调用构造函数；堆耗尽时分配失败。',
      'delete 与悬空指针（Dangling Pointer）：delete p; 归还堆内存；若此时另有指针仍存该地址（或 p 未置空），它即成为悬空指针，继续解引用会导致未定义行为与严重崩溃。',
      '指针、数组名与指针算术：数组名 a 指向 a[0]，p = a; 后可用 p[i] 或 *(p + i) 访问，但数组名本身不可重新赋值（a = p2; 非法）。指针 +1 按元素字节大小步进；同数组两指针相减得元素间距。',
      '一维与二维动态数组释放顺序：一维 d = new double[n]; 必须配 delete [] d;；3×4 二维动态数组先建行指针数组 IntArrayPtr *m = new IntArrayPtr[3]; 再逐行 m[i] = new int[4];，释放必须先逐行 delete [] m[i]; 最后 delete [] m;。',
    ],
    snippetLabel: 'Pointers 一维与 3×4 二维动态数组分配及逆序释放',
    snippetCode: `typedef int* IntArrayPtr;

double* d = new double[10];
cout << *(d + 2) << endl; // 等价 d[2]
delete[] d;               // 必须配对 delete[]
d = nullptr;              // 防悬空指针

// 3 x 4 动态二维数组
IntArrayPtr* m = new IntArrayPtr[3];
for (int i = 0; i < 3; i++) m[i] = new int[4];
// 释放顺序：先内层各行，后外层指针数组
for (int i = 0; i < 3; i++) delete[] m[i];
delete[] m;`,
    pitfalls: [
      '混淆 p1 = p2 与 *p1 = *p2：前者改指针存的地址（两指针指向同一处），后者复制指向位置的数据值。',
      'int *P1, P2; 声明陷阱：P1 是 int*，P2 只是普通 int；每个指针变量前都必须写 *，或使用 typedef。',
      'new[] 漏写 delete[]（Block 113）：new double[10] 误用 delete d; 归还（讲义称 not legal，[C++ 标准补全] 实为未定义行为 UB）。',
      '连续 new 覆盖与二维释放颠倒（Block 60, 133）：未 delete 前对象就重新 myPtr = new MyType(...) 会内存泄漏；二维数组若先 delete[] m; 会丢失行指针，导致所有行内存泄漏。',
    ],
    comparisons: [
      {
        title: '自动变量（栈 [C++ 标准补全]）vs 动态变量（堆 / Freestore）',
        headers: ['比较维度', '自动变量（Automatic / 栈）', '动态变量（Heap / Freestore）'],
        rows: [
          ['生命周期管理', '进入作用域自动分配，离开函数自动销毁（Block 72）', '程序员用 new 手动分配，用 delete / delete[] 手动归还'],
          ['数组大小决定时机', '编译期固定常量', '运行期变量决定（new T[n]）'],
          ['典型风险', '无手动泄漏；注意数组越界', '忘释放→内存泄漏；释放后继续用→悬空指针 / UAF；错配 delete→UB'],
        ],
      },
    ],
    missingNote:
      '旧版 .ppt 177 blocks 含母版版权（Blocks 1–6）与导航词 Back/Next（Blocks 142–177）；Display 9.1–9.7 全缺，Block 20–24 内存指针图与 Block 126–131 二维数组示意图仅存零散标签；原文未显式出现 "stack" 一词及 "->" 运算符。',
  },
  {
    id: 'python',
    chapter: 'Python 速成与对比',
    shortCode: 'PY',
    titleEn: 'Crash Course of Python',
    titleZh: 'Python 速成：f-string、除法三分、切片、List 与函数',
    sourceInfo: 'Crush_Course_of_Python.md（13 slides）+ December_2_Lecture_Notes_Python.py + p1–p7.py',
    keyPoints: [
      'f-string 与格式说明迷你语言（Slides 3–6）：前缀 f/F，{} 内可写表达式与格式符：{math.pi:.2f} 留 2 位小数、{1000000:,} 千分位、{0.952:.1%} 百分比、{7:05d} 补零、{x:<4}/{x:>4}/{x:^5} 左/右/居中对齐；Python 3.8+ 支持 {expr=} 调试速写；旧写法 str.format() 仍见于模板复用。',
      '输入强转、除法三分与多重赋值（p1–p3）：input() 永远返回 str，算术前须 int()/float()；/ 真除恒返 float（4/2 == 2.0）、// 整除向下取整（128//3 == 42）、% 取模；支持拆包交换 a, b = b, a 与链式赋值 x = y = 20。',
      '缩进分支、range 与 while...else（p3, p4, p6）：用冒号 : + 4 空格缩进分块，无 {} 与 ;；range(start, stop, step) 为左闭右开 [start, stop)，而 random.randint(0, 100) 为双闭区间 [0, 100]；while...else 的 else 仅在条件自然变 False 时触发，执行 break 不触发 else。',
      '字符串不可变、负索引与切片（Dec 2 Notes, p5）：len(s) 测长、s[-1] 取末字符；切片 s[start:stop:step] 左闭右开，s[::-1] 反转；s.lower() 返回新串不改原串，需重新赋值；s.count(sub) 统计出现次数。',
      'List 可变序列与推导式（Slides 11–13）：增用 append(x)（单元素）、extend(iter)（拆包追加）、insert(i, x)；删用 remove(x)（仅删首个值，无则 ValueError）、pop([i])（按索引弹出并返回值）、clear()；成员判断 x in lst；列表推导式 [n**2 for n in range(11)]。',
      '函数 def 与 __main__ 入口（Slides 7–10, p7）：函数名遵循 [a-zA-Z_][a-zA-Z0-9_]* 且避开 keyword.kwlist；def func(params): 缩进体，return 可返回列表等任意对象；脚本入口惯用 if __name__ == "__main__": main()。',
    ],
    snippetLabel: 'Python f-string、切片、列表推导与入口模板',
    snippetCode: `import math

price, rate = 1000000, 0.952
print(f"{price:,} | {rate:.1%} | {7:05d} | {math.pi:.2f}")
print(f"{price=}")  # Python 3.8+ 调试打印：price=1000000

colors = ["red", "green", "blue", "yellow", "pink", "black", "white"]
sub = colors[2:5]           # ['blue', 'yellow', 'pink']
rev = colors[::-1]          # 反转副本
squares = [n**2 for n in range(11)]  # [0, 1, 4, ..., 100]`,
    pitfalls: [
      '欧式逗号变 tuple 报错（Dec 2 Notes）：f\'{0,952:.1%}\' 把 0,952 解析为二元组 (0, 952)，直接抛 TypeError，必须用小数点 0.952。',
      'range 右开 vs randint 双闭：range(0, 100) 生成 0..99（不含 100），但 random.randint(0, 100) 包含 0 和 100 两端。',
      'pop([i]) 括号误解（Dec 2 Notes）：文档方括号仅表示索引参数可选；真传列表 my_list.pop([5]) 抛 TypeError，正确写法是 my_list.pop(5)。',
      'remove(x) 仅删首个且无返回值：remove(x) 按值删除首个匹配项，找不到抛 ValueError；pop(i) 按索引删并返回被删元素。',
      'while...else 语义反转（p6 真实 Bug）：else 不会在命中 break 猜中时运行，反而在条件自然变 False（越界退出）时运行。',
    ],
    comparisons: [
      {
        title: 'range() vs random.randint() 边界对比',
        headers: ['函数', '区间开闭性', '示例调用', '实际可取数值'],
        rows: [
          ['range(start, stop)', '左闭右开 [start, stop)', 'range(0, 100)', '0, 1, 2, …, 99（不含 100）'],
          ['random.randint(a, b)', '双闭区间 [a, b]', 'random.randint(0, 100)', '0, 1, 2, …, 100（两端都含）'],
        ],
      },
      {
        title: 'Python list 常用增删方法速查（Slides 11–13）',
        headers: ['方法', '参数含义', '返回值', '易错提醒'],
        rows: [
          ['append(x)', '单个元素对象', 'None', '传列表会整体嵌套成单个元素'],
          ['extend(iterable)', '可迭代对象', 'None', '逐项拆开追加到末尾'],
          ['insert(i, x)', '目标索引 + 元素', 'None', '原 i 及之后元素右移'],
          ['remove(x)', '要删除的值', 'None', '只删首个匹配值；不存在抛 ValueError'],
          ['pop([i])', '可选索引（默认 -1）', '被删元素', '不可写 pop([5])（方括号仅表可选）'],
        ],
      },
    ],
    missingNote:
      'Crush_Course_of_Python.md 中 Slide 5/10/11 的 [TABLE] 与 Slide 12 为图片/空占位，对应示例已严格由 all_programs.md 中的 December_2_Lecture_Notes_Python.py 与 p1–p7.py 核对补全；原课件不含 dict 与 MATLAB（已在三语言对照表中显式标注考纲补充）。',
  },
];

export const ENGR_LANG_COMPARE_ROWS: readonly LangCompareRow[] = [
  {
    dimension: '类型与变量声明',
    cpp: '静态强类型，必须先声明：int x = 20;',
    python: '动态类型，直接赋值：x = 20（无需类型名）',
    matlab: '动态类型，默认 double 矩阵：x = 20;',
    note: 'MATLAB 列为考纲对比补充，原课件未含',
  },
  {
    dimension: '代码块与语句结束',
    cpp: '{ ... } 花括号界定 + 必写分号 ;',
    python: '冒号 : + 4 空格缩进，无分号 ;',
    matlab: '关键词配对 ... end，分号 ; 仅用于抑制命令行输出',
    note: 'MATLAB 列为考纲对比补充，原课件未含',
  },
  {
    dimension: '输入 / 输出',
    cpp: 'cin >> x; / cout << fixed << setprecision(2) << x;',
    python: 'x = int(input("...")) / print(f"{x:.2f}")',
    matlab: "x = input('...'); / fprintf('%.2f\\n', x)",
    note: 'MATLAB 列为考纲对比补充，原课件未含',
  },
  {
    dimension: '整除 / 真除 / 取模',
    cpp: '20/6 == 3（全 int）、20.0/6、20%6 == 2',
    python: '20/6 == 3.333…、20//6 == 3、20%6 == 2',
    matlab: '20/6 == 3.3333、floor(20/6)、mod(20, 6)',
    note: '高频考点：C++ int/int 截断 vs Python / 恒返 float；MATLAB 列为考纲对比补充，原课件未含',
  },
  {
    dimension: '逻辑与分支',
    cpp: 'if / else if / else、switch-case、&& || !',
    python: 'if / elif / else、and or not（无 switch，3.10+ 有 match）',
    matlab: 'if / elseif / else / end、switch / case / end、&& || ~',
    note: 'MATLAB 列为考纲对比补充，原课件未含',
  },
  {
    dimension: 'for 循环',
    cpp: 'for (int i=0; i<n; i++) 或 for (char c : str)',
    python: 'for i in range(0, n, step):（右开）或 for c in s:',
    matlab: 'for i = 1:step:n ... end（1-based 且右闭）',
    note: '注意 Python range 右开 vs MATLAB 冒号右闭；MATLAB 列为考纲对比补充，原课件未含',
  },
  {
    dimension: 'while / do-while',
    cpp: 'while (...) {} 与 do {} while (...);',
    python: '仅 while ...:（可用 while True: ... break 模拟），支持 while...else',
    matlab: '仅 while ... end',
    note: 'MATLAB 列为考纲对比补充，原课件未含',
  },
  {
    dimension: '索引起点与切片',
    cpp: '0-based，原生数组无切片，std::string::substr',
    python: '0-based，支持负索引 a[-1] 与左闭右开切片 a[start:stop:step]',
    matlab: '1-based，末尾 a(end)，闭区间切片 a(start:step:stop)',
    note: '跨语言索引起点差异必考；MATLAB 列为考纲对比补充，原课件未含',
  },
  {
    dimension: '列表 / 动态数组',
    cpp: 'int a[N]（定长）、new int[n]、vector<T>、list<T>',
    python: 'list：[]、append/extend/insert/remove/pop/clear、[x**2 for x in range(11)]',
    matlab: '数组/矩阵 []、cell {}，动态拼接 [a, x]',
    note: 'MATLAB 列为考纲对比补充，原课件未含',
  },
  {
    dimension: '元组 Tuple（不可变）',
    cpp: 'std::tuple（课程未演示）',
    python: '(1, 2)，支持零临时变量拆包交换 a, b = b, a（p1.py）',
    matlab: '无原生等价（常用 cell）',
    note: 'MATLAB 列为考纲对比补充，原课件未含',
  },
  {
    dimension: '字典 Dict（键值对）',
    cpp: 'std::unordered_map / std::map（原课件未含）',
    python: 'd = {"k": v}，d["k"]（原课件未含）',
    matlab: 'containers.Map / dictionary（R2022b+）',
    note: '考纲对比补充，原课件未含（含 dict 行与 MATLAB 列）',
  },
  {
    dimension: '函数定义与返回值',
    cpp: '需声明返回/参数类型与原型：int f1(int x, int y)',
    python: 'def f(x, y): ... return ...（无需类型，可返回任意对象）',
    matlab: 'function out = f(x, y) ... end（常独立 .m 文件）',
    note: 'MATLAB 列为考纲对比补充，原课件未含',
  },
  {
    dimension: '注释语法',
    cpp: '// 单行注释 与 /* ... */ 多行注释',
    python: '# 行注释 与三引号文档字符串 """..."""',
    matlab: '% 单行注释 与 %{ ... %} 块注释',
    note: 'MATLAB 列为考纲对比补充，原课件未含',
  },
];

export const ENGR_PROGRAMS: readonly EngrProgramEntry[] = [
  // ==================== C++ 独立示例（20 个 .cpp） ====================
  {
    id: 'prog-add-numbers',
    path: 'AddNumbers/AddNumbers.cpp',
    group: 'cpp',
    chapter: 'L2 基础语法与 IO',
    title: '整数除法与除零运行错演示',
    focus: '对比 int 除法 20/6=3 与浮点 20.0/6；注释含 ++/-- 演示',
    snippet: `int x = 20, y = 6, t = 0;
cout << x / y << endl;    // 3
cout << 20.0 / 6 << endl; // 3.33333
cout << x / t << endl;    // 运行时除零错误 / UB`,
    hasBug: true,
    bugNote: '第 44 行故意触发 x / t（t = 0）除零错误/UB；注释第 16 行 x = 101; // assigning 11 to 2 为笔误。',
    keyTakeaway: '整数除法截断小数；整数除以 0 在编译期不拦但在运行期直接崩溃。',
  },
  {
    id: 'prog-my-first',
    path: 'MyFirstProgram/MyFirstProgram.cpp',
    group: 'cpp',
    chapter: 'L1 C++ 入门',
    title: '首个交互输入输出程序',
    focus: '链式 cin >> age >> first_name >> last_name 与字符串输出拼接',
    snippet: `int age;
string first_name, last_name;
cin >> age >> first_name >> last_name;
cout << "You are" << age << " years old." << endl;`,
    hasBug: true,
    bugNote: '缺少 #include <string>（依赖 MSVC 传递包含）；输出 "You are" 后缺空格，提示语拼写 "where is your name"。',
    keyTakeaway: '使用 std::string 务必显式 #include <string>，不要依赖编译器头文件传递包含。',
  },
  {
    id: 'prog-io-demo',
    path: 'InputOutPutDemo/InputOutPutDemo.cpp',
    group: 'cpp',
    chapter: 'L2 基础语法与 IO',
    title: '单位换算与小数格式设置',
    focus: '英尺转米、磅转千克；注释演示 ios::fixed / showpoint / precision(2)',
    snippet: `int distance_in_feet;
float meters = distance_in_feet / 3.28; // double 结果隐式窄化到 float`,
    hasBug: false,
    keyTakeaway: '含 double 字面量 3.28 的除法按浮点运算，但存入 float 会发生隐式窄化，工程中建议统一用 double。',
  },
  {
    id: 'prog-lecture-demo',
    path: 'Lecture_Demo/Lecture_Demo.cpp',
    group: 'cpp',
    chapter: 'L2 基础语法与 IO',
    title: '算术取模、typeid 与 ASCII 验证',
    focus: '22/3=7、22%3=1、typeid(x+y).name()；注释含 sizeof 与 \'A\'==65',
    snippet: `cout << 22 / 3 << " " << 22 % 3 << endl; // 7 1
cout << typeid(x + y).name() << endl;`,
    hasBug: false,
    keyTakeaway: 'typeid().name() 返回字符串随编译器变化（不可移植）；main() 省略 return 0; 在标准 C++ 中合法。',
  },
  {
    id: 'prog-else-if',
    path: 'ElseIfDemo/ElseIfDemo.cpp',
    group: 'cpp',
    chapter: 'L3 分支结构',
    title: '月份校验 switch 与成绩多分支',
    focus: 'while 校验 1..12 + switch(month)；注释包含成绩等级 if 与 else-if 版本',
    snippet: `while (month < 1 || month > 12) { cin >> month; }
switch (month) {
    case (1): cout << "Jan"; break;
    // ...
    default: cout << "Invalid"; // 因前置校验而不可达
}`,
    hasBug: true,
    bugNote: '注释版 v1 第 256 行条件 90 <= score && score < 100 漏掉边界 score == 100；第 243 行注释把 D 误写为 C；活动代码 case (1): 括号冗余且 default 分支不可达。',
    keyTakeaway: '区间分档务必核对端点（<= 100）并避免相邻区间遗漏或重叠。',
  },
  {
    id: 'prog-loops-demo',
    path: 'LoopsDemo/LoopsDemo.cpp',
    group: 'cpp',
    chapter: 'L4 循环与校验',
    title: 'Range-for 逐字符遍历字符串',
    focus: '使用 for (char c : word) 逐字符输出 " Hello Students"',
    snippet: `string word = " Hello Students";
for (char c : word) {
    cout << c << endl;
}`,
    hasBug: true,
    bugNote: '缺少 #include <string>；第 1016 行声明了未使用的 int month;；字符串字面量首字符是多余空格。',
    keyTakeaway: 'C++11 范围 for 会把字符串中的空格字符也作为普通 char 迭代输出。',
  },
  {
    id: 'prog-nested-loops',
    path: 'NestedLoopsDemo/NestedLoopsDemo.cpp',
    group: 'cpp',
    chapter: 'L4 循环与校验',
    title: '嵌套循环打印正倒星号三角形',
    focus: '外层控制行数、内层控制每行星号个数的经典嵌套循环',
    snippet: `for (int row = 0; row <= n; row++) {
    for (int col = 0; col < row; col++) cout << "*";
    cout << endl;
}`,
    hasBug: true,
    bugNote: '第 1121–1125 与 1127–1131 两段升序三角形循环被重复粘贴了一次；row = 0 时内层执行 0 次会多打一空行。',
    keyTakeaway: '追踪嵌套循环务必先明确外层起始值（0 还是 1）以及内层循环次数表达式。',
  },
  {
    id: 'prog-digit-encoding',
    path: 'DigitEncoding/DigitEncoding.cpp',
    group: 'cpp',
    chapter: 'L4 循环与校验',
    title: '整数游程编码（RLE）算法',
    focus: '从左到右提取数字并统计连续重复次数（112223 → 213213）',
    snippet: `// 连续统计相同数字 count 与 digit，拼入结果整数
EncodinedNumber = EncodinedNumber * 100 + count * 10 + digit;`,
    hasBug: true,
    bugNote: '变量拼写 EncodinedNumber；当某数字连续出现 count >= 10 次时 *100 拼接会破坏十进制位；长输入易触发 long long 溢出；输入 0 会输出 10。',
    keyTakeaway: '用十进制整数拼接编码有位数上限与溢出风险，更稳妥的做法是用 string 拼接。',
  },
  {
    id: 'prog-functions',
    path: 'Functions/Functions.cpp',
    group: 'cpp',
    chapter: 'L5 函数与参数传递',
    title: '函数重载与返回 vector<int>',
    focus: '重载 add_numbers(int/double)、max_value(2/3 参) 与 vector<int> get_numbers()',
    snippet: `int add_numbers(int a, int b);
double add_numbers(double a, double b);
vector<int> get_numbers();`,
    hasBug: true,
    bugNote: '缺少 #include <string>；第 605 行作业注释中的函数原型存在语法错误：int x, int, y, int z（多了逗号）。',
    keyTakeaway: '函数重载靠形参类型或数量区分；STL vector 可以直接作为函数返回值。',
  },
  {
    id: 'prog-functions-more',
    path: 'FunctionsMore Examples/FunctionsMore Examples.cpp',
    group: 'cpp',
    chapter: 'L5 函数与参数传递',
    title: '阶乘、冰雹序列与欧几里得 GCD/LCM',
    focus: '_factorial、even_or_odd、get_input、hailstone、_gcd、_lcm 综合函数练习',
    snippet: `int get_input() {
    int num;
    do { cin >> num; } while (num < 0); // Bug: 允许 0 通过！
    return num;
}
void hailstone(int n) { while (n != 1) { /* n==0 死循环! */ } }`,
    hasBug: true,
    bugNote: '严重逻辑 Bug：get_input() 提示输入正数却写 while (num < 0) 放行 0，传入 hailstone(0) 会无限死循环；缺 #include <cstdlib>（abs）；Windows MSVC 下 long 仅 32 位导致 >12! 溢出；第 723 行双分号 false;;。',
    keyTakeaway: '校验正整数必须写 num <= 0，且递归/迭代终止条件要防御 0 与负数边界。',
  },
  {
    id: 'prog-array-demo1',
    path: 'ArrayDemo1/ArrayDemo1.cpp',
    group: 'cpp',
    chapter: 'L7A 数组',
    title: '1000 字符数组随机填充与查找计数',
    focus: 'rand() 生成随机字母数组、线性查找 SearchCharacter 与计数 CountChracter',
    snippet: `int CountChracter(char arr[], int size, char target) {
    int count = 0;
    for (int i = 0; i < 1000; i++) // Bug: 忽略形参 size 硬编码 1000！
        if (arr[i] == target) count++;
    return count;
}`,
    hasBug: true,
    bugNote: '声明 ArrayTest() 与定义 ArryTest() 名字不匹配（未调用才没链接错）；SearchCharacter 与 CountChracter 忽略形参 size 硬编码 1000，传小数组必越界；拼写 CountChracter；缺 <cstdlib>；第 77 行双分号 ;;。',
    keyTakeaway: '数组函数既然收了 size 参数就必须在循环边界使用 i < size，绝不能硬编码数组长度。',
  },
  {
    id: 'prog-call-by-ref',
    path: 'CallByReferenceDemo/CallByReferenceDemo.cpp',
    group: 'cpp',
    chapter: 'L5 函数与参数传递',
    title: '值传递 foo(int) vs 引用传递 foo1(int&)',
    focus: '对比值传递副本与引用传递别名，并打印 &x 内存地址',
    snippet: `void foo(int x)   { x = x - 15; } // 值传递：改局部副本
void foo1(int& x) { x = x - 5;  } // 引用传递：直接改实参
int main() {
    int x = 20;
    foo(x);  // x 仍为 20
    foo1(x); // x 变为 15（原码第 162 行误印 "after we call by value"）
}`,
    hasBug: true,
    bugNote: '第 162 行复制粘贴笔误：调用引用传递函数 foo1(x) 后，cout 文案仍错写成 "after we call by value"，实际 x 已从 20 变为 15。',
    keyTakeaway: '读代码判断参数传递方式永远以函数签名是否带 & 为准，切勿被注释或打印文案误导。',
  },
  {
    id: 'prog-list-demo',
    path: 'ListDemo/ListDemo.cpp',
    group: 'cpp',
    chapter: 'L7B 字符串与 Vector',
    title: 'std::list 增删、advance 与字典序排序',
    focus: '演示 push_back、push_front、advance(it, 3)、insert 与成员 sort()',
    snippet: `list<string> names = {"Alex", "emma", "John", "David", "AJ"};
names.push_back("Chen");
names.push_front("Liu");
auto it = names.begin(); advance(it, 3);
names.insert(it, "Bill");
names.sort(); // AJ Alex Bill Chen David John Liu emma`,
    hasBug: false,
    keyTakeaway: 'list::insert 插在迭代器之前；默认 sort() 按 ASCII 码排序，大写 A–L(65–76) 全排在小写 e(101) 之前，故 emma 排在最后。',
  },
  {
    id: 'prog-point-class',
    path: 'PointClassDemo/PointClassDemo.cpp',
    group: 'cpp',
    chapter: 'L8 结构体与类 OOP',
    title: '二维点类 Point：构造、距离与中点',
    focus: '构造函数初始化列表、set/get、shift_point、Distance 与 midPoint',
    snippet: `class Point {
public:
    int x, y; // 公开成员破坏封装
    double Distance(const Point& other) const;
    Point midPoint(const Point& other) const; // int 除法截断小数
};`,
    hasBug: true,
    bugNote: '缺少 #include <cmath>（sqrt）；x, y 放在 public 破坏封装；OutPut() 未加 const；midPoint 强转 int 截断小数；dx*dx 存在 int 溢出风险。',
    keyTakeaway: '只读成员函数应标注 const，数据成员应放入 private 并避免整型中点截断误差。',
  },
  {
    id: 'prog-pointers-1',
    path: 'PointersDemo_1/PointersDemo_1.cpp',
    group: 'cpp',
    chapter: 'Pointers 指针与动态内存',
    title: '指针取址与双向别名修改演示',
    focus: '&x 取址、int* ptr = &x、通过 *ptr = 55 与 x = 100 双向验证同一内存',
    snippet: `int x = 44;
int* ptr = &x;
*ptr = 55; // x 同步变为 55
x = 100;   // *ptr 同步读出 100`,
    hasBug: false,
    keyTakeaway: '指针保存的是地址而非值拷贝；无论改 x 还是改 *ptr，修改的都是同一块内存（源码仅有注释/输出拼写 "prt"，无运行期 bug）。',
  },
  {
    id: 'prog-pointers-2',
    path: 'PointersDemo_2/PointersDemo_2.cpp',
    group: 'cpp',
    chapter: 'Pointers 指针与动态内存',
    title: '堆动态数组与 Use-After-Free 灾难现场',
    focus: 'typedef int* IntPtr、new int[size]、arr[i] / p[j] / *(p+j) 等价访问与悬空指针反例',
    snippet: `typedef int* IntPtr;
IntPtr arr = new int[size], p = arr;
for (int i = 0; i < size; i++) arr[i] = i * i;
delete []arr; // 释放后未置 nullptr
for (int j = 0; j < size; j++) cout << *(p + j) << " "; // 严重 UB: UAF!`,
    hasBug: true,
    bugNote: '严重 UB（Use-After-Free）：第 1526 行 delete []arr; 释放堆内存后既未置空，又在第 1528–1529 行继续循环解引用悬空指针 *(p + j)。',
    keyTakeaway: 'delete[] 后严禁再读写原内存，并应立即把指向该块的所有别名指针置为 nullptr。',
  },
  {
    id: 'prog-file-io-1',
    path: 'FileIODemo/FileIODemo.cpp',
    group: 'cpp',
    chapter: 'L6 文件 IO 流',
    title: 'ofstream 写入表格文件 Example.txt',
    focus: 'ofstream 创建写入、is_open() 状态检查与显式 .close()',
    snippet: `ofstream outFile("Example.txt");
if (!outFile.is_open()) return 1;
outFile << "Name\\tScore\\nAlex\\t95\\n";
outFile.close();`,
    hasBug: false,
    keyTakeaway: '打开文件后先查 is_open()（或 fail()），写完显式 close()；源码仅有一处注释拼写 "automaticalkly"，功能正常。',
  },
  {
    id: 'prog-file-io-2',
    path: 'FileIODemo2/FileIODemo2.cpp',
    group: 'cpp',
    chapter: 'L6 文件 IO 流',
    title: 'do-while 交互录入学生成绩文件',
    focus: '交互循环写入 StudentInfo.txt，暴露大小写敏感与 cin 残留陷阱',
    snippet: `ofstream StudentInfo("StudentInfo.txt");
do {
    cin >> name >> grade;
    StudentInfo << name << " " << grade << endl;
    cin >> c;
} while (c == 'Y'); // 输小写 'y' 直接退出`,
    hasBug: true,
    bugNote: '注释写文件名 StudentData 但代码打开 StudentInfo.txt；while (c == \'Y\') 区分大小写，输 \'y\' 会退出；cin >> name >> grade 不支持含空格姓名，输入 A+ 时 \'+\' 会残留在缓冲区污染 cin >> c。',
    keyTakeaway: '交互确认应同时判断 c == \'Y\' || c == \'y\'，且需留意 >> 在混合读取字符串与单字符时的缓冲区残留。',
  },
  {
    id: 'prog-read-file',
    path: 'ReadFileDemo/ReadFileDemo.cpp',
    group: 'cpp',
    chapter: 'L6 文件 IO 流',
    title: 'getline 安全读文件与 ios::app 追加写',
    focus: '演示 while (getline(inFile, line)) 正确惯用法 + ios::app 末尾追加',
    snippet: `ifstream inFile("example.txt");
string line;
while (getline(inFile, line)) { cout << line << endl; }
ofstream outFile("example.txt", ios::app);
outFile << "More data to add to teh file\\nEnd of file\\n";`,
    hasBug: false,
    keyTakeaway: '源码并无 while (!inFile.eof()) 陷阱，采用的是正确的 while (getline(...)) 先读再判模式；注意重复运行会持续向末尾追加（含拼写 "teh"）。',
  },
  {
    id: 'prog-final-review',
    path: 'FinalReview/FinalReview.cpp',
    group: 'cpp',
    chapter: '课程源码精读',
    title: '期末复习总程序（四合一核心考点）',
    focus: 'f1 值传递、pass_array 退化、formatCode 字符过滤、PointerDemo 动态数组',
    snippet: `string formatCode(string str); // 删数字、空格变 '_'、保留其他
void PointerDemo() {
    int n; cin >> n;           // 缺 n <= 0 校验
    int* d_arr = new int[n];
    /* 读入累加 */
    delete[] d_arr; d_arr = nullptr;
}`,
    hasBug: true,
    bugNote: '缺少 #include <cctype>（isdigit 在 GCC/Clang 可能报错）；PointerDemo() 注释要求正整数但缺 while (n <= 0) 校验且拼写 "Sume"；main() 第 523 行打印 &x 后缺换行导致紧贴 f1 结果 4，且未调用 pass_array / formatCode / PointerDemo。',
    keyTakeaway: '期末最核心压轴代码：牢记数组形参退化、static_cast<unsigned char>(c) 防 UB，以及 delete[] + nullptr 收尾。',
  },

  // ==================== OOPDemo 多文件工程（5 组覆盖 9 文件） ====================
  {
    id: 'prog-oop-shape',
    path: 'OOPDemo/Shape.h & Shape.cpp',
    group: 'oop',
    chapter: 'L8 结构体与类 OOP',
    title: '抽象基类 Shape（纯虚接口 + 虚析构）',
    focus: 'virtual ~Shape() = default; 与纯虚函数 area() const = 0 / perimeter() const = 0',
    snippet: `class Shape {
public:
    virtual ~Shape() = default;
    virtual double area() const = 0;
    virtual double perimeter() const = 0;
};`,
    hasBug: false,
    keyTakeaway: '含纯虚函数 (= 0) 的类不能直接实例化；virtual ~Shape() 确保通过基类智能指针释放派生对象时完整析构。',
  },
  {
    id: 'prog-oop-rectangle',
    path: 'OOPDemo/Rectangle.h & Rectangle.cpp',
    group: 'oop',
    chapter: 'L8 结构体与类 OOP',
    title: '派生类 Rectangle（: public Shape）',
    focus: '构造参数校验、override 实现 area/perimeter 与非虚成员 dipslayInfo()',
    snippet: `class Rectangle : public Shape {
    double width, height;
public:
    Rectangle(double w, double h); // w<=0 || h<=0 时 exit(1)
    double area() const override { return width * height; }
    double perimeter() const override { return 2 * (width + height); }
    void dipslayInfo() const;
};`,
    hasBug: true,
    bugNote: '调用 exit(1) 却缺少 #include <cstdlib>；成员函数名拼写为 dipslayInfo()，输出文案拼写 "Primeter"。',
    keyTakeaway: 'override 让编译器校验重写签名；未在基类声明为 virtual 的方法无法通过基类指针多态调用。',
  },
  {
    id: 'prog-oop-square',
    path: 'OOPDemo/Square.h & Square.cpp',
    group: 'oop',
    chapter: 'L8 结构体与类 OOP',
    title: '二级派生类 Square（: public Rectangle）',
    focus: 'explicit 防单参隐式转换 + 委托父类构造 Rectangle(side, side)',
    snippet: `class Square : public Rectangle {
public:
    explicit Square(double side) : Rectangle(side, side) {}
};`,
    hasBug: false,
    keyTakeaway: 'explicit 禁止 Square s = 5.0; 这类隐式转换；复用 Rectangle 的 area() 与 perimeter() 实现避免重复代码。',
  },
  {
    id: 'prog-oop-triangle',
    path: 'OOPDemo/Triangle.h & Triangle.cpp',
    group: 'oop',
    chapter: 'L8 结构体与类 OOP',
    title: '派生类 Triangle（三角不等式 + 海伦公式）',
    focus: '默认构造 (1,1,1)、私有 isValid() 校验与海伦公式求面积',
    snippet: `double Triangle::area() const {
    double s = perimeter() / 2.0;
    return sqrt(s * (s - a) * (s - b) * (s - c));
}`,
    hasBug: true,
    bugNote: '非法边长调 exit(1) 却缺少 #include <cstdlib>；函数名拼写 dipslayInfo()，输出文案有语法错误 "The Perimeter is Triangle is:"。',
    keyTakeaway: '海伦公式 s = (a+b+c)/2，Area = sqrt(s(s-a)(s-b)(s-c))；构造前用私有辅助函数校验不变式是良好封装习惯。',
  },
  {
    id: 'prog-oop-main',
    path: 'OOPDemo/OOPDemo.cpp',
    group: 'oop',
    chapter: 'L8 结构体与类 OOP',
    title: '多态主程序：vector<unique_ptr<Shape>>',
    focus: '多态容器动态分派 Rectangle / Triangle / Square 的 area() 与 perimeter()',
    snippet: `vector<unique_ptr<Shape>> shapes;
shapes.push_back(make_unique<Rectangle>(5.0, 10.0));
shapes.push_back(make_unique<Rectangle>(20.0, 4));
shapes.push_back(make_unique<Triangle>(6.0, 8.0, 10.0));
shapes.push_back(make_unique<Square>(10.0));
for (const auto& shape : shapes)
    cout << "Area: " << shape->area() << " Perimeter: " << shape->perimeter() << endl;`,
    hasBug: true,
    bugNote: '使用 unique_ptr 与 make_unique 却缺少 #include <memory>；此外 dipslayInfo() 非虚函数，无法在循环中通过 shape->dipslayInfo() 调用。',
    keyTakeaway: '智能指针 unique_ptr 管理堆对象免手动 delete；四轮输出依次为 (50,30)、(80,48)、(24,24)、(100,40)。',
  },

  // ==================== Python 示例与课堂记录（9 个 .py） ====================
  {
    id: 'prog-py-classwork',
    path: 'Python/Class_work.py',
    group: 'python',
    chapter: 'Python 速成与对比',
    title: 'IDLE 课堂交互记录（p1 调试历程）',
    focus: '记录课堂反复运行 p1.py 约 10 次并现场修正 // 整除格式的过程',
    snippet: `# IDLE shell transcript（含 >>> 提示符，不可直接执行）
# 现场修复记录：128//3 is 42.000  -->  128//3 is 42`,
    hasBug: true,
    bugNote: '此文件是 IDLE 交互壳输出日志而非可执行脚本，直接 python 运行会报 SyntaxError。',
    keyTakeaway: '直观印证 Python 3 中 // 返回整数商、不该用浮点格式显示，且脚本文件不能粘贴 >>> 提示符。',
  },
  {
    id: 'prog-py-dec2',
    path: 'Python/December_2_Lecture_Notes_Python.py',
    group: 'python',
    chapter: 'Python 速成与对比',
    title: '12 月 2 日课堂 IDLE 笔记（f-string/切片/List）',
    focus: '涵盖 math、f-string 迷你语言、list 增删、colors 切片与列表推导式',
    snippet: `colors = ["red", "green", "blue", "yellow", "pink", "black", "while"]
squares = [n**2 for n in range(11)]
# 两个真实报错现场：f'{0,952:.1%}' (TypeError) 与 my_list.pop([5]) (TypeError)`,
    hasBug: true,
    bugNote: '非可执行 IDLE 文本；将变量命名为 str 覆盖了内置类型；记录了两处典型报错 f\'{0,952:.1%}\'（tuple TypeError）与 my_list.pop([5])（list TypeError）；"white" 拼错成 "while"。',
    keyTakeaway: '切勿用 str/list 等内置名当变量；牢记小数点用 "." 而非 ","，pop(5) 不套方括号。',
  },
  {
    id: 'prog-py-p1',
    path: 'Python/p1.py',
    group: 'python',
    chapter: 'Python 速成与对比',
    title: '基础打印、关键字、拆包交换与整除取模',
    focus: 'keyword.kwlist、string.punctuation、a, b = b, a、链式赋值、/ vs // vs %',
    snippet: `a, b = 2, 3
a, b = b, a
num = 237
print(f"{num}={(num%3*3) + num//3}") # fix this -> 打印 237=79`,
    hasBug: true,
    bugNote: '第 1927 行留有待修 Bug：(num%3*3) + num//3 对 237 算出 0*3 + 79 = 79（输出 237=79），应修正为 (num // 3) * 3 + num % 3。',
    keyTakeaway: '带余除法恒等式是「商 × 除数 + 余数 = 被除数」，不要把 //（商）和 %（余数）写反。',
  },
  {
    id: 'prog-py-p2',
    path: 'Python/p2.py',
    group: 'python',
    chapter: 'Python 速成与对比',
    title: '两整数四则运算脚本',
    focus: 'int(input(...)) 强转后输出加减乘除结果',
    snippet: `x = int(input("Enter first integer: "))
y = int(input("Enter second integer: "))
print(f"Divition: {x / y}")`,
    hasBug: true,
    bugNote: '缺少 y == 0 除零检查，用户输入 0 直接抛 ZeroDivisionError；输出标签拼写 "Subtruction" 与 "Divition"。',
    keyTakeaway: 'input() 返回字符串必须显式转 int/float，除法运算前要防御除数为 0。',
  },
  {
    id: 'prog-py-p3',
    path: 'Python/p3_even_odd.py',
    group: 'python',
    chapter: 'Python 速成与对比',
    title: 'if/else 奇偶判断',
    focus: '冒号与缩进分支，利用 num % 2 == 0 判奇偶',
    snippet: `num = int(input("enetr an integer: "))
if num % 2 == 0:
    print(f"{num} is even")
else:
    print(num, "is odd")`,
    hasBug: false,
    keyTakeaway: 'Python 靠冒号与缩进组织 if/else 块，且支持逗号分隔 print 与 f-string（源码仅有提示语拼写 "enetr"）。',
  },
  {
    id: 'prog-py-p4',
    path: 'Python/p4_loops_demo.py',
    group: 'python',
    chapter: 'Python 速成与对比',
    title: '4 种 range 循环与 while 正数校验',
    focus: 'range(stop) / range(start, stop, step)、print(..., end=" ") 与输入校验',
    snippet: `for i in range(0, 100, 2):
    print(i, end=' ')
_num = int(input("Enter a positive number: "))
while _num < 0:   # Bug: 0 绕过校验！
    _num = int(input("Try again: "))`,
    hasBug: true,
    bugNote: '第 1989 行边界 Bug：要求输入正数但条件写 while _num < 0:，输入 0 会放行并打印 \'0 is a positive number!!\'，应改为 while _num <= 0:。',
    keyTakeaway: '正数严格大于 0（> 0），非法条件必须是 <= 0；range(0, 100, 2) 生成偶数 0..98（不含 100）。',
  },
  {
    id: 'prog-py-p5',
    path: 'Python/p5_string_demo.py',
    group: 'python',
    chapter: 'Python 速成与对比',
    title: '字符串对齐索引表与字符频次统计',
    focus: 'f-string 左右对齐 {index:<4} / {_str[index]:>4} 与 lower()/count()',
    snippet: `_str = _str.lower()
# Bug: 未将目标字符 _c 转小写，查询大写字母恒返 0
print(_str.count(_c))`,
    hasBug: true,
    bugNote: '第 2015–2017 行逻辑 Bug：仅把主串转为小写 _str = _str.lower()，忘记对查询字符执行 _c = _c.lower()，输入大写字母时 count(_c) 永远返回 0。',
    keyTakeaway: '大小写不敏感匹配必须对主串与待查子串两侧同时做 .lower() 归一化。',
  },
  {
    id: 'prog-py-p6',
    path: 'Python/p6_guess_my_number_game.py',
    group: 'python',
    chapter: 'Python 速成与对比',
    title: '猜数字游戏（randint 与 while...else 经典坑）',
    focus: 'random.randint(0, 100) 双闭区间、计数与 while...else 退出语义',
    snippet: `counter = 1
while 0 <= human_guess and human_guess <= 100:
    counter += 1  # Bug 1: 首轮猜中打印 2 try
    if human_guess == computer_number:
        print(f"You Guessed it in {counter} try!")
        break
else:             # Bug 2: 仅越界退出才执行，文案却写恭喜猜中！
    print(f"You are soo quick, you guessed {computer_number}...")`,
    hasBug: true,
    bugNote: '两个经典 Bug：① counter 初值 1 且进循环先 +=1，第 1 次猜中错误输出 2 try；② while...else 仅在条件自然变 False（玩家输入 <0 或 >100 退出）时触发，break 猜中时不触发，祝贺文案完全写反。',
    keyTakeaway: 'Python 的 while...else 中 else 意为「未触发 break 而正常结束循环」，不要误当成 break 成功分支。',
  },
  {
    id: 'prog-py-p7',
    path: 'Python/p7_list_function_demo.py',
    group: 'python',
    chapter: 'Python 速成与对比',
    title: '函数化随机列表生成、居中打印与计数',
    focus: 'def 模块化拆分、f-string 居中对齐 {i:^5} 与 if __name__ == "__main__":',
    snippet: `def count_num(target, lst):
    return lst.count(target)

if __name__ == "__main__":
    main() # 硬编码 count_num(2, _list)，与 docstring 描述不符`,
    hasBug: true,
    bugNote: 'Docstring 要求询问用户目标值并返回索引列表，但实际 main() 硬编码调用 count_num(2, _list)；打印字符串写 f\'... {2}"s\'，且注释过时写生成 10 个 0–5 随机数。',
    keyTakeaway: 'if __name__ == "__main__": 保证模块被 import 时不会误执行主程序；函数实现应与文档契约一致。',
  },

  // ==================== 数据文本文件（3 个 .txt） ====================
  {
    id: 'prog-data-example1',
    path: 'FileIODemo/Example.txt',
    group: 'data',
    chapter: 'L6 文件 IO 流',
    title: 'FileIODemo 输出样例文件',
    focus: 'FileIODemo.cpp 写入的表头与 Alex / Emma / John 三条记录',
    snippet: `Name    Score
Alex    ...
Emma    ...
John    ...`,
    hasBug: false,
    keyTakeaway: '展示 ofstream 默认覆写模式下生成的制表/空格分隔纯文本结构。',
  },
  {
    id: 'prog-data-studentinfo',
    path: 'FileIODemo2/StudentInfo.txt',
    group: 'data',
    chapter: 'L6 文件 IO 流',
    title: 'FileIODemo2 学生成绩数据文件',
    focus: '交互录入生成的 4 行文本：Emma A、John B、Bob C、Chen A',
    snippet: `Emma A
John B
Bob C
Chen A`,
    hasBug: false,
    keyTakeaway: '每行由空格分隔的两个字段组成，方便后续用 ifstream 的 inFile >> name >> grade 逐行解析。',
  },
  {
    id: 'prog-data-example2',
    path: 'ReadFileDemo/example.txt',
    group: 'data',
    chapter: 'L6 文件 IO 流',
    title: 'ReadFileDemo 读入与追加后文本文件',
    focus: '前 4 行原始文本 + 末尾 2 行由 ios::app 追加的内容',
    snippet: `... (前 4 行样例文本)
More data to add to teh file
End of file`,
    hasBug: false,
    keyTakeaway: '直观展示 ios::app 在保留原内容基础上向文件末尾追加新行的实际效果（原文件已含追加行与拼写 "teh"）。',
  },
];
