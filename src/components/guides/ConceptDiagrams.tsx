import { KubaiIcon } from '../common/KubaiIcons';

export function ComplexityGrowthDiagram() {
  return (
    <div className="diagram-grid">
      {/* Diagram 1: 7-Order Growth Curves */}
      <div className="diagram-card">
        <div className="diagram-head">
          <span className="kubai-medallion">
            <KubaiIcon name="chart-column-increasing" size={18} tone="accent" />
          </span>
          <div>
            <h4>七大时间复杂度增长斜率直观对比</h4>
            <p>输入规模 n 增大时，为什么考题永远优先选 O(1) / O(log₂n) / O(nlog₂n)</p>
          </div>
        </div>
        <svg viewBox="0 0 420 210" className="diagram-svg" role="img" aria-label="七大时间复杂度增长曲线">
          {/* Axes */}
          <line x1="38" y1="180" x2="395" y2="180" stroke="var(--line-strong)" strokeWidth="1.2" />
          <line x1="38" y1="180" x2="38" y2="18" stroke="var(--line-strong)" strokeWidth="1.2" />
          <text x="392" y="196" fontSize="9.5" fill="var(--muted)" textAnchor="end" fontFamily="var(--mono)">数据规模 n →</text>
          <text x="44" y="24" fontSize="9.5" fill="var(--muted)" fontFamily="var(--mono)">耗时 T(n) ↑</text>

          {/* O(2^n) */}
          <path d="M 38 176 Q 92 172 128 24" fill="none" stroke="var(--danger)" strokeWidth="2.2" />
          <text x="133" y="28" fontSize="10" fontWeight="700" fill="var(--danger)" fontFamily="var(--mono)">O(2ⁿ) 汉诺塔</text>

          {/* O(n^3) */}
          <path d="M 38 177 Q 130 168 185 32" fill="none" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="190" y="39" fontSize="9.5" fontWeight="600" fill="var(--danger)" fontFamily="var(--mono)">O(n³) 方阵乘</text>

          {/* O(n^2) */}
          <path d="M 38 177 Q 175 162 252 46" fill="none" stroke="var(--warn)" strokeWidth="2" />
          <text x="257" y="51" fontSize="9.5" fontWeight="700" fill="var(--warn)" fontFamily="var(--mono)">O(n²) 泡/选/插</text>

          {/* O(nlogn) */}
          <path d="M 38 178 Q 186 144 314 82" fill="none" stroke="var(--accent)" strokeWidth="2.2" />
          <text x="319" y="84" fontSize="9.5" fontWeight="700" fill="var(--accent)" fontFamily="var(--mono)">O(nlog₂n)</text>
          <text x="319" y="96" fontSize="8.5" fill="var(--muted)">堆/归并/BBST</text>

          {/* O(n) */}
          <line x1="38" y1="178" x2="314" y2="122" stroke="var(--ink)" strokeWidth="1.8" opacity="0.8" />
          <text x="319" y="124" fontSize="9.5" fontWeight="600" fill="var(--ink)" fontFamily="var(--mono)">O(n) 扫描/基数</text>

          {/* O(log2n) */}
          <path d="M 38 178 Q 112 156 314 152" fill="none" stroke="var(--success)" strokeWidth="2" />
          <text x="319" y="155" fontSize="9.5" fontWeight="700" fill="var(--success)" fontFamily="var(--mono)">O(log₂n) 二分/AVL</text>

          {/* O(1) */}
          <line x1="38" y1="173" x2="314" y2="173" stroke="var(--success)" strokeWidth="2" strokeDasharray="3 2" />
          <text x="319" y="175" fontSize="9.5" fontWeight="700" fill="var(--success)" fontFamily="var(--mono)">O(1) 哈希/栈队</text>
        </svg>
      </div>

      {/* Diagram 2: Auxiliary Space O(1) vs O(n) */}
      <div className="diagram-card">
        <div className="diagram-head">
          <span className="kubai-medallion">
            <KubaiIcon name="cpu" size={18} tone="success" />
          </span>
          <div>
            <h4>空间复杂度 S(n) 内存直观图</h4>
            <p>不算原数组本身，只看算法额外申请的临时空间大小</p>
          </div>
        </div>
        <svg viewBox="0 0 420 210" className="diagram-svg" role="img" aria-label="空间复杂度 O(1) 与 O(n) 内存对比">
          {/* Top row: O(1) In-place */}
          <text x="14" y="28" fontSize="11" fontWeight="700" fill="var(--success)">原地算法 S(n) = O(1)（堆排 / 泡 / 选 / 插 / 多项式和）</text>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={`in-${i}`}>
              <rect x={16 + i * 42} y={40} width="36" height="30" rx="6" fill="var(--card)" stroke="var(--line-strong)" />
              <text x={34 + i * 42} y={59} fontSize="10" textAnchor="middle" fill="var(--muted)" fontFamily="var(--mono)">a[{i}]</text>
            </g>
          ))}
          <text x="278" y="59" fontSize="11" fill="var(--muted)">+ 仅借</text>
          <rect x="322" y="40" width="76" height="30" rx="6" fill="var(--success-bg)" stroke="var(--success)" strokeWidth="1.5" />
          <text x="360" y="59" fontSize="10.5" fontWeight="700" textAnchor="middle" fill="var(--success)" fontFamily="var(--mono)">temp x</text>

          <line x1="14" y1="96" x2="406" y2="96" stroke="var(--line)" strokeDasharray="4 4" />

          {/* Bottom row: O(n) MergeSort */}
          <text x="14" y="122" fontSize="11" fontWeight="700" fill="var(--warn)">全卷唯一 S(n) = O(n) 计算题：#122 归并排序</text>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={`m1-${i}`}>
              <rect x={16 + i * 42} y={132} width="36" height="24" rx="5" fill="var(--card)" stroke="var(--line-strong)" />
              <text x={34 + i * 42} y={148} fontSize="9.5" textAnchor="middle" fill="var(--muted)" fontFamily="var(--mono)">a[{i}]</text>
              <rect x={16 + i * 42} y={164} width="36" height="26" rx="5" fill="var(--warn-bg)" stroke="var(--warn)" strokeWidth="1.3" />
              <text x={34 + i * 42} y={181} fontSize="9.5" fontWeight="700" textAnchor="middle" fill="var(--warn)" fontFamily="var(--mono)">b[{i}]</text>
            </g>
          ))}
          <text x="278" y="177" fontSize="10.5" fontWeight="700" fill="var(--warn)">额外开等长</text>
          <text x="278" y="191" fontSize="10" fill="var(--muted)" fontFamily="var(--mono)">buf[n] ⇒ O(n)</text>
        </svg>
      </div>
    </div>
  );
}

