import { useId } from 'react';
import type { CSSProperties } from 'react';
import type { LangCompareRow } from '../../types/engr';

export interface LangComparisonTableProps {
  rows: readonly LangCompareRow[];
}

export function LangComparisonTable({ rows }: LangComparisonTableProps) {
  const captionId = useId();
  const hasNotes = rows.some((row) => Boolean(row.note && row.note.trim().length > 0));

  const labelStyle = {
    '--label-1': '"对比维度"',
    '--label-2': '"C++"',
    '--label-3': '"Python"',
    '--label-4': '"MATLAB"',
    ...(hasNotes ? { '--label-5': '"备考提示"' } : {}),
  } as CSSProperties;

  if (rows.length === 0) {
    return (
      <section className="engr-card engr-empty" aria-label="三语言语法对比表">
        暂无语言对比条目。
      </section>
    );
  }

  return (
    <div
      tabIndex={0}
      role="region"
      aria-labelledby={captionId}
      className="engr-table-wrap"
    >
      <table className="engr-compare-table engr-lang-table" style={labelStyle}>
        <caption id={captionId} className="engr-table-caption">
          C++ / Python / MATLAB 核心语法与语义对比（共 {rows.length} 项）
        </caption>
        <thead>
          <tr>
            <th scope="col">对比维度</th>
            <th scope="col">C++</th>
            <th scope="col">Python</th>
            <th scope="col">MATLAB</th>
            {hasNotes && <th scope="col">备考提示</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.dimension}>
              <th scope="row" className="engr-row-head">
                {row.dimension}
              </th>
              <td className="engr-lang-cell">{row.cpp}</td>
              <td className="engr-lang-cell">{row.python}</td>
              <td className="engr-lang-cell">{row.matlab}</td>
              {hasNotes && <td className="engr-note-cell">{row.note ?? '—'}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
