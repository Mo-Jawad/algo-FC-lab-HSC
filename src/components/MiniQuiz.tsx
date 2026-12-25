import { CheckCircle2, XCircle } from 'lucide-react';
import type { QuizItem } from '../types/lab';

interface MiniQuizProps {
  quiz: QuizItem;
  selectedOption?: number;
  onAnswer: (optionIdx: number) => void;
}

export function MiniQuiz({ quiz, selectedOption, onAnswer }: MiniQuizProps) {
  const isAnswered = selectedOption !== undefined;
  const isCorrect = isAnswered && selectedOption === quiz.correct;

  return (
    <section className="mt-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3.5 sm:mt-6 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="fluid-h3 font-bold text-[var(--text-primary)] sm:text-lg">
            নিজেকে যাচাই করুন (Mini Self-Check)
          </h3>
          <p className="mt-0.5 text-[11px] text-[var(--text-muted)] sm:text-sm">
            নির্বাচিত সমস্যা অনুযায়ী একটি সংক্ষিপ্ত ধারণা যাচাই প্রশ্ন।
          </p>
        </div>
        {isAnswered && (
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-bold ${
              isCorrect ? 'text-[var(--accent-primary-text)]' : 'text-[var(--accent-no-text)]'
            }`}
          >
            {isCorrect ? (
              <>
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                উত্তর সঠিক
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4" aria-hidden="true" />
                আবার চেষ্টা করুন
              </>
            )}
          </span>
        )}
      </div>

      <div className="mt-3.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5 sm:mt-4 sm:p-4">
        <p className="fluid-body font-semibold text-[var(--text-primary)]">{quiz.q}</p>

        <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {quiz.options.map((opt, idx) => {
            let stateClasses =
              'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:bg-[var(--bg-hover)]';

            if (isAnswered) {
              if (idx === quiz.correct) {
                stateClasses =
                  'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] font-semibold text-[var(--accent-primary-text)]';
              } else if (idx === selectedOption) {
                stateClasses =
                  'border-[var(--accent-no-border)] bg-[var(--accent-no-soft)] font-semibold text-[var(--accent-no-text)]';
              } else {
                stateClasses =
                  'border-[var(--border-color)] bg-[var(--bg-surface)]/70 text-[var(--text-muted)]';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => onAnswer(idx)}
                className={`fluid-body flex min-h-[44px] cursor-pointer items-center justify-between gap-2 rounded-lg border px-4 py-2.5 text-left transition ${stateClasses}`}
              >
                <span>{opt}</span>
                {isAnswered && idx === quiz.correct && (
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                {isAnswered && idx === selectedOption && idx !== quiz.correct && (
                  <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div
            className={`fluid-body mt-4 flex items-start gap-2.5 rounded-lg border p-3.5 ${
              isCorrect
                ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary-text)]'
                : 'border-[var(--accent-no-border)] bg-[var(--accent-no-soft)] text-[var(--accent-no-text)]'
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <p>
              <strong>{isCorrect ? 'সঠিক উত্তর! ' : 'ভুল উত্তর। '}</strong>
              {quiz.explain}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