export function BbstRotationVisualDiagram() {
  return (
    <div className="diagram-grid">
      {/* Diagram 1: 4 Rotation Types 2x2 Mini Trees */}
      <div className="diagram-card">
        <div className="diagram-head">
          <span className="kubai-medallion">
            <KubaiIcon name="git-branch" size={18} tone="accent" />
          </span>
          <div>
            <h4>四大失衡型一图秒判（LL / RR / LR / RL）</h4>
            <p>一字斜线单旋 1 次 · 折线拐弯双旋 2 次 · 平衡后必是中值作根</p>
          </div>
        </div>
        <svg viewBox="0 0 420 198" className="diagram-svg" role="img" aria-label="LL RR LR RL 四种失衡形态">
          {/* LL */}
          <rect x="8" y="8" width="196" height="86" rx="10" fill="var(--bg)" stroke="var(--line)" />
          <text x="20" y="26" fontSize="10.5" fontWeight="700" fill="var(--accent)" fontFamily="var(--mono)">LL · 30,20,10</text>
          <text x="20" y="42" fontSize="9.5" fill="var(--muted)">顺时针右旋 1 次</text>
          <line x1="166" y1="24" x2="144" y2="50" stroke="var(--line-strong)" strokeWidth="1.6" />
          <line x1="144" y1="50" x2="122" y2="76" stroke="var(--line-strong)" strokeWidth="1.6" />
          <circle cx="166" cy="24" r="10" fill="var(--danger)" /><text x="166" y="27" fontSize="8.5" textAnchor="middle" fill="var(--semantic-ink)" fontFamily="var(--mono)">30</text>
          <circle cx="144" cy="50" r="10" fill="var(--accent)" /><text x="144" y="53" fontSize="8.5" textAnchor="middle" fill="var(--semantic-ink)" fontFamily="var(--mono)">20</text>
          <circle cx="122" cy="76" r="10" fill="var(--bg-elevated)" stroke="var(--ink)" /><text x="122" y="79" fontSize="8.5" textAnchor="middle" fill="var(--ink)" fontFamily="var(--mono)">10</text>

          {/* RR */}
          <rect x="216" y="8" width="196" height="86" rx="10" fill="var(--bg)" stroke="var(--line)" />
          <text x="228" y="26" fontSize="10.5" fontWeight="700" fill="var(--accent)" fontFamily="var(--mono)">RR · 1,2,3</text>
          <text x="228" y="42" fontSize="9.5" fill="var(--muted)">逆时针左旋 1 次</text>
          <line x1="336" y1="24" x2="358" y2="50" stroke="var(--line-strong)" strokeWidth="1.6" />
          <line x1="358" y1="50" x2="380" y2="76" stroke="var(--line-strong)" strokeWidth="1.6" />
          <circle cx="336" cy="24" r="10" fill="var(--danger)" /><text x="336" y="27" fontSize="9" textAnchor="middle" fill="var(--semantic-ink)" fontFamily="var(--mono)">1</text>
          <circle cx="358" cy="50" r="10" fill="var(--accent)" /><text x="358" y="53" fontSize="9" textAnchor="middle" fill="var(--semantic-ink)" fontFamily="var(--mono)">2</text>
          <circle cx="380" cy="76" r="10" fill="var(--bg-elevated)" stroke="var(--ink)" /><text x="380" y="79" fontSize="9" textAnchor="middle" fill="var(--ink)" fontFamily="var(--mono)">3</text>

          {/* LR */}
          <rect x="8" y="104" width="196" height="86" rx="10" fill="var(--bg)" stroke="var(--line)" />
          <text x="20" y="122" fontSize="10.5" fontWeight="700" fill="var(--warn)" fontFamily="var(--mono)">LR · 3,1,2</text>
          <text x="20" y="138" fontSize="9.5" fill="var(--muted)">先左旋 再右旋 (2次)</text>
          <line x1="164" y1="120" x2="132" y2="146" stroke="var(--line-strong)" strokeWidth="1.6" />
          <line x1="132" y1="146" x2="156" y2="172" stroke="var(--line-strong)" strokeWidth="1.6" />
          <circle cx="164" cy="120" r="10" fill="var(--danger)" /><text x="164" y="123" fontSize="9" textAnchor="middle" fill="var(--semantic-ink)" fontFamily="var(--mono)">3</text>
          <circle cx="132" cy="146" r="10" fill="var(--bg-elevated)" stroke="var(--ink)" /><text x="132" y="149" fontSize="9" textAnchor="middle" fill="var(--ink)" fontFamily="var(--mono)">1</text>
          <circle cx="156" cy="172" r="10" fill="var(--accent)" /><text x="156" y="175" fontSize="9" textAnchor="middle" fill="var(--semantic-ink)" fontFamily="var(--mono)">2</text>

          {/* RL */}
          <rect x="216" y="104" width="196" height="86" rx="10" fill="var(--bg)" stroke="var(--line)" />
          <text x="228" y="122" fontSize="10.5" fontWeight="700" fill="var(--warn)" fontFamily="var(--mono)">RL · 10,30,20</text>
          <text x="228" y="138" fontSize="9.5" fill="var(--muted)">先顺时针 再逆时针 (2次)</text>
          <line x1="340" y1="120" x2="374" y2="146" stroke="var(--line-strong)" strokeWidth="1.6" />
          <line x1="374" y1="146" x2="350" y2="172" stroke="var(--line-strong)" strokeWidth="1.6" />
          <circle cx="340" cy="120" r="10" fill="var(--danger)" /><text x="340" y="123" fontSize="8.5" textAnchor="middle" fill="var(--semantic-ink)" fontFamily="var(--mono)">10</text>
          <circle cx="374" cy="146" r="10" fill="var(--bg-elevated)" stroke="var(--ink)" /><text x="374" y="149" fontSize="8.5" textAnchor="middle" fill="var(--ink)" fontFamily="var(--mono)">30</text>
          <circle cx="350" cy="172" r="10" fill="var(--accent)" /><text x="350" y="175" fontSize="8.5" textAnchor="middle" fill="var(--semantic-ink)" fontFamily="var(--mono)">20</text>
        </svg>
      </div>

      {/* Diagram 2: #47 R_Rotate Pointer Rewiring */}
      <div className="diagram-card">
        <div className="diagram-head">
          <span className="kubai-medallion">
            <KubaiIcon name="code" size={18} tone="success" />
          </span>
          <div>
            <h4>#47 `R_Rotate` 右旋指针重连图解</h4>
            <p>B 过继给 T 当左子树 · T 降为 p 右孩子 · 最后 T = p 换根</p>
          </div>
        </div>
        <svg viewBox="0 0 420 198" className="diagram-svg" role="img" aria-label="R_Rotate 指针交换前后示意图">
          {/* Before */}
          <text x="86" y="20" fontSize="10" fontWeight="700" fill="var(--muted)" textAnchor="middle">旋转前（左沉）</text>
          <line x1="108" y1="42" x2="68" y2="82" stroke="var(--line-strong)" strokeWidth="1.8" />
          <line x1="108" y1="42" x2="140" y2="82" stroke="var(--line-strong)" strokeWidth="1.5" />
          <line x1="68" y1="82" x2="40" y2="128" stroke="var(--line-strong)" strokeWidth="1.5" />
          <line x1="68" y1="82" x2="96" y2="128" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="3 2" />
          <circle cx="108" cy="42" r="14" fill="var(--danger)" /><text x="108" y="46" fontSize="11" fontWeight="700" textAnchor="middle" fill="var(--semantic-ink)" fontFamily="var(--mono)">T</text>
          <circle cx="68" cy="82" r="14" fill="var(--accent)" /><text x="68" y="86" fontSize="11" fontWeight="700" textAnchor="middle" fill="var(--semantic-ink)" fontFamily="var(--mono)">p</text>
          <rect x="128" y="72" width="24" height="22" rx="5" fill="var(--card)" stroke="var(--line-strong)" /><text x="140" y="87" fontSize="10" textAnchor="middle" fill="var(--ink)" fontFamily="var(--mono)">C</text>
          <rect x="28" y="118" width="24" height="22" rx="5" fill="var(--card)" stroke="var(--line-strong)" /><text x="40" y="133" fontSize="10" textAnchor="middle" fill="var(--ink)" fontFamily="var(--mono)">A</text>
          <rect x="84" y="118" width="24" height="22" rx="5" fill="var(--warn-bg)" stroke="var(--warn)" /><text x="96" y="133" fontSize="10" fontWeight="700" textAnchor="middle" fill="var(--warn)" fontFamily="var(--mono)">B</text>

          {/* Arrow */}
          <path d="M 176 86 L 236 86" stroke="var(--accent)" strokeWidth="2" />
          <path d="M 228 80 L 238 86 L 228 92" fill="none" stroke="var(--accent)" strokeWidth="2" />
          <text x="206" y="74" fontSize="9.5" fontWeight="700" fill="var(--accent)" textAnchor="middle" fontFamily="var(--mono)">R_Rotate</text>
          <text x="206" y="106" fontSize="8.5" fill="var(--muted)" textAnchor="middle" fontFamily="var(--mono)">T-&gt;lc = B</text>
          <text x="206" y="119" fontSize="8.5" fill="var(--muted)" textAnchor="middle" fontFamily="var(--mono)">p-&gt;rc = T</text>
          <text x="206" y="132" fontSize="9" fontWeight="700" fill="var(--success)" textAnchor="middle" fontFamily="var(--mono)">T = p;</text>

          {/* After */}
          <text x="328" y="20" fontSize="10" fontWeight="700" fill="var(--success)" textAnchor="middle">旋转后（T 指向新根 p）</text>
          <line x1="312" y1="42" x2="274" y2="86" stroke="var(--line-strong)" strokeWidth="1.5" />
          <line x1="312" y1="42" x2="352" y2="86" stroke="var(--success)" strokeWidth="1.8" />
          <line x1="352" y1="86" x2="324" y2="132" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="3 2" />
          <line x1="352" y1="86" x2="380" y2="132" stroke="var(--line-strong)" strokeWidth="1.5" />
          <circle cx="312" cy="42" r="14" fill="var(--success)" /><text x="312" y="46" fontSize="11" fontWeight="700" textAnchor="middle" fill="var(--semantic-ink)" fontFamily="var(--mono)">p</text>
          <rect x="262" y="76" width="24" height="22" rx="5" fill="var(--card)" stroke="var(--line-strong)" /><text x="274" y="91" fontSize="10" textAnchor="middle" fill="var(--ink)" fontFamily="var(--mono)">A</text>
          <circle cx="352" cy="86" r="14" fill="var(--bg-elevated)" stroke="var(--ink)" strokeWidth="1.6" /><text x="352" y="90" fontSize="11" fontWeight="700" textAnchor="middle" fill="var(--ink)" fontFamily="var(--mono)">T</text>
          <rect x="312" y="122" width="24" height="22" rx="5" fill="var(--warn-bg)" stroke="var(--warn)" /><text x="324" y="137" fontSize="10" fontWeight="700" textAnchor="middle" fill="var(--warn)" fontFamily="var(--mono)">B</text>
          <rect x="368" y="122" width="24" height="22" rx="5" fill="var(--card)" stroke="var(--line-strong)" /><text x="380" y="137" fontSize="10" textAnchor="middle" fill="var(--ink)" fontFamily="var(--mono)">C</text>

          <text x="210" y="182" fontSize="9.5" fill="var(--muted)" textAnchor="middle" fontFamily="var(--mono)">中序严格守恒：A &lt; p &lt; B &lt; T &lt; C</text>
        </svg>
      </div>
    </div>
  );
}

