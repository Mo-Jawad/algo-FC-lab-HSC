import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Lightbulb, Terminal } from 'lucide-react';
import { toBn } from '../data/problems';
import type { CProgramConfig, ProblemKey } from '../types/lab';
import { highlightCLine } from '../utils/cSyntaxHighlighter';

interface CProgramViewProps {
  problemKey: ProblemKey;
  program: CProgramConfig;
}

export function CProgramView({ problemKey, program }: CProgramViewProps) {
  // Indices of non-empty lines that can be highlighted & explained
  const explainableIndices = useMemo(() => {
    const indices: number[] = [];
    program.lines.forEach((line, idx) => {
      if (line.code.trim().length > 0 && line.explanation) {
        indices.push(idx);
      }
    });
    return indices;
  }, [program.lines]);

  const [activeLineIndex, setActiveLineIndex] = useState<number>(
    () => explainableIndices[0] ?? 0
  );
  const [copied, setCopied] = useState(false);

  const codeContainerRef = useRef<HTMLDivElement | null>(null);
  const activeLineRef = useRef<HTMLButtonElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const hasMountedRef = useRef(false);

  // Reset to first line whenever switching problems
  useEffect(() => {
    setActiveLineIndex(explainableIndices[0] ?? 0);
    setCopied(false);
    if (codeContainerRef.current) {
      codeContainerRef.current.scrollTop = 0;
    }
    hasMountedRef.current = false;
  }, [problemKey, explainableIndices]);

  // Clear copy feedback timer on unmount
  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const currentPos = Math.max(0, explainableIndices.indexOf(activeLineIndex));
  const safeLineIndex = explainableIndices[currentPos] ?? 0;
  const activeLine = program.lines[safeLineIndex];
  const totalExplainable = explainableIndices.length;

  const canGoPrev = currentPos > 0;
  const canGoNext = currentPos < totalExplainable - 1;

  const goPrevLine = useCallback(() => {
    setActiveLineIndex((prev) => {
      const pos = explainableIndices.indexOf(prev);
      if (pos > 0) return explainableIndices[pos - 1];
      return prev;
    });
  }, [explainableIndices]);

  const goNextLine = useCallback(() => {
    setActiveLineIndex((prev) => {
      const pos = explainableIndices.indexOf(prev);
      if (pos >= 0 && pos < explainableIndices.length - 1) {
        return explainableIndices[pos + 1];
      }
      return prev;
    });
  }, [explainableIndices]);

  // Left Arrow -> Up (previous line), Right Arrow -> Down (next line)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrevLine();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNextLine();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goPrevLine, goNextLine]);

  // On desktop only, keep active line visible INSIDE the code container.
  // On mobile (<1024px), highlight the line only without any auto-scroll.
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches) {
      return;
    }

    const container = codeContainerRef.current;
    const row = activeLineRef.current;
    if (!container || !row) return;

    const rowTop = row.offsetTop;
    const rowBottom = rowTop + row.offsetHeight;
    const viewTop = container.scrollTop;
    const viewBottom = viewTop + container.clientHeight;
    const pad = 12;

    if (rowTop < viewTop + pad) {
      container.scrollTop = Math.max(0, rowTop - pad);
    } else if (rowBottom > viewBottom - pad) {
      container.scrollTop = rowBottom - container.clientHeight + pad;
    }
  }, [safeLineIndex]);

  const rawCode = useMemo(
    () => program.lines.map((l) => l.code).join('\n'),
    [program.lines]
  );

  const handleCopy = useCallback(async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(rawCode);
      } else {
        const ta = document.createElement('textarea');
        ta.value = rawCode;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, [rawCode]);

  const progressPct =
    totalExplainable > 1 ? Math.round((currentPos / (totalExplainable - 1)) * 100) : 100;

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Side-by-Side Workspace: C Code (Left) & Active Line Bangla Explanation (Right) */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: High-Contrast C Program Code Panel */}
        <section className="min-w-0 overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] lg:col-span-7">
          {/* Code Window Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-color)] bg-[var(--code-header-bg)] px-3.5 py-2.5 sm:px-4">
            <div className="flex min-w-0 items-center gap-2">
              <Terminal
                className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span className="code-font truncate text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                {program.filename}
              </span>
              <span className="hidden text-xs text-[var(--text-muted)] sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="hidden text-xs font-medium text-[var(--text-muted)] tabular-nums sm:inline">
                মোট {toBn(totalExplainable)}টি লাইন
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              aria-label="সম্পূর্ণ C প্রোগ্রাম কপি করুন"
              className={`inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                copied
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary-text)]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>কপি হয়েছে</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>কপি করুন</span>
                </>
              )}
            </button>
          </div>

          {/* Code Lines Scroll Container */}
          <div
            ref={codeContainerRef}
            className="relative no-scrollbar max-h-[460px] overflow-x-auto overflow-y-auto bg-[var(--code-bg)] py-2.5 overscroll-contain touch-pan-x touch-pan-y lg:max-h-[560px]"
            role="region"
            aria-label="C প্রোগ্রাম কোড প্যানেল"
          >
            <div className="min-w-max">
              {program.lines.map((line, idx) => {
                const isBlank = line.code.trim().length === 0;
                const isActive = idx === safeLineIndex;

                if (isBlank) {
                  return (
                    <div
                      key={idx}
                      className="flex h-3.5 items-center px-3 sm:px-4"
                      aria-hidden="true"
                    >
                      <span className="code-font mr-3.5 w-7 shrink-0 select-none text-right text-[11px] text-[var(--code-gutter-text)]/40">
                        {idx + 1}
                      </span>
                    </div>
                  );
                }

                return (
                  <button
                    key={idx}
                    ref={isActive ? activeLineRef : null}
                    type="button"
                    onClick={() => setActiveLineIndex(idx)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`flex w-full cursor-pointer items-center px-3 py-1.5 text-left transition-colors sm:px-4 ${
                      isActive
                        ? 'bg-[var(--code-active-bg)] ring-1 ring-inset ring-[var(--code-active-border)]'
                        : 'hover:bg-[var(--code-hover-bg)]'
                    }`}
                  >
                    <span
                      className={`code-font mr-3.5 w-7 shrink-0 select-none text-right text-[11.5px] tabular-nums sm:text-xs ${
                        isActive
                          ? 'font-bold text-[var(--accent-active-text)]'
                          : 'font-medium text-[var(--code-gutter-text)]'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <code className="code-font whitespace-pre pr-4 text-[12.5px] leading-relaxed sm:text-[13.5px]">
                      {highlightCLine(line.code)}
                    </code>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Code Panel Footer Tip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-color)] bg-[var(--code-header-bg)] px-3.5 py-2 text-[11px] text-[var(--text-muted)] sm:px-4 sm:text-xs">
            <span>যেকোনো লাইনে ক্লিক করুন অথবা তীর চিহ্ন ব্যবহার করুন</span>
            <span className="code-font font-medium text-[var(--text-secondary)]">
              ← উপরের লাইন · → নিচের লাইন
            </span>
          </div>
        </section>

        {/* Right: Single Active Line Bangla Explanation Card */}
        <section
          className="min-w-0 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 sm:p-5 lg:sticky lg:top-6 lg:col-span-5"
          aria-live="polite"
        >
          {/* Card Header Metadata (clean unboxed text) */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-color)] pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-primary-text)]">
              <span>লাইন ব্যাখ্যা</span>
              <span className="text-[var(--border-strong)]" aria-hidden="true">
                ·
              </span>
              <span className="text-[var(--text-secondary)]">{activeLine?.category ?? 'কোড'}</span>
            </div>
            <span className="code-font text-xs font-semibold text-[var(--text-primary)] tabular-nums">
              {toBn(currentPos + 1)} / {toBn(totalExplainable)}
            </span>
          </div>

          {/* Progress Bar */}
          <div
            className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="লাইন শেখার অগ্রগতি"
          >
            <div
              className="h-full origin-left rounded-full bg-[var(--accent-primary)] transition-transform duration-200"
              style={{ transform: `scaleX(${progressPct / 100})` }}
            />
          </div>

          {/* Highlighted Line Syntax Preview */}
          {activeLine && (
            <div className="mt-4">
              <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-[var(--text-muted)]">
                <span>নির্বাচিত লাইন (লাইন নম্বর {toBn(safeLineIndex + 1)})</span>
              </div>
              <div className="no-scrollbar overflow-x-auto rounded-lg border border-[var(--code-active-border)] bg-[var(--code-bg)] px-3.5 py-2.5">
                <code className="code-font whitespace-pre text-[12.5px] leading-relaxed sm:text-[13.5px]">
                  {highlightCLine(activeLine.code.trim())}
                </code>
              </div>

              {/* Bangla Headline & Detailed Explanation */}
              <h3 className="fluid-h3 mt-4 font-bold text-[var(--text-primary)]">
                {activeLine.title}
              </h3>
              <p className="fluid-body mt-2 text-[var(--text-secondary)]">
                {activeLine.explanation}
              </p>

              {/* Optional Helpful Tip / Mini Example */}
              {activeLine.tip && (
                <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-[var(--accent-active-border)] bg-[var(--accent-active-soft)] px-3.5 py-3">
                  <Lightbulb
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-active-text)]"
                    aria-hidden="true"
                  />
                  <p className="fluid-body text-[var(--accent-active-text)]">
                    <strong className="font-bold">মনে রাখুন: </strong>
                    {activeLine.tip}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Left / Right Arrow Navigation Controls */}
          <div className="mt-5 flex items-center gap-2.5 border-t border-[var(--border-color)] pt-4">
            <button
              type="button"
              onClick={goPrevLine}
              disabled={!canGoPrev}
              aria-label="আগের বা উপরের লাইনে যান"
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)] disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>আগের লাইন</span>
            </button>

            <button
              type="button"
              onClick={goNextLine}
              disabled={!canGoNext}
              aria-label="পরের বা নিচের লাইনে যান"
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-primary-fg)] transition hover:bg-[var(--accent-primary-hover)] disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
            >
              <span>পরের লাইন</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-2.5 text-center text-[11px] text-[var(--text-muted)]">
            কীবোর্ড শর্টকাট: <strong className="font-semibold text-[var(--text-secondary)]">←</strong> উপরে (আগের) ·{' '}
            <strong className="font-semibold text-[var(--text-secondary)]">→</strong> নিচে (পরের)
          </p>
        </section>
      </div>

      {/* Sample Input & Output Examples */}
      <section className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3.5 sm:p-5">
        <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="fluid-h3 font-bold text-[var(--text-primary)]">
            নমুনা ইনপুট ও আউটপুট (Sample Input &amp; Output)
          </h3>
          <span className="text-[11px] text-[var(--text-muted)] sm:text-xs">
            PDF গাইড অনুযায়ী পরীক্ষিত উদাহরণ
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {program.samples.map((sample, idx) => (
            <div
              key={idx}
              className="flex flex-col rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5"
            >
              <div className="text-xs font-bold text-[var(--accent-primary-text)]">
                {sample.label}
              </div>

              <div className="mt-2.5 space-y-2">
                <div>
                  <span className="block text-[10.5px] font-semibold text-[var(--text-muted)]">
                    ইনপুট (Input)
                  </span>
                  <pre className="code-font mt-1 overflow-x-auto whitespace-pre-wrap rounded-md border border-[var(--border-color)] bg-[var(--code-bg)] px-2.5 py-2 text-xs text-[var(--text-primary)]">
                    {sample.input}
                  </pre>
                </div>

                <div>
                  <span className="block text-[10.5px] font-semibold text-[var(--text-muted)]">
                    আউটপুট (Output)
                  </span>
                  <pre className="code-font mt-1 overflow-x-auto whitespace-pre-wrap rounded-md border border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)] px-2.5 py-2 text-xs font-semibold text-[var(--accent-primary-text)]">
                    {sample.output}
                  </pre>
                </div>
              </div>

              {sample.note && (
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {sample.note}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Compact Sticky Mobile Stepping Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border-color)] bg-[var(--bg-surface)]/95 px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-2">
          <button
            type="button"
            onClick={goPrevLine}
            disabled={!canGoPrev}
            aria-label="আগের লাইন"
            className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 text-xs font-semibold text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>আগের</span>
          </button>

          <span
            className="code-font shrink-0 px-1 text-[11px] font-semibold text-[var(--text-muted)] tabular-nums"
            aria-live="polite"
          >
            {toBn(currentPos + 1)}/{toBn(totalExplainable)}
          </span>

          <button
            type="button"
            onClick={goNextLine}
            disabled={!canGoNext}
            aria-label="পরের লাইন"
            className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-lg bg-[var(--accent-primary)] px-3 text-xs font-semibold text-[var(--accent-primary-fg)] disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
          >
            <span>পরের</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleCopy}
            aria-label="কোড কপি করুন"
            className={`inline-flex min-h-[42px] min-w-[42px] shrink-0 cursor-pointer items-center justify-center rounded-lg border px-2.5 transition ${
              copied
                ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary-text)]'
                : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            }`}
          >
            {copied ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
