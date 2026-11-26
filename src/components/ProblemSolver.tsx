import React, { useState, useEffect } from 'react';
import {
  Play,
  RotateCcw,
  Lightbulb,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Loader2,
  Terminal,
  Sparkles,
  Cpu,
} from 'lucide-react';
import { AlgorithmProblem, CSharpRunResponse, DotnetInfo } from '../types';
import { CodeBlock } from './CodeBlock';

interface ProblemSolverProps {
  problems: AlgorithmProblem[];
  solvedIds: Set<string>;
  onMarkSolved: (problemId: string) => void;
  codeDrafts: Record<string, string>;
  onSaveDraft: (problemId: string, code: string) => void;
  dotnetInfo: DotnetInfo | null;
}

export const ProblemSolver: React.FC<ProblemSolverProps> = ({
  problems,
  solvedIds,
  onMarkSolved,
  codeDrafts,
  onSaveDraft,
  dotnetInfo,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [revealedHints, setRevealedHints] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [running, setRunning] = useState(false);
  const [runResult, setRunResult] = useState<CSharpRunResponse | null>(null);

  const problem = problems[activeIdx] ?? problems[0];
  const currentCode = codeDrafts[problem.id] ?? problem.starterCode;

  useEffect(() => {
    setActiveIdx(0);
  }, [problems]);

  useEffect(() => {
    setRevealedHints(0);
    setShowSolution(false);
    setRunResult(null);
  }, [problem.id]);

  const handleRunTests = async () => {
    if (!window.algoCraft) {
      setRunResult({
        ok: false,
        stage: 'environment',
        error: 'Запуск реального компилятора C# доступен в десктоп-версии Electron (npm start / start-app.bat).',
        results: [],
      });
      return;
    }

    setRunning(true);
    setRunResult(null);
    try {
      const res = await window.algoCraft.runCSharpTests({
        userCode: currentCode,
        harnessBody: problem.harnessBody,
      });
      setRunResult(res);
      if (res.ok) {
        onMarkSolved(problem.id);
      }
    } catch (err: unknown) {
      setRunResult({
        ok: false,
        stage: 'internal',
        error: err instanceof Error ? err.message : String(err),
        results: [],
      });
    } finally {
      setRunning(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (!running) handleRunTests();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = currentCode.slice(0, start) + '    ' + currentCode.slice(end);
      onSaveDraft(problem.id, updated);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    }
  };

  const lineCount = currentCode.split('\n').length;

  const diffBadge = (d: AlgorithmProblem['difficulty']) =>
    d === 'Легкая' ? 'badge-basic' : d === 'Средняя' ? 'badge-mid' : 'badge-adv';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="problem-selector">
        {problems.map((p, idx) => {
          const solved = solvedIds.has(p.id);
          return (
            <button
              key={p.id}
              className={`problem-tab ${idx === activeIdx ? 'active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              {solved ? (
                <CheckCircle2 size={15} color="var(--success)" />
              ) : (
                <span style={{ opacity: 0.65 }}>#{idx + 1}</span>
              )}
              <span>{p.title}</span>
              <span className={`badge ${diffBadge(p.difficulty)}`}>{p.difficulty}</span>
            </button>
          );
        })}
      </div>

      <div className="solver-grid">
        {/* Left: Statement, Hints, Reference Solution */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className={`badge ${diffBadge(problem.difficulty)}`}>{problem.difficulty}</span>
              {problem.companies?.map((c) => (
                <span key={c} className="badge" style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}>
                  {c}
                </span>
              ))}
              {solvedIds.has(problem.id) && (
                <span className="badge badge-basic">✓ Решено</span>
              )}
            </div>

            <h3 style={{ margin: 0, fontSize: 18 }}>{problem.title}</h3>
            <p className="prose">{problem.statement}</p>

            <div>
              <div className="sub-heading">Примеры</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {problem.examples.map((ex, i) => (
                  <div
                    key={i}
                    style={{
                      background: 'var(--bg-app)',
                      border: '1px solid var(--border)',
                      borderRadius: 8,
                      padding: '10px 12px',
                      fontFamily: 'Cascadia Code, Consolas, monospace',
                      fontSize: 12.5,
                    }}
                  >
                    <div><strong style={{ color: 'var(--accent)' }}>Вход:</strong> {ex.input}</div>
                    <div><strong style={{ color: 'var(--success)' }}>Выход:</strong> {ex.output}</div>
                    {ex.explanation && (
                      <div style={{ color: 'var(--text-muted)', fontFamily: 'Segoe UI, sans-serif', marginTop: 4 }}>
                        Пояснение: {ex.explanation}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="sub-heading">Ограничения</div>
              <ul className="bullet-list">
                {problem.constraints.map((c, i) => (
                  <li key={i} style={{ fontFamily: 'Cascadia Code, Consolas, monospace', fontSize: 12.5 }}>{c}</li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', paddingTop: 6, borderTop: '1px solid var(--border)' }}>
              {revealedHints < problem.hints.length && (
                <button className="btn btn-sm" onClick={() => setRevealedHints((h) => h + 1)}>
                  <Lightbulb size={14} color="var(--warning)" /> Подсказка ({revealedHints}/{problem.hints.length})
                </button>
              )}
              <button className="btn btn-sm" onClick={() => setShowSolution((s) => !s)}>
                {showSolution ? <EyeOff size={14} /> : <Eye size={14} />}
                {showSolution ? 'Скрыть разбор' : 'Показать эталонное решение C#'}
              </button>
            </div>

            {revealedHints > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {problem.hints.slice(0, revealedHints).map((hint, i) => (
                  <div key={i} className="takeaway-box" style={{ borderColor: 'var(--simple-border)' }}>
                    <span>💡</span>
                    <div><strong>Подсказка {i + 1}:</strong> {hint}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {showSolution && (
            <div className="card card-complex">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <h4 style={{ margin: 0 }}>Разбор эталонного решения</h4>
                <div style={{ display: 'flex', gap: 6 }}>
                  <span className="bigo">Time: {problem.solutionExplanation.timeComplexity}</span>
                  <span className="bigo">Space: {problem.solutionExplanation.spaceComplexity}</span>
                </div>
              </div>

              <div className="analogy-banner">
                <strong><Sparkles size={13} style={{ verticalAlign: 'middle' }} /> Простое объяснение</strong>
                {problem.solutionExplanation.simple}
              </div>

              <div style={{ fontSize: 13.5, lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--complex-accent)' }}>
                  <Cpu size={13} style={{ verticalAlign: 'middle' }} /> Технический разбор:{' '}
                </strong>
                {problem.solutionExplanation.complex}
              </div>

              <CodeBlock code={problem.solutionCode} title="Эталон на C#" />

              <button
                className="btn btn-sm"
                style={{ alignSelf: 'flex-start' }}
                onClick={() => onSaveDraft(problem.id, problem.solutionCode)}
              >
                Вставить эталон в редактор
              </button>
            </div>
          )}
        </div>

        {/* Right: C# Code Editor & Real .NET Test Runner */}
        <div className="editor-shell">
          <div className="editor-toolbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Terminal size={15} color="#38bdf8" />
              <span style={{ fontSize: 13, fontWeight: 700, color: '#e2e8f0' }}>Solution.cs</span>
              <span className="badge badge-csharp">
                {dotnetInfo?.available ? `.NET ${dotnetInfo.version}` : 'C#'}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button
                className="btn btn-sm"
                style={{ background: '#1e293b', borderColor: '#334155', color: '#cbd5e1' }}
                onClick={() => {
                  onSaveDraft(problem.id, problem.starterCode);
                  setRunResult(null);
                }}
                title="Сбросить код к шаблону"
              >
                <RotateCcw size={13} /> Сброс
              </button>
              <button
                className="btn btn-sm btn-primary"
                onClick={handleRunTests}
                disabled={running}
                title="Скомпилировать и прогнать тесты (Ctrl+Enter)"
              >
                {running ? <Loader2 size={14} className="spin" /> : <Play size={14} />}
                {running ? 'Компиляция C#...' : 'Запустить тесты (Ctrl+Enter)'}
              </button>
            </div>
          </div>

          <div className="editor-body">
            <div className="editor-gutter">
              {Array.from({ length: Math.max(lineCount, 14) }, (_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <textarea
              className="editor-textarea"
              value={currentCode}
              onChange={(e) => onSaveDraft(problem.id, e.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
            />
          </div>

          <div className="results-panel">
            {!runResult && !running && (
              <div style={{ fontSize: 12.5, color: '#94a3b8' }}>
                Напишите решение на C# и нажмите <strong>«Запустить тесты»</strong> (или <code>Ctrl+Enter</code>). Код компилируется вашим локальным .NET SDK и проверяется на наборе юнит-тестов!
              </div>
            )}

            {running && (
              <div style={{ fontSize: 13, color: '#38bdf8', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Loader2 size={15} /> Компиляция и запуск в .NET Runtime...
              </div>
            )}

            {runResult && runResult.error && (
              <div>
                <div style={{ color: '#f87171', fontWeight: 700, fontSize: 13, marginBottom: 6 }}>
                  {runResult.stage === 'compile' ? '❌ Ошибка компиляции C#' : '⚠️ Ошибка выполнения'}
                </div>
                <pre className="compile-err">{runResult.error}</pre>
              </div>
            )}

            {runResult && runResult.results.length > 0 && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ color: runResult.ok ? '#4ade80' : '#f87171', fontSize: 13.5 }}>
                    {runResult.ok
                      ? `🎉 Все тесты пройдены! (${runResult.results.length}/${runResult.results.length})`
                      : `Пройдено ${runResult.results.filter((r) => r.passed).length} из ${runResult.results.length} тестов`}
                  </strong>
                  {runResult.dotnetVersion && (
                    <span style={{ fontSize: 11.5, color: '#64748b' }}>dotnet {runResult.dotnetVersion}</span>
                  )}
                </div>

                {runResult.results.map((r, i) => (
                  <div key={i} className={`test-row ${r.passed ? 'pass' : 'fail'}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
                        {r.passed ? <CheckCircle2 size={14} color="#4ade80" /> : <XCircle size={14} color="#f87171" />}
                        {r.name}
                      </span>
                      <span style={{ fontSize: 11, color: '#94a3b8' }}>{r.elapsedMs} мс</span>
                    </div>
                    <div style={{ color: '#94a3b8', fontFamily: 'Consolas, monospace', fontSize: 12 }}>
                      Вход: {r.input}
                    </div>
                    {!r.passed && (
                      <div style={{ fontFamily: 'Consolas, monospace', fontSize: 12 }}>
                        <span style={{ color: '#4ade80' }}>Ожидалось: {r.expected}</span>
                        {'  |  '}
                        <span style={{ color: '#f87171' }}>Получено: {r.actual}</span>
                      </div>
                    )}
                    {r.error && <div style={{ color: '#fca5a5', fontFamily: 'Consolas, monospace', fontSize: 12 }}>{r.error}</div>}
                    {r.stdout && (
                      <div style={{ color: '#cbd5e1', fontFamily: 'Consolas, monospace', fontSize: 11.5, background: '#080c14', padding: '4px 8px', borderRadius: 5, marginTop: 4 }}>
                        Console.WriteLine: {r.stdout}
                      </div>
                    )}
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

