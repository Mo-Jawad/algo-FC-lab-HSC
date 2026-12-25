import type { AlgorithmStep } from '../types/lab';

interface AlgorithmStepsProps {
  steps: AlgorithmStep[];
  activeStepId?: string;
  onSelectStep: (stepId: string) => void;
}

export function AlgorithmSteps({
  steps,
  activeStepId,
  onSelectStep,
}: AlgorithmStepsProps) {
  return (
    <section className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3.5 sm:p-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="fluid-h3 font-bold text-[var(--text-primary)]">
          অ্যালগরিদমের ধাপসমূহ
        </h3>
        <span className="text-[10.5px] text-[var(--text-muted)] sm:text-xs">
          যেকোনো ধাপে ক্লিক করে দেখুন
        </span>
      </div>
      <ol className="space-y-2">
        {steps.map((step) => {
          const isActive = step.id === activeStepId;
          return (
            <li key={step.id}>
              <button
                type="button"
                onClick={() => onSelectStep(step.id)}
                className={`fluid-body flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left transition sm:min-h-[44px] sm:px-3.5 sm:py-2.5 ${
                  isActive
                    ? 'border-[var(--accent-active-border)] bg-[var(--accent-active-soft)] font-semibold text-[var(--text-primary)]'
                    : 'border-[var(--border-color)] bg-[var(--bg-subtle)]/70 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{step.text}</span>
                {isActive && (
                  <span className="shrink-0 text-[10.5px] font-bold text-[var(--accent-active-text)] sm:text-xs">
                    সক্রিয়
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
