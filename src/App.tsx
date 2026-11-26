import React, { useState, useEffect } from 'react';
import { Layers, BrainCircuit, Sun, Moon, Cpu, CheckCircle2 } from 'lucide-react';
import { DataStructuresView } from './components/DataStructuresView';
import { PatternsView } from './components/PatternsView';
import { DATA_STRUCTURES } from './data/dataStructures';
import { ALGORITHM_PATTERNS } from './data/patterns';
import { DotnetInfo } from './types';

const STORAGE_KEYS = {
  studiedDS: 'algocraft_studied_ds_v1',
  solvedProblems: 'algocraft_solved_problems_v1',
  codeDrafts: 'algocraft_code_drafts_v1',
  theme: 'algocraft_theme_v1',
};

function loadSet(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw));
  } catch {
    return new Set();
  }
}

function loadDict(key: string): Record<string, string> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export const App: React.FC = () => {
  const [section, setSection] = useState<'ds' | 'patterns'>('ds');
  const [selectedDSId, setSelectedDSId] = useState<string>(DATA_STRUCTURES[0].id);
  const [selectedPatternId, setSelectedPatternId] = useState<string>(ALGORITHM_PATTERNS[0].id);

  const [studiedDS, setStudiedDS] = useState<Set<string>>(() => loadSet(STORAGE_KEYS.studiedDS));
  const [solvedProblems, setSolvedProblems] = useState<Set<string>>(() => loadSet(STORAGE_KEYS.solvedProblems));
  const [codeDrafts, setCodeDrafts] = useState<Record<string, string>>(() => loadDict(STORAGE_KEYS.codeDrafts));
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    localStorage.getItem(STORAGE_KEYS.theme) === 'light' ? 'light' : 'dark'
  );
  const [dotnetInfo, setDotnetInfo] = useState<DotnetInfo | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    if (window.algoCraft) {
      window.algoCraft.getDotnetInfo().then(setDotnetInfo).catch(() => {});
    }
  }, []);

  const toggleStudiedDS = (id: string) => {
    setStudiedDS((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      localStorage.setItem(STORAGE_KEYS.studiedDS, JSON.stringify([...next]));
      return next;
    });
  };

  const markProblemSolved = (problemId: string) => {
    setSolvedProblems((prev) => {
      if (prev.has(problemId)) return prev;
      const next = new Set(prev);
      next.add(problemId);
      localStorage.setItem(STORAGE_KEYS.solvedProblems, JSON.stringify([...next]));
      return next;
    });
  };

  const saveDraft = (problemId: string, code: string) => {
    setCodeDrafts((prev) => {
      const next = { ...prev, [problemId]: code };
      localStorage.setItem(STORAGE_KEYS.codeDrafts, JSON.stringify(next));
      return next;
    });
  };

  const handleJumpToDS = (dsId: string) => {
    setSelectedDSId(dsId);
    setSection('ds');
  };

  const totalProblems = ALGORITHM_PATTERNS.reduce((acc, p) => acc + p.problems.length, 0);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-logo">C#</div>
          <div>
            AlgoCraft C#
            <span className="brand-sub">Структуры данных • Паттерны • Тренажёр</span>
          </div>
        </div>

        <nav className="section-tabs">
          <button
            className={`section-tab ${section === 'ds' ? 'active' : ''}`}
            onClick={() => setSection('ds')}
          >
            <Layers size={16} />
            1. Структуры данных
            <span className="badge badge-csharp">
              {studiedDS.size}/{DATA_STRUCTURES.length}
            </span>
          </button>

          <button
            className={`section-tab ${section === 'patterns' ? 'active' : ''}`}
            onClick={() => setSection('patterns')}
          >
            <BrainCircuit size={16} />
            2. Паттерны и Задачи C#
            <span className="badge badge-basic">
              {solvedProblems.size}/{totalProblems}
            </span>
          </button>
        </nav>

        <div className="topbar-right">
          {dotnetInfo ? (
            <div className={`status-pill ${dotnetInfo.available ? 'ok' : 'warn'}`} title="Локальный компилятор C# для проверки решений">
              {dotnetInfo.available ? <CheckCircle2 size={14} /> : <Cpu size={14} />}
              {dotnetInfo.available ? `.NET ${dotnetInfo.version} готов` : '.NET SDK не найден'}
            </div>
          ) : (
            <div className="status-pill">
              <Cpu size={14} /> C# Trainer
            </div>
          )}

          <button
            className="icon-btn"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            title={theme === 'dark' ? 'Переключить на светлую тему' : 'Переключить на тёмную тему'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </header>

      {section === 'ds' ? (
        <DataStructuresView
          selectedId={selectedDSId}
          onSelectId={setSelectedDSId}
          studiedIds={studiedDS}
          onToggleStudied={toggleStudiedDS}
        />
      ) : (
        <PatternsView
          selectedPatternId={selectedPatternId}
          onSelectPatternId={setSelectedPatternId}
          solvedProblemIds={solvedProblems}
          onMarkSolved={markProblemSolved}
          codeDrafts={codeDrafts}
          onSaveDraft={saveDraft}
          onJumpToDS={handleJumpToDS}
          dotnetInfo={dotnetInfo}
        />
      )}
    </div>
  );
};

export default App;

