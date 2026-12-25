import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import { toBn } from '../data/problems';
import type { InputFieldId, LabInputs, ProblemConfig } from '../types/lab';

interface InputControlsProps {
  problem: ProblemConfig;
  inputs: LabInputs;
  resultText: string;
  stepIndex: number;
  totalSteps: number;
  currentNote: string;
  isPlaying: boolean;
  onChangeInput: (id: InputFieldId, value: number) => void;
  onTogglePlay: () => void;
  onNextStep: () => void;
  onReset: () => void;
}

export function InputControls({
  problem,
  inputs,
  resultText,
  stepIndex,
  totalSteps,
  currentNote,
  isPlaying,
  onChangeInput,
  onTogglePlay,
  onNextStep,
  onReset,
}: InputControlsProps) {
  const progressPct = totalSteps > 1 ? Math.round((stepIndex / (totalSteps - 1)) * 100) : 100;

  return (
    <section className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3.5 sm:p-5">
      <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-color)] pb-2.5 sm:mb-4 sm:pb-3">
        <h3 className="fluid-h3 font-bold text-[var(--text-primary)]">
          ইনপুট ও ধাপ নিয়ন্ত্রণ
        </h3>
        <span className="text-[11.5px] font-semibold text-[var(--accent-primary-text)] tabular-nums sm:text-sm">
          ফলাফল: {resultText}
        </span>
      </div>

      {/* Dynamic Input Fields */}
      <div
        className={`mb-4 grid gap-2.5 sm:gap-3 ${
          problem.inputs.length === 1
            ? 'grid-cols-1 max-w-xs'
            : problem.inputs.length === 2
              ? 'grid-cols-2 max-w-md'
              : 'grid-cols-3'
        }`}
      >
        {problem.inputs.map((inp) => (
          <label key={inp.id} className="block min-w-0">
            <span className="mb-1.5 block truncate text-[10.5px] font-semibold text-[var(--text-secondary)] sm:text-xs">
              {inp.label}
            </span>
            <input
              type="number"
              inputMode="numeric"
              value={inputs[inp.id]}
              min={inp.min}
              max={inp.max}
              onChange={(e) => {
                const raw = e.target.value;
                const parsed = raw === '' ? 0 : Number(raw);
                onChangeInput(inp.id, Number.isFinite(parsed) ? parsed : 0);
              }}
              className="code-font min-h-[44px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-2 text-base font-medium text-[var(--text-primary)] transition focus:border-[var(--accent-primary)] focus:bg-[var(--bg-surface)] sm:px-3.5 sm:text-sm"
            />
          </label>
        ))}
      </div>

      {/* Playback Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onTogglePlay}
          className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--accent-primary)] px-3 py-2 text-xs font-semibold text-[var(--accent-primary-fg)] transition hover:bg-[var(--accent-primary-hover)] sm:flex-initial sm:gap-2 sm:px-4 sm:text-sm"
        >
          {isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
              <span>বিরতি</span>
              <span className="hidden sm:inline">(Pause)</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
              <span>চালান</span>
              <span className="hidden sm:inline">(Play)</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onNextStep}
          disabled={stepIndex >= totalSteps - 1}
          className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-subtle)] disabled:cursor-not-allowed disabled:opacity-50 sm:flex-initial sm:px-4 sm:text-sm"
        >
          <span>পরবর্তী ধাপ</span>
          <SkipForward className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] sm:px-3.5 sm:text-sm"
        >
          <RotateCcw className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
          <span>রিসেট</span>
        </button>

        <div className="w-full text-right text-[11px] font-medium text-[var(--text-muted)] tabular-nums sm:ml-auto sm:w-auto sm:text-xs">
          ধাপ:{' '}
          <span className="code-font font-semibold text-[var(--text-primary)]">
            {toBn(stepIndex + 1)} / {toBn(totalSteps)}
          </span>
        </div>
      </div>

      {/* Subtle Progress Bar */}
      <div
        className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]"
        role="progressbar"
        aria-valuenow={progressPct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="অ্যালগরিদম অগ্রগতি"
      >
        <div
          className="h-full rounded-full bg-[var(--accent-primary)] transition-transform duration-200 origin-left"
          style={{ transform: `scaleX(${progressPct / 100})` }}
        />
      </div>

      {/* Active Step Live Note */}
      <div className="fluid-body mt-3.5 rounded-lg border border-[var(--accent-active-border)] bg-[var(--accent-active-soft)] px-4 py-3 text-[var(--text-primary)]">
        <span className="font-bold text-[var(--accent-active-text)]">বর্তমান অবস্থা:</span>{' '}
        <span>{currentNote}</span>
      </div>
    </section>
  );
}
