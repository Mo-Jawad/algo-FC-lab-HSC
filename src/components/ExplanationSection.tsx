import { ChevronDown } from 'lucide-react';
import type { AnalogyItem, ExplanationItem } from '../types/lab';

interface ExplanationSectionProps {
  explanations: ExplanationItem[];
  analogy: AnalogyItem;
  edgeCases: string[];
}

export function ExplanationSection({
  explanations,
  analogy,
  edgeCases,
}: ExplanationSectionProps) {
  return (
    <section className="mt-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3.5 sm:mt-8 sm:p-6">
      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12">
        {/* Step-by-Step Explanation */}
        <div className="min-w-0 lg:col-span-8">
          <h3 className="fluid-h3 font-bold text-[var(--text-primary)] sm:text-lg">
            ধাপে ধাপে ব্যাখ্যা (Step-by-Step Explanation)
          </h3>
          <p className="fluid-body mt-1 text-[var(--text-muted)]">
            প্রতিটি ধাপ কেন প্রয়োজন এবং শর্ত কীভাবে কাজ করে তার সহজ বাংলা বিশ্লেষণ।
          </p>

          <div className="mt-3.5 divide-y divide-[var(--border-color)] rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)]/50 sm:mt-4">
            {explanations.map((item) => (
              <div key={item.step} className="p-3.5 sm:p-4">
                <div className="text-[11px] font-bold text-[var(--accent-primary-text)] sm:text-xs">
                  {item.step}
                </div>
                <p className="fluid-body mt-1 text-[var(--text-primary)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Analogy & Edge Cases */}
        <div className="min-w-0 space-y-3 sm:space-y-4 lg:col-span-4">
          <details
            open
            className="group rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5 sm:p-4"
          >
            <summary className="flex min-h-[40px] cursor-pointer list-none items-center justify-between gap-2 text-[11px] font-bold text-[var(--accent-primary-text)] sm:text-xs">
              <span>বাস্তব উদাহরণ (Analogy)</span>
              <ChevronDown
                className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <h4 className="fluid-h4 mt-2 font-bold text-[var(--text-primary)]">
              {analogy.title}
            </h4>
            <p className="fluid-body mt-1.5 text-[var(--text-secondary)]">
              {analogy.text}
            </p>
          </details>

          <details
            open
            className="group rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-3.5 sm:p-4"
          >
            <summary className="flex min-h-[40px] cursor-pointer list-none items-center justify-between gap-2 text-[11px] font-bold text-[var(--accent-active-text)] sm:text-xs">
              <span>ব্যতিক্রম ও সতর্কতা (Edge Cases)</span>
              <ChevronDown
                className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <ul className="fluid-body mt-2.5 list-disc space-y-1.5 pl-4 text-[var(--text-secondary)]">
              {edgeCases.map((ec, idx) => (
                <li key={idx}>{ec}</li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </section>
  );
}
