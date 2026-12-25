import { Code2, GitBranch } from 'lucide-react';
import type { MinMaxMode, ProblemConfig, RouteMode } from '../types/lab';

interface ProblemBannerProps {
  problem: ProblemConfig;
  minmaxMode: MinMaxMode;
  route: RouteMode;
  onChangeMinMaxMode: (mode: MinMaxMode) => void;
  onNavigateRoute: (route: RouteMode) => void;
}

export function ProblemBanner({
  problem,
  minmaxMode,
  route,
  onChangeMinMaxMode,
  onNavigateRoute,
}: ProblemBannerProps) {
  return (
    <section className="mb-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3.5 sm:mb-6 sm:p-5">
      <div className="flex flex-col gap-3.5 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-semibold text-[var(--accent-primary-text)] sm:text-xs">
            <span className="shrink-0">{problem.badge}</span>
          </div>
          <h2 className="fluid-h2 mt-1 font-bold text-[var(--text-primary)]">
            {problem.title}
          </h2>
          <p className="fluid-body mt-1.5 text-[var(--text-secondary)]">
            {problem.summary}
          </p>
        </div>

        <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
          {/* Largest / Smallest segmented control for Problem 2 (Flowchart Lab) */}
          {route === 'lab' && problem.key === 'minmax3' && (
            <div
              role="group"
              aria-label="বৃহত্তম বা ক্ষুদ্রতম নির্বাচন"
              className="flex w-full shrink-0 items-center gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] p-1 sm:w-auto"
            >
              <button
                type="button"
                onClick={() => onChangeMinMaxMode('max')}
                className={`min-h-[42px] flex-1 cursor-pointer whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition sm:min-h-0 sm:flex-initial sm:text-sm ${
                  minmaxMode === 'max'
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]'
                }`}
              >
                বৃহত্তম (Largest)
              </button>
              <button
                type="button"
                onClick={() => onChangeMinMaxMode('min')}
                className={`min-h-[42px] flex-1 cursor-pointer whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition sm:min-h-0 sm:flex-initial sm:text-sm ${
                  minmaxMode === 'min'
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]'
                }`}
              >
                ক্ষুদ্রতম (Smallest)
              </button>
            </div>
          )}

          {/* Route switcher button inside each problem banner */}
          {route === 'lab' ? (
            <button
              type="button"
              onClick={() => onNavigateRoute('c-program')}
              className="inline-flex min-h-[42px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--accent-primary-fg)] transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] sm:w-auto sm:text-sm"
            >
              <Code2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>C প্রোগ্রাম দেখুন</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigateRoute('lab')}
              className="inline-flex min-h-[42px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] sm:w-auto sm:text-sm"
            >
              <GitBranch className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>ফ্লোচার্টে ফিরে যান</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
