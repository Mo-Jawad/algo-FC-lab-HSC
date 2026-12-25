import { CheckCircle2, XCircle } from 'lucide-react';
import { toBn } from '../data/problems';
import type { LabInputs, MinMaxMode, ProblemKey } from '../types/lab';

interface VisualInsightProps {
  problemKey: ProblemKey;
  inputs: LabInputs;
  minmaxMode: MinMaxMode;
  activeStepId?: string;
}

export function VisualInsight({
  problemKey,
  inputs,
  minmaxMode,
  activeStepId,
}: VisualInsightProps) {
  return (
    <section className="mb-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3.5 sm:mb-6 sm:p-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-1.5">
        <h3 className="fluid-h3 font-bold text-[var(--text-primary)]">
          দৃশ্যমান ধারণা (Interactive Visual)
        </h3>
        <span className="text-[10.5px] text-[var(--text-muted)] sm:text-xs">
          ইনপুট পরিবর্তনের সাথে চিত্র আপডেট হয়
        </span>
      </div>

      {problemKey === 'leap' && <LeapVisual year={inputs.year} activeStepId={activeStepId} />}
      {problemKey === 'minmax3' && (
        <MinMaxVisual a={inputs.a} b={inputs.b} c={inputs.c} mode={minmaxMode} />
      )}
      {problemKey === 'range200' && <RangeVisual limit={inputs.limit} />}
      {problemKey === 'factorial' && <FactorialVisual n={inputs.n} />}
      {problemKey === 'sum1toN' && <SumStaircaseVisual n={inputs.sumN} />}
      {problemKey === 'oddSqSeries' && <OddSquaresVisual n={inputs.oddN} />}
      {problemKey === 'gcdLcm' && (
        <GcdLcmVisual a={inputs.gcdA} b={inputs.gcdB} activeStepId={activeStepId} />
      )}
    </section>
  );
}

