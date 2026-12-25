import { useCallback, useEffect, useMemo, useState } from 'react';
import { AlgorithmSteps } from './components/AlgorithmSteps';
import { CProgramView } from './components/CProgramView';
import { ExplanationSection } from './components/ExplanationSection';
import { FlowchartCanvas } from './components/FlowchartCanvas';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { InputControls } from './components/InputControls';
import { MiniQuiz } from './components/MiniQuiz';
import { MobilePlaybackBar } from './components/MobilePlaybackBar';
import { ProblemBanner } from './components/ProblemBanner';
import { TraceTable } from './components/TraceTable';
import { VisualInsight } from './components/VisualInsight';
import { C_PROGRAMS } from './data/cPrograms';
import { DEFAULT_INPUTS, getResolvedProblem, PROBLEM_ORDER } from './data/problems';
import { useTheme } from './hooks/useTheme';
import type { InputFieldId, LabInputs, MinMaxMode, ProblemKey, RouteMode } from './types/lab';
import { buildTrace, computeSummaryResult } from './utils/traceBuilder';

function parseInitialLocation(): { route: RouteMode; problem: ProblemKey } {
  if (typeof window === 'undefined') {
    return { route: 'lab', problem: 'leap' };
  }
  const normalizedPath = window.location.pathname.replace(/\/+$/, '');
  const route: RouteMode = normalizedPath === '/c-program' ? 'c-program' : 'lab';
  const param = new URLSearchParams(window.location.search).get('problem') as ProblemKey | null;
  const problem: ProblemKey = param && PROBLEM_ORDER.includes(param) ? param : 'leap';
  return { route, problem };
}

