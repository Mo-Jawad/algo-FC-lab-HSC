import { Moon, Sun } from 'lucide-react';
import { PROBLEM_ORDER, PROBLEMS } from '../data/problems';
import type { ProblemKey } from '../types/lab';

interface HeaderProps {
  activeProblem: ProblemKey;
  isDark: boolean;
  showLegend?: boolean;
  onSelectProblem: (key: ProblemKey) => void;
  onToggleTheme: () => void;
}

export function Header({
  activeProblem,
  isDark,
  showLegend = true,
  onSelectProblem,
  onToggleTheme,
}: HeaderProps) {
  return (
    <header className="border-b border-[var(--border-color)] bg-[var(--bg-surface)] pt-[env(safe-area-inset-top)] transition-colors">
      <div className="mx-auto max-w-7xl px-3.5 py-3.5 sm:px-6 sm:py-5 lg:px-8">
        {/* Top Row: Brand Mark + Title + Theme Toggle */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:gap-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
              {/* Crisp Geometric Flowchart Emblem */}
              <div
                className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] text-[var(--accent-primary)] sm:h-11 sm:w-11"
                aria-hidden="true"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 28 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="8"
                    y="2.5"
                    width="12"
                    height="6"
                    rx="3"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M14 8.5V12"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <polygon
                    points="14,12 21,16.5 14,21 7,16.5"
                    fill="var(--accent-active-soft)"
                    stroke="var(--accent-active)"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M14 21V25"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <circle cx="14" cy="25.5" r="1.5" fill="currentColor" />
                </svg>
              </div>

              <div className="min-w-0">
                
                <h1 className="fluid-h1 mt-0.5 font-bold tracking-tight text-[var(--text-primary)]">
                  অ্যালগরিদম ও ফ্লোচার্ট ল্যাব
                </h1>
                <p className="fluid-subtitle mt-1 text-[var(--text-secondary)]">
                  মুখস্থ নয়, যুক্তিতে বুঝুন — অ্যালগরিদম, ফ্লোচার্ট ও ড্রাই-রান ল্যাব
                  <span className="mx-1.5 hidden text-[var(--border-strong)] sm:inline" aria-hidden="true">
                    |
                  </span>
                  <span className="block text-[10.5px] text-[var(--text-muted)] sm:inline sm:text-xs">
                    Developed by{' '}
                    <strong className="font-semibold text-[var(--text-primary)]">Md Jaoyad</strong>
                  </span>
                </p>
              </div>
            </div>

            {/* Compact Theme Toggle on Mobile/Tablet top-right */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'লাইট মোডে পরিবর্তন করুন' : 'ডার্ক মোডে পরিবর্তন করুন'}
              className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)] sm:h-11 sm:px-3.5 sm:text-sm lg:hidden"
            >
              {isDark ? (
                <>
                  <Sun className="h-4 w-4 text-[var(--accent-active)]" aria-hidden="true" />
                  <span className="hidden sm:inline">লাইট মোড</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span className="hidden sm:inline">ডার্ক মোড</span>
                </>
              )}
            </button>
          </div>

          {/* Right Controls: Desktop Theme Toggle + Compact Symbol Legend */}
          <div className="flex flex-col gap-2.5 lg:items-end lg:gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'লাইট মোডে পরিবর্তন করুন' : 'ডার্ক মোডে পরিবর্তন করুন'}
              className="hidden min-h-[42px] w-fit cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)] lg:inline-flex"
            >
              {isDark ? (
                <>
                  <Sun className="h-4 w-4 text-[var(--accent-active)]" aria-hidden="true" />
                  <span>লাইট মোড</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>ডার্ক মোড</span>
                </>
              )}
            </button>

            {/* Theme-aware Flowchart Symbol Legend */}
            {showLegend && (
            <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] px-3 py-2 sm:grid-cols-4 sm:gap-x-4 sm:px-3.5 sm:py-2.5">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <svg
                  width="22"
                  height="14"
                  viewBox="0 0 28 18"
                  className="shrink-0 sm:h-[15px] sm:w-[24px]"
                  aria-hidden="true"
                >
                  <rect
                    x="1.5"
                    y="2"
                    width="25"
                    height="14"
                    rx="7"
                    fill="var(--fc-shape-fill)"
                    stroke="var(--fc-oval-stroke)"
                    strokeWidth="2"
                  />
                </svg>
                <span className="whitespace-nowrap text-[10.5px] font-medium text-[var(--text-primary)] sm:text-xs">
                  শুরু/শেষ
                </span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <svg
                  width="22"
                  height="14"
                  viewBox="0 0 28 18"
                  className="shrink-0 sm:h-[15px] sm:w-[24px]"
                  aria-hidden="true"
                >
                  <polygon
                    points="6,2 26,2 22,16 2,16"
                    fill="var(--fc-shape-fill)"
                    stroke="var(--fc-shape-stroke)"
                    strokeWidth="2"
                  />
                </svg>
                <span className="whitespace-nowrap text-[10.5px] font-medium text-[var(--text-primary)] sm:text-xs">
                  ইনপুট/আউটপুট
                </span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <svg
                  width="22"
                  height="14"
                  viewBox="0 0 28 18"
                  className="shrink-0 sm:h-[15px] sm:w-[24px]"
                  aria-hidden="true"
                >
                  <rect
                    x="2"
                    y="2.5"
                    width="24"
                    height="13"
                    rx="2.5"
                    fill="var(--fc-shape-fill)"
                    stroke="var(--fc-shape-stroke)"
                    strokeWidth="2"
                  />
                </svg>
                <span className="whitespace-nowrap text-[10.5px] font-medium text-[var(--text-primary)] sm:text-xs">
                  প্রক্রিয়া
                </span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <svg
                  width="22"
                  height="14"
                  viewBox="0 0 28 18"
                  className="shrink-0 sm:h-[15px] sm:w-[24px]"
                  aria-hidden="true"
                >
                  <polygon
                    points="14,1.5 26.5,9 14,16.5 1.5,9"
                    fill="var(--fc-shape-fill)"
                    stroke="var(--fc-diamond-stroke)"
                    strokeWidth="2"
                  />
                </svg>
                <span className="whitespace-nowrap text-[10.5px] font-medium text-[var(--text-primary)] sm:text-xs">
                  সিদ্ধান্ত
                </span>
              </div>
            </div>
            )}
          </div>
        </div>

        {/* Problem Navigation Tabs (Scroll-snap bar on mobile, connected tabs on md+) */}
        <nav
          aria-label="সমস্যা নির্বাচন"
          className="problem-nav-wrap mt-3.5 md:mt-5 md:-mb-[21px] md:pb-px"
        >
          <div className="problem-nav-scroll md:flex-wrap md:gap-1.5">
            {PROBLEM_ORDER.map((key) => {
              const item = PROBLEMS[key];
              const isActive = key === activeProblem;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onSelectProblem(key)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`problem-tab inline-flex min-h-[40px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-lg border px-3 py-1.5 text-[11.5px] font-semibold transition sm:min-h-[42px] sm:text-sm md:min-h-[44px] md:rounded-t-lg md:rounded-b-none md:border-b-0 md:px-4 md:py-2.5 ${
                    isActive
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary-text)] md:border-[var(--border-color)] md:bg-[var(--bg-canvas)]'
                      : 'border-[var(--border-color)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] md:border-transparent md:bg-transparent md:text-[var(--text-muted)] md:hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}