function LeapVisual({ year, activeStepId }: { year: number; activeStepId?: string }) {
  const y = Number.isFinite(year) ? Math.trunc(year) : 2000;
  const d400 = ((y % 400) + 400) % 400 === 0;
  const d100 = ((y % 100) + 100) % 100 === 0;
  const d4 = ((y % 4) + 4) % 4 === 0;
  const isLeap = d400 || (!d100 && d4);

  const checks = [
    { id: 'd400', label: `${toBn(y)} % ৪০০ == ০`, pass: d400, note: d400 ? 'বিভাজ্য (অধিবর্ষ)' : 'বিভাজ্য নয়' },
    { id: 'd100', label: `${toBn(y)} % ১০০ == ০`, pass: d100, note: d100 ? 'শতাব্দী বর্ষ' : 'সাধারণ শতক নয়' },
    { id: 'd4', label: `${toBn(y)} % ৪ == ০`, pass: d4, note: d4 ? 'বিভাজ্য' : 'বিভাজ্য নয়' },
  ];

  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 sm:gap-3">
      {checks.map((chk) => {
        const focused = activeStepId === chk.id;
        return (
          <div
            key={chk.id}
            className={`rounded-lg border p-2.5 sm:p-3 transition ${
              focused
                ? 'border-[var(--accent-active-border)] bg-[var(--accent-active-soft)]'
                : 'border-[var(--border-color)] bg-[var(--bg-subtle)]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="code-font text-xs font-semibold text-[var(--text-primary)]">
                {chk.label}
              </span>
              {chk.pass ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
              ) : (
                <XCircle className="h-4 w-4 shrink-0 text-[var(--accent-no)]" aria-hidden="true" />
              )}
            </div>
            <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
              {chk.pass ? 'সত্য' : 'মিথ্যা'} · {chk.note}
            </p>
          </div>
        );
      })}
      <div
        className={`flex flex-col justify-center rounded-lg border p-2.5 sm:p-3 ${
          isLeap
            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
            : 'border-[var(--accent-no-border)] bg-[var(--accent-no-soft)]'
        }`}
      >
        <span className="text-xs font-medium text-[var(--text-secondary)]">চূড়ান্ত সিদ্ধান্ত</span>
        <span
          className={`mt-0.5 text-sm font-bold ${
            isLeap ? 'text-[var(--accent-primary-text)]' : 'text-[var(--accent-no-text)]'
          }`}
        >
          {isLeap ? `${toBn(y)} — অধিবর্ষ (Leap Year)` : `${toBn(y)} — সাধারণ বছর`}
        </span>
      </div>
    </div>
  );
}

function MinMaxVisual({
  a,
  b,
  c,
  mode,
}: {
  a: number;
  b: number;
  c: number;
  mode: MinMaxMode;
}) {
  const items = [
    { key: 'A', val: Number(a ?? 0) },
    { key: 'B', val: Number(b ?? 0) },
    { key: 'C', val: Number(c ?? 0) },
  ];
  const target = mode === 'max' ? Math.max(...items.map((i) => i.val)) : Math.min(...items.map((i) => i.val));
  const minV = Math.min(...items.map((i) => i.val));
  const maxV = Math.max(...items.map((i) => i.val));
  const shift = minV < 0 ? Math.abs(minV) + 1 : 0;
  const span = Math.max(1, maxV + shift);

  return (
    <div className="space-y-2.5">
      {items.map((item) => {
        const isWinner = item.val === target;
        const widthPct = Math.max(16, Math.round(((item.val + shift) / span) * 100));
        return (
          <div key={item.key} className="flex items-center gap-2 sm:gap-3">
            <span className="code-font w-6 shrink-0 text-sm font-bold text-[var(--text-primary)] sm:w-8">
              {item.key}
            </span>
            <div className="relative h-8 flex-1 overflow-hidden rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)]">
              <div
                className={`flex h-full items-center justify-end px-2.5 text-xs font-bold tabular-nums transition-all duration-300 sm:px-3 ${
                  isWinner
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]'
                    : 'bg-[var(--border-strong)]/40 text-[var(--text-primary)]'
                }`}
                style={{ width: `${widthPct}%` }}
              >
                {toBn(item.val)}
              </div>
            </div>
            <span className="w-16 shrink-0 text-right text-[11px] font-semibold text-[var(--accent-primary-text)] sm:w-20 sm:text-xs">
              {isWinner ? (mode === 'max' ? 'বৃহত্তম ✓' : 'ক্ষুদ্রতম ✓') : ''}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function RangeVisual({ limit }: { limit: number }) {
  const safeLim = Math.min(200, Math.max(1, Math.trunc(Number(limit ?? 200))));
  const milestones = [1, 25, 50, 75, 100, 125, 150, 175, 200];
  const pct = (safeLim / 200) * 100;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-1 text-xs font-medium text-[var(--text-secondary)]">
        <span>শুরু: ১</span>
        <span className="font-bold text-[var(--accent-primary-text)] tabular-nums">
          সক্রিয় সীমা: ১–{toBn(safeLim)} ({toBn(safeLim)}টি)
        </span>
        <span>সর্বোচ্চ: ২০০</span>
      </div>
      <div className="relative h-5 overflow-hidden rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] sm:h-6">
        <div
          className="h-full bg-[var(--accent-primary)] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-between text-[11px] font-medium text-[var(--text-muted)] tabular-nums">
        {milestones.map((m, idx) => (
          <span
            key={m}
            className={`${idx % 2 === 1 ? 'hidden sm:inline' : ''} ${
              m <= safeLim ? 'font-bold text-[var(--text-primary)]' : 'opacity-60'
            }`}
          >
            {toBn(m)}
          </span>
        ))}
      </div>
    </div>
  );
}

function FactorialVisual({ n }: { n: number }) {
  const safeN = Math.min(12, Math.max(0, Math.trunc(Number(n ?? 5))));
  const factors = safeN === 0 ? [1] : Array.from({ length: safeN }, (_, i) => i + 1);
  const result = factors.reduce((acc, v) => acc * v, 1);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="code-font rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-1.5 text-sm font-bold text-[var(--text-primary)]">
        {toBn(safeN)}!
      </span>
      <span className="text-sm font-bold text-[var(--text-muted)]">=</span>
      {safeN === 0 ? (
        <span className="rounded-lg border border-[var(--accent-active-border)] bg-[var(--accent-active-soft)] px-3 py-1.5 text-sm font-semibold text-[var(--accent-active-text)]">
          ১ (গাণিতিক সংজ্ঞা)
        </span>
      ) : (
        factors.map((f, idx) => (
          <div key={f} className="flex items-center gap-2">
            <span className="code-font rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] px-2.5 py-1 text-sm font-semibold text-[var(--text-primary)]">
              {toBn(f)}
            </span>
            {idx < factors.length - 1 && (
              <span className="text-xs font-bold text-[var(--text-muted)]">×</span>
            )}
          </div>
        ))
      )}
      <span className="text-sm font-bold text-[var(--text-muted)]">=</span>
      <span className="code-font rounded-lg border border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] px-3 py-1.5 text-sm font-bold text-[var(--accent-primary-text)]">
        {toBn(result)}
      </span>
    </div>
  );
}

function SumStaircaseVisual({ n }: { n: number }) {
  const safeN = Math.min(50, Math.max(1, Math.trunc(Number(n ?? 6))));
  const showCount = Math.min(safeN, 12);
  const bars = Array.from({ length: showCount }, (_, i) => i + 1);
  const total = (safeN * (safeN + 1)) / 2;

  return (
    <div className="space-y-2.5">
      <div className="flex h-24 items-end gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3">
        {bars.map((val) => {
          const hPct = Math.max(16, Math.round((val / showCount) * 100));
          return (
            <div
              key={val}
              className="flex flex-1 flex-col items-center justify-end gap-1 h-full"
            >
              <div
                className="flex w-full items-start justify-center rounded-t-md bg-[var(--accent-primary)] pt-1 text-[10px] font-bold text-[var(--accent-primary-fg)] transition-all duration-300"
                style={{ height: `${hPct}%` }}
              >
                {toBn(val)}
              </div>
            </div>
          );
        })}
        {safeN > 12 && (
          <div className="flex h-full items-center px-2 text-xs font-semibold text-[var(--text-muted)]">
            … {toBn(safeN)}
          </div>
        )}
      </div>
      <p className="text-xs text-[var(--text-secondary)] tabular-nums">
        সিঁড়ি যোগফল যাচাই:{' '}
        <span className="code-font font-semibold text-[var(--text-primary)]">
          {toBn(safeN)} × ({toBn(safeN)} + ১) ÷ ২ = {toBn(total)}
        </span>
      </p>
    </div>
  );
}

function OddSquaresVisual({ n }: { n: number }) {
  const safeN = Math.min(15, Math.max(1, Math.trunc(Number(n ?? 5))));
  const odds: number[] = [];
  for (let i = 1; i <= safeN; i += 2) odds.push(i);
  const maxOdd = odds[odds.length - 1] || 1;
  const total = odds.reduce((acc, v) => acc + v * v, 0);

  return (
    <div className="flex flex-wrap items-end gap-3">
      {odds.map((v, idx) => {
        const px = Math.max(30, Math.round((v / maxOdd) * 76));
        return (
          <div key={v} className="flex items-end gap-2">
            <div className="flex flex-col items-center gap-1">
              <div
                className="flex items-center justify-center rounded-md border border-[var(--accent-active-border)] bg-[var(--accent-active-soft)] font-bold text-[var(--accent-active-text)] tabular-nums"
                style={{ width: `${px}px`, height: `${px}px`, fontSize: '12px' }}
              >
                {toBn(v * v)}
              </div>
              <span className="code-font text-[11px] font-medium text-[var(--text-muted)]">
                {toBn(v)}²
              </span>
            </div>
            {idx < odds.length - 1 && (
              <span className="pb-5 text-sm font-bold text-[var(--text-muted)]">+</span>
            )}
          </div>
        );
      })}
      <div className="ml-1 flex items-center gap-2 pb-4">
        <span className="text-sm font-bold text-[var(--text-muted)]">=</span>
        <span className="code-font rounded-lg border border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] px-3 py-1.5 text-sm font-bold text-[var(--accent-primary-text)]">
          {toBn(total)}
        </span>
      </div>
    </div>
  );
}

function getCommonDivisors(x: number, y: number): number[] {
  const limit = Math.min(x, y);
  if (limit <= 0 || limit > 500) return [];
  const divs: number[] = [];
  for (let i = 1; i <= limit; i++) {
    if (x % i === 0 && y % i === 0) divs.push(i);
  }
  return divs;
}

function GcdLcmVisual({
  a,
  b,
  activeStepId,
}: {
  a: number;
  b: number;
  activeStepId?: string;
}) {
  const origA = Math.trunc(Number(a ?? 18));
  const origB = Math.trunc(Number(b ?? 12));

  if (origA <= 0 || origB <= 0) {
    return (
      <div className="rounded-lg border border-[var(--accent-no-border)] bg-[var(--accent-no-soft)] px-3.5 py-3 text-xs font-medium text-[var(--accent-no-text)] sm:text-sm">
        গ.সা.গু ও ল.সা.গু হিসাব করতে দুটি ধনাত্মক পূর্ণসংখ্যা (১ বা তার বেশি) দিন।
      </div>
    );
  }

  const steps: Array<{ curA: number; curB: number; r: number }> = [];
  let curA = origA;
  let curB = origB;
  let guard = 0;
  while (curB !== 0 && guard < 12) {
    steps.push({ curA, curB, r: curA % curB });
    const nextB = curA % curB;
    curA = curB;
    curB = nextB;
    guard++;
  }

  // Ensure exact GCD even if display chain capped at 12 steps
  while (curB !== 0) {
    const nextB = curA % curB;
    curA = curB;
    curB = nextB;
  }

  const gcd = curA;
  const lcm = Math.trunc((origA * origB) / gcd);
  const commonDivs = getCommonDivisors(origA, origB);
  const isResultStep = activeStepId === 'calc' || activeStepId === 'print' || activeStepId === 'stop';

  return (
    <div className="space-y-3">
      {/* Euclidean Remainder Chain */}
      <div className="flex flex-wrap items-center gap-2">
        {steps.map((s, idx) => (
          <div key={`${s.curA}-${s.curB}-${idx}`} className="flex items-center gap-2">
            <div className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs tabular-nums sm:text-sm">
              <span className="code-font font-semibold text-[var(--text-primary)]">
                {toBn(s.curA)} % {toBn(s.curB)} ={' '}
              </span>
              <span
                className={`code-font font-bold ${
                  s.r === 0 ? 'text-[var(--accent-primary-text)]' : 'text-[var(--accent-active-text)]'
                }`}
              >
                {toBn(s.r)}
              </span>
            </div>
            {idx < steps.length - 1 && (
              <span className="text-xs font-bold text-[var(--text-muted)]" aria-hidden="true">
                →
              </span>
            )}
          </div>
        ))}
        {guard >= 12 && steps.length === 12 && steps[11].r !== 0 && (
          <span className="text-xs font-medium text-[var(--text-muted)]">…</span>
        )}
      </div>

      {/* Summary Cards: GCD & LCM Formula */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div
          className={`rounded-lg border p-2.5 sm:p-3 transition ${
            isResultStep
              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
              : 'border-[var(--border-color)] bg-[var(--bg-subtle)]'
          }`}
        >
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            গ.সা.গু (GCD — সবচেয়ে বড় সাধারণ ভাজক)
          </span>
          <p className="mt-0.5 text-base font-bold text-[var(--accent-primary-text)] tabular-nums">
            {toBn(gcd)}
          </p>
          {commonDivs.length > 0 && commonDivs.length <= 12 && (
            <p className="mt-1 text-[11px] text-[var(--text-muted)] tabular-nums">
              সাধারণ ভাজক: {commonDivs.map(toBn).join(', ')}
            </p>
          )}
        </div>

        <div
          className={`rounded-lg border p-2.5 sm:p-3 transition ${
            isResultStep
              ? 'border-[var(--accent-active-border)] bg-[var(--accent-active-soft)]'
              : 'border-[var(--border-color)] bg-[var(--bg-subtle)]'
          }`}
        >
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            ল.সা.গু (LCM = X × Y ÷ GCD)
          </span>
          <p className="mt-0.5 text-base font-bold text-[var(--text-primary)] tabular-nums">
            {toBn(lcm)}
          </p>
          <p className="code-font mt-1 text-[11px] text-[var(--text-muted)] tabular-nums">
            ({toBn(origA)} × {toBn(origB)}) ÷ {toBn(gcd)} = {toBn(lcm)}
          </p>
        </div>
      </div>
    </div>
  );
}