function buildUrl(route: RouteMode, problem: ProblemKey): string {
  const basePath = route === 'c-program' ? '/c-program' : '/';
  return `${basePath}?problem=${problem}`;
}

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const initialLocation = useMemo(() => parseInitialLocation(), []);

  const [route, setRoute] = useState<RouteMode>(initialLocation.route);
  const [problemKey, setProblemKey] = useState<ProblemKey>(initialLocation.problem);
  const [minmaxMode, setMinmaxMode] = useState<MinMaxMode>('max');
  const [inputs, setInputs] = useState<LabInputs>(DEFAULT_INPUTS);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showAll200, setShowAll200] = useState(false);
  const [fcZoom, setFcZoom] = useState(100);
  const [quizAnswers, setQuizAnswers] = useState<Partial<Record<ProblemKey, number>>>({});

  const problem = useMemo(
    () => getResolvedProblem(problemKey, minmaxMode),
    [problemKey, minmaxMode]
  );

  const trace = useMemo(
    () => buildTrace(problemKey, inputs, minmaxMode, showAll200),
    [problemKey, inputs, minmaxMode, showAll200]
  );

  const resultText = useMemo(
    () => computeSummaryResult(problemKey, inputs, minmaxMode),
    [problemKey, inputs, minmaxMode]
  );

  const safeStepIndex = Math.min(stepIndex, Math.max(0, trace.length - 1));
  const currentStep = trace[safeStepIndex];

  const visitedStepIds = useMemo(() => {
    const visited = new Set<string>();
    for (let i = 0; i < safeStepIndex; i++) {
      visited.add(trace[i].stepId);
    }
    return visited;
  }, [trace, safeStepIndex]);

  // Auto-playback timer
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev < trace.length - 1) return prev + 1;
        setIsPlaying(false);
        return prev;
      });
    }, 900);
    return () => window.clearInterval(timer);
  }, [isPlaying, trace.length]);

  // Sync route and active problem with browser Back/Forward
  useEffect(() => {
    const handlePopState = () => {
      const next = parseInitialLocation();
      setIsPlaying(false);
      setRoute(next.route);
      setProblemKey(next.problem);
      setStepIndex(0);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateRoute = useCallback(
    (nextRoute: RouteMode) => {
      setIsPlaying(false);
      setRoute(nextRoute);
      window.history.pushState({}, '', buildUrl(nextRoute, problemKey));
    },
    [problemKey]
  );

  const handleSelectProblem = useCallback(
    (nextKey: ProblemKey) => {
      setIsPlaying(false);
      setProblemKey(nextKey);
      setStepIndex(0);
      window.history.replaceState({}, '', buildUrl(route, nextKey));
    },
    [route]
  );

  const handleChangeMinMaxMode = useCallback((mode: MinMaxMode) => {
    setIsPlaying(false);
    setMinmaxMode(mode);
    setStepIndex(0);
  }, []);

  const handleChangeInput = useCallback((id: InputFieldId, value: number) => {
    setIsPlaying(false);
    setInputs((prev) => ({ ...prev, [id]: value }));
    setStepIndex(0);
  }, []);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      if (!prev && safeStepIndex >= trace.length - 1) {
        setStepIndex(0);
      }
      return !prev;
    });
  }, [safeStepIndex, trace.length]);

  const handleNextStep = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.min(trace.length - 1, prev + 1));
  }, [trace.length]);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setStepIndex(0);
  }, []);

  const handleJumpToStepId = useCallback(
    (stepId: string) => {
      setIsPlaying(false);
      const found = trace.findIndex((row) => row.stepId === stepId);
      if (found >= 0) setStepIndex(found);
    },
    [trace]
  );

  const handleSelectTraceRow = useCallback((idx: number) => {
    setIsPlaying(false);
    setStepIndex(idx);
  }, []);

  const handleToggleShowAll200 = useCallback(() => {
    setIsPlaying(false);
    setShowAll200((prev) => !prev);
    setStepIndex(0);
  }, []);

  const handleAnswerQuiz = useCallback(
    (optionIdx: number) => {
      setQuizAnswers((prev) => ({ ...prev, [problemKey]: optionIdx }));
    },
    [problemKey]
  );

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors selection:bg-[var(--accent-primary-soft)] selection:text-[var(--accent-primary-text)]">
      <Header
        activeProblem={problemKey}
        isDark={isDark}
        showLegend={route === 'lab'}
        onSelectProblem={handleSelectProblem}
        onToggleTheme={toggleTheme}
      />

      <main className="mx-auto max-w-7xl px-3.5 py-4 pb-24 sm:px-6 sm:py-6 lg:px-8 lg:pb-10">
        <ProblemBanner
          problem={problem}
          minmaxMode={minmaxMode}
          route={route}
          onChangeMinMaxMode={handleChangeMinMaxMode}
          onNavigateRoute={navigateRoute}
        />

        {route === 'c-program' ? (
          <CProgramView problemKey={problemKey} program={C_PROGRAMS[problemKey]} />
        ) : (
          <>
            <VisualInsight
              problemKey={problemKey}
              inputs={inputs}
              minmaxMode={minmaxMode}
              activeStepId={currentStep?.stepId}
            />

            <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12">
              {/* Left Column: Controls, Algorithm Steps, Trace Table */}
              <div className="min-w-0 space-y-4 sm:space-y-6 lg:col-span-6">
                <InputControls
                  problem={problem}
                  inputs={inputs}
                  resultText={resultText}
                  stepIndex={safeStepIndex}
                  totalSteps={trace.length}
                  currentNote={currentStep?.note ?? ''}
                  isPlaying={isPlaying}
                  onChangeInput={handleChangeInput}
                  onTogglePlay={handleTogglePlay}
                  onNextStep={handleNextStep}
                  onReset={handleReset}
                />

                <AlgorithmSteps
                  steps={problem.steps}
                  activeStepId={currentStep?.stepId}
                  onSelectStep={handleJumpToStepId}
                />

                <TraceTable
                  problemKey={problemKey}
                  columns={problem.traceColumns}
                  trace={trace}
                  stepIndex={safeStepIndex}
                  showAll200={showAll200}
                  onSelectRow={handleSelectTraceRow}
                  onToggleShowAll200={handleToggleShowAll200}
                />
              </div>

              {/* Right Column: Interactive SVG Flowchart */}
              <div className="min-w-0 lg:col-span-6">
                <FlowchartCanvas
                  problemKey={problemKey}
                  minmaxMode={minmaxMode}
                  activeStepId={currentStep?.stepId}
                  activeEdgeId={currentStep?.edge}
                  visitedStepIds={visitedStepIds}
                  zoom={fcZoom}
                  onZoomChange={setFcZoom}
                  onNodeClick={handleJumpToStepId}
                />
              </div>
            </div>

            <ExplanationSection
              explanations={problem.explanations}
              analogy={problem.analogy}
              edgeCases={problem.edgeCases}
            />

            <MiniQuiz
              quiz={problem.quiz}
              selectedOption={quizAnswers[problemKey]}
              onAnswer={handleAnswerQuiz}
            />
          </>
        )}
      </main>

      {route === 'lab' && (
        <MobilePlaybackBar
          stepIndex={safeStepIndex}
          totalSteps={trace.length}
          isPlaying={isPlaying}
          canStepNext={safeStepIndex < trace.length - 1}
          onTogglePlay={handleTogglePlay}
          onNextStep={handleNextStep}
          onReset={handleReset}
        />
      )}

      <Footer />
    </div>
  );
}
