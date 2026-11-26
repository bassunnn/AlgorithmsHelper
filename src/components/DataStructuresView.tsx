import React, { useState, useEffect } from 'react';
import {
  Search,
  Sparkles,
  Cpu,
  Columns2,
  CheckCircle2,
  Circle,
  AlertTriangle,
  Lightbulb,
  HelpCircle,
} from 'lucide-react';
import { DATA_STRUCTURES } from '../data/dataStructures';
import { DifficultyLevel, ExplanationMode } from '../types';
import { DSVisualizer } from './DSVisualizer';
import { CodeBlock } from './CodeBlock';

interface DataStructuresViewProps {
  selectedId: string;
  onSelectId: (id: string) => void;
  studiedIds: Set<string>;
  onToggleStudied: (id: string) => void;
}

export const DataStructuresView: React.FC<DataStructuresViewProps> = ({
  selectedId,
  onSelectId,
  studiedIds,
  onToggleStudied,
}) => {
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<'Все' | DifficultyLevel>('Все');
  const [mode, setMode] = useState<ExplanationMode>('compare');
  const [quizChoice, setQuizChoice] = useState<number | null>(null);

  useEffect(() => {
    setQuizChoice(null);
  }, [selectedId]);

  const filtered = DATA_STRUCTURES.filter((ds) => {
    const matchesLevel = levelFilter === 'Все' || ds.level === levelFilter;
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q ||
      ds.title.toLowerCase().includes(q) ||
      ds.csharpType.toLowerCase().includes(q) ||
      ds.tags.some((t) => t.toLowerCase().includes(q));
    return matchesLevel && matchesQ;
  });

  const topic = DATA_STRUCTURES.find((d) => d.id === selectedId) ?? DATA_STRUCTURES[0];
  const isStudied = studiedIds.has(topic.id);
  const progressPct = Math.round((studiedIds.size / DATA_STRUCTURES.length) * 100);

  const levelBadgeClass = (lvl: DifficultyLevel) =>
    lvl === 'Базовый' ? 'badge-basic' : lvl === 'Средний' ? 'badge-mid' : 'badge-adv';

  return (
    <div className="workspace">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="search-box">
            <Search size={15} />
            <input
              className="search-input"
              placeholder="Поиск структуры или типа C#..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="filter-pills">
            {(['Все', 'Базовый', 'Средний', 'Продвинутый'] as const).map((lvl) => (
              <button
                key={lvl}
                className={`filter-pill ${levelFilter === lvl ? 'active' : ''}`}
                onClick={() => setLevelFilter(lvl)}
              >
                {lvl}
              </button>
            ))}
          </div>

          <div className="progress-bar-wrap">
            <div className="progress-label">
              <span>Изучено структур</span>
              <span>
                {studiedIds.size} / {DATA_STRUCTURES.length} ({progressPct}%)
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
        </div>

        <div className="sidebar-list">
          {filtered.map((ds) => {
            const done = studiedIds.has(ds.id);
            return (
              <button
                key={ds.id}
                className={`nav-item ${ds.id === topic.id ? 'active' : ''}`}
                onClick={() => onSelectId(ds.id)}
              >
                <div className={`nav-num ${done ? 'done' : ''}`}>
                  {done ? <CheckCircle2 size={14} /> : ds.order}
                </div>
                <div className="nav-body">
                  <div className="nav-title">{ds.title}</div>
                  <div className="nav-meta">
                    <span className={`badge ${levelBadgeClass(ds.level)}`}>{ds.level}</span>
                    <span style={{ fontFamily: 'Consolas, monospace', fontSize: 10.5 }}>{ds.csharpType.split('/')[0].trim()}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      <main className="content-pane">
        <div className="content-container">
          <section className="topic-hero">
            <div className="topic-hero-top">
              <div>
                <div className="topic-badges" style={{ marginBottom: 8 }}>
                  <span className={`badge ${levelBadgeClass(topic.level)}`}>{topic.level} уровень</span>
                  <span className="badge badge-csharp">{topic.csharpType}</span>
                  {topic.tags.map((t) => (
                    <span key={t} className="badge" style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}>
                      {t}
                    </span>
                  ))}
                </div>
                <h1 className="topic-title">{topic.order}. {topic.title}</h1>
                <p className="topic-subtitle">{topic.subtitle}</p>
              </div>

              <button
                className={`btn ${isStudied ? 'btn-success' : ''}`}
                onClick={() => onToggleStudied(topic.id)}
              >
                {isStudied ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                {isStudied ? 'Изучено' : 'Отметить изученным'}
              </button>
            </div>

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
                  <Cpu size={14} /> Сложное (Память + C#)
                </button>
                <button
                  className={`seg-btn ${mode === 'compare' ? 'active-compare' : ''}`}
                  onClick={() => setMode('compare')}
                >
                  <Columns2 size={14} /> Оба рядом
                </button>
              </div>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                Переключайте глубину объяснения в любой момент
              </span>
            </div>
          </section>

          <div className={mode === 'compare' ? 'compare-grid' : ''}>
            {(mode === 'simple' || mode === 'compare') && (
              <section className="card card-simple">
                <div className="card-header">
                  <h2 className="card-title" style={{ color: 'var(--simple-accent)' }}>
                    <Sparkles size={18} /> Простое объяснение (Аллегория)
                  </h2>
                </div>

                <div className="analogy-banner">
                  <strong>🎭 {topic.simple.analogyTitle}</strong>
                  {topic.simple.analogy}
                </div>

                <div>
                  <div className="sub-heading">Примеры из жизни и практики</div>
                  <ul className="bullet-list">
                    {topic.simple.realLifeExamples.map((ex, i) => (
                      <li key={i}>{ex}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="sub-heading">Когда выбирать эту структуру?</div>
                  <p className="prose" style={{ color: 'var(--text-secondary)' }}>{topic.simple.whenToUse}</p>
                </div>

                <div className="takeaway-box">
                  <Lightbulb size={18} color="var(--simple-accent)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong>Главная мысль: </strong>
                    {topic.simple.keyTakeaway}
                  </div>
                </div>
              </section>
            )}

            {(mode === 'complex' || mode === 'compare') && (
              <section className="card card-complex">
                <div className="card-header">
                  <h2 className="card-title" style={{ color: 'var(--complex-accent)' }}>
                    <Cpu size={18} /> Сложное объяснение (Техническое + C#)
                  </h2>
                </div>

                <div>
                  <div className="sub-heading">Устройство в памяти (.NET CLR)</div>
                  <p className="prose">{topic.complex.memoryModel}</p>
                </div>

                <div>
                  <div className="sub-heading">Внутренняя механика</div>
                  <p className="prose">{topic.complex.mechanics}</p>
                </div>

                <div>
                  <div className="sub-heading">Специфика C# и .NET</div>
                  <p className="prose" style={{ color: 'var(--text-secondary)' }}>{topic.complex.csharpDetails}</p>
                </div>

                <div>
                  <div className="sub-heading">Сложность операций (Big-O)</div>
                  <table className="complexity-table">
                    <thead>
                      <tr>
                        <th>Операция</th>
                        <th>В среднем</th>
                        <th>Худший</th>
                        <th>Детали</th>
                      </tr>
                    </thead>
                    <tbody>
                      {topic.complex.complexities.map((row, idx) => (
                        <tr key={idx}>
                          <td style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{row.operation}</td>
                          <td><span className="bigo">{row.average}</span></td>
                          <td><span className="bigo">{row.worst}</span></td>
                          <td>{row.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div>
                  <div className="sub-heading">Подводные камни на собеседовании</div>
                  <ul className="bullet-list">
                    {topic.complex.pitfalls.map((p, i) => (
                      <li key={i}>
                        <AlertTriangle size={12} color="var(--warning)" style={{ marginRight: 5, verticalAlign: 'middle' }} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}
          </div>

          <section className="card">
            <h2 className="card-title">🎮 Интерактивная визуализация: {topic.title}</h2>
            <DSVisualizer kind={topic.visualizer} />
          </section>

          <section className="card">
            <h2 className="card-title">💻 Реализация и идиомы на C#</h2>
            <CodeBlock code={topic.complex.codeExample} title={`C# — ${topic.csharpType}`} />
          </section>

          <section className="card">
            <h2 className="card-title">
              <HelpCircle size={18} color="var(--accent)" /> Быстрая проверка понимания
            </h2>
            <p className="prose" style={{ fontWeight: 600 }}>{topic.quiz.question}</p>
            <div className="quiz-options">
              {topic.quiz.options.map((opt, idx) => {
                const answered = quizChoice !== null;
                let cls = 'quiz-option';
                if (answered) {
                  if (idx === topic.quiz.correctIndex) cls += ' correct';
                  else if (idx === quizChoice) cls += ' wrong';
                }
                return (
                  <button
                    key={idx}
                    className={cls}
                    disabled={answered}
                    onClick={() => setQuizChoice(idx)}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {quizChoice !== null && (
              <div className="takeaway-box" style={{ borderColor: quizChoice === topic.quiz.correctIndex ? 'var(--success)' : 'var(--warning)' }}>
                <div>
                  <strong>{quizChoice === topic.quiz.correctIndex ? '✅ Верно! ' : '💡 Разбор: '}</strong>
                  {topic.quiz.explanation}
                </div>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

