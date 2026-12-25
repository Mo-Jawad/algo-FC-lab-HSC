import { ZoomIn, ZoomOut } from 'lucide-react';
import { toBn } from '../data/problems';
import type { MinMaxMode, ProblemKey } from '../types/lab';

interface FlowchartCanvasProps {
  problemKey: ProblemKey;
  minmaxMode: MinMaxMode;
  activeStepId?: string;
  activeEdgeId?: string | null;
  visitedStepIds: Set<string>;
  zoom: number;
  onZoomChange: (next: number) => void;
  onNodeClick: (stepId: string) => void;
}

export function FlowchartCanvas({
  problemKey,
  minmaxMode,
  activeStepId,
  activeEdgeId,
  visitedStepIds,
  zoom,
  onZoomChange,
  onNodeClick,
}: FlowchartCanvasProps) {
  const getNodeColors = (id: string, kind: 'oval' | 'io' | 'proc' | 'diamond') => {
    const isActive = id === activeStepId;
    const isVisited = !isActive && visitedStepIds.has(id);

    if (isActive) {
      return {
        fill: 'var(--fc-active-fill)',
        stroke: 'var(--fc-active-stroke)',
        strokeWidth: 3,
        filter: 'url(#activeGlow)',
      };
    }

    if (isVisited) {
      return {
        fill: 'var(--fc-visited-fill)',
        stroke: 'var(--fc-visited-stroke)',
        strokeWidth: 2.2,
        filter: undefined,
      };
    }

    const baseStroke =
      kind === 'oval'
        ? 'var(--fc-oval-stroke)'
        : kind === 'diamond'
          ? 'var(--fc-diamond-stroke)'
          : 'var(--fc-shape-stroke)';

    return {
      fill: 'var(--fc-shape-fill)',
      stroke: baseStroke,
      strokeWidth: 2,
      filter: undefined,
    };
  };

  const renderEdge = (
    id: string,
    d: string,
    branch?: 'yes' | 'no',
    hasArrow = true
  ) => {
    const isActive = id === activeEdgeId;
    const stroke = isActive
      ? branch === 'no'
        ? 'var(--fc-edge-no)'
        : 'var(--fc-edge-yes)'
      : 'var(--fc-edge)';
    const markerEnd = hasArrow
      ? isActive
        ? branch === 'no'
          ? 'url(#arrowNo)'
          : 'url(#arrowYes)'
        : 'url(#arrowNeutral)'
      : undefined;

    return (
      <path
        key={id}
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth={isActive ? 3 : 2}
        strokeLinecap="round"
        strokeLinejoin="round"
        markerEnd={markerEnd}
        className={`fc-edge ${isActive ? 'fc-edge-animated' : ''}`}
      />
    );
  };

  const renderOval = (id: string, cx: number, cy: number, w: number, h: number, label: string) => {
    const c = getNodeColors(id, 'oval');
    return (
      <g
        key={id}
        onClick={() => onNodeClick(id)}
        className="cursor-pointer"
        role="button"
        tabIndex={0}
        aria-label={label}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onNodeClick(id);
          }
        }}
      >
        <rect
          x={cx - w / 2}
          y={cy - h / 2}
          width={w}
          height={h}
          rx={h / 2}
          className="fc-shape"
          fill={c.fill}
          stroke={c.stroke}
          strokeWidth={c.strokeWidth}
          filter={c.filter}
        />
        <text
          x={cx}
          y={cy + 5}
          textAnchor="middle"
          fill="var(--fc-text)"
          className="fc-label text-[14.5px] font-bold"
        >
          {label}
        </text>
      </g>
    );
  };

  const renderIO = (id: string, cx: number, cy: number, w: number, h: number, label: string) => {
    const c = getNodeColors(id, 'io');
    const sk = 14;
    const pts = `${cx - w / 2 + sk},${cy - h / 2} ${cx + w / 2 + sk / 2},${cy - h / 2} ${cx + w / 2 - sk},${cy + h / 2} ${cx - w / 2 - sk / 2},${cy + h / 2}`;
    return (
      <g
        key={id}
        onClick={() => onNodeClick(id)}
        className="cursor-pointer"
        role="button"
        tabIndex={0}
        aria-label={label}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onNodeClick(id);
          }
        }}
      >
        <polygon
          points={pts}
          className="fc-shape"
          fill={c.fill}
          stroke={c.stroke}
          strokeWidth={c.strokeWidth}
          strokeLinejoin="round"
          filter={c.filter}
        />
        <text
          x={cx}
          y={cy + 5}
          textAnchor="middle"
          fill="var(--fc-text)"
          className="fc-label text-[14.5px] font-semibold"
        >
          {label}
        </text>
      </g>
    );
  };

  const renderProc = (id: string, cx: number, cy: number, w: number, h: number, label: string) => {
    const c = getNodeColors(id, 'proc');
    return (
      <g
        key={id}
        onClick={() => onNodeClick(id)}
        className="cursor-pointer"
        role="button"
        tabIndex={0}
        aria-label={label}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onNodeClick(id);
          }
        }}
      >
        <rect
          x={cx - w / 2}
          y={cy - h / 2}
          width={w}
          height={h}
          rx={7}
          className="fc-shape"
          fill={c.fill}
          stroke={c.stroke}
          strokeWidth={c.strokeWidth}
          filter={c.filter}
        />
        <text
          x={cx}
          y={cy + 5}
          textAnchor="middle"
          fill="var(--fc-text)"
          className="fc-label text-[14.5px] font-semibold"
        >
          {label}
        </text>
      </g>
    );
  };

  const renderDiamond = (
    id: string,
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    label: string
  ) => {
    const c = getNodeColors(id, 'diamond');
    const pts = `${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}`;
    return (
      <g
        key={id}
        onClick={() => onNodeClick(id)}
        className="cursor-pointer"
        role="button"
        tabIndex={0}
        aria-label={label}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onNodeClick(id);
          }
        }}
      >
        <polygon
          points={pts}
          className="fc-shape"
          fill={c.fill}
          stroke={c.stroke}
          strokeWidth={c.strokeWidth}
          strokeLinejoin="round"
          filter={c.filter}
        />
        <text
          x={cx}
          y={cy + 4.5}
          textAnchor="middle"
          fill="var(--fc-text)"
          className="fc-label-mono text-[13.5px] font-semibold"
        >
          {label}
        </text>
      </g>
    );
  };

  const branchLabel = (x: number, y: number, type: 'yes' | 'no', text: string) => (
    <g>
      <rect
        x={x - 20}
        y={y - 11}
        width="40"
        height="18"
        rx="4"
        fill={type === 'yes' ? 'var(--accent-primary-soft)' : 'var(--accent-no-soft)'}
        stroke={type === 'yes' ? 'var(--accent-primary)' : 'var(--accent-no)'}
        strokeWidth="1"
      />
      <text
        x={x}
        y={y + 2}
        textAnchor="middle"
        fill={type === 'yes' ? 'var(--accent-primary-text)' : 'var(--accent-no-text)'}
        className="fc-label text-[11px] font-bold"
      >
        {text}
      </text>
    </g>
  );

  let viewBox = '0 0 640 620';
  let content: React.ReactNode = null;

  if (problemKey === 'leap') {
    viewBox = '0 0 640 630';
    content = (
      <>
        {renderEdge('e-start-input', 'M320,62 L320,97')}
        {renderEdge('e-input-d400', 'M320,147 L320,180')}
        {renderEdge('e-d400-d100', 'M320,260 L320,305', 'no')}
        {renderEdge('e-d400-leap', 'M414,220 L515,220 L515,452', 'yes')}
        {renderEdge('e-d100-d4', 'M320,385 L320,425', 'no')}
        {renderEdge('e-d100-notleap', 'M226,345 L125,345 L125,452', 'yes')}
        {renderEdge('e-d4-leap', 'M414,465 L442,465', 'yes')}
        {renderEdge('e-d4-notleap', 'M226,465 L198,465', 'no')}
        {renderEdge('e-leap-stop', 'M515,503 L515,575 L392,575', 'yes')}
        {renderEdge('e-notleap-stop', 'M125,503 L125,575 L248,575', 'no')}

        {branchLabel(460, 206, 'yes', 'হ্যাঁ ✓')}
        {branchLabel(352, 282, 'no', 'না ✕')}
        {branchLabel(176, 332, 'yes', 'হ্যাঁ ✓')}
        {branchLabel(352, 405, 'no', 'না ✕')}
        {branchLabel(422, 444, 'yes', 'হ্যাঁ ✓')}
        {branchLabel(215, 444, 'no', 'না ✕')}

        {renderOval('start', 320, 40, 140, 44, 'শুরু (Start)')}
        {renderIO('input', 320, 122, 150, 46, 'ইনপুট Y')}
        {renderDiamond('d400', 320, 220, 94, 40, 'Y % 400 == 0')}
        {renderDiamond('d100', 320, 345, 94, 40, 'Y % 100 == 0')}
        {renderDiamond('d4', 320, 465, 94, 40, 'Y % 4 == 0')}
        {renderIO('leap', 515, 478, 146, 48, 'Leap Year')}
        {renderIO('notleap', 125, 478, 148, 48, 'Not Leap Year')}
        {renderOval('stop', 320, 575, 140, 44, 'শেষ (Stop)')}
      </>
    );
  } else if (problemKey === 'minmax3') {
    const sym = minmaxMode === 'max' ? '>' : '<';
    const lbl = minmaxMode === 'max' ? 'বৃহত্তম' : 'ক্ষুদ্রতম';
    viewBox = '0 0 640 620';
    content = (
      <>
        {renderEdge('e-start-input', 'M320,59 L320,89')}
        {renderEdge('e-input-ab', 'M320,136 L320,165')}
        {renderEdge('e-ab-ac', 'M222,206 L160,206 L160,277', 'yes')}
        {renderEdge('e-ab-bc', 'M418,206 L480,206 L480,277', 'no')}
        {renderEdge('e-ac-a', 'M160,360 L105,360 L105,431', 'yes')}
        {renderEdge('e-ac-c', 'M248,320 L310,320 L310,431', 'no')}
        {renderEdge('e-bc-b', 'M480,360 L535,360 L535,431', 'yes')}
        {renderEdge('e-bc-c', 'M392,320 L330,320 L330,431', 'no')}
        {renderEdge('e-a-stop', 'M105,481 L105,568 L250,568')}
        {renderEdge('e-c-stop', 'M320,481 L320,544')}
        {renderEdge('e-b-stop', 'M535,481 L535,568 L390,568')}

        {branchLabel(190, 191, 'yes', 'হ্যাঁ ✓')}
        {branchLabel(450, 191, 'no', 'না ✕')}
        {branchLabel(126, 346, 'yes', 'হ্যাঁ ✓')}
        {branchLabel(282, 304, 'no', 'না ✕')}
        {branchLabel(514, 346, 'yes', 'হ্যাঁ ✓')}
        {branchLabel(358, 304, 'no', 'না ✕')}

        {renderOval('start', 320, 38, 130, 42, 'শুরু')}
        {renderIO('input', 320, 113, 180, 44, 'ইনপুট A, B, C')}
        {renderDiamond('cmpAB', 320, 206, 98, 40, `A ${sym} B?`)}
        {renderDiamond('cmpAC', 160, 320, 88, 40, `A ${sym} C?`)}
        {renderDiamond('cmpBC', 480, 320, 88, 40, `B ${sym} C?`)}
        {renderIO('outA', 105, 456, 132, 46, `${lbl}: A`)}
        {renderIO('outC', 320, 456, 132, 46, `${lbl}: C`)}
        {renderIO('outB', 535, 456, 132, 46, `${lbl}: B`)}
        {renderOval('stop', 320, 568, 136, 44, 'শেষ')}
      </>
    );
  } else if (problemKey === 'range200') {
    viewBox = '0 0 640 550';
    content = (
      <>
        {renderEdge('e-start-init', 'M320,62 L320,97')}
        {renderEdge('e-init-cond', 'M320,144 L320,184')}
        {renderEdge('e-cond-print', 'M320,268 L320,308', 'yes')}
        {renderEdge('e-print-inc', 'M320,355 L320,398')}
        {renderEdge('e-inc-cond', 'M234,422 L106,422 L106,226 L220,226')}
        {renderEdge('e-cond-stop', 'M418,226 L532,226 L532,494 L392,494', 'no')}

        {branchLabel(352, 288, 'yes', 'হ্যাঁ ✓')}
        {branchLabel(460, 211, 'no', 'না ✕')}

        {renderOval('start', 320, 40, 132, 44, 'শুরু')}
        {renderProc('init', 320, 121, 150, 44, 'N = ১')}
        {renderDiamond('cond', 320, 226, 98, 42, 'N ≤ সীমা?')}
        {renderIO('print', 320, 331, 148, 46, 'প্রিন্ট N')}
        {renderProc('inc', 320, 422, 172, 46, 'N = N + ১')}
        {renderOval('stop', 320, 494, 140, 44, 'শেষ')}
      </>
    );
  } else if (problemKey === 'factorial') {
    viewBox = '0 0 640 590';
    content = (
      <>
        {renderEdge('e-start-input', 'M320,59 L320,86')}
        {renderEdge('e-input-init', 'M320,134 L320,162')}
        {renderEdge('e-init-cond', 'M320,210 L320,242')}
        {renderEdge('e-cond-calc', 'M320,326 L320,362', 'yes')}
        {renderEdge('e-calc-cond', 'M204,390 L98,390 L98,284 L220,284')}
        {renderEdge('e-cond-print', 'M418,284 L530,284 L530,470 L402,470', 'no')}
        {renderEdge('e-print-stop', 'M320,494 L320,522')}

        {branchLabel(352, 344, 'yes', 'হ্যাঁ ✓')}
        {branchLabel(460, 269, 'no', 'না ✕')}

        {renderOval('start', 320, 38, 130, 42, 'শুরু')}
        {renderIO('input', 320, 111, 152, 46, 'ইনপুট N')}
        {renderProc('init', 320, 187, 218, 46, 'Fact = ১, i = ১')}
        {renderDiamond('cond', 320, 284, 98, 42, 'i ≤ N?')}
        {renderProc('calc', 320, 390, 232, 52, 'Fact = Fact × i, i++')}
        {renderIO('print', 320, 470, 156, 46, 'প্রিন্ট Fact')}
        {renderOval('stop', 320, 546, 136, 44, 'শেষ')}
      </>
    );
  } else if (problemKey === 'sum1toN') {
    viewBox = '0 0 640 590';
    content = (
      <>
        {renderEdge('e-start-input', 'M320,59 L320,86')}
        {renderEdge('e-input-init', 'M320,134 L320,162')}
        {renderEdge('e-init-cond', 'M320,210 L320,242')}
        {renderEdge('e-cond-calc', 'M320,326 L320,362', 'yes')}
        {renderEdge('e-calc-cond', 'M190,390 L92,390 L92,284 L220,284')}
        {renderEdge('e-cond-print', 'M418,284 L530,284 L530,470 L402,470', 'no')}
        {renderEdge('e-print-stop', 'M320,494 L320,522')}

        {branchLabel(352, 344, 'yes', 'হ্যাঁ ✓')}
        {branchLabel(460, 269, 'no', 'না ✕')}

        {renderOval('start', 320, 38, 130, 42, 'শুরু')}
        {renderIO('input', 320, 111, 152, 46, 'ইনপুট N')}
        {renderProc('init', 320, 187, 224, 46, 'Sum = ০, i = ১')}
        {renderDiamond('cond', 320, 284, 98, 42, 'i ≤ N?')}
        {renderProc('calc', 320, 390, 260, 52, 'Sum = Sum + i, i = i + ১')}
        {renderIO('print', 320, 470, 156, 46, 'প্রিন্ট Sum')}
        {renderOval('stop', 320, 546, 136, 44, 'শেষ')}
      </>
    );
  } else if (problemKey === 'oddSqSeries') {
    viewBox = '0 0 640 590';
    content = (
      <>
        {renderEdge('e-start-input', 'M320,59 L320,86')}
        {renderEdge('e-input-init', 'M320,134 L320,162')}
        {renderEdge('e-init-cond', 'M320,210 L320,242')}
        {renderEdge('e-cond-calc', 'M320,326 L320,362', 'yes')}
        {renderEdge('e-calc-cond', 'M176,390 L82,390 L82,284 L220,284')}
        {renderEdge('e-cond-print', 'M418,284 L535,284 L535,470 L402,470', 'no')}
        {renderEdge('e-print-stop', 'M320,494 L320,522')}

        {branchLabel(352, 344, 'yes', 'হ্যাঁ ✓')}
        {branchLabel(462, 269, 'no', 'না ✕')}

        {renderOval('start', 320, 38, 130, 42, 'শুরু')}
        {renderIO('input', 320, 111, 152, 46, 'ইনপুট N')}
        {renderProc('init', 320, 187, 224, 46, 'Sum = ০, i = ১')}
        {renderDiamond('cond', 320, 284, 98, 42, 'i ≤ N?')}
        {renderProc('calc', 320, 390, 288, 52, 'Sum += i*i, i = i + ২')}
        {renderIO('print', 320, 470, 156, 46, 'প্রিন্ট Sum')}
        {renderOval('stop', 320, 546, 136, 44, 'শেষ')}
      </>
    );
  } else {
    viewBox = '0 0 640 718';
    content = (
      <>
        {renderEdge('e-start-input', 'M320,59 L320,86')}
        {renderEdge('e-input-save', 'M320,131 L320,158')}
        {renderEdge('e-save-cond', 'M320,203 L320,234')}
        {renderEdge('e-cond-rem', 'M320,316 L320,352', 'yes')}
        {renderEdge('e-rem-swap', 'M320,399 L320,428')}
        {renderEdge('e-swap-cond', 'M217,452 L84,452 L84,276 L224,276')}
        {renderEdge('e-cond-calc', 'M414,276 L536,276 L536,538 L460,538', 'no')}
        {renderEdge('e-calc-print', 'M320,561 L320,588')}
        {renderEdge('e-print-stop', 'M320,634 L320,658')}

        {branchLabel(354, 333, 'yes', 'হ্যাঁ ✓')}
        {branchLabel(474, 260, 'no', 'না ✕')}

        {renderOval('start', 320, 38, 132, 42, 'শুরু')}
        {renderIO('input', 320, 109, 164, 44, 'ইনপুট A, B')}
        {renderProc('save', 320, 181, 206, 44, 'X = A, Y = B')}
        {renderDiamond('cond', 320, 276, 94, 40, 'B ≠ 0?')}
        {renderProc('rem', 320, 376, 178, 46, 'R = A % B')}
        {renderProc('swap', 320, 452, 206, 46, 'A = B, B = R')}
        {renderProc('calc', 320, 538, 276, 46, 'GCD = A, LCM = (X×Y)/GCD')}
        {renderIO('print', 320, 612, 192, 44, 'প্রিন্ট GCD, LCM')}
        {renderOval('stop', 320, 680, 132, 40, 'শেষ')}
      </>
    );
  }

  return (
    <section className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3.5 sm:p-5 lg:sticky lg:top-6">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="fluid-h3 font-bold text-[var(--text-primary)]">
            ফ্লোচার্ট (Flowchart)
          </h3>
          <p className="text-[11px] text-[var(--text-muted)] sm:text-xs">
            যেকোনো শেপে ক্লিক করলে ওই ধাপে যাবে
          </p>
        </div>

        {/* Zoom Controls */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => onZoomChange(Math.max(85, zoom - 15))}
            aria-label="ফ্লোচার্ট ছোট করুন"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)] sm:h-9 sm:w-9"
          >
            <ZoomOut className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onZoomChange(100)}
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 text-xs font-semibold text-[var(--text-primary)] tabular-nums transition hover:bg-[var(--bg-hover)] sm:h-9"
          >
            {toBn(zoom)}%
          </button>
          <button
            type="button"
            onClick={() => onZoomChange(Math.min(160, zoom + 15))}
            aria-label="ফ্লোচার্ট বড় করুন"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition hover:bg-[var(--bg-hover)] sm:h-9 sm:w-9"
          >
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* State Color Legend */}
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-medium text-[var(--text-secondary)] sm:gap-x-4 sm:text-xs">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-3 w-3 rounded-sm border"
            style={{
              backgroundColor: 'var(--fc-active-fill)',
              borderColor: 'var(--fc-active-stroke)',
            }}
            aria-hidden="true"
          />
          বর্তমান ধাপ
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-3 w-3 rounded-sm border"
            style={{
              backgroundColor: 'var(--accent-primary-soft)',
              borderColor: 'var(--fc-edge-yes)',
            }}
            aria-hidden="true"
          />
          হ্যাঁ / সত্য পথ
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-3 w-3 rounded-sm border"
            style={{
              backgroundColor: 'var(--accent-no-soft)',
              borderColor: 'var(--fc-edge-no)',
            }}
            aria-hidden="true"
          />
          না / মিথ্যা পথ
        </span>
      </div>

      {zoom > 100 && (
        <p className="mb-2 text-[11px] text-[var(--text-muted)] sm:hidden">
          জুম করা অবস্থায় ডানে-বামে স্ক্রল করে পুরো ডায়াগ্রাম দেখুন
        </p>
      )}

      {/* Blueprint Grid SVG Canvas */}
      <div className="blueprint-grid overflow-x-auto overflow-y-hidden rounded-xl border border-[var(--border-color)] p-2 overscroll-contain touch-pan-x touch-pan-y sm:p-4">
        <div
          className="mx-auto transition-[width] duration-150"
          style={{ width: `${zoom}%` }}
        >
          <svg
            viewBox={viewBox}
            preserveAspectRatio="xMidYMid meet"
            className="block h-auto w-full select-none"
            role="img"
            aria-label="ইন্টারেক্টিভ ফ্লোচার্ট ডায়াগ্রাম"
          >
            <defs>
              <marker
                id="arrowNeutral"
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--fc-edge)" />
              </marker>
              <marker
                id="arrowYes"
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--fc-edge-yes)" />
              </marker>
              <marker
                id="arrowNo"
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="var(--fc-edge-no)" />
              </marker>
              <filter id="activeGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow
                  dx="0"
                  dy="2"
                  stdDeviation="4"
                  floodColor="var(--fc-active-stroke)"
                  floodOpacity="0.38"
                />
              </filter>
            </defs>
            {content}
          </svg>
        </div>
      </div>
    </section>
  );
}
