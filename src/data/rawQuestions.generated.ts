/* Auto-generated from 数据结构_两卷合并_去重与存疑.html via scripts/parse-source-html.mjs — DO NOT EDIT MANUALLY */

export interface RawChoiceOption {
  key: string;
  text: string;
}

export interface RawSourceQuestion {
  id: number;
  chapter: string;
  rawType: '选择' | '填空' | '代码补全' | '判断' | '简答' | '计算' | '设计';
  score: number;
  scoreLabel: string;
  sourceTag: string;
  isNew: boolean;
  isDoubt: boolean;
  isOfficial: boolean;
  stemParagraphs: string[];
  codeBlock?: string;
  choiceOptions?: RawChoiceOption[];
  answerText: string;
  tipKind?: string;
  tipText?: string;
}

export const RAW_SOURCE_QUESTIONS: RawSourceQuestion[] = [
  {
    "id": 29,
    "chapter": "绪论",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空4",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "对于社会的组织机构，其逻辑结构应选择( )结构。选项：线性、树型、图形"
    ],
    "answerText": "树型"
  },
  {
    "id": 40,
    "chapter": "绪论",
    "rawType": "填空",
    "score": 0.4,
    "scoreLabel": "填空题 · 0.4 分",
    "sourceTag": "重复 · 96卷填空25",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "C/C++语言中，retrun语句只能带回一个返回值；若函数调用后需要带回二个以上的返回值，则可以通过函数的参数来实现，即用形参修改实参值的方法来实现，此时函数的形参类型必须为指针型、或( )类型。"
    ],
    "answerText": "引用"
  },
  {
    "id": 42,
    "chapter": "绪论",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空18",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "如果直到程序结束前才知道据量的大小，最好用( )存储结构。（选项：顺序　链式）"
    ],
    "answerText": "链式",
    "tipKind": "解析",
    "tipText": "容量无法预估，就不能预先分配定长数组，只能按需申请结点。"
  },
  {
    "id": 46,
    "chapter": "绪论",
    "rawType": "填空",
    "score": 0.3,
    "scoreLabel": "填空题 · 0.3 分",
    "sourceTag": "重复 · 96卷填空20",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "下列程序段的运行结果是( )。"
    ],
    "codeBlock": "void init(int& x)\n{\n    x=1;\n}\nvoid main()\n{\n    int a=0;\n    init(a);\n    printf(\"%d\", a);\n}",
    "answerText": "1",
    "tipKind": "解析",
    "tipText": "形参是引用，函数内改的就是实参 a；若写成 int x（值传递），输出才是 0。"
  },
  {
    "id": 52,
    "chapter": "绪论",
    "rawType": "填空",
    "score": 0.8,
    "scoreLabel": "填空题 · 0.8 分",
    "sourceTag": "重复 · 96卷填空27",
    "isNew": false,
    "isDoubt": true,
    "isOfficial": false,
    "stemParagraphs": [
      "抽象数据类型的定义，本质上就是用伪代码进行算法( )。抽象数据类型的表示，本质上就是用具体的计算机语言进行算法( )。"
    ],
    "answerText": "(1) 设计 (2) 设计",
    "tipKind": "口径",
    "tipText": "题库按“设计、设计”判分（与判断 101 一致）；但课件第 58 页写的是“定义＝概念层描述（设计算法），表示与实现＝实现层描述（实现算法）”，语义上第二空写“实现”更贴课件。考试按题库填。"
  },
  {
    "id": 54,
    "chapter": "绪论",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空38",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "如果程序运行之前就已知数据量的大小，可用( )存储结构。选项：顺序、链式、混式"
    ],
    "answerText": "顺序"
  },
  {
    "id": 55,
    "chapter": "绪论",
    "rawType": "代码补全",
    "score": 1,
    "scoreLabel": "代码补全 · 1 分",
    "sourceTag": "重复 · 96卷填空44",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "完成程序：下面是求两个复数的商的算法，请在横线上填上适当的语句。"
    ],
    "codeBlock": "Div(Complex &z,Complex c1,Complex c2)//求商\n{\n    float x=Abs2(c2);\n    if(x<1.0e-37)ErrorExit(\"\\t被零除，表达式非法\");\n    z.r=(c1.r*c2.r+c1.i*c2.i)/x;\n    (                    )\n}",
    "answerText": "z.i=(c1.i*c2.r−c2.i*c1.r)/x;",
    "tipKind": "解析",
    "tipText": "复数除法分子分母同乘分母的共轭，分母 x=|c2|²，虚部即 (c1.i·c2.r − c2.i·c1.r)/x；两个乘积顺序可交换，写成 c1.r*c2.i 也等价。"
  },
  {
    "id": 63,
    "chapter": "绪论",
    "rawType": "填空",
    "score": 0.3,
    "scoreLabel": "填空题 · 0.3 分",
    "sourceTag": "重复 · 96卷填空31",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "简单地说，《数据结构》课程的任务是学习如何编写“好”程序的方法。一个好的程序，即( )的程序，本质上是指程序运行时所花的时间少(即运算量少)、空间少(即所需的内存少)。"
    ],
    "answerText": "高效"
  },
  {
    "id": 70,
    "chapter": "绪论",
    "rawType": "填空",
    "score": 0.4,
    "scoreLabel": "填空题 · 0.4 分",
    "sourceTag": "重复 · 96卷填空42",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "在数据结构中，从逻辑上可以把数据结构分成两大类，即线性结构和( )结构。"
    ],
    "answerText": "非线性"
  },
  {
    "id": 83,
    "chapter": "绪论",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断3",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "计算机程序中通常作为一个整体进行处理的数据称为数据元素。"
    ],
    "answerText": "对"
  },
  {
    "id": 84,
    "chapter": "绪论",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断9",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "《数据结构》与计算机软硬件都有关系，但与数学无关。"
    ],
    "answerText": "错",
    "tipKind": "解析",
    "tipText": "复杂度分析本质是数学，离散数学、集合论、图论都是它的基础。"
  },
  {
    "id": 85,
    "chapter": "绪论",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断16",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "所有能输入到计算机中并被计算机程序处理的符号都称为数据。"
    ],
    "answerText": "对"
  },
  {
    "id": 87,
    "chapter": "绪论",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断2",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "高效的程序是指，程序运行时所花的时间少(即运算量少)、空间少(即所需的内存少)。"
    ],
    "answerText": "对"
  },
  {
    "id": 91,
    "chapter": "绪论",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断19",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "一个好的程序，即高效的程序，本质上是指程序运行时所花的时间少(即运算量少)、空间少(即所需的内存少)。"
    ],
    "answerText": "对"
  },
  {
    "id": 93,
    "chapter": "绪论",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断5",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "面向对向的程序设计概念是在数据结构的概念形成之后。"
    ],
    "answerText": "对",
    "tipKind": "解析",
    "tipText": "数据结构 1968 年成为独立课程，面向对象在 1980 年代才随 C++、Smalltalk 流行。"
  },
  {
    "id": 94,
    "chapter": "绪论",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断12",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "沃思提出的公式：程序=数据结构+算法，形式简单，没有什么实际意义。"
    ],
    "answerText": "错"
  },
  {
    "id": 96,
    "chapter": "绪论",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断8",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "C/C++语言中，retrun语句只能带回一个返回值；若函数调用后需要带回二个以上的返回值，则可以通过函数的参数来实现，即用形参修改实参值的方法来实现，此时函数的形参类型必须为指针型、或引用类型。"
    ],
    "answerText": "对"
  },
  {
    "id": 99,
    "chapter": "绪论",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断17",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "《数据结构》课程的任务，简单来说就是学习如何编写“好”程序的方法。"
    ],
    "answerText": "对"
  },
  {
    "id": 100,
    "chapter": "绪论",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断20",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "抽象数据类型的定义，本质上就是用伪代码进行算法设计。"
    ],
    "answerText": "对"
  },
  {
    "id": 101,
    "chapter": "绪论",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断6",
    "isNew": false,
    "isDoubt": true,
    "isOfficial": false,
    "stemParagraphs": [
      "抽象数据类型的表示，本质上就是用具体的计算机语言进行算法设计。"
    ],
    "answerText": "对",
    "tipKind": "口径",
    "tipText": "与 52 题同一套说法。注意课件把它归到“实现层”，考试判“对”即可。"
  },
  {
    "id": 102,
    "chapter": "绪论",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "若某系统中的数据经常要进行随机存取，则数据的存储最好采用什么结构？"
    ],
    "answerText": "顺序存储的有序表。",
    "tipKind": "提示",
    "tipText": "官方要“有序表”三个字，只写“顺序存储”不完整。"
  },
  {
    "id": 103,
    "chapter": "绪论",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "数据的逻辑结构有哪几种？"
    ],
    "answerText": "线性结构、树型结构、图形结构。",
    "tipKind": "提示",
    "tipText": "官方只答三种，集合结构不算在内。"
  },
  {
    "id": 104,
    "chapter": "绪论",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "数据的存储结构有哪三种？"
    ],
    "answerText": "顺序结构、链式结构、混式结构。"
  },
  {
    "id": 106,
    "chapter": "绪论",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "数据结构的三个层次是什么？"
    ],
    "answerText": "逻辑结构、存储结构、运算结构。"
  },
  {
    "id": 108,
    "chapter": "绪论",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "多叉路口的交通灯管理，其数据的逻辑结构属于哪一种类型？"
    ],
    "answerText": "图形结构。"
  },
  {
    "id": 115,
    "chapter": "绪论",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "抽象数据类型的定义的主要作用是什么？"
    ],
    "answerText": "用于数据结构的设计及算法设计。"
  },
  {
    "id": 71,
    "chapter": "线性表",
    "rawType": "代码补全",
    "score": 1,
    "scoreLabel": "代码补全 · 1 分",
    "sourceTag": "重复 · 96卷填空13",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "完成程序：下面是多项式求和的程序，多项式采用链式存储结构，请在横线上填上适当的语句。"
    ],
    "codeBlock": "addPoly(polynomail &a,polynomail &b)\n{\n    LinkNP pa=a.p->head,pb=b.p->head,pt;\n    a.p->head=NULL,a.p->tail=NULL,a.p->len=0;\n    while(pa&&pb){\n        switch(CmpElemExpn(pa->d,pb->d)){\n        case -1:\n            AppNode(a,pb);        //将b上结点链入a\n            pb=pb->next;\n            a.p->tail->next=NULL;\n            break;\n        case 0:\n            pa->d.coef+=pb->d.coef;\n            if(fabs(pa->d.coef)<eps){        //和为零\n                pt=pa;pa=pa->next;delete pt;        //删除a上结点\n                pt=pb;pb=pb->next;delete pt;\n            }\n            else{\n                AppNode(a,pa);\n                pa=pa->next;\n                a.p->tail->next=NULL;\n                pt=pb;pb=pb->next;delete pt;        //删除b上结点\n                break;\n            }\n            break;\n        case 1:\n            AppNode(a,pa);\n            pa=pa->next;\n            a.p->tail->next=NULL;\n            break;\n        }\n    }\n    while(pa)AppNode(a,pa),pa=pa->next;\n    (                    )\n}",
    "answerText": "while(pb)AppNode(a,pb),pb=pb->next;",
    "tipKind": "解析",
    "tipText": "循环结束后可能还剩 b 表的结点（a 已空），要逐个接入 a 的尾部；最后还应把 a 的尾指针 next 置空，写在同一句里或另起一句均可。"
  },
  {
    "id": 105,
    "chapter": "线性表",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "图书信息管理系统中的图书信息，应采用什么逻辑结构和存储结构最为合理？"
    ],
    "answerText": "因图书信息经常删插和查找，逻辑结构采用树型结构，存储结构用链式结构，即采用 BBST 存储。",
    "tipKind": "提示",
    "tipText": "官方把“经常删插 + 经常查找”判成 BBST，不是普通链表。"
  },
  {
    "id": 109,
    "chapter": "线性表",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "若一元多项式运算要求能实现求和、差、积、商等运算，则应采用什么样的逻辑结构和存储结构最为合理？"
    ],
    "answerText": "逻辑结构用线性结构，存储结构用链式结构。"
  },
  {
    "id": 110,
    "chapter": "线性表",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "复数运算中的复数，应采用什么逻辑结构和存储结构最为合理？"
    ],
    "answerText": "逻辑结构为线性结构，存储结构可采用顺序或链式结构。",
    "tipKind": "提示",
    "tipText": "官方口径是顺序或链式都可以，不像多项式那样必须链式。"
  },
  {
    "id": 116,
    "chapter": "线性表",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "学生成绩管理系统中的学生信息，应采用什么逻辑结构和存储结构最为合理？"
    ],
    "answerText": "因学生数据一经建立很少删插，逻辑结构采用线性结构，存储结构采用顺序结构。"
  },
  {
    "id": 117,
    "chapter": "线性表",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "若查找过程中，数据需要经常进行删除、插入等运算，则应采用什么样的逻辑结构和存储结构最为合理？"
    ],
    "answerText": "逻辑结构用树型结构，存储结构采用链式结构（即二叉平衡排序树）。",
    "tipKind": "提示",
    "tipText": "同上：频繁插删 ⇒ 树型 + 链式，即二叉平衡排序树。"
  },
  {
    "id": 120,
    "chapter": "线性表",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "人事工资管理系统中的职工信息，应采用什么逻辑结构和存储结构最为合理？"
    ],
    "answerText": "因人事信息很少删插，逻辑结构可用线性结构，存储结构可用顺序结构。"
  },
  {
    "id": 126,
    "chapter": "线性表",
    "rawType": "计算",
    "score": 1,
    "scoreLabel": "计算题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "若要计算两个多项式的和；已知两个多项式都具有 n 项，且按降幂排列。求其空间复杂度和时间复杂度。"
    ],
    "answerText": "S(n)=O(1)，T(n)=O(n+n)=O(n)。",
    "tipKind": "提示",
    "tipText": "官方认为结果存回原表，额外空间只有常数个，所以 S(n)=O(1)。"
  },
  {
    "id": 36,
    "chapter": "栈和队列",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空35",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "求迷宫出口到入口最短路径的广度优先法中，其求解过程首先要用到( )结构。选项：队列、栈、二叉树"
    ],
    "answerText": "队列"
  },
  {
    "id": 43,
    "chapter": "栈和队列",
    "rawType": "代码补全",
    "score": 1,
    "scoreLabel": "代码补全 · 1 分",
    "sourceTag": "重复 · 96卷填空24",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "完成程序：下面是输出迷宫出口到入口的不重复路径算法，迷宫路径已存于链栈sp中，请在括号内填人适当的语句。"
    ],
    "codeBlock": "void Maze::PrintStack(SNPoint sp)        //栈输出\n{\n    SNPoint p=sp;\n    if(p){\n        printf(\"\\nThe path is : \\n\");\n        while(p){\n            printf(\"(%d,%d)-\",p->data.seat.x,p->data.seat.y);\n            (                    )\n        }\n        printf(\"\\b OK !\");\n        if(sp)printf(\"\\nSteps :%d !\",sp->data.ord);\n    }\n    else printf(\"\\nNo path !\");\n}",
    "answerText": "p=p->next;",
    "tipKind": "解析",
    "tipText": "打印完当前结点后指针沿 next 后移，否则 while(p) 死循环。"
  },
  {
    "id": 44,
    "chapter": "栈和队列",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空45",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "队列是一种( )受限的线性表。选项：内容、操作、结构"
    ],
    "answerText": "操作"
  },
  {
    "id": 50,
    "chapter": "栈和队列",
    "rawType": "填空",
    "score": 0.4,
    "scoreLabel": "填空题 · 0.4 分",
    "sourceTag": "重复 · 96卷填空39",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "设计一个判别表达式中左、右括号是否配对出现的算法，采用( 　)结构最佳。"
    ],
    "answerText": "栈"
  },
  {
    "id": 60,
    "chapter": "栈和队列",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空21",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "线性结构中的栈是一种( )的结构。选项：先进先出、后进先出"
    ],
    "answerText": "后进先出"
  },
  {
    "id": 64,
    "chapter": "栈和队列",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空30",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "求迷宫出口到入口不重复路径的深度优先法，其路径的存储需要使用( )结构。选项：队列、栈、二叉树"
    ],
    "answerText": "栈"
  },
  {
    "id": 69,
    "chapter": "栈和队列",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空7",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "栈是一种( )受限的线性表。选项：内容、操作、结构"
    ],
    "answerText": "操作"
  },
  {
    "id": 74,
    "chapter": "栈和队列",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空46",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "线性结构中的队列是一种( )的结构。选项：先进先出、后进先出"
    ],
    "answerText": "先进先出"
  },
  {
    "id": 77,
    "chapter": "栈和队列",
    "rawType": "填空",
    "score": 2,
    "scoreLabel": "填空题 · 2 分",
    "sourceTag": "重复 · 96卷填空6",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "计算下列算法的时间复杂度的阶次(将对应字母填入括号内)。常用算法的时间复杂度阶次可表示为："
    ],
    "codeBlock": "A. T(n)=O(1)        B. T(n)=O(log2(n))     C. T(n)=O(n)\nD. T(n)=O(nlog2(n)) E. T(n)=O(n^2)         F. T(n)=O(n^3)\nG. T(n)=O(2^n)。\n1）入队(    )。\n2）出队(    )。\n3）入栈(    )。\n4）出栈 (    )。\n5）求解具有n个碟子的汉诺塔问题 (    )。",
    "answerText": "(1) A (2) A (3) A (4) A (5) G",
    "tipKind": "解析",
    "tipText": "入出栈、入出队都只动端点，与元素个数无关，均 O(1)；汉诺塔移动 2ⁿ−1 次，为 O(2ⁿ)。"
  },
  {
    "id": 111,
    "chapter": "栈和队列",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "迷宫路径求解中的迷宫，应采用什么逻辑结构和存储结构最为合理？"
    ],
    "answerText": "逻辑结构采用线性结构，存储结构采用顺序结构。"
  },
  {
    "id": 38,
    "chapter": "串、数组与广义表",
    "rawType": "代码补全",
    "score": 1,
    "scoreLabel": "代码补全 · 1 分",
    "sourceTag": "重复 · 96卷填空8",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "完成程序：下列程序是从主字符串s中的第pos个位置开始本找子串t，若找到，则返回子串第一个字母在主串中的位置，请在括号内填上适当的语句，否则返回0表示查找失败。"
    ],
    "codeBlock": "int  SString::StrBFSearch(SString s, SString t, int pos)\n{\n    char *cs=s.cp,*ct=t.cp;\n    int i=pos,j=1;\n    int tlen=t.StrLength(t);\n    int slen=s.StrLength(s);\n    while (i<slen&&j<tlen){\n        if (cs[i]==ct[j]) (            )\n        else i=i-j+2, j=1;\n    }\n    if(j>=tlen)return i-tlen;\n    else return 0;\n}",
    "answerText": "++i, ++j;",
    "tipKind": "解析",
    "tipText": "字符相等则主串与子串指针同步后移；写成 i++, j++ 语义相同，但题库按字符串比对会判错。"
  },
  {
    "id": 66,
    "chapter": "串、数组与广义表",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空49",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "串是一种( )受限的线性表。选项：操作、内容、结构"
    ],
    "answerText": "内容"
  },
  {
    "id": 76,
    "chapter": "串、数组与广义表",
    "rawType": "代码补全",
    "score": 1,
    "scoreLabel": "代码补全 · 1 分",
    "sourceTag": "重复 · 96卷填空47",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "完成程序：下面是求两个矩阵的乘积的算法，请在横线上填上适当的语句。"
    ],
    "codeBlock": "void Matrix::MulMat(Matrix &m,Matrix a,Matrix b)\n{    //求两矩阵的积\n    if(a.col!=b.row)ErrExit(\"\\n相乘失配\");    //矩阵失配不能相乘\n    m.InitMat(a.row,b.col);    //申请空间\n    ClearMat(m);    //清空矩阵为全0\n    for(int i=0;i<a.row;i++)\n        for(int j=0;j<b.col;j++)\n            for(int k=0;k<a.col;k++)\n                (                    )\n}",
    "answerText": "*(m.p+i*m.col+j)+=*(a.p+i*a.col+k)**(b.p+k*b.col+j);",
    "tipKind": "解析",
    "tipText": "矩阵按行存放一维数组，(i,j) 的偏移是 i×列数＋j；三重循环按定义式累加，不能写成 m.mat[i][j]。"
  },
  {
    "id": 114,
    "chapter": "串、数组与广义表",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "若字符串运算要求能实现拷贝、比较、求长、查找等运算，则应采用什么样的逻辑结构和存储结构最为合理？"
    ],
    "answerText": "逻辑结构用线性结构，存储结构用顺序结构。"
  },
  {
    "id": 121,
    "chapter": "串、数组与广义表",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "若矩阵运算要求能实现求和、差、积等运算，则应采用什么样的逻辑结构和存储结构？"
    ],
    "answerText": "逻辑结构用线性结构，存储结构用顺序结构。"
  },
  {
    "id": 4,
    "chapter": "树和二叉树",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选11",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "若某文本中出现的字符只有五种，可用ABCDE表示，且知它们在文本中出现的概率分别是50%、25%、13%，6%、6%；若用赫夫曼编码对文件进行压缩，则赫夫曼树的高度为( )。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "2"
      },
      {
        "key": "B",
        "text": "3"
      },
      {
        "key": "C",
        "text": "4"
      },
      {
        "key": "D",
        "text": "5"
      }
    ],
    "answerText": "D 5",
    "tipKind": "解析",
    "tipText": "合并过程 6+6=12 → 12+13=25 → 25+25(B)=50 → 50+50(A)=100；最长路径 100→50→25→12→叶子，共 5 层。"
  },
  {
    "id": 5,
    "chapter": "树和二叉树",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选22",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "树的存储结构中，( )表示法，可以实现树或者森林与二叉树的转换。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "双亲"
      },
      {
        "key": "B",
        "text": "孩子"
      },
      {
        "key": "C",
        "text": "孩子兄弟"
      },
      {
        "key": "D",
        "text": "以上选项都不对"
      }
    ],
    "answerText": "C 孩子兄弟"
  },
  {
    "id": 6,
    "chapter": "树和二叉树",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选2",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "若某文本中出现的字符只有五种，可用ABCDE表示，且知它们在文本中出现的概率分别是50%、25%、13%，6%、6%；若用赫夫曼编码对文件进行压缩，则与赫夫曼树根节点最近的节点为( )。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "A"
      },
      {
        "key": "B",
        "text": "B"
      },
      {
        "key": "C",
        "text": "C"
      },
      {
        "key": "D",
        "text": "E"
      }
    ],
    "answerText": "A A",
    "tipKind": "解析",
    "tipText": "根的两个孩子是 A（权 50）与合成结点（权 50）；概率越大离根越近、编码越短，A 的编码只有 1 位。"
  },
  {
    "id": 7,
    "chapter": "树和二叉树",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选5",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "深度为8的满二叉树，共有( )节点。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "254"
      },
      {
        "key": "B",
        "text": "255"
      },
      {
        "key": "C",
        "text": "256"
      },
      {
        "key": "D",
        "text": "257"
      }
    ],
    "answerText": "B 255（2⁸−1）"
  },
  {
    "id": 10,
    "chapter": "树和二叉树",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选1",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "若用广义表表示的树为：(a(b,c,d))，则该树的根结点的第一孩子是( )"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "a"
      },
      {
        "key": "B",
        "text": "b"
      },
      {
        "key": "C",
        "text": "c"
      },
      {
        "key": "D",
        "text": "d"
      }
    ],
    "answerText": "B b",
    "tipKind": "解析",
    "tipText": "最外层括号里第一个元素 a 是根，同级并列的 b、c、d 是它的三个孩子，b 是第一孩子。"
  },
  {
    "id": 11,
    "chapter": "树和二叉树",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选8",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "中序遍历二叉树，是表示先遍历二叉树的( )节点。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "根节点的左孩子节点"
      },
      {
        "key": "B",
        "text": "根节点"
      },
      {
        "key": "C",
        "text": "根节点的右孩子节点"
      },
      {
        "key": "D",
        "text": "以上选项都不对"
      }
    ],
    "answerText": "A 根节点的左孩子节点"
  },
  {
    "id": 13,
    "chapter": "树和二叉树",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选21",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "从树根到某结点所经分支上的所有结点，称为该节点的( )"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "祖先"
      },
      {
        "key": "B",
        "text": "子孙"
      },
      {
        "key": "C",
        "text": "兄弟"
      },
      {
        "key": "D",
        "text": "叶子"
      }
    ],
    "answerText": "A 祖先"
  },
  {
    "id": 14,
    "chapter": "树和二叉树",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选17",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "若用广义表表示的树为：(a(b,c,d))，则该树的高度为( )"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "1"
      },
      {
        "key": "B",
        "text": "2"
      },
      {
        "key": "C",
        "text": "3"
      },
      {
        "key": "D",
        "text": "4"
      }
    ],
    "answerText": "B 2"
  },
  {
    "id": 15,
    "chapter": "树和二叉树",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选15",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "森林是指m棵( )的树的集合(m≥0)"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "互相相交"
      },
      {
        "key": "B",
        "text": "互为父子"
      },
      {
        "key": "C",
        "text": "互不相交"
      },
      {
        "key": "D",
        "text": "以上选项都不对"
      }
    ],
    "answerText": "C 互不相交"
  },
  {
    "id": 16,
    "chapter": "树和二叉树",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选9",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "下列算法是二叉树的( )遍历。"
    ],
    "codeBlock": "void Traverse(BiTree T))\n{\n    if (T){\n        Traverse(T->lchild);\n        Traverse(T->rchild);\n        cout<<T->data;\n    }\n}",
    "choiceOptions": [
      {
        "key": "A",
        "text": "先序"
      },
      {
        "key": "B",
        "text": "中序"
      },
      {
        "key": "C",
        "text": "后序"
      },
      {
        "key": "D",
        "text": "以上选项都不对"
      }
    ],
    "answerText": "C 后序",
    "tipKind": "解析",
    "tipText": "先递归左、再递归右、最后才输出根，是后序；先序输出在前，中序输出在中间。"
  },
  {
    "id": 17,
    "chapter": "树和二叉树",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选18",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "深度为8的完全二叉树，最少有( )节点。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "127"
      },
      {
        "key": "B",
        "text": "128"
      },
      {
        "key": "C",
        "text": "255"
      },
      {
        "key": "D",
        "text": "257"
      }
    ],
    "answerText": "B 128",
    "tipKind": "解析",
    "tipText": "前 7 层必满（2⁷−1=127），第 8 层至少 1 个，故 128。"
  },
  {
    "id": 18,
    "chapter": "树和二叉树",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选6",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "赫夫曼树各叶子节点的存储空间是( )。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "相连的"
      },
      {
        "key": "B",
        "text": "不相连的"
      },
      {
        "key": "C",
        "text": "未知的"
      },
      {
        "key": "D",
        "text": "以上选项都不对"
      }
    ],
    "answerText": "A 相连的",
    "tipKind": "解析",
    "tipText": "叶子在数组里从 1 开始连续存放，便于编码时按双亲回溯。"
  },
  {
    "id": 19,
    "chapter": "树和二叉树",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选25",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "二叉树的链式存储中，每个节点至少有( )指针域。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "0"
      },
      {
        "key": "B",
        "text": "1"
      },
      {
        "key": "C",
        "text": "2"
      },
      {
        "key": "D",
        "text": "3"
      }
    ],
    "answerText": "C 2（lchild、rchild）"
  },
  {
    "id": 20,
    "chapter": "树和二叉树",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选12",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "赫夫曼树的存储结构应采用( )较为合理。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "顺序存储结构"
      },
      {
        "key": "B",
        "text": "链式存储结构"
      },
      {
        "key": "C",
        "text": "混式存储结构"
      },
      {
        "key": "D",
        "text": "以上选项都不对"
      }
    ],
    "answerText": "C 混式存储结构",
    "tipKind": "解析",
    "tipText": "叶子顺序存放、内部结点动态生成用链式，两者结合即混式。这一考点在本卷出现三次（18、20、28），不要写成“顺序”或“链式”。"
  },
  {
    "id": 24,
    "chapter": "树和二叉树",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选23",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "由10个叶子节点组成的赫夫曼树，总共有( )节点。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "21"
      },
      {
        "key": "B",
        "text": "20"
      },
      {
        "key": "C",
        "text": "19"
      },
      {
        "key": "D",
        "text": "以上选项都不对"
      }
    ],
    "answerText": "C 19",
    "tipKind": "解析",
    "tipText": "只有度为 0 和度为 2 的结点，n₀=n₂+1，总数 = 2n₀−1 = 19。"
  },
  {
    "id": 25,
    "chapter": "树和二叉树",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选19",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "可以采用顺序存储结构的二叉树是( )。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "平衡二叉排序树"
      },
      {
        "key": "B",
        "text": "排序二叉树"
      },
      {
        "key": "C",
        "text": "完全二叉树"
      },
      {
        "key": "D",
        "text": "以上选项都不对"
      }
    ],
    "answerText": "C 完全二叉树"
  },
  {
    "id": 28,
    "chapter": "树和二叉树",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空51",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "赫夫曼树的存储结构是( )结构。选项：顺序、链式、混式"
    ],
    "answerText": "混式"
  },
  {
    "id": 33,
    "chapter": "树和二叉树",
    "rawType": "填空",
    "score": 4.8,
    "scoreLabel": "填空题 · 4.8 分",
    "sourceTag": "重复 · 96卷填空10",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "为增加计算机评分的准确度，下面空格中所用到的词汇如下：关于逻辑结构有线性、树型、图形结构；关于存储结构有顺序、链式、混合结构；关于算法的时间空间复杂度有：O(1)、O(log(n))、O(n)、O(n×log(n))、O(n^2)、O(n^3)、O(2^n)，括号要求用半角，^之后表示指数，乘号用×。",
      "利用赫夫曼编码对文件进行压缩和解压的过程中，假设文件的总长度为n个字节，所出现的字符种类共m种，每种字符出现的次数为wi，其中，i是从1到m的整数，则所创建的赫夫曼树的总结点数为（ 【1】 ）个，叶子结点总数为（ 【2】 ）个，其中叶子结点采用（ 【3】 ）存储结构以方便编码和解码，其它结点的存储通过赫夫曼算法构建，其存储结构为（ 【4】 ）结构，因此，赫夫曼编码中的数据存储结结为（ 【5】 ）结构，假设m比n小得多，对整个文件编码的时间复杂主为（ 【6】 ）。"
    ],
    "answerText": "①2×m−1 ②m ③顺序 ④链式 ⑤混合 ⑥O(n)",
    "tipKind": "解析",
    "tipText": "第一空是 2×m−1 而不是 2n−1——这里的 m 是字符种数，n 是文件长度，两者别混。编码只需扫一遍文件，与 m 无关。"
  },
  {
    "id": 39,
    "chapter": "树和二叉树",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空28",
    "isNew": false,
    "isDoubt": true,
    "isOfficial": false,
    "stemParagraphs": [
      "若用二叉树来表示算术表达式：a+b-c*d/e，则采用中序遍历法，树的根节点是( )。"
    ],
    "answerText": "+",
    "tipKind": "口径",
    "tipText": "题库按“优先级最低且最靠左的运算符作根”，故取 +。若按左结合（最后一个同优先级运算符作根）则根为 −，两种约定中序遍历都能还原原式，考试按题库填 +。"
  },
  {
    "id": 41,
    "chapter": "树和二叉树",
    "rawType": "代码补全",
    "score": 1,
    "scoreLabel": "代码补全 · 1 分",
    "sourceTag": "重复 · 96卷填空14",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "完成程序：下面是以表格的形式输出赫夫曼树，请在横线上填上适当的表达式。"
    ],
    "codeBlock": "void OutPutHT(HTree HT,int n)    //输出赫夫曼树表\n{\n    int i;\n    printf(\"Huffman Tree table are:\\n\");\n    for(i=1;  (            ) ; i++)\n        printf(\"%8d%8d%8d%8d%8d%8d\\n\",i,HT[i].w,HT[i].mil,HT[i].p,HT[i].l,HT[i].r);\n}",
    "answerText": "i<2*n",
    "tipKind": "解析",
    "tipText": "n 个叶子共 2n−1 个结点，编号 1…2n−1，故 i<2n（等价于 i<=2n-1）。"
  },
  {
    "id": 49,
    "chapter": "树和二叉树",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空16",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "若二叉树的根节点为A，其左子树的根节点为B，右子树的根节点为C，树中共有三个结点。则中序遍历的顺序为( )。选项：ABC, BAC, CBA"
    ],
    "answerText": "BAC"
  },
  {
    "id": 51,
    "chapter": "树和二叉树",
    "rawType": "填空",
    "score": 0.3,
    "scoreLabel": "填空题 · 0.3 分",
    "sourceTag": "重复 · 96卷填空2",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "树型结构描述的是“一对多”的关系，这里的“一”是指只有一个前驱，“多”是指可以有多个( )。"
    ],
    "answerText": "后继"
  },
  {
    "id": 56,
    "chapter": "树和二叉树",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空26",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "若用二叉树来表示算术表达式：a+b-c*d/e，则采用中序遍历法，树的深度为( )。"
    ],
    "answerText": "4",
    "tipKind": "解析",
    "tipText": "按标准左结合表达式树 (a+b)−(c*d/e)：根为 −（第 1 层）→ 右子树 /（第 2 层）→ *（第 3 层）→ c、d（第 4 层），树深为 4。注意：#39 题库按右结合取 + 作根（若按 + 作根深度会是 5），本题标准口径填 4。"
  },
  {
    "id": 90,
    "chapter": "树和二叉树",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断1",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "二叉树共有五种形态。"
    ],
    "answerText": "对",
    "tipKind": "解析",
    "tipText": "空树、只有根、只有左子树、只有右子树、左右都有。"
  },
  {
    "id": 97,
    "chapter": "树和二叉树",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断15",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "树型结构描述的是“一对多”的关系，这里的“一”是指只有一个前驱，“多”是指可以有多个后继。"
    ],
    "answerText": "对"
  },
  {
    "id": 118,
    "chapter": "树和二叉树",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "人机对弈问题，属于哪一种逻辑结构？"
    ],
    "answerText": "一对多的树型结构。"
  },
  {
    "id": 2,
    "chapter": "查找",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选4",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "若以整数30、20、10的顺序建立一棵平衡二叉排序树，则需要进行( )旋转调整平衡。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "顺时针"
      },
      {
        "key": "B",
        "text": "逆时针"
      },
      {
        "key": "C",
        "text": "先顺时针再逆时针"
      },
      {
        "key": "D",
        "text": "先逆时针再顺时针"
      }
    ],
    "answerText": "A 顺时针（LL 型右旋一次）"
  },
  {
    "id": 8,
    "chapter": "查找",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选13",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "二叉平衡排序树在建立的过程中要进行平衡调整，原因是( )。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "为使树的高度最大"
      },
      {
        "key": "B",
        "text": "为使树的高度最小"
      },
      {
        "key": "C",
        "text": "为使树的节点最多"
      },
      {
        "key": "D",
        "text": "为使树的节点最少"
      }
    ],
    "answerText": "B 为使树的高度最小"
  },
  {
    "id": 9,
    "chapter": "查找",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选3",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "平衡二叉排序树的存储结构用( )较为合理。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "顺序存储结构"
      },
      {
        "key": "B",
        "text": "链式存储结构"
      },
      {
        "key": "C",
        "text": "混式存储结构"
      },
      {
        "key": "D",
        "text": "以上答案都不对"
      }
    ],
    "answerText": "B 链式存储结构",
    "tipKind": "解析",
    "tipText": "旋转只需改指针，顺序存储要搬移大量元素。"
  },
  {
    "id": 21,
    "chapter": "查找",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选14",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "下列算法中，( )是最高效的查找算法。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "顺序表的顺序查找"
      },
      {
        "key": "B",
        "text": "链表的顺序查找"
      },
      {
        "key": "C",
        "text": "顺序有序表的二分查找"
      },
      {
        "key": "D",
        "text": "无冲突的哈希表的查找"
      }
    ],
    "answerText": "D 无冲突的哈希表（O(1)）"
  },
  {
    "id": 22,
    "chapter": "查找",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选16",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "若以整数10、30、20的顺序建立一棵平衡二叉排序树，则需要进行( )旋转调整平衡。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "先顺时针、后逆时针"
      },
      {
        "key": "B",
        "text": "先逆时针、后顺时针"
      },
      {
        "key": "C",
        "text": "顺时针"
      },
      {
        "key": "D",
        "text": "逆时针"
      }
    ],
    "answerText": "A 先顺时针、后逆时针（RL 双旋）"
  },
  {
    "id": 23,
    "chapter": "查找",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选20",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "对二叉平衡排序树的描述，错误的是( )。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "二叉平衡排序树是一棵有序树"
      },
      {
        "key": "B",
        "text": "二叉平衡排序树是一棵高度最大树"
      },
      {
        "key": "C",
        "text": "二叉平衡排序树是一棵高度最小树"
      },
      {
        "key": "D",
        "text": "以上选项都不对"
      }
    ],
    "answerText": "B “是一棵高度最大树”"
  },
  {
    "id": 26,
    "chapter": "查找",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空32",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "若数据的存储结构为顺序结构，且数据为有序，则可用(　 )查找法进行高效查找；选项：顺序查找、二分查找、索引查找"
    ],
    "answerText": "二分查找"
  },
  {
    "id": 30,
    "chapter": "查找",
    "rawType": "填空",
    "score": 1.8,
    "scoreLabel": "填空题 · 1.8 分",
    "sourceTag": "重复 · 96卷填空17",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "若以1、2、3的顺序建立一颗平衡二叉排序树，则需经过(　 )次旋转变换才能使该树保持平衡(提示：填0~9的数字)。",
      "若以1、3、2的顺序建立一颗平衡二叉排序树，则需经过(　 )次旋转变换才能使该树保持平衡。",
      "若以2、1、3的顺序建立一颗平衡二叉排序树，则需经过( 　)次旋转变换才能使该树保持平衡。",
      "若以2、3、1的顺序建立一颗平衡二叉排序树，则需经过(　 )次旋转变换才能使该树保持平衡。",
      "若以3、1、2的顺序建立一颗平衡二叉排序树，则需经过(　 )次旋转变换才能使该树保持平衡。",
      "若以3、2、1的顺序建立一颗平衡二叉排序树，则需经过(　 )次旋转变换才能使该树保持平衡。"
    ],
    "answerText": "①1（LL） ②2（LR） ③0 ④0 ⑤2（RL） ⑥1（RR）",
    "tipKind": "规律",
    "tipText": "三结点插入：连升或连降是单旋 1 次，先升后降／先降后升是双旋 2 次，中间值先插入（2,1,3 与 2,3,1）本来就平衡。"
  },
  {
    "id": 31,
    "chapter": "查找",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空40",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "若数据的存储结构为单向链式结构，且数据为有序，则查找数据必用(　 )查找法进行查找。选项：顺序查找、二分查找、索引查找"
    ],
    "answerText": "顺序查找",
    "tipKind": "解析",
    "tipText": "链表不能随机访问，取中间元素要 O(n)，二分失去意义——有序也不行。"
  },
  {
    "id": 34,
    "chapter": "查找",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空37",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "若数据的存储结构为顺序结构，且数据为无序，则必须用(　 )查找法进行查找；选项：顺序查找、二分查找、索引查找"
    ],
    "answerText": "顺序查找"
  },
  {
    "id": 45,
    "chapter": "查找",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空50",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "若要统计一篇英文文献中英文字母、数字、标点符号等出现的次数，则其查找算法最快的是( )查找。选项：顺序、二分、哈希表"
    ],
    "answerText": "哈希表"
  },
  {
    "id": 47,
    "chapter": "查找",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空5",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "完成程序：下面是在建立平衡二叉排序树时所进行的平衡调整。已知以T为根的树左子树比右子树高2，且以T的左孩子为根的树，左子树较高。请在横线上填上适当的语句。"
    ],
    "codeBlock": "void R_Rotate(BBSTree &T)    //右旋：即顺时针旋转\n{\n    BBSTree p=T->lc;\n    T->lc=p->rc;\n    p->rc=T;\n    T->h=NewH(T);\n    p->h=NewH(p);\n    (                )\n}",
    "answerText": "T=p;",
    "tipKind": "解析",
    "tipText": "旋转后 p 成为新根，必须通过引用参数 T 带回调用者；三个指针动作完成后先算高度、最后换根，顺序不能颠倒。"
  },
  {
    "id": 59,
    "chapter": "查找",
    "rawType": "填空",
    "score": 6,
    "scoreLabel": "填空题 · 6 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": true,
    "isOfficial": false,
    "stemParagraphs": [
      "一、关于平衡二叉排序树(BBST)的调整：BBST的创建过程即排序过程。要使此排序算法效率达到 nlog₂(n)，必须在创建二叉树的过程中及时调整使其平衡，若按下列顺序创建 BBST，则须经过怎样的平衡调整变换(比如：左旋【即逆时针旋转】、右旋、不变、先右旋再左旋、先左旋再右旋)？",
      "A. 1、2、3。(　　)",
      "B. 3、1、2。(　　)",
      "C. 2、3、1。(　　)"
    ],
    "answerText": "A. 左旋（逆时针） B. 先左旋再右旋 C. 不变",
    "tipKind": "解析",
    "tipText": "A 按 1、2、3 递增插入，每个新结点都落在右子树的右侧 → RR 型 → 左旋一次；B 3 为根、1 为左孩子、2 又挂在 1 的右边 → LR 型 → 先左旋再右旋；C 2 为根后插 3（右）、1（左），左右各一，本来就平衡。"
  },
  {
    "id": 80,
    "chapter": "查找",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空36",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "若数据的存储结构为单向链式结构，且数据为无序，则必用(　 )查找法进行查找。选项：顺序查找、二分查找、索引查找"
    ],
    "answerText": "顺序查找"
  },
  {
    "id": 86,
    "chapter": "查找",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断7",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "平衡二叉排序树的查找效率较高，其时间复杂度为对数阶。"
    ],
    "answerText": "对"
  },
  {
    "id": 88,
    "chapter": "查找",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断11",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "只要是链式结构，其查找效率都很低。"
    ],
    "answerText": "错",
    "tipKind": "解析",
    "tipText": "链式的二叉排序树、平衡树、哈希桶都能高效查找，不能一概而论。"
  },
  {
    "id": 89,
    "chapter": "查找",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断14",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "无冲突的哈希表的查找是所有查找算法中效率最高的。"
    ],
    "answerText": "对"
  },
  {
    "id": 92,
    "chapter": "查找",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断18",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "哈希表的查找过程中，不需要比较两个数的大小。"
    ],
    "answerText": "对",
    "tipKind": "解析",
    "tipText": "由关键字直接算地址，只比“是否相等”，不比大小。"
  },
  {
    "id": 95,
    "chapter": "查找",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断10",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "对于线性链表的查找，不管数据有序还是无序，其查找效率都很低。"
    ],
    "answerText": "对"
  },
  {
    "id": 112,
    "chapter": "查找",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "英汉词典中的单词信息，应采用什么逻辑结构和存储结构最为合理？"
    ],
    "answerText": "因经常查找但很少删插，逻辑结构可用线性结构，存储结构可用顺序结构（有序）。",
    "tipKind": "提示",
    "tipText": "“经常查找、很少删插” ⇒ 顺序（有序），才能二分。"
  },
  {
    "id": 113,
    "chapter": "查找",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "什么是二叉平衡排序树？"
    ],
    "answerText": "①每个节点的最大度为 2；②中序遍历该树按主关键字有序；③以每个节点为根的左右子树高度差的绝对值不大于 1。"
  },
  {
    "id": 119,
    "chapter": "查找",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "二叉平衡排序树的优点是什么？"
    ],
    "answerText": "具有高效的删插效率和高效的查找效率。"
  },
  {
    "id": 123,
    "chapter": "查找",
    "rawType": "计算",
    "score": 1,
    "scoreLabel": "计算题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "求：从长度为n的顺序存储的无序表中查找某数的时间复杂度。"
    ],
    "answerText": "T(n)=O(n)。"
  },
  {
    "id": 124,
    "chapter": "查找",
    "rawType": "计算",
    "score": 1,
    "scoreLabel": "计算题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "求：在平衡二叉排序树中查找一个主关键字的时间复杂度。"
    ],
    "answerText": "T(n)=O(log₂n)。"
  },
  {
    "id": 125,
    "chapter": "查找",
    "rawType": "计算",
    "score": 1,
    "scoreLabel": "计算题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "求：从无冲突的哈希表中查找某数的时间复杂度。"
    ],
    "answerText": "T(n)=O(1)。"
  },
  {
    "id": 129,
    "chapter": "查找",
    "rawType": "计算",
    "score": 1,
    "scoreLabel": "计算题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "求：从长度为n的链式存储的有序单链表中查找某数的时间复杂度。"
    ],
    "answerText": "T(n)=O(n)。"
  },
  {
    "id": 130,
    "chapter": "查找",
    "rawType": "计算",
    "score": 1,
    "scoreLabel": "计算题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "求：建立一棵具有n个节点的平衡二叉排序树的时间复杂度。"
    ],
    "answerText": "T(n)=O(nlog₂n)。"
  },
  {
    "id": 1,
    "chapter": "排序",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选10",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "假设现有数据都可以用下列排序方法实现，则效率最高的是( )。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "堆排序"
      },
      {
        "key": "B",
        "text": "归并排序"
      },
      {
        "key": "C",
        "text": "希尔排序"
      },
      {
        "key": "D",
        "text": "基数排序"
      }
    ],
    "answerText": "D 基数排序（O(d·n)，不比较关键字大小）"
  },
  {
    "id": 3,
    "chapter": "排序",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选24",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "下列排序方法中，最高效的是( )。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "起泡排序"
      },
      {
        "key": "B",
        "text": "简单选择排序"
      },
      {
        "key": "C",
        "text": "直接插入排序"
      },
      {
        "key": "D",
        "text": "堆排序"
      }
    ],
    "answerText": "D 堆排序"
  },
  {
    "id": 12,
    "chapter": "排序",
    "rawType": "选择",
    "score": 1,
    "scoreLabel": "单选题 · 1 分",
    "sourceTag": "重复 · 96卷单选7",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "下列排序算法中，同时考虑时间复杂度和空间复杂度，则具有普适性的且效率最高的是( )。"
    ],
    "choiceOptions": [
      {
        "key": "A",
        "text": "基数排序"
      },
      {
        "key": "B",
        "text": "归并排序"
      },
      {
        "key": "C",
        "text": "快速排序"
      },
      {
        "key": "D",
        "text": "堆排序"
      }
    ],
    "answerText": "D 堆排序",
    "tipKind": "解析",
    "tipText": "时间 O(nlog₂n)、空间 O(1)、最坏也稳定；归并要 O(n) 辅助空间，快排最坏退化成 O(n²)，基数排序不普适。"
  },
  {
    "id": 27,
    "chapter": "排序",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空23",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "如果有数据序列20、10、40、30、70，则经过一趟归并排序法按非递减排序后的序列为( )。答案请连在一起写，最后也不用标点，如：2010403070"
    ],
    "answerText": "1020304070",
    "tipKind": "解析",
    "tipText": "相邻两个长度 1 的子序列两两合并：[20,10]→10,20；[40,30]→30,40；70 单独保留。"
  },
  {
    "id": 35,
    "chapter": "排序",
    "rawType": "填空",
    "score": 0.4,
    "scoreLabel": "填空题 · 0.4 分",
    "sourceTag": "重复 · 96卷填空9",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "对于整数序列1、2、3、4、5、6、7；若采用堆排序法从小到大排序，则堆建成后的序列为(　 )。(注：答题时数字与数字之间不留间隔符，如：3217654)"
    ],
    "answerText": "7564213",
    "tipKind": "解析",
    "tipText": "i=3 时 3 与孩子 6、7 换 7；i=2 时 2 与 4、5 换 5；i=1 时 1 与 5、7 换 7，再下沉与 6 换 6，得 7 5 6 4 2 1 3。"
  },
  {
    "id": 37,
    "chapter": "排序",
    "rawType": "填空",
    "score": 0.3,
    "scoreLabel": "填空题 · 0.3 分",
    "sourceTag": "重复 · 96卷填空12",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "堆排序过程中所用的结构是树型结构，这棵树称为(　 )树。"
    ],
    "answerText": "完全二叉"
  },
  {
    "id": 53,
    "chapter": "排序",
    "rawType": "填空",
    "score": 0.3,
    "scoreLabel": "填空题 · 0.3 分",
    "sourceTag": "重复 · 96卷填空22",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "对于整数序列7、6、5、4、3、2、1；若采用基数排序法从小到大排序，则第一次分配收集后的序列为(　 )。(注：答题时数字与数字之间不留间隔符，如：3217654)"
    ],
    "answerText": "1234567",
    "tipKind": "解析",
    "tipText": "按个位分到 0~9 号桶，个位 1~7 各一个元素，按桶序收集即成升序。"
  },
  {
    "id": 61,
    "chapter": "排序",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空29",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "如果有数据序列20、10、30、40、70，则通过一趟直接插入排序法按非递减排列后的序列为( )。答案请连在一起写，最后也不用标点，如：2010304070"
    ],
    "answerText": "1020304070",
    "tipKind": "解析",
    "tipText": "第一趟把 10 插到 20 前面得 10,20；后面的 30、40、70 本来就在正确位置，所以最终仍是这个序列。"
  },
  {
    "id": 68,
    "chapter": "排序",
    "rawType": "填空",
    "score": 1,
    "scoreLabel": "填空题 · 1 分",
    "sourceTag": "重复 · 96卷填空15",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "如果有数据序列20、10、30、40、70，使用堆排序法按非递减顺序排序，则初建堆的序列为( )。答案请连在一起写，不用标点，如：2010304070"
    ],
    "answerText": "7040302010",
    "tipKind": "解析",
    "tipText": "i=2 时 10 与孩子 40、70 换 70 → 20 70 30 40 10；i=1 时 20 与 70、30 换 70，再下沉与 40 换，得 70 40 30 20 10。"
  },
  {
    "id": 72,
    "chapter": "排序",
    "rawType": "填空",
    "score": 0.3,
    "scoreLabel": "填空题 · 0.3 分",
    "sourceTag": "重复 · 96卷填空34",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "对于整数序列7、6、5、4、3、2、1；若采用归并排序法从小到大排序，则第一次归并后的序列为(　 )。(注：答题时数字与数字之间不留间隔符，如：3217654)"
    ],
    "answerText": "6745231"
  },
  {
    "id": 73,
    "chapter": "排序",
    "rawType": "填空",
    "score": 18,
    "scoreLabel": "填空题 · 18 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": true,
    "isOfficial": false,
    "stemParagraphs": [
      "一、对n个数据的不同排序方法(默认从小到大排序)，都要进行多轮的变换。比如起泡排序中的上浮法，首先要将最小的数据浮到最前面去，然后将剩下的n-1个数据做同样的操作，总共n-1次变换。假若原来的数据序列为2、3、1、6、5、4共六个数据，写出经过一轮下列排序后的序列(注：数据之间请不用任何分隔符)。",
      "1. 起泡排序(　1　)；",
      "2. 选择排序(　2　)；",
      "3. 插入排序(　3　)；",
      "4. 归并排序(　4　)；",
      "5. 基数排序(　5　)；",
      "6. 堆排序中，堆建成后的序列为(　6　)，经过一轮堆排序后的序列为(　7　)。"
    ],
    "answerText": "①123465 ②132654 ③231654 ④231645 ⑤123456 ⑥654321 ⑦534126",
    "tipKind": "口径",
    "tipText": "①按“相邻比较、边比较边交换”的上浮法得 123465；若老师只要求把最小的 1 移到最前、其余保持相对顺序，则为 123654。其余六项无歧义。\n③插入一趟只把第 2 个数 3 插入有序区 [2]，序列不变。"
  },
  {
    "id": 78,
    "chapter": "排序",
    "rawType": "代码补全",
    "score": 1,
    "scoreLabel": "代码补全 · 1 分",
    "sourceTag": "重复 · 96卷填空1",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "完成程序：下面是堆排序的算法，数据按非递减排列。请在横线上填上适当的语句。"
    ],
    "codeBlock": "void Array::HeapSort(Array &a)\n{\n    int i;\n    double x;\n    CreatHeap(a);\n    for(i=a.n-1;i>0;i--){\n        x=a.p[0];\n        a.p[0]=a.p[i];\n        (                )\n        HeapAdjust(a,0,i-1);\n    }\n}",
    "answerText": "a.p[i]=x;",
    "tipKind": "解析",
    "tipText": "暂存的原堆顶必须写回到末尾位置，否则堆顶元素丢失。"
  },
  {
    "id": 79,
    "chapter": "排序",
    "rawType": "代码补全",
    "score": 1,
    "scoreLabel": "代码补全 · 1 分",
    "sourceTag": "重复 · 96卷填空48",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "完成程序：下面是堆排序的算法，数据按非递减排列。请在横线上填上适当的语句。（题目与 78 题完全相同，为同一道题的两个副本）"
    ],
    "codeBlock": "void Array::HeapSort(Array &a)\n{\n    int i;\n    double x;\n    CreatHeap(a);\n    for(i=a.n-1;i>0;i--){\n        x=a.p[0];\n        a.p[0]=a.p[i];\n        (                )\n        HeapAdjust(a,0,i-1);\n    }\n}",
    "answerText": "a.p[i]=x;"
  },
  {
    "id": 82,
    "chapter": "排序",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断4",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "基数排序中，不需要比较两个数的大小。"
    ],
    "answerText": "对"
  },
  {
    "id": 98,
    "chapter": "排序",
    "rawType": "判断",
    "score": 1,
    "scoreLabel": "判断题 · 1 分",
    "sourceTag": "重复 · 96卷判断13",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "只要是排序，都必须比较两个数据的大小。"
    ],
    "answerText": "错",
    "tipKind": "解析",
    "tipText": "基数排序靠“分配—收集”，无冲突哈希排序靠地址计算，都不比大小。"
  },
  {
    "id": 107,
    "chapter": "排序",
    "rawType": "简答",
    "score": 1,
    "scoreLabel": "简答题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "若要实现堆排序运算，则应采用什么样的逻辑结构和存储结构最为合理？"
    ],
    "answerText": "逻辑结构用线性结构，存储结构采用顺序结构。",
    "tipKind": "提示",
    "tipText": "堆逻辑上是完全二叉树，但官方判“线性 + 顺序”，考试照写。"
  },
  {
    "id": 122,
    "chapter": "排序",
    "rawType": "计算",
    "score": 1,
    "scoreLabel": "计算题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "求归并排序算法的时间复杂度和空间复杂度。"
    ],
    "answerText": "S(n)=O(n)，T(n)=O(nlog₂n)。"
  },
  {
    "id": 127,
    "chapter": "排序",
    "rawType": "计算",
    "score": 1,
    "scoreLabel": "计算题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "求起泡排序算法的时间复杂度和空间复杂度。"
    ],
    "answerText": "S(n)=O(1)，T(n)=O(n²)。"
  },
  {
    "id": 128,
    "chapter": "排序",
    "rawType": "计算",
    "score": 1,
    "scoreLabel": "计算题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "求堆排序算法的时间复杂度和空间复杂度。"
    ],
    "answerText": "S(n)=O(1)，T(n)=O(nlog₂n)。"
  },
  {
    "id": 131,
    "chapter": "排序",
    "rawType": "计算",
    "score": 1,
    "scoreLabel": "计算题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "求简单选择排序算法的时间复杂度和空间复杂度。"
    ],
    "answerText": "S(n)=O(1)，T(n)=O(n²)。"
  },
  {
    "id": 132,
    "chapter": "排序",
    "rawType": "计算",
    "score": 1,
    "scoreLabel": "计算题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": false,
    "isOfficial": true,
    "stemParagraphs": [
      "计算直接插入排序算法的时间和空间复杂度。"
    ],
    "answerText": "S(n)=O(1)，T(n)=O(n²)。"
  },
  {
    "id": 32,
    "chapter": "跨章综合填空",
    "rawType": "填空",
    "score": 18,
    "scoreLabel": "填空题 · 18 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": true,
    "isOfficial": false,
    "stemParagraphs": [
      "一、下列运算中的核心数据(即已知条件)有几个？分别是哪几个？",
      "(提示：为方便评分，若题中要需要同时填写“数据量的大小和存储空间的首地址”，请按顺序填写简称“首地址”和“数据量”)",
      "1. 复数运算；其核心数据有(　1　)个，分别是(　2　)和(　3　)。",
      "2. n维空间矢量运算：其核心数据有(　4　)个，分别是(　5　)和(　6　)。",
      "3. 矩阵运算：其核心数据有(　7　)个，分别是(　8　)、(　9　)和(　10　)。",
      "4. 多项式运算：其核心数据有(　11　)个，即(　12　)。",
      "5. 具有n个权值的赫夫曼编码：其核心数据有(　13　)个，分别是(　14　)和(　15　)。",
      "6. 变长一维数组的运算(如排序、查找、求平均值)：其核心数据有(　16　)个，分别是(　17　)和(　18　)。"
    ],
    "answerText": "①2 ②实部 ③虚部 ④2 ⑤维数 n ⑥首地址 ⑦3 ⑧首地址 ⑨行数 ⑩列数 ⑪1 ⑫首地址 ⑬2 ⑭权值 ⑮首地址 ⑯2 ⑰首地址 ⑱数据量",
    "tipKind": "辨析",
    "tipText": "判断标准是“运算时离不开的已知条件”：复数需要实部虚部；矢量需要维数与分量起点；矩阵需要首地址和行列数（去掉任一个都算不出某元素地址）；多项式链式存储只需头指针；赫夫曼编码需要 n 个权值及其存放位置；变长数组需要首地址和数据量（题干提示按“首地址”和“数据量”顺序填写；原合并卷曾倒序写作数据量、首地址，本站两顺序均可判对，不可重复填同一词）。"
  },
  {
    "id": 48,
    "chapter": "跨章综合填空",
    "rawType": "填空",
    "score": 3.2,
    "scoreLabel": "填空题 · 3.2 分",
    "sourceTag": "重复 · 96卷填空19",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "为增加计算机评分的准确度，下面空格中所用到的词汇如下：关于逻辑结构有线性、树型、图形结构；关于存储结构有顺序、链式、混合结构；关于算法的时间空间复杂度有：O(1)、O(log(n))、O(n)、O(n×log(n))、O(n^2)、O(n^3)、O(2^n)，括号要求用半角，^之后表示指数。",
      "在多项式运算中，数据的逻辑结构属于（ 【1】 ）结构，由于多项式运算中经常会增减项数，所以其存储结构用（ 【2】 ）结构更为合理。两个具有n项的降幂排列的多项式的加、减运算的时间复杂度都为（ 【3】 ），两个具有n项的降幂排列的多项式的乘法运算的时间复杂度为（ 【4】 ）。"
    ],
    "answerText": "①线性 ②链式 ③O(n) ④O(n^2)",
    "tipKind": "解析",
    "tipText": "加减是两个有序链表归并，一趟走完 O(n)；乘法每一项都要乘遍另一个多项式的所有项，双重循环 O(n²)。"
  },
  {
    "id": 57,
    "chapter": "跨章综合填空",
    "rawType": "填空",
    "score": 18,
    "scoreLabel": "填空题 · 18 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": true,
    "isOfficial": false,
    "stemParagraphs": [
      "一、分析下列运算中的主要算法的时间复杂度。(提示：将对应字母填入各算法后的空格中即可)",
      "A. T(n)=O(1)　B. T(n)=O(log₂(n))　C. T(n)=O(n)　D. T(n)=O(nlog₂(n))　E. T(n)=O(n²)　F. T(n)=O(n³)　G. T(n)=O(2ⁿ)",
      "1. 多维空间矢量运算中，矢量的加法(　1　)、减法(　2　)、标积(　3　)。",
      "2. 矩阵运算中，矩阵的加法(　4　)、减法(　5　)、乘法(　6　)。",
      "3. 多项式运算中，创建一个降幂多项式(　7　)，多项式的加法(　8　)、减法(　9　)、乘法(　10　)。",
      "4. 赫夫曼编码中(设有n个权值)，创建一棵赫夫曼树(　11　)，可能的最长编码为(　12　)，编码(　13　)、输入输出(　14　)。",
      "5. 变长一维数组运算中，最快的排序方法(　15　)、最快的查找方法(　16　)、具有普适性的最快查找算法(　17　)、具有普适性的最快最优排序方法(　18　)。"
    ],
    "answerText": "①C ②C ③C ④E ⑤E ⑥F ⑦E ⑧C ⑨C ⑩E ⑪D ⑫C ⑬C ⑭C ⑮C ⑯A ⑰B ⑱D",
    "tipKind": "争议点",
    "tipText": "⑦“创建降幂多项式”：按逐项有序插入算是 O(n²)=E；若给定数据已有序、只做尾插则为 O(n)=C，本题库取 E。\n⑪“创建赫夫曼树”：每次选两个最小若用堆则是 O(nlog₂n)=D；朴素双重循环查找是 O(n²)=E，本题库取 D。"
  },
  {
    "id": 58,
    "chapter": "跨章综合填空",
    "rawType": "填空",
    "score": 3.2,
    "scoreLabel": "填空题 · 3.2 分",
    "sourceTag": "重复 · 96卷填空11",
    "isNew": false,
    "isDoubt": true,
    "isOfficial": false,
    "stemParagraphs": [
      "为增加计算机评分的准确度，下面空格中所用到的词汇如下：关于逻辑结构有线性、树型、图形结构；关于存储结构有顺序、链式、混合结构；关于算法的时间空间复杂度有：O(1)、O(log(n))、O(n)、O(n×log(n))、O(n^2)、O(n^3)、O(2^n)，括号要求用半角，^之后表示指数。",
      "在矩阵运算中，数据的逻辑结构属于（ 【1】 ）结构，由于矩阵运算中经常会随机存取某行某列的元素，所以其存储结构用（ 【2】 ）结构更为合理。两个n阶方阵的加、减运算的时间复杂度都为( 【3】 )，两个n阶方阵的乘法运算的时间复杂度为（ 【4】 ）。"
    ],
    "answerText": "①线性 ②顺序 ③n^2 ④n^3"
  },
  {
    "id": 62,
    "chapter": "跨章综合填空",
    "rawType": "填空",
    "score": 4,
    "scoreLabel": "填空题 · 4 分",
    "sourceTag": "重复 · 96卷填空43",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "计算下列算法的时间复杂度的阶次(将对应字母填入括号内)。常用算法的时间复杂度阶次可表示为：",
      "A. T(n)=O(1)　B. T(n)=O(log₂(n))　C. T(n)=O(n)　D. T(n)=O(nlog₂(n))　E. T(n)=O(n²)　F. T(n)=O(n³)　G. T(n)=O(2ⁿ)。",
      "1）用创建二叉平衡排序树的方法对n个数实现排序(　　)。",
      "2）从长度为n的数组中取出第i个数(　　)。",
      "3）用经典排序法对长度为n的数组排序(　　)。",
      "4）用堆排序法对长度为n的数组排序(　　)。",
      "5）用归并排序法对长度为n的数组排序(　　)。",
      "6）用基数排序法对长度为n内容为二位整数的数组排序(　　)。",
      "7）删除长度为n的线性单链表中的某已知节点之后的节点(　　)。",
      "8）删除长度为n的线性单链表中的某已知节点之前的节点(　　)。",
      "9）删除长度为n的线性双向链表中的某已知节点之后的节点(　　)。",
      "10）删除长度为n的线性双向链表中的某已知节点之前的节点(　　)。"
    ],
    "answerText": "①D ②A ③E ④D ⑤D ⑥C ⑦A ⑧C ⑨A ⑩A",
    "tipKind": "解析",
    "tipText": "⑦⑨⑩都已有目标结点的指针，只改指针即可 O(1)；⑧要删“前一个”，单链表只能从头找前驱，O(n)；双向链表有 prior 指针，删前驱也 O(1)。"
  },
  {
    "id": 65,
    "chapter": "跨章综合填空",
    "rawType": "填空",
    "score": 3,
    "scoreLabel": "填空题 · 3 分",
    "sourceTag": "重复 · 96卷填空33",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "计算下列算法的时间复杂度的阶次(将对应字母填入括号内)。常用算法的时间复杂度阶次可表示为：",
      "A. T(n)=O(1)　B. T(n)=O(log₂(n))　C. T(n)=O(n)　D. T(n)=O(nlog₂(n))　E. T(n)=O(n²)　F. T(n)=O(n³)　G. T(n)=O(2ⁿ)。",
      "1）求两个n阶方阵的和(　　)。",
      "2）求两个n阶方阵的积(　　)。",
      "3）创建项数为n 的降幂排列的多项式(　　)。",
      "4）求两个项数都为n的降幂一元多项式的和(　　)。",
      "5）求两个项数都为n的降幂一元多项式的积(　　)。",
      "6）从长度为n的链式存储的有序单链表中查找某数(　　)。",
      "7）从长度为n的链式存储的无序单链表中查找某数(　　)。",
      "8）用二分法从长度为n的顺序存储的有序表中查找某数(　　)。",
      "9）从长度为n的无冲突的哈希表中查找某数(　　)。",
      "10）求两个元素个数都为n的无序集合的并集(　　)。"
    ],
    "answerText": "①E ②F ③E ④C ⑤E ⑥C ⑦C ⑧B ⑨A ⑩E",
    "tipKind": "解析",
    "tipText": "⑩两个无序集合求并，每个元素都要在另一集合里顺序查一遍，m×n → O(n²)；若两集合都有序，归并只需 O(m+n)。"
  },
  {
    "id": 67,
    "chapter": "跨章综合填空",
    "rawType": "填空",
    "score": 18,
    "scoreLabel": "填空题 · 18 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": true,
    "isOfficial": false,
    "stemParagraphs": [
      "一、下列问题中的数据，其逻辑结构是什么？采用什么存储结构较为合理？",
      "1. 复数运算问题：其逻辑结构是(　【1】　)结构，采用(　【2】　)结构较为合理。",
      "2. 多维空间矢量运算问题：其逻辑结构是(　【3】　)结构，采用(　【4】　)结构较为合理。",
      "3. 矩阵运算问题：其逻辑结构是(　【5】　)结构，采用(　【6】　)结构较为合理。",
      "4. 多项式运算问题：其逻辑结构是(　【7】　)结构，采用(　【8】　)结构较为合理。",
      "5. 赫夫曼编码运算问题：其逻辑结构是(　【9】　)结构，采用(　【10】　)结构较为合理，其中各叶子结点采用(　【11】　)存储结构，树中的其它结点采用(　【12】　)存储结构。",
      "6. 变长一维数组运算问题：其逻辑结构是(　【13】　)结构，采用(　【14】　)结构较为合理。"
    ],
    "answerText": "①线性 ②顺序 ③线性 ④顺序 ⑤线性 ⑥顺序 ⑦线性 ⑧链式 ⑨树型 ⑩混合 ⑪顺序 ⑫链式 ⑬线性 ⑭顺序",
    "tipKind": "规律",
    "tipText": "六个问题里只有多项式必须链式（项数增减、稀疏）、赫夫曼是树型且混式；其余四个都是“线性 + 顺序”。这一组几乎年年原样出现。"
  },
  {
    "id": 75,
    "chapter": "跨章综合填空",
    "rawType": "填空",
    "score": 3.2,
    "scoreLabel": "填空题 · 3.2 分",
    "sourceTag": "重复 · 96卷填空41",
    "isNew": false,
    "isDoubt": false,
    "isOfficial": false,
    "stemParagraphs": [
      "为增加计算机评分的准确度，下面空格中所用到的词汇如下：关于逻辑结构有线性、树型、图形结构；关于存储结构有顺序、链式、混合结构；关于算法的时间空间复杂度有：O(1)、O(log(n))、O(n)、O(n×log(n))、O(n^2)、O(n^3)、O(2^n)，括号要求用半角，^之后表示指数。",
      "在复数运算中，数据的逻辑结构属于（ 【1】 ）结构，其存储结构既可以使用（ 【2】 ）结构，也可以使用链式结构，但由于（ 【3】 ）结构占据更多的存储空间，所以其存储结构用（ 【4】 ）结构更为合理。"
    ],
    "answerText": "①线性 ②顺序 ③链式 ④顺序",
    "tipKind": "解析",
    "tipText": "第三空问“哪种结构更占空间”，自然是链式（除数据外还要存指针），所以更合理的是顺序。"
  },
  {
    "id": 81,
    "chapter": "跨章综合填空",
    "rawType": "填空",
    "score": 5.6,
    "scoreLabel": "填空题 · 5.6 分",
    "sourceTag": "重复 · 96卷填空3",
    "isNew": false,
    "isDoubt": true,
    "isOfficial": false,
    "stemParagraphs": [
      "为增加计算机评分的准确度，下面空格中可能用到的词汇如下：关于逻辑结构有线性、树型、图形结构；关于存储结构有顺序、链式、混合结构；关于算法的时间空间复杂度有：O(1)、O(log(n))、O(n)、O(n×log(n))、O(n^2)、O(n^3)、O(2^n)；地址、变量、首地址；括号要求用半角，^之后表示指数，乘号用×。",
      "在变长数组的运算中，其核心数据一个是数组的长度，是可变的，另一个是存储数据的（ 【1】 ）。顺序查找的时间复杂度为（ 【2】 ），二分查找的时间复杂度为（ 【3】 ），但二分查找是有条件的，即所有数据必须有序且为顺序存储。在排序算法中，经典的选择排序、插入排序、起泡排序的算法时间复杂度都是（ 【4】 ）；效率较高的排序方法有堆排序、归并排序及二叉平衡树的排序，其时间复杂度都相同，时间复杂度都为（ 【5】 ）且具有普适性，但（ 【6】 ）具有更高的空间效率；时间效率最高的排序是基数排序或无充突的哈希表的排序，其时间复杂度为（ 【7】 ），但不具有普适性。"
    ],
    "answerText": "①首地址 ②O(n) ③log(n) ④O(n^2) ⑤n×log(n) ⑥堆排序 ⑦O(n)",
    "tipKind": "解析",
    "tipText": "第六空问“三者中谁空间效率更高”：归并要 O(n) 辅助数组，平衡树要存指针，只有堆排序是原地 O(1)，故填“堆排序”。\n第 3、5 空按题库口径不写 O()（第一份试卷里同样的空，写成 O(log(n))、O(n×log(n)) 都被判错），第 2、4、7 空却要带 O()——这是题库自身的不一致，照它的写法填。"
  },
  {
    "id": 133,
    "chapter": "设计题",
    "rawType": "设计",
    "score": 1,
    "scoreLabel": "设计题 · 1 分",
    "sourceTag": "仅补测",
    "isNew": true,
    "isDoubt": true,
    "isOfficial": false,
    "stemParagraphs": [
      "下列问题作为线下作业，要求同学们任选一题闭卷独立完成，不必线上作答，作为期末闭卷考试中的综合题型训练。",
      "1. 给出抽象数据类型 n 维空间矢量的定义(15分)；(要求能实现矢量的加、减、标积运算)",
      "2. 给出抽象数据类型 n 维空间矢量的表示(15分)；(要求能实现矢量的加、减、标积运算)",
      "3. 给出抽象数据类型 n 维空间矢量的表示与实现(20分)；(要求能实现矢量的加、减、标积运算)",
      "4. 给出抽象数据类型变长一维数组的定义(15分)；(要求能实现高效的查找、排序运算)",
      "5. 给出抽象数据类型变长一维数组的表示(15分)；(要求能实现高效的查找、排序运算)",
      "6. 给出抽象数据类型变长一维数组的表示与实现(20分)。(要求能实现高效的查找、排序运算)"
    ],
    "answerText": "三段式，正好对应分值： ①定义（15 分）：用伪代码写 D（数据对象）、S（关系）、P（基本操作），每个操作注明“初始条件＋操作结果”；②表示（15 分）：用 struct/class 声明数据成员（首地址、维数或长度）与公有成员函数原型；③表示与实现（20 分）：补上函数体，矢量写 Add、Sub、Dot，数组写 Sort、Search。"
  }
];
