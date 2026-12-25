import type { LabInputs, MinMaxMode, ProblemKey, TraceRow } from '../types/lab';
import { toBn } from '../data/problems';

export function buildTrace(
  key: ProblemKey,
  inputs: LabInputs,
  minmaxMode: MinMaxMode,
  showAll200: boolean
): TraceRow[] {
  const trace: TraceRow[] = [];

  if (key === 'leap') {
    const y = Number.isFinite(inputs.year) ? Math.trunc(inputs.year) : 2000;
    const m400 = ((y % 400) + 400) % 400;
    const m100 = ((y % 100) + 100) % 100;
    const m4 = ((y % 4) + 4) % 4;
    const is400 = m400 === 0;
    const is100 = m100 === 0;
    const is4 = m4 === 0;
    const isLeap = is400 || (!is100 && is4);

    trace.push({
      stepId: 'start',
      edge: null,
      cells: ['১', 'শুরু', '-', '-', '-', '-'],
      note: 'অ্যালগরিদম শুরু হয়েছে।',
    });
    trace.push({
      stepId: 'input',
      edge: 'e-start-input',
      cells: ['২', `Y = ${toBn(y)}`, '-', '-', '-', '-'],
      note: `ইনপুট সাল Y = ${toBn(y)} গৃহীত হয়েছে।`,
    });
    trace.push({
      stepId: 'd400',
      edge: 'e-input-d400',
      branch: is400 ? 'yes' : 'no',
      cells: ['৩', 'Y % 400 == 0?', toBn(m400), '-', '-', is400 ? 'হ্যাঁ' : 'না'],
      note: is400
        ? `${toBn(y)} ৪০০ দিয়ে নিঃশেষে বিভাজ্য (হ্যাঁ)।`
        : `${toBn(y)} % ৪০০ = ${toBn(m400)} (না), তাই ১০০-এর শর্তে যাওয়া হচ্ছে।`,
    });

    if (is400) {
      trace.push({
        stepId: 'leap',
        edge: 'e-d400-leap',
        branch: 'yes',
        cells: ['৬', 'আউটপুট', '০', '-', '-', 'Leap Year'],
        note: `${toBn(y)} একটি অধিবর্ষ (Leap Year)।`,
      });
    } else {
      trace.push({
        stepId: 'd100',
        edge: 'e-d400-d100',
        branch: 'no',
        cells: ['৪', 'Y % 100 == 0?', toBn(m400), toBn(m100), '-', is100 ? 'হ্যাঁ' : 'না'],
        note: is100
          ? `${toBn(y)} ১০০ দিয়ে বিভাজ্য (হ্যাঁ) — অধিবর্ষ নয়।`
          : `${toBn(y)} % ১০০ = ${toBn(m100)} (না), ৪-এর শর্ত যাচাই হবে।`,
      });

      if (is100) {
        trace.push({
          stepId: 'notleap',
          edge: 'e-d100-notleap',
          branch: 'yes',
          cells: ['৭', 'আউটপুট', toBn(m400), '০', '-', 'Not Leap Year'],
          note: `${toBn(y)} শতাব্দী বর্ষ কিন্তু ৪০০ দিয়ে বিভাজ্য নয়।`,
        });
      } else {
        trace.push({
          stepId: 'd4',
          edge: 'e-d100-d4',
          branch: 'no',
          cells: ['৫', 'Y % 4 == 0?', toBn(m400), toBn(m100), toBn(m4), is4 ? 'হ্যাঁ' : 'না'],
          note: is4
            ? `${toBn(y)} ৪ দিয়ে বিভাজ্য (হ্যাঁ)।`
            : `${toBn(y)} % ৪ = ${toBn(m4)} (না)।`,
        });
        trace.push({
          stepId: isLeap ? 'leap' : 'notleap',
          edge: isLeap ? 'e-d4-leap' : 'e-d4-notleap',
          branch: isLeap ? 'yes' : 'no',
          cells: [
            isLeap ? '৬' : '৭',
            'আউটপুট',
            toBn(m400),
            toBn(m100),
            toBn(m4),
            isLeap ? 'Leap Year' : 'Not Leap Year',
          ],
          note: isLeap ? `${toBn(y)} একটি অধিবর্ষ (Leap Year)।` : `${toBn(y)} অধিবর্ষ নয়।`,
        });
      }
    }

    trace.push({
      stepId: 'stop',
      edge: isLeap ? 'e-leap-stop' : 'e-notleap-stop',
      cells: ['৮', 'সমাপ্ত', '-', '-', '-', isLeap ? 'Leap Year' : 'Not Leap Year'],
      note: 'প্রোগ্রাম শেষ হয়েছে।',
    });
  } else if (key === 'minmax3') {
    const A = Number(inputs.a ?? 0);
    const B = Number(inputs.b ?? 0);
    const C = Number(inputs.c ?? 0);
    const isMax = minmaxMode === 'max';
    const cmp = (x: number, y: number) => (isMax ? x > y : x < y);
    const label = isMax ? 'বৃহত্তম' : 'ক্ষুদ্রতম';
    const sym = isMax ? '>' : '<';

    trace.push({
      stepId: 'start',
      edge: null,
      cells: ['১', 'শুরু', toBn(A), toBn(B), toBn(C), '-'],
      note: 'তুলনা অ্যালগরিদম শুরু হয়েছে।',
    });
    trace.push({
      stepId: 'input',
      edge: 'e-start-input',
      cells: ['২', 'ইনপুট', toBn(A), toBn(B), toBn(C), '-'],
      note: `A=${toBn(A)}, B=${toBn(B)}, C=${toBn(C)} গৃহীত হয়েছে।`,
    });

    const ab = cmp(A, B);
    trace.push({
      stepId: 'cmpAB',
      edge: 'e-input-ab',
      branch: ab ? 'yes' : 'no',
      cells: ['৩', `A ${sym} B?`, toBn(A), toBn(B), toBn(C), ab ? 'হ্যাঁ' : 'না'],
      note: `${toBn(A)} ${sym} ${toBn(B)} কি সত্য? উত্তর: ${ab ? 'হ্যাঁ' : 'না'}।`,
    });

    if (ab) {
      const ac = cmp(A, C);
      trace.push({
        stepId: 'cmpAC',
        edge: 'e-ab-ac',
        branch: 'yes',
        cells: ['৪', `A ${sym} C?`, toBn(A), toBn(B), toBn(C), ac ? 'হ্যাঁ' : 'না'],
        note: `${toBn(A)} ${sym} ${toBn(C)} কি সত্য? উত্তর: ${ac ? 'হ্যাঁ' : 'না'}।`,
      });
      if (ac) {
        trace.push({
          stepId: 'outA',
          edge: 'e-ac-a',
          branch: 'yes',
          cells: ['৬', `${label} = A`, toBn(A), toBn(B), toBn(C), toBn(A)],
          note: `${label} সংখ্যা হলো A = ${toBn(A)}।`,
        });
        trace.push({
          stepId: 'stop',
          edge: 'e-a-stop',
          cells: ['৯', 'সমাপ্ত', toBn(A), toBn(B), toBn(C), toBn(A)],
          note: 'প্রোগ্রাম শেষ হয়েছে।',
        });
      } else {
        trace.push({
          stepId: 'outC',
          edge: 'e-ac-c',
          branch: 'no',
          cells: ['৮', `${label} = C`, toBn(A), toBn(B), toBn(C), toBn(C)],
          note: `${label} সংখ্যা হলো C = ${toBn(C)}।`,
        });
        trace.push({
          stepId: 'stop',
          edge: 'e-c-stop',
          cells: ['৯', 'সমাপ্ত', toBn(A), toBn(B), toBn(C), toBn(C)],
          note: 'প্রোগ্রাম শেষ হয়েছে।',
        });
      }
    } else {
      const bc = cmp(B, C);
      trace.push({
        stepId: 'cmpBC',
        edge: 'e-ab-bc',
        branch: 'no',
        cells: ['৫', `B ${sym} C?`, toBn(A), toBn(B), toBn(C), bc ? 'হ্যাঁ' : 'না'],
        note: `${toBn(B)} ${sym} ${toBn(C)} কি সত্য? উত্তর: ${bc ? 'হ্যাঁ' : 'না'}।`,
      });
      if (bc) {
        trace.push({
          stepId: 'outB',
          edge: 'e-bc-b',
          branch: 'yes',
          cells: ['৭', `${label} = B`, toBn(A), toBn(B), toBn(C), toBn(B)],
          note: `${label} সংখ্যা হলো B = ${toBn(B)}।`,
        });
        trace.push({
          stepId: 'stop',
          edge: 'e-b-stop',
          cells: ['৯', 'সমাপ্ত', toBn(A), toBn(B), toBn(C), toBn(B)],
          note: 'প্রোগ্রাম শেষ হয়েছে।',
        });
      } else {
        trace.push({
          stepId: 'outC',
          edge: 'e-bc-c',
          branch: 'no',
          cells: ['৮', `${label} = C`, toBn(A), toBn(B), toBn(C), toBn(C)],
          note: `${label} সংখ্যা হলো C = ${toBn(C)}।`,
        });
        trace.push({
          stepId: 'stop',
          edge: 'e-c-stop',
          cells: ['৯', 'সমাপ্ত', toBn(A), toBn(B), toBn(C), toBn(C)],
          note: 'প্রোগ্রাম শেষ হয়েছে।',
        });
      }
    }
  } else if (key === 'range200') {
    const limit = Math.min(200, Math.max(1, Math.trunc(Number(inputs.limit ?? 200))));
    trace.push({
      stepId: 'start',
      edge: null,
      cells: ['১', 'শুরু', '-', '-', '-'],
      note: 'লুপ শুরু হয়েছে।',
    });
    trace.push({
      stepId: 'init',
      edge: 'e-start-init',
      cells: ['২', 'N = ১', '১', '-', '-'],
      note: 'কাউন্টার N-এর মান ১ নির্ধারণ করা হয়েছে।',
    });

    for (let n = 1; n <= limit; n++) {
      const isSample = showAll200 || n <= 4 || n >= limit - 1;
      if (isSample) {
        trace.push({
          stepId: 'cond',
          edge: n === 1 ? 'e-init-cond' : 'e-inc-cond',
          branch: 'yes',
          cells: ['৩', 'শর্ত যাচাই', toBn(n), 'হ্যাঁ', '-'],
          note: `N = ${toBn(n)} ≤ ${toBn(limit)} (হ্যাঁ)।`,
        });
        trace.push({
          stepId: 'print',
          edge: 'e-cond-print',
          branch: 'yes',
          cells: ['৪', 'প্রদর্শন', toBn(n), 'হ্যাঁ', toBn(n)],
          note: `সংখ্যা ${toBn(n)} প্রদর্শিত হয়েছে।`,
        });
        trace.push({
          stepId: 'inc',
          edge: 'e-print-inc',
          cells: ['৫', 'N = N + ১', toBn(n + 1), '-', '-'],
          note: `N বেড়ে ${toBn(n + 1)} হয়েছে।`,
        });
      } else if (n === 5) {
        trace.push({
          stepId: 'cond',
          edge: 'e-inc-cond',
          branch: 'yes',
          cells: ['৩', '...', '...', 'হ্যাঁ', `১–${toBn(limit)}`],
          note: 'মাঝের ধাপগুলো সংক্ষিপ্ত করা হয়েছে; "সব ১–২০০ দেখান" চাপলে সব দেখা যাবে।',
        });
      }
    }

    trace.push({
      stepId: 'cond',
      edge: 'e-inc-cond',
      branch: 'no',
      cells: ['৩', 'শর্ত মিথ্যা', toBn(limit + 1), 'না', 'সম্পন্ন'],
      note: `N = ${toBn(limit + 1)} > ${toBn(limit)}, তাই লুপ সমাপ্ত।`,
    });
    trace.push({
      stepId: 'stop',
      edge: 'e-cond-stop',
      branch: 'no',
      cells: ['৬', 'শেষ', toBn(limit + 1), '-', `মোট ${toBn(limit)}টি`],
      note: `১ থেকে ${toBn(limit)} প্রদর্শন সম্পন্ন।`,
    });
  } else if (key === 'factorial') {
    const n = Math.min(12, Math.max(0, Math.trunc(Number(inputs.n ?? 5))));
    let fact = 1;
    trace.push({
      stepId: 'start',
      edge: null,
      cells: ['১', 'শুরু', '-', '-', '-'],
      note: 'ফ্যাক্টোরিয়াল গণনা শুরু হয়েছে।',
    });
    trace.push({
      stepId: 'input',
      edge: 'e-start-input',
      cells: ['২', `N = ${toBn(n)}`, '-', '-', '-'],
      note: `ইনপুট N = ${toBn(n)} গৃহীত হয়েছে।`,
    });
    trace.push({
      stepId: 'init',
      edge: 'e-input-init',
      cells: ['৩', 'প্রারম্ভিক মান', '১', '১', '-'],
      note: 'Fact = ১ এবং i = ১ নির্ধারণ করা হয়েছে।',
    });

    for (let i = 1; i <= n; i++) {
      trace.push({
        stepId: 'cond',
        edge: i === 1 ? 'e-init-cond' : 'e-calc-cond',
        branch: 'yes',
        cells: ['৪', 'শর্ত যাচাই', toBn(i), toBn(fact), 'হ্যাঁ'],
        note: `i = ${toBn(i)} ≤ ${toBn(n)} (হ্যাঁ)।`,
      });
      fact *= i;
      trace.push({
        stepId: 'calc',
        edge: 'e-cond-calc',
        branch: 'yes',
        cells: ['৫', `Fact = Fact × ${toBn(i)}`, toBn(i + 1), toBn(fact), '-'],
        note: `নতুন Fact = ${toBn(fact)} এবং i = ${toBn(i + 1)}।`,
      });
    }

    trace.push({
      stepId: 'cond',
      edge: n === 0 ? 'e-init-cond' : 'e-calc-cond',
      branch: 'no',
      cells: ['৪', 'লুপ সমাপ্ত', toBn(n + 1), toBn(fact), 'না'],
      note: `i = ${toBn(n + 1)} > ${toBn(n)}, তাই লুপ শেষ।`,
    });
    trace.push({
      stepId: 'print',
      edge: 'e-cond-print',
      branch: 'no',
      cells: ['৬', 'আউটপুট', '-', toBn(fact), `${toBn(n)}! = ${toBn(fact)}`],
      note: `চূড়ান্ত ফলাফল ${toBn(n)}! = ${toBn(fact)}।`,
    });
    trace.push({
      stepId: 'stop',
      edge: 'e-print-stop',
      cells: ['৭', 'শেষ', '-', toBn(fact), '-'],
      note: 'প্রোগ্রাম শেষ হয়েছে।',
    });
  } else if (key === 'sum1toN') {
    const n = Math.min(50, Math.max(1, Math.trunc(Number(inputs.sumN ?? 6))));
    let sum = 0;
    trace.push({
      stepId: 'start',
      edge: null,
      cells: ['১', 'শুরু', '-', '-', '-'],
      note: 'ধারা যোগফল গণনা শুরু হয়েছে।',
    });
    trace.push({
      stepId: 'input',
      edge: 'e-start-input',
      cells: ['২', `N = ${toBn(n)}`, '-', '-', '-'],
      note: `ইনপুট N = ${toBn(n)} গৃহীত হয়েছে।`,
    });
    trace.push({
      stepId: 'init',
      edge: 'e-input-init',
      cells: ['৩', 'Sum = ০, i = ১', '১', '০', '-'],
      note: 'প্রারম্ভিক মান Sum = ০ এবং i = ১।',
    });

    for (let i = 1; i <= n; i++) {
      trace.push({
        stepId: 'cond',
        edge: i === 1 ? 'e-init-cond' : 'e-calc-cond',
        branch: 'yes',
        cells: ['৪', 'শর্ত যাচাই', toBn(i), toBn(sum), 'হ্যাঁ'],
        note: `i = ${toBn(i)} ≤ ${toBn(n)} (হ্যাঁ)।`,
      });
      sum += i;
      trace.push({
        stepId: 'calc',
        edge: 'e-cond-calc',
        branch: 'yes',
        cells: ['৫', `Sum = Sum + ${toBn(i)}`, toBn(i + 1), toBn(sum), '-'],
        note: `নতুন Sum = ${toBn(sum)}, i = ${toBn(i + 1)}।`,
      });
    }

    trace.push({
      stepId: 'cond',
      edge: 'e-calc-cond',
      branch: 'no',
      cells: ['৪', 'লুপ সমাপ্ত', toBn(n + 1), toBn(sum), 'না'],
      note: `i = ${toBn(n + 1)} > ${toBn(n)}, লুপ শেষ।`,
    });
    trace.push({
      stepId: 'print',
      edge: 'e-cond-print',
      branch: 'no',
      cells: ['৬', 'আউটপুট', '-', toBn(sum), `মোট = ${toBn(sum)}`],
      note: `১ থেকে ${toBn(n)} পর্যন্ত যোগফল = ${toBn(sum)} (সূত্র: ${toBn((n * (n + 1)) / 2)})।`,
    });
    trace.push({
      stepId: 'stop',
      edge: 'e-print-stop',
      cells: ['৭', 'শেষ', '-', toBn(sum), '-'],
      note: 'প্রোগ্রাম শেষ হয়েছে।',
    });
  } else if (key === 'oddSqSeries') {
    const n = Math.min(15, Math.max(1, Math.trunc(Number(inputs.oddN ?? 5))));
    let sum = 0;
    trace.push({
      stepId: 'start',
      edge: null,
      cells: ['১', 'শুরু', '-', '-', '-'],
      note: 'বিজোড় বর্গ ধারা গণনা শুরু হয়েছে।',
    });
    trace.push({
      stepId: 'input',
      edge: 'e-start-input',
      cells: ['২', `N = ${toBn(n)}`, '-', '-', '-'],
      note: `ইনপুট N = ${toBn(n)} গৃহীত হয়েছে।`,
    });
    trace.push({
      stepId: 'init',
      edge: 'e-input-init',
      cells: ['৩', 'Sum = ০, i = ১', '১', '-', '০'],
      note: 'প্রারম্ভিক মান Sum = ০ এবং i = ১।',
    });

    let first = true;
    for (let i = 1; i <= n; i += 2) {
      trace.push({
        stepId: 'cond',
        edge: first ? 'e-init-cond' : 'e-calc-cond',
        branch: 'yes',
        cells: ['৪', 'i ≤ N?', toBn(i), toBn(i * i), toBn(sum)],
        note: `i = ${toBn(i)} ≤ ${toBn(n)} (হ্যাঁ)।`,
      });
      first = false;
      const sq = i * i;
      sum += sq;
      trace.push({
        stepId: 'calc',
        edge: 'e-cond-calc',
        branch: 'yes',
        cells: ['৫', `Sum += ${toBn(i)}*${toBn(i)}`, toBn(i + 2), toBn(sq), toBn(sum)],
        note: `${toBn(i)}² = ${toBn(sq)} যোগ হয়ে Sum = ${toBn(sum)}, পরবর্তী i = ${toBn(i + 2)}।`,
      });
    }

    trace.push({
      stepId: 'cond',
      edge: 'e-calc-cond',
      branch: 'no',
      cells: ['৪', 'লুপ সমাপ্ত', '-', '-', toBn(sum)],
      note: 'শর্ত মিথ্যা হওয়ায় লুপ সমাপ্ত।',
    });
    trace.push({
      stepId: 'print',
      edge: 'e-cond-print',
      branch: 'no',
      cells: ['৬', 'আউটপুট', '-', '-', toBn(sum)],
      note: `চূড়ান্ত ধারা যোগফল = ${toBn(sum)}।`,
    });
    trace.push({
      stepId: 'stop',
      edge: 'e-print-stop',
      cells: ['৭', 'শেষ', '-', '-', toBn(sum)],
      note: 'প্রোগ্রাম শেষ হয়েছে।',
    });
  } else {
    const rawA = Math.trunc(Number(inputs.gcdA ?? 18));
    const rawB = Math.trunc(Number(inputs.gcdB ?? 12));

    trace.push({
      stepId: 'start',
      edge: null,
      cells: ['১', 'শুরু', '-', '-', '-', '-'],
      note: 'ইউক্লিডীয় পদ্ধতিতে গ.সা.গু ও ল.সা.গু নির্ণয় শুরু হয়েছে।',
    });
    trace.push({
      stepId: 'input',
      edge: 'e-start-input',
      cells: ['২', 'ইনপুট A, B', toBn(rawA), toBn(rawB), '-', 'ইনপুট গৃহীত'],
      note: `ইনপুট নেওয়া হয়েছে: A = ${toBn(rawA)}, B = ${toBn(rawB)}।`,
    });

    if (rawA <= 0 || rawB <= 0) {
      trace.push({
        stepId: 'stop',
        edge: 'e-input-save',
        cells: ['—', 'অবৈধ ইনপুট', toBn(rawA), toBn(rawB), '-', 'ধনাত্মক সংখ্যা দিন'],
        note: 'গ.সা.গু ও ল.সা.গু নির্ণয়ে দুটি ধনাত্মক পূর্ণসংখ্যা (> ০) প্রয়োজন।',
      });
      return trace;
    }

    const origX = rawA;
    const origY = rawB;
    let a = rawA;
    let b = rawB;

    trace.push({
      stepId: 'save',
      edge: 'e-input-save',
      cells: ['৩', 'X = A, Y = B', toBn(a), toBn(b), '-', `X=${toBn(origX)}, Y=${toBn(origY)}`],
      note: `মূল মান সংরক্ষিত: X = ${toBn(origX)}, Y = ${toBn(origY)} (শেষে ল.সা.গু বের করতে লাগবে)।`,
    });

    let first = true;
    let guard = 0;
    while (b !== 0 && guard < 120) {
      guard++;
      trace.push({
        stepId: 'cond',
        edge: first ? 'e-save-cond' : 'e-swap-cond',
        branch: 'yes',
        cells: ['৪', 'B ≠ 0?', toBn(a), toBn(b), '-', 'হ্যাঁ (লুপ চলবে)'],
        note: `B = ${toBn(b)} শূন্য নয়, তাই ভাগশেষ নির্ণয় করা হবে।`,
      });
      first = false;

      const r = a % b;
      trace.push({
        stepId: 'rem',
        edge: 'e-cond-rem',
        branch: 'yes',
        cells: ['৫', 'R = A % B', toBn(a), toBn(b), toBn(r), `${toBn(a)} % ${toBn(b)} = ${toBn(r)}`],
        note: `${toBn(a)}-কে ${toBn(b)} দিয়ে ভাগ করে ভাগশেষ R = ${toBn(r)} পাওয়া গেল।`,
      });

      const prevB = b;
      a = b;
      b = r;
      trace.push({
        stepId: 'swap',
        edge: 'e-rem-swap',
        cells: ['৬', 'A = B, B = R', toBn(a), toBn(b), toBn(r), `নতুন A=${toBn(prevB)}, B=${toBn(r)}`],
        note: `মান অদলবদল: নতুন A = ${toBn(a)} এবং নতুন B = ${toBn(b)}।`,
      });
    }

    trace.push({
      stepId: 'cond',
      edge: first ? 'e-save-cond' : 'e-swap-cond',
      branch: 'no',
      cells: ['৪', 'B ≠ 0?', toBn(a), toBn(b), '-', 'না (লুপ শেষ)'],
      note: `B = ০ হয়ে গেছে! তাই লুপ থামবে এবং বর্তমান A = ${toBn(a)}-ই হবে গ.সা.গু।`,
    });

    const gcd = a;
    const lcm = Math.trunc((origX * origY) / gcd);

    trace.push({
      stepId: 'calc',
      edge: 'e-cond-calc',
      branch: 'no',
      cells: [
        '৭',
        'GCD, LCM হিসাব',
        toBn(a),
        '০',
        '-',
        `GCD=${toBn(gcd)}, LCM=${toBn(lcm)}`,
      ],
      note: `GCD = ${toBn(gcd)}; LCM = (${toBn(origX)} × ${toBn(origY)}) ÷ ${toBn(gcd)} = ${toBn(lcm)}।`,
    });
    trace.push({
      stepId: 'print',
      edge: 'e-calc-print',
      cells: [
        '৮',
        'ফলাফল প্রদর্শন',
        '-',
        '-',
        '-',
        `গ.সা.গু=${toBn(gcd)}, ল.সা.গু=${toBn(lcm)}`,
      ],
      note: `চূড়ান্ত উত্তর: গ.সা.গু (GCD) = ${toBn(gcd)} এবং ল.সা.গু (LCM) = ${toBn(lcm)}।`,
    });
    trace.push({
      stepId: 'stop',
      edge: 'e-print-stop',
      cells: ['৯', 'শেষ', '-', '-', '-', 'সম্পন্ন'],
      note: 'প্রোগ্রাম সফলভাবে শেষ হয়েছে।',
    });
  }

  return trace;
}

