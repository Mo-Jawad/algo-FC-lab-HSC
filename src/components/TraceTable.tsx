import { useEffect, useRef } from 'react';
import type { ProblemKey, TraceRow } from '../types/lab';

interface TraceTableProps {
  problemKey: ProblemKey;
  columns: string[];
  trace: TraceRow[];
  stepIndex: number;
  showAll200: boolean;
  onSelectRow: (index: number) => void;
  onToggleShowAll200: () => void;
}

export function TraceTable({
  problemKey,
  columns,
  trace,
  stepIndex,
  showAll200,
  onSelectRow,
  onToggleShowAll200,
}: TraceTableProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const activeRowRef = useRef<HTMLTableRowElement | null>(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const container = scrollContainerRef.current;
    const row = activeRowRef.current;
    if (!container || !row) return;

    // Only adjust scroll INSIDE the table wrapper so the main page never auto-scrolls
    const headerHeight = container.querySelector('thead')?.offsetHeight ?? 0;
    const rowTop = row.offsetTop;
    const rowBottom = rowTop + row.offsetHeight;
    const visibleTop = container.scrollTop + headerHeight;
    const visibleBottom = container.scrollTop + container.clientHeight;

    if (rowTop < visibleTop) {
      container.scrollTop = Math.max(0, rowTop - headerHeight);
    } else if (rowBottom > visibleBottom) {
      container.scrollTop = rowBottom - container.clientHeight;
    }
  }, [stepIndex, problemKey]);

  return (
    <section className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3.5 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <h3 className="fluid-h3 font-bold text-[var(--text-primary)]">
            ড্রাই-রান ট্রেস টেবিল (Dry-Run Trace)
          </h3>
          <p className="mt-0.5 text-[10.5px] text-[var(--text-muted)] sm:hidden">
            সব কলাম দেখতে টেবিলটি ডানে-বামে স্ক্রল করুন
          </p>
        </div>
        {problemKey === 'range200' && (
          <button
            type="button"
            onClick={onToggleShowAll200}
            className="min-h-[40px] cursor-pointer whitespace-nowrap rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--accent-primary-soft)] hover:text-[var(--accent-primary-text)] sm:min-h-[36px]"
          >
            {showAll200 ? 'সংক্ষিপ্ত দেখান' : 'সব ১–২০০ দেখান'}
          </button>
        )}
      </div>

      <div
        ref={scrollContainerRef}
        className="max-h-72 overflow-x-auto overflow-y-auto rounded-lg border border-[var(--border-color)] overscroll-contain touch-pan-x touch-pan-y"
      >
        <table className="min-w-[440px] w-full divide-y divide-[var(--border-color)] text-left text-[11.5px] sm:text-sm">
          <thead className="sticky top-0 z-10 bg-[var(--bg-subtle)] text-[11px] font-semibold text-[var(--text-primary)] sm:text-xs">
            <tr>
              {columns.map((col) => (
                <th key={col} className="whitespace-nowrap px-2.5 py-2 sm:px-3 sm:py-2.5">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-color)] bg-[var(--bg-surface)]">
            {trace.map((row, idx) => {
              const isActive = idx === stepIndex;
              return (
                <tr
                  key={`${row.stepId}-${idx}`}
                  ref={isActive ? activeRowRef : null}
                  onClick={() => onSelectRow(idx)}
                  className={`cursor-pointer transition ${
                    isActive
                      ? 'bg-[var(--accent-active-soft)] font-semibold text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {row.cells.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-2.5 py-2 tabular-nums sm:px-3 ${
                        cIdx === 0 ? 'code-font text-[11px] sm:text-xs' : 'text-[11.5px] sm:text-sm'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