export function HeapAndDesignDiagram() {
  return (
    <div className="diagram-grid">
      {/* Diagram 1: 0-based Heap Array <-> Complete Binary Tree */}
      <div className="diagram-card">
        <div className="diagram-head">
          <span className="kubai-medallion">
            <KubaiIcon name="binary" size={18} tone="accent" />
          </span>
          <div>
            <h4>0-based 堆数组下标 ↔ 完全二叉树映射（#35 / #78 / #133）</h4>
            <p>末非叶下标 n/2-1 · 左孩子 2s+1 · 右孩子 2s+2</p>
          </div>
        </div>
        <svg viewBox="0 0 420 198" className="diagram-svg" role="img" aria-label="堆数组与二叉树下标对应图">
          {/* Tree */}
          <line x1="210" y1="30" x2="122" y2="74" stroke="var(--line-strong)" strokeWidth="1.6" />
          <line x1="210" y1="30" x2="298" y2="74" stroke="var(--line-strong)" strokeWidth="1.6" />
          <line x1="122" y1="74" x2="78" y2="118" stroke="var(--line-strong)" strokeWidth="1.4" />
          <line x1="122" y1="74" x2="166" y2="118" stroke="var(--line-strong)" strokeWidth="1.4" />
          <line x1="298" y1="74" x2="254" y2="118" stroke="var(--line-strong)" strokeWidth="1.4" />
          <line x1="298" y1="74" x2="342" y2="118" stroke="var(--line-strong)" strokeWidth="1.4" />

          {[
            { x: 210, y: 30, idx: 0, v: 7, accent: true },
            { x: 122, y: 74, idx: 1, v: 5, accent: false },
            { x: 298, y: 74, idx: 2, v: 6, accent: true },
            { x: 78, y: 118, idx: 3, v: 4, accent: false },
            { x: 166, y: 118, idx: 4, v: 2, accent: false },
            { x: 254, y: 118, idx: 5, v: 1, accent: false },
            { x: 342, y: 118, idx: 6, v: 3, accent: false },
          ].map((n) => (
            <g key={n.idx}>
              <circle
                cx={n.x}
                cy={n.y}
                r="14"
                fill={n.idx === 0 ? 'var(--accent)' : n.idx === 2 ? 'var(--warn-bg)' : 'var(--bg-elevated)'}
                stroke={n.idx === 0 ? 'var(--accent)' : n.idx === 2 ? 'var(--warn)' : 'var(--ink)'}
                strokeWidth="1.5"
              />
              <text x={n.x} y={n.y + 4} fontSize="11" fontWeight="700" textAnchor="middle" fill={n.idx === 0 ? 'var(--semantic-ink)' : 'var(--ink)'} fontFamily="var(--mono)">{n.v}</text>
              <text x={n.x + 17} y={n.y - 6} fontSize="9" fill="var(--muted)" fontFamily="var(--mono)">[{n.idx}]</text>
            </g>
          ))}
          <text x="358" y="69" fontSize="8.5" fontWeight="700" fill="var(--warn)" fontFamily="var(--mono)">← n/2-1=2</text>

          {/* Array bar */}
          {[7, 5, 6, 4, 2, 1, 3].map((v, i) => (
            <g key={`arr-${i}`}>
              <rect x={42 + i * 48} y="152" width="42" height="26" rx="5" fill={i === 0 ? 'var(--accent-tint)' : 'var(--card)'} stroke={i === 0 ? 'var(--accent)' : 'var(--line-strong)'} />
              <text x={63 + i * 48} y="169" fontSize="11" fontWeight="700" textAnchor="middle" fill="var(--ink)" fontFamily="var(--mono)">{v}</text>
              <text x={63 + i * 48} y="191" fontSize="8.5" textAnchor="middle" fill="var(--muted)" fontFamily="var(--mono)">p[{i}]</text>
            </g>
          ))}
        </svg>
      </div>

      {/* Diagram 2: #133 3-Stage ADT Blueprint */}
      <div className="diagram-card">
        <div className="diagram-head">
          <span className="kubai-medallion">
            <KubaiIcon name="file-code" size={18} tone="warn" />
          </span>
          <div>
            <h4>#133 压轴设计题三段式采分蓝图</h4>
            <p>看清题目问「定义 / 表示 / 表示与实现」，严禁漏段丢分</p>
          </div>
        </div>
        <div className="adt-blueprint-steps">
          <div className="adt-step-box">
            <div className="adt-step-top">
              <KubaiIcon name="book-open" size={18} tone="accent" />
              <span className="tag-chip is-official mono-num">15 分 · 定义</span>
            </div>
            <strong>伪代码三要素</strong>
            <span>D 数据对象 + R 数据关系 + P 基本操作（每项必写「初始条件 + 操作结果」）</span>
          </div>
          <div className="adt-step-box">
            <div className="adt-step-top">
              <KubaiIcon name="blocks" size={18} tone="warn" />
              <span className="tag-chip is-doubt mono-num">15 分 · 表示</span>
            </div>
            <strong>C++ class 声明</strong>
            <span>private 核心数据（EType *p; int n;）+ public 原型声明 + 末尾分号 ;</span>
          </div>
          <div className="adt-step-box">
            <div className="adt-step-top">
              <KubaiIcon name="code" size={18} tone="success" />
              <span className="tag-chip is-mastered mono-num">20 分 · 表示与实现</span>
            </div>
            <strong>完整声明 + 函数体</strong>
            <span>矢量：Add/Sub/Dot（检维数失配）；数组：HeapSort + BinSearch</span>
          </div>
        </div>
      </div>
    </div>
  );
}