export function computeSummaryResult(
  key: ProblemKey,
  inputs: LabInputs,
  minmaxMode: MinMaxMode
): string {
  if (key === 'leap') {
    const y = Math.trunc(Number(inputs.year ?? 2000));
    const ok = y % 400 === 0 || (y % 100 !== 0 && y % 4 === 0);
    return ok ? `${toBn(y)} → Leap Year (অধিবর্ষ)` : `${toBn(y)} → Not Leap Year`;
  }
  if (key === 'minmax3') {
    const a = Number(inputs.a ?? 0);
    const b = Number(inputs.b ?? 0);
    const c = Number(inputs.c ?? 0);
    const val = minmaxMode === 'max' ? Math.max(a, b, c) : Math.min(a, b, c);
    return `${minmaxMode === 'max' ? 'বৃহত্তম' : 'ক্ষুদ্রতম'}: ${toBn(val)}`;
  }
  if (key === 'range200') {
    const lim = Math.min(200, Math.max(1, Math.trunc(Number(inputs.limit ?? 200))));
    return `১ থেকে ${toBn(lim)} (${toBn(lim)}টি সংখ্যা)`;
  }
  if (key === 'factorial') {
    const n = Math.min(12, Math.max(0, Math.trunc(Number(inputs.n ?? 5))));
    let f = 1;
    for (let i = 2; i <= n; i++) f *= i;
    return `${toBn(n)}! = ${toBn(f)}`;
  }
  if (key === 'sum1toN') {
    const n = Math.min(50, Math.max(1, Math.trunc(Number(inputs.sumN ?? 6))));
    const s = (n * (n + 1)) / 2;
    return `Sum = ${toBn(s)}`;
  }
  if (key === 'oddSqSeries') {
    const n = Math.min(15, Math.max(1, Math.trunc(Number(inputs.oddN ?? 5))));
    let s = 0;
    for (let i = 1; i <= n; i += 2) s += i * i;
    return `Sum = ${toBn(s)}`;
  }
  const origA = Math.trunc(Number(inputs.gcdA ?? 18));
  const origB = Math.trunc(Number(inputs.gcdB ?? 12));
  if (origA <= 0 || origB <= 0) {
    return 'ধনাত্মক সংখ্যা দিন';
  }
  let a = origA;
  let b = origB;
  while (b !== 0) {
    const r = a % b;
    a = b;
    b = r;
  }
  const gcd = a;
  const lcm = Math.trunc((origA * origB) / gcd);
  return `গ.সা.গু = ${toBn(gcd)}, ল.সা.গু = ${toBn(lcm)}`;
}
