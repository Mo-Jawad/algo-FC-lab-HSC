import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import { toBn } from '../data/problems';

interface MobilePlaybackBarProps {
  stepIndex: number;
  totalSteps: number;
  isPlaying: boolean;
  canStepNext: boolean;
  onTogglePlay: () => void;
  onNextStep: () => void;
  onReset: () => void;
}

export function MobilePlaybackBar({
  stepIndex,
  totalSteps,
  isPlaying,
  canStepNext,
  onTogglePlay,
  onNextStep,
  onReset,
}: MobilePlaybackBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border-color)] bg-[var(--bg-surface)]/95  px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
      <div className="mx-auto my-1 flex max-w-xl items-center gap-2">
        <button
          type="button"
          onClick={onTogglePlay}
          className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--accent-primary)] px-3 text-xs font-semibold text-[var(--accent-primary-fg)] sm:text-sm"
        >
          {isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
              <span>বিরতি</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
              <span>চালান</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onNextStep}
          disabled={!canStepNext}
          className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 text-xs font-semibold text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
        >
          <span>পরবর্তী</span>
          <SkipForward className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
        </button>

        <span
          className="code-font shrink-0 px-1 text-[11px] font-semibold text-[var(--text-muted)] tabular-nums"
          aria-live="polite"
        >
          {toBn(stepIndex + 1)}/{toBn(totalSteps)}
        </span>

        <button
          type="button"
          onClick={onReset}
          aria-label="রিসেট করুন"
          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 text-[var(--text-secondary)]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
