import React, { useState } from 'react';
import {
  Search,
  Compass,
  Sparkles,
  Cpu,
  Columns2,
  Code2,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  Youtube,
} from 'lucide-react';
import { ALGORITHM_PATTERNS, INTERVIEW_SIGNALS, VIDEO_URL } from '../data/patterns';
import { DATA_STRUCTURES } from '../data/dataStructures';
import { DotnetInfo, ExplanationMode } from '../types';
import { CodeBlock } from './CodeBlock';
import { PatternVisualizer } from './PatternVisualizer';
import { ProblemSolver } from './ProblemSolver';

interface PatternsViewProps {
  selectedPatternId: string;
  onSelectPatternId: (id: string) => void;
  solvedProblemIds: Set<string>;
  onMarkSolved: (problemId: string) => void;
  codeDrafts: Record<string, string>;
  onSaveDraft: (problemId: string, code: string) => void;
  onJumpToDS: (dsId: string) => void;
  dotnetInfo: DotnetInfo | null;
}

export const PatternsView: React.FC<PatternsViewProps> = ({
  selectedPatternId,
  onSelectPatternId,
  solvedProblemIds,
  onMarkSolved,
  codeDrafts,
  onSaveDraft,
  onJumpToDS,
  dotnetInfo,
}) => {
  const [query, setQuery] = useState('');
  const [guideSearch, setGuideSearch] = useState('');
  const [mode, setMode] = useState<ExplanationMode>('compare');
  const [subTab, setSubTab] = useState<'theory' | 'practice'>('theory');

  const isGuideActive = selectedPatternId === '__guide__';
  const pattern = ALGORITHM_PATTERNS.find((p) => p.id === selectedPatternId) ?? ALGORITHM_PATTERNS[0];

  const totalProblems = ALGORITHM_PATTERNS.reduce((acc, p) => acc + p.problems.length, 0);
  const solvedCount = ALGORITHM_PATTERNS.reduce(
    (acc, p) => acc + p.problems.filter((pr) => solvedProblemIds.has(pr.id)).length,
    0
  );
  const progressPct = Math.round((solvedCount / totalProblems) * 100);

  const filteredPatterns = ALGORITHM_PATTERNS.filter((p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.englishTitle.toLowerCase().includes(q) ||
      p.triggers.some((t) => t.toLowerCase().includes(q))
    );
  });

  const openVideo = () => {
    if (window.algoCraft) {
      window.algoCraft.openExternal(VIDEO_URL);
    } else {
      window.open(VIDEO_URL, '_blank');
    }
  };

  return (
    <div className="workspace">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="search-box">
            <Search size={15} />
            <input
              className="search-input"
              placeholder="Поиск паттерна..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="progress-bar-wrap">
            <div className="progress-label">
              <span>Решено задач C#</span>
              <span>
                {solvedCount} / {totalProblems} ({progressPct}%)
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          <button className="btn btn-sm" onClick={openVideo} style={{ justifyContent: 'center' }}>
            <Youtube size={14} color="#ef4444" /> Открыть видео-источник паттернов
            <ExternalLink size={12} />
          </button>
        </div>

        <div className="sidebar-list">
          <button
            className={`nav-item special ${isGuideActive ? 'active' : ''}`}
            onClick={() => onSelectPatternId('__guide__')}
          >
            <div className="nav-num" style={{ background: 'var(--simple-bg)', color: 'var(--simple-accent)' }}>
              <Compass size={15} />
            </div>
            <div className="nav-body">
              <div className="nav-title">Почему 0 идей на собесе?</div>
              <div className="nav-meta">Шпаргалка выбора паттерна</div>
            </div>
          </button>

          {filteredPatterns.map((p) => {
            const pSolved = p.problems.filter((pr) => solvedProblemIds.has(pr.id)).length;
            const allDone = pSolved === p.problems.length;
            return (
              <button
                key={p.id}
                className={`nav-item ${!isGuideActive && p.id === pattern.id ? 'active' : ''}`}
                onClick={() => onSelectPatternId(p.id)}
              >
                <div className={`nav-num ${allDone ? 'done' : ''}`}>
                  {allDone ? <CheckCircle2 size={14} /> : p.order}
                </div>
                <div className="nav-body">
                  <div className="nav-title">{p.title}</div>
                  <div className="nav-meta">
                    <span>{p.englishTitle}</span>
                    <span className={`badge ${allDone ? 'badge-basic' : 'badge-csharp'}`}>
                      {pSolved}/{p.problems.length} C#
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      <main className="content-pane">
        <div className="content-container">
          {isGuideActive ? (
            <>
              <section className="topic-hero">
                <div className="topic-badges">
                  <span className="badge badge-video">Из видео про собеседования</span>
                  <span className="badge badge-csharp">12 ключевых паттернов</span>
                </div>
                <h1 className="topic-title">🧭 Почему на собеседовании 0 идей решения?</h1>
                <p className="topic-subtitle">
                  Алгоритмические задачи на собеседованиях (в Яндекс, Ozon, Google и др.) почти никогда не требуют изобретать науку с нуля. Секрет в том, чтобы по <strong>триггерам в условии</strong> за 30 секунд узнать один из 12 базовых паттернов!
                </p>

                <div className="search-box" style={{ maxWidth: 460 }}>
                  <Search size={15} />
                  <input
                    className="search-input"
                    placeholder="Введите признак задачи (например: отрезки, подстрока, скобки, цикл)..."
                    value={guideSearch}
                    onChange={(e) => setGuideSearch(e.target.value)}
                  />
                </div>
              </section>

              <div className="signal-grid">
                {INTERVIEW_SIGNALS.filter((s) => {
                  const q = guideSearch.trim().toLowerCase();
                  if (!q) return true;
                  return (
                    s.signal.toLowerCase().includes(q) ||
                    s.patternName.toLowerCase().includes(q) ||
                    s.exampleProblem.toLowerCase().includes(q)
                  );
                }).map((sig) => (
                  <div key={sig.patternId} className="signal-card">
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--simple-accent)', textTransform: 'uppercase' }}>
                      Если в задаче видишь:
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.4 }}>{sig.signal}</div>
                    <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{sig.why}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      Примеры: <em>{sig.exampleProblem}</em>
                    </div>
                    <button
                      className="btn btn-sm btn-primary"
                      style={{ marginTop: 'auto', alignSelf: 'flex-start' }}
                      onClick={() => {
                        onSelectPatternId(sig.patternId);
                        setSubTab('theory');
                      }}
                    >
                      Изучить: {sig.patternName} <ArrowRight size={13} />
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <section className="topic-hero">
                <div className="topic-hero-top">
                  <div>
                    <div className="topic-badges" style={{ marginBottom: 8 }}>
                      {pattern.fromVideo && <span className="badge badge-video">▶ Паттерн из видео</span>}
                      <span className="badge badge-csharp">{pattern.englishTitle}</span>
                      <span className={`badge ${pattern.level === 'Базовый' ? 'badge-basic' : pattern.level === 'Средний' ? 'badge-mid' : 'badge-adv'}`}>
                        {pattern.level}
                      </span>
                    </div>
                    <h1 className="topic-title">{pattern.order}. {pattern.title}</h1>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8, alignItems: 'center' }}>
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Нужные структуры данных:</span>
                      {pattern.relatedDS.map((dsId) => {
                        const ds = DATA_STRUCTURES.find((d) => d.id === dsId);
                        if (!ds) return null;
                        return (
                          <button
                            key={dsId}
                            className="filter-pill active"
                            onClick={() => onJumpToDS(dsId)}
                            title="Перейти в Раздел 1 к этой структуре данных"
                          >
                            {ds.title} →
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="segmented">
                    <button
                      className={`seg-btn ${subTab === 'theory' ? 'active-compare' : ''}`}
                      onClick={() => setSubTab('theory')}
                    >
                      <BookOpen size={14} /> Теория и Визуализация
                    </button>
                    <button
                      className={`seg-btn ${subTab === 'practice' ? 'active-simple' : ''}`}
                      onClick={() => setSubTab('practice')}
                    >
                      <Code2 size={14} /> Практика на C# ({pattern.problems.length})
                    </button>
                  </div>
                </div>

                {subTab === 'theory' && (
                  <div className="mode-bar">
                    <div className="segmented">
                      <button
                        className={`seg-btn ${mode === 'simple' ? 'active-simple' : ''}`}
                        onClick={() => setMode('simple')}
                      >
                        <Sparkles size={14} /> Простое (Аллегория)
                      </button>
                      <button
                        className={`seg-btn ${mode === 'complex' ? 'active-complex' : ''}`}
                        onClick={() => setMode('complex')}
                      >
                        <Cpu size={14} /> Сложное (Шаблон C#)
                      </button>
                      <button
                        className={`seg-btn ${mode === 'compare' ? 'active-compare' : ''}`}
                        onClick={() => setMode('compare')}
                      >
                        <Columns2 size={14} /> Оба рядом
                      </button>
                    </div>
                    <button className="btn btn-sm btn-primary" onClick={() => setSubTab('practice')}>
                      Перейти к решению задач на C# <ArrowRight size={14} />
                    </button>
                  </div>
                )}
              </section>

              {subTab === 'theory' ? (
                <>
                  <section className="card">
                    <h2 className="card-title">🎯 Как узнать этот паттерн в условии задачи?</h2>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {pattern.triggers.map((t, i) => (
                        <span
                          key={i}
                          style={{
                            background: 'var(--bg-app)',
                            border: '1px solid var(--border)',
                            borderRadius: 8,
                            padding: '7px 12px',
                            fontSize: 13,
                            color: 'var(--text-primary)',
                          }}
                        >
                          ✦ {t}
                        </span>
                      ))}
                    </div>
                  </section>

                  <div className={mode === 'compare' ? 'compare-grid' : ''}>
                    {(mode === 'simple' || mode === 'compare') && (
                      <section className="card card-simple">
                        <h2 className="card-title" style={{ color: 'var(--simple-accent)' }}>
                          <Sparkles size={18} /> Простое объяснение (Аллегория)
                        </h2>
                        <div className="analogy-banner">
                          <strong>🎭 {pattern.simple.analogyTitle}</strong>
                          {pattern.simple.analogy}
                        </div>
                        <div>
                          <div className="sub-heading">Жизненные примеры</div>
                          <ul className="bullet-list">
                            {pattern.simple.realLifeExamples.map((e, i) => (
                              <li key={i}>{e}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="takeaway-box">
                          <Lightbulb size={18} color="var(--simple-accent)" style={{ flexShrink: 0, marginTop: 2 }} />
                          <div>
                            <strong>Запомни: </strong>
                            {pattern.simple.keyTakeaway}
                          </div>
                        </div>
                      </section>
                    )}

                    {(mode === 'complex' || mode === 'compare') && (
                      <section className="card card-complex">
                        <h2 className="card-title" style={{ color: 'var(--complex-accent)' }}>
                          <Cpu size={18} /> Сложное объяснение (Техника + C#)
                        </h2>
                        <div>
                          <div className="sub-heading">Алгоритмическая интуиция</div>
                          <p className="prose">{pattern.complex.intuition}</p>
                        </div>
                        <div className="takeaway-box" style={{ borderColor: 'var(--complex-border)' }}>
                          <div>
                            <strong>Выигрыш по сложности: </strong>
                            {pattern.complex.complexityGain}
                          </div>
                        </div>
                        <div>
                          <div className="sub-heading">Краевые случаи (Edge Cases)</div>
                          <ul className="bullet-list">
                            {pattern.complex.edgeCases.map((e, i) => (
                              <li key={i}>
                                <AlertTriangle size={12} color="var(--warning)" style={{ marginRight: 5, verticalAlign: 'middle' }} />
                                {e}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </section>
                    )}
                  </div>

                  <section className="card">
                    <h2 className="card-title">🎬 Пошаговая визуализация паттерна</h2>
                    <PatternVisualizer steps={pattern.visualSteps} />
                  </section>

                  <section className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                      <h2 className="card-title">💻 Универсальный шаблон на C#</h2>
                      <button className="btn btn-sm btn-primary" onClick={() => setSubTab('practice')}>
                        Закрепить на задачах ({pattern.problems.length}) <ArrowRight size={14} />
                      </button>
                    </div>
                    <CodeBlock code={pattern.complex.csharpTemplate} title={`C# Шаблон — ${pattern.title}`} />
                  </section>
                </>
              ) : (
                <ProblemSolver
                  problems={pattern.problems}
                  solvedIds={solvedProblemIds}
                  onMarkSolved={onMarkSolved}
                  codeDrafts={codeDrafts}
                  onSaveDraft={onSaveDraft}
                  dotnetInfo={dotnetInfo}
                />
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};

