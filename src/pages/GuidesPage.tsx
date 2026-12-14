import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { KubaiIcon, type KubaiIconName } from '../components/common/KubaiIcons';
import { AvlVisualizer } from '../components/guides/AvlVisualizer';
import {
  BbstRotationVisualDiagram, ComplexityGrowthDiagram, HeapAndDesignDiagram,
} from '../components/guides/ConceptDiagrams';
import {
  BBST_SIX_CASES, CODE_COMPLETION_SUMMARY, COMPLEXITY_CALC_ROWS, DESIGN_133_SUBPROBLEMS, DOUBT_CONTRAST_ROWS,
} from '../data/guides';
import { playSound } from '../utils/sound';
import { useStudyStore } from '../store/StudyStoreContext';
import { EngrGuidesPage } from './EngrGuidesPage';

type GuideTab = 'complexity' | 'bbst' | 'code' | 'doubt';

const TABS: Array<{ id: GuideTab; label: string; icon: KubaiIconName }> = [
  { id: 'complexity', label: '时间与空间复杂度', icon: 'chart-column-increasing' },
  { id: 'bbst', label: '平衡二叉树 BBST', icon: 'git-branch' },
  { id: 'code', label: '代码与 #133 设计题', icon: 'file-code' },
  { id: 'doubt', label: '11 道存疑排雷', icon: 'flag' },
];

export function GuidesPage() {
  const { activeCourse } = useStudyStore();
  if (activeCourse === 'engr3200') {
    return <EngrGuidesPage />;
  }
  return <DsGuidesPage />;
}

function DsGuidesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as GuideTab) || 'complexity';
  const activeTab: GuideTab = TABS.some((t) => t.id === initialTab) ? initialTab : 'complexity';
  const [selectedDesignNo, setSelectedDesignNo] = useState<number>(1);

  const selectTab = (tab: GuideTab) => {
    playSound('nav');
    setSearchParams({ tab }, { replace: true });
  };

  const currentDesign = DESIGN_133_SUBPROBLEMS.find((d) => d.no === selectedDesignNo) ?? DESIGN_133_SUBPROBLEMS[0];

  return (
    <div>
      <section className="page-hero">
        <div>
          <div className="page-kicker">PROJECT 1 · DEEP-DIVE GUIDES</div>
          <h1 className="page-title">
            核心专题 <em>零跳步</em> 详细解答
          </h1>
          <p className="page-subtitle">
            与工作区 Markdown 详讲同源：全覆盖时间/空间复杂度计算、平衡二叉树 BBST（内置交互式 AVL 旋转演示器）、全部代码补全题与 #133 压轴设计题 6 小题闭卷满分代码。
          </p>
        </div>
        <div className="hero-actions">
          <Link to={`/practice?scope=${activeTab === 'doubt' ? 'doubt' : activeTab === 'bbst' ? 'bbst' : activeTab === 'code' ? 'code' : 'complexity'}`} className="btn-secondary btn-sm">
            进入本专题纯净刷题 →
          </Link>
        </div>
      </section>

      <div className="guide-tabs" role="tablist" aria-label="核心专题分类">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`filter-chip${activeTab === tab.id ? ' is-active' : ''}`}
            onClick={() => selectTab(tab.id)}
          >
            <KubaiIcon name={tab.icon} size={14} tone={activeTab === tab.id ? 'accent' : 'ink'} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {activeTab === 'complexity' && (
        <>
          <ComplexityGrowthDiagram />
          <section className="guide-section-card">
            <h3>七大阶次排座次与空间复杂度铁律</h3>
            <p className="mono-num" style={{ color: 'var(--accent)', fontWeight: 600 }}>
              O(1) &lt; O(log₂n) &lt; O(n) &lt; O(nlog₂n) &lt; O(n²) &lt; O(n³) &lt; O(2ⁿ)
            </p>
            <p>
              <strong>空间复杂度 S(n) 只看额外借用的辅助空间</strong>，不算输入数据本身。全卷 11 道计算大题里，只有 <strong>#122 归并排序</strong> 需要新开长度为 n 的临时数组，故 S(n)=O(n)；其余 <strong>#126 多项式求和（原地链回原表 a）、#127 起泡、#128 堆排、#131 简单选择、#132 直接插入</strong> 全是 <strong>S(n)=O(1)</strong>。
            </p>
            <div className="strict-callout">
              <strong>两大机考高危陷阱</strong>
              <span>
                ① <strong>有序单链表查找（#31 / #65(6) / #129）仍是 O(n)</strong>，因为链表不能 O(1) 随机存取中点；② <strong>#58 第 3/4 空填 n^2、n^3</strong>，<strong>#81 第 3/5 空填 log(n)、n×log(n)</strong>——这 4 个空在超星机考里绝不能加 O()！
              </span>
            </div>
          </section>

          <section className="guide-section-card">
            <h3>全卷时间 &amp; 空间复杂度零跳步速查表（#122–#132 + 多空大题）</h3>
            <div className="guide-table-wrap">
              <table className="guide-table">
                <thead>
                  <tr>
                    <th>对应题号</th>
                    <th>算法 / 场景</th>
                    <th>时间 T(n)</th>
                    <th>空间 S(n)</th>
                    <th>核心推导逻辑</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPLEXITY_CALC_ROWS.map((row) => (
                    <tr key={row.algo}>
                      <td className="mono-num" style={{ whiteSpace: 'nowrap', color: 'var(--accent)' }}>{row.ids}</td>
                      <td><strong>{row.algo}</strong></td>
                      <td className="mono-num"><strong>{row.time}</strong></td>
                      <td className="mono-num">{row.space}</td>
                      <td>{row.keyReason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="guide-section-card">
            <h3>易丢分多空大题精要（#33 / #57 / #62 / #65 / #77）</h3>
            <ul style={{ paddingLeft: 20, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <li><strong>#33 赫夫曼压缩（字符 m 种，文件 n 字节）</strong>：总结点是 <code>2×m-1</code> 不是 <code>2n-1</code>；叶子顺序、其余链式、整体混合；因为 m ≪ n，文件编码扫一遍为 <code>O(n)</code>。</li>
              <li><strong>#62 链表删除四连击</strong>：已知结点 p 指针，单链表删后继 <code>O(1)</code>、删前驱要从 head 找 <code>O(n)</code>；双向链表有 <code>prior</code> 指针，删前删后全 <code>O(1)</code>。</li>
              <li><strong>#65(10) 两无序集合求并</strong>：集合 A 每个元素都要在 B 里顺序查重，n×n = <code>O(n²)</code>。</li>
              <li><strong>#57 两处争议空</strong>：第 7 空「建降幂多项式」按逐项有序插入取 <code>E (O(n²))</code>；第 11 空「建赫夫曼树」按堆优化取 <code>D (O(nlog₂n))</code>。</li>
              <li><strong>#77(5) 汉诺塔推导</strong>：H(n) = 2H(n-1) + 1 ⇒ H(n) = 2ⁿ - 1 ⇒ <code>O(2ⁿ)</code>（选 G）。</li>
            </ul>
          </section>
        </>
      )}

      {activeTab === 'bbst' && (
        <>
          <AvlVisualizer />
          <BbstRotationVisualDiagram />
          <section className="guide-section-card">
            <h3>BBST 三大定义（#113）与 6 种 3 结点排列全图解（#2 / #22 / #30 / #59）</h3>
            <p>
              <strong>#113 官方答案（逐字背诵）</strong>：① 每个节点的最大度为 <strong>2</strong>；② <strong>中序遍历</strong>该树按主关键字有序；③ 以每个节点为根的<strong>左右子树高度差的绝对值不大于 1</strong>。
            </p>
            <p>
              <strong>三结点铁律</strong>：无论按哪种顺序插入 3 个数，平衡后永远是<strong>中间值作根</strong>！单调增减（RR/LL）单旋 <strong>1 次</strong>，拐弯折线（RL/LR）双旋 <strong>2 次</strong>，中值先来 <strong>0 次</strong>。
            </p>
            <div className="strict-callout" style={{ marginBottom: 12 }}>
              <strong>#30 源题库备注笔误纠偏</strong>
              <span>原合并页在 #30 答案括号里把 (1,2,3) 误注为 LL、(3,2,1) 误注为 RR。六个次数答案「1, 2, 0, 0, 2, 1」完全正确，正确型名如下表（与 #2、#22、#59 严格一致）：</span>
            </div>
            <div className="guide-table-wrap">
              <table className="guide-table">
                <thead>
                  <tr>
                    <th>插入序列</th>
                    <th>失衡类型</th>
                    <th>旋转方向与步骤</th>
                    <th>次数</th>
                    <th>对应题目</th>
                  </tr>
                </thead>
                <tbody>
                  {BBST_SIX_CASES.map((row) => (
                    <tr key={row.seq}>
                      <td className="mono-num"><strong>{row.seq}</strong></td>
                      <td><span className="tag-chip is-official">{row.type}</span></td>
                      <td>{row.action}</td>
                      <td className="mono-num"><strong>{row.count}</strong></td>
                      <td className="mono-num">{row.qids}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="guide-section-card">
            <h3>核心代码题 #47：`R_Rotate` 右旋逐行剖析</h3>
            <pre className="q-code"><code>{`void R_Rotate(BBSTree &T)    // 右旋：即顺时针旋转（LL 型失衡）
{
    BBSTree p = T->lc;       // 1. 抓住原根 T 的左孩子 p（即将上位当新根）
    T->lc = p->rc;           // 2. 把 p 的右子树 B 过继给 T 当左子树（保中序不变）
    p->rc = T;               // 3. 原根 T 降为 p 的右孩子
    T->h = NewH(T);          // 4. 先重算子结点 T 的新高度（顺序绝不能倒！）
    p->h = NewH(p);          // 5. 再重算父结点 p 的新高度
    T = p;                   // 6. 【填空答案】通过引用参数 &T 切向新根 p
}`}</code></pre>
            <p style={{ marginTop: 10, marginBottom: 0 }}>
              <strong>选型口诀（#105 / #117 vs #112 / #116 / #120）</strong>：「经常删插 + 经常查找」（图书管理）⇒ <strong>树型 + 链式（BBST）</strong>；「经常查找 + 很少删插」（词典/成绩/人事）⇒ <strong>线性 + 顺序（有序表二分）</strong>。
            </p>
          </section>
        </>
      )}

      {activeTab === 'code' && (
        <>
          <HeapAndDesignDiagram />
          <section className="guide-section-card">
            <h3>全卷 10 处代码阅读与代码补全题一表通杀</h3>
            <div className="guide-table-wrap">
              <table className="guide-table">
                <thead>
                  <tr>
                    <th>题号</th>
                    <th>算法名称</th>
                    <th>标准答案</th>
                    <th>逐行核心逻辑</th>
                  </tr>
                </thead>
                <tbody>
                  {CODE_COMPLETION_SUMMARY.map((item) => (
                    <tr key={item.id}>
                      <td className="mono-num">
                        <Link to={`/practice?q=${item.id}`}>#{item.id}</Link>
                      </td>
                      <td><strong>{item.title}</strong></td>
                      <td className="mono-num" style={{ color: 'var(--success)', fontWeight: 600 }}>{item.answer}</td>
                      <td>{item.keyPoint}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="guide-section-card">
            <h3>压轴设计题 #133 · 全部 6 小题闭卷满分默写卡</h3>
            <p>
              严格对齐本课程《绪论》PPT 的三段式 ADT 模板与本地实验代码（<code>DS_1EXPA</code> ~ <code>DS5_EXPA</code>）。点击下方按钮切换 6 个小题的完整满分代码：
            </p>

            <div className="avl-presets" role="tablist" aria-label="#133 六个设计小题">
              {DESIGN_133_SUBPROBLEMS.map((sub) => (
                <button
                  key={sub.no}
                  type="button"
                  role="tab"
                  aria-selected={selectedDesignNo === sub.no}
                  className={`filter-chip${selectedDesignNo === sub.no ? ' is-active' : ''}`}
                  onClick={() => {
                    playSound('nav');
                    setSelectedDesignNo(sub.no);
                  }}
                >
                  {sub.no <= 3 ? `矢量 · ${sub.no === 1 ? '定义' : sub.no === 2 ? '表示' : '表示与实现'}` : `变长数组 · ${sub.no === 4 ? '定义' : sub.no === 5 ? '表示' : '表示与实现'}`}
                  （{sub.points}）
                </button>
              ))}
            </div>

            <div style={{ marginTop: 12 }}>
              <div className="q-header">
                <strong style={{ fontSize: 16 }}>{currentDesign.title}</strong>
                <span className="tag-chip is-official">{currentDesign.points}</span>
              </div>
              <div className="strict-callout" style={{ marginBottom: 12 }}>
                <strong>阅卷采分点</strong>
                <span>{currentDesign.checklist.join(' · ')}</span>
              </div>
              <pre className="q-code"><code>{currentDesign.code}</code></pre>
            </div>
          </section>
        </>
      )}

      {activeTab === 'doubt' && (
        <section className="guide-section-card">
          <h3>全卷 11 道存疑题「超星得分口径 vs 严谨解析」对照</h3>
          <p>线上机考请严格按照「超星得分口径」作答，避免因格式或教材表述差异丢冤枉分：</p>
          <div className="guide-table-wrap">
            <table className="guide-table">
              <thead>
                <tr>
                  <th>题号</th>
                  <th>题型</th>
                  <th>超星机考得分口径</th>
                  <th>争议原因与避坑提示</th>
                </tr>
              </thead>
              <tbody>
                {DOUBT_CONTRAST_ROWS.map((row) => (
                  <tr key={row.id}>
                    <td className="mono-num">
                      <Link to={`/practice?q=${row.id}`}>#{row.id}</Link>
                    </td>
                    <td>{row.type}</td>
                    <td className="mono-num" style={{ color: 'var(--accent)', fontWeight: 600 }}>{row.examKey}</td>
                    <td>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
