import type { MinMaxMode, ProblemConfig } from '../types/lab';

interface ProblemBannerProps {
  problem: ProblemConfig;
  minmaxMode: MinMaxMode;
  onChangeMinMaxMode: (mode: MinMaxMode) => void;
}

export function ProblemBanner({
  problem,
  minmaxMode,
  onChangeMinMaxMode,
}: ProblemBannerProps) {
  return (
    <section className="mb-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3.5 sm:mb-6 sm:p-5">
      <div className="flex flex-col gap-3.5 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-semibold text-[var(--accent-primary-text)] sm:text-xs">
            <span className="shrink-0">{problem.badge}</span>
            <span className="text-[var(--border-strong)]" aria-hidden="true">
              ·
            </span>
            <span className="fluid-code break-all font-medium text-[var(--text-muted)] sm:break-normal">
              {problem.formula}
            </span>
          </div>
          <h2 className="fluid-h2 mt-1 font-bold text-[var(--text-primary)]">
            {problem.title}
          </h2>
          <p className="fluid-body mt-1.5 text-[var(--text-secondary)]">
            {problem.summary}
          </p>
        </div>

        {/* Largest / Smallest segmented control for Problem 2 */}
        {problem.key === 'minmax3' && (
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
      </div>
    </section>
  );
}
