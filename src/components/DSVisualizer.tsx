import React, { useState } from 'react';
import { Plus, Trash2, Search, Play, RotateCcw, ArrowRight } from 'lucide-react';
import { DSVisualizerKind } from '../types';

interface DSVisualizerProps {
  kind: DSVisualizerKind;
}

export const DSVisualizer: React.FC<DSVisualizerProps> = ({ kind }) => {
  switch (kind) {
    case 'array': return <ArrayViz />;
    case 'string': return <StringViz />;
    case 'linked-list': return <LinkedListViz />;
    case 'stack': return <StackViz />;
    case 'queue': return <QueueViz />;
    case 'hash-table': return <HashTableViz />;
    case 'bst': return <BstViz />;
    case 'heap': return <HeapViz />;
    case 'graph': return <GraphViz />;
    case 'trie': return <TrieViz />;
    case 'dsu': return <DsuViz />;
    case 'segment-tree': return <SegmentTreeViz />;
  }
};

const ArrayViz: React.FC = () => {
  const [arr, setArr] = useState<number[]>([10, 25, 42, 68, 91]);
  const [input, setInput] = useState('55');
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [log, setLog] = useState('Кликните по любой ячейке для доступа O(1) или вставьте новый элемент.');

  const addEnd = () => {
    const num = parseInt(input, 10);
    if (isNaN(num) || arr.length >= 10) return;
    setArr([...arr, num]);
    setActiveIdx(arr.length);
    setLog(`List.Add(${num}): добавлено в конец за амортизированное O(1)!`);
  };

  const insertAtStart = () => {
    const num = parseInt(input, 10);
    if (isNaN(num) || arr.length >= 10) return;
    setArr([num, ...arr]);
    setActiveIdx(0);
    setLog(`List.Insert(0, ${num}): пришлось сдвинуть все ${arr.length} элементов вправо → O(n)!`);
  };

  return (
    <div className="viz-box">
      <div className="viz-controls">
        <input className="viz-input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Число" />
        <button className="btn btn-sm btn-primary" onClick={addEnd}><Plus size={14} /> В конец O(1)</button>
        <button className="btn btn-sm" onClick={insertAtStart}><Plus size={14} /> В начало O(n)</button>
        <button className="btn btn-sm" onClick={() => { setArr([10, 25, 42, 68, 91]); setActiveIdx(null); setLog('Сброшено.'); }}>
          <RotateCcw size={13} />
        </button>
      </div>
      <div className="viz-stage">
        <div className="cell-row">
          {arr.map((v, i) => (
            <div key={i} className="cell-wrap">
              <div
                className={`cell ${activeIdx === i ? 'highlighted' : ''}`}
                style={{ cursor: 'pointer' }}
                onClick={() => { setActiveIdx(i); setLog(`arr[${i}] = ${v} — прямой расчёт адреса памяти за O(1)!`); }}
              >
                {v}
              </div>
              <span className="cell-idx">[{i}]</span>
            </div>
          ))}
        </div>
      </div>
      <div className="viz-log">{log}</div>
    </div>
  );
};

const StringViz: React.FC = () => {
  const [n, setN] = useState(5);
  const copiesBad = (n * (n + 1)) / 2;
  return (
    <div className="viz-box">
      <div className="viz-controls">
        <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Длина собираемой строки: <strong>{n}</strong></span>
        <input type="range" min={2} max={12} value={n} onChange={(e) => setN(Number(e.target.value))} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div style={{ background: 'var(--danger-bg)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 9, padding: 12 }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--danger)', marginBottom: 6 }}>string s += ch (O(n²))</div>
          <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
            Аллокаций новых строк: <strong>{n}</strong><br />
            Скопировано символов: <strong>{copiesBad}</strong> (1+2+...+{n})
          </div>
        </div>
        <div style={{ background: 'var(--success-bg)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: 9, padding: 12 }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--success)', marginBottom: 6 }}>StringBuilder.Append (O(n))</div>
          <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
            Буфер char[] пишется на месте<br />
            Записано символов: <strong>{n}</strong> (в {(copiesBad / n).toFixed(1)}× меньше работы!)
          </div>
        </div>
      </div>
    </div>
  );
};

const LinkedListViz: React.FC = () => {
  const [nodes, setNodes] = useState<number[]>([10, 20, 30, 40]);
  const [log, setLog] = useState('Каждый узел хранит val и ссылку next на следующий объект.');

  return (
    <div className="viz-box">
      <div className="viz-controls">
        <button className="btn btn-sm btn-primary" onClick={() => {
          if (nodes.length >= 8) return;
          const v = Math.floor(Math.random() * 90) + 10;
          setNodes([v, ...nodes]);
          setLog(`Вставка в head (${v}): просто создали узел и указали next = oldHead → O(1)!`);
        }}><Plus size={14} /> Вставить в Head O(1)</button>
        <button className="btn btn-sm" onClick={() => {
          setNodes([...nodes].reverse());
          setLog('Разворот списка in-place: перенаправили ссылки next назад за O(n) и O(1) памяти!');
        }}>Развернуть (Reverse)</button>
        <button className="btn btn-sm" onClick={() => {
          if (nodes.length <= 1) return;
          setNodes(nodes.slice(1));
          setLog('Удалили head = head.next → O(1)!');
        }}><Trash2 size={13} /> Удалить Head</button>
      </div>
      <div className="viz-stage">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
          <span className="ptr-tag" style={{ background: '#38bdf8' }}>head</span>
          {nodes.map((v, i) => (
            <React.Fragment key={i}>
              <div className="cell" style={{ borderColor: '#818cf8' }}>{v}</div>
              <ArrowRight size={16} color="var(--text-muted)" />
            </React.Fragment>
          ))}
          <span className="badge badge-csharp">null</span>
        </div>
      </div>
      <div className="viz-log">{log}</div>
    </div>
  );
};

const StackViz: React.FC = () => {
  const [stack, setStack] = useState<number[]>([10, 20, 30]);
  const [val, setVal] = useState('40');
  const [log, setLog] = useState('LIFO: элементы кладутся и снимаются только с вершины (Top).');

  return (
    <div className="viz-box">
      <div className="viz-controls">
        <input className="viz-input" value={val} onChange={(e) => setVal(e.target.value)} />
        <button className="btn btn-sm btn-primary" onClick={() => {
          const n = parseInt(val, 10);
          if (isNaN(n) || stack.length >= 7) return;
          setStack([...stack, n]);
          setVal(String(n + 10));
          setLog(`Push(${n}) → O(1). Новая вершина: ${n}`);
        }}><Plus size={14} /> Push</button>
        <button className="btn btn-sm" onClick={() => {
          if (stack.length === 0) return;
          const popped = stack[stack.length - 1];
          setStack(stack.slice(0, -1));
          setLog(`Pop() вернул ${popped} → O(1)`);
        }}><Trash2 size={13} /> Pop</button>
      </div>
      <div className="viz-stage">
        <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 6, minWidth: 140 }}>
          {stack.length === 0 && <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>Стек пуст</span>}
          {stack.map((item, i) => (
            <div key={i} className={`cell ${i === stack.length - 1 ? 'highlighted' : ''}`} style={{ width: 140 }}>
              {item} {i === stack.length - 1 && <span style={{ fontSize: 10, marginLeft: 8, color: 'var(--accent)' }}>← TOP</span>}
            </div>
          ))}
        </div>
      </div>
      <div className="viz-log">{log}</div>
    </div>
  );
};

const QueueViz: React.FC = () => {
  const [q, setQ] = useState<string[]>(['A', 'B', 'C']);
  const [nextChar, setNextChar] = useState(68);
  const [log, setLog] = useState('FIFO: новые приходят в Tail, выходят из Head за O(1).');

  return (
    <div className="viz-box">
      <div className="viz-controls">
        <button className="btn btn-sm btn-primary" onClick={() => {
          if (q.length >= 8) return;
          const ch = String.fromCharCode(nextChar);
          setQ([...q, ch]);
          setNextChar(nextChar >= 90 ? 65 : nextChar + 1);
          setLog(`Enqueue("${ch}") — добавлено в хвост очереди за O(1)`);
        }}><Plus size={14} /> Enqueue</button>
        <button className="btn btn-sm" onClick={() => {
          if (q.length === 0) return;
          setLog(`Dequeue() — извлечён самый первый элемент "${q[0]}" за O(1)`);
          setQ(q.slice(1));
        }}><Trash2 size={13} /> Dequeue</button>
      </div>
      <div className="viz-stage">
        <div className="cell-row">
          {q.length === 0 && <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>Очередь пуста</span>}
          {q.map((item, i) => (
            <div key={i} className="cell-wrap">
              <div style={{ minHeight: 18 }}>
                {i === 0 && <span className="ptr-tag" style={{ background: '#22c55e' }}>HEAD</span>}
                {i === q.length - 1 && i !== 0 && <span className="ptr-tag" style={{ background: '#f59e0b' }}>TAIL</span>}
              </div>
              <div className={`cell ${i === 0 ? 'highlighted' : ''}`}>{item}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="viz-log">{log}</div>
    </div>
  );
};

const HashTableViz: React.FC = () => {
  const [buckets, setBuckets] = useState<Array<Array<{ k: string; v: number }>>>([
    [{ k: 'cat', v: 3 }],
    [],
    [{ k: 'dog', v: 7 }],
    [{ k: 'ant', v: 1 }],
    [],
  ]);
  const [keyInput, setKeyInput] = useState('bee');
  const [log, setLog] = useState('Хэш-функция: (сумма кодов букв) % 5 вычисляет номер корзины за O(1).');

  const hashFn = (s: string) => {
    let sum = 0;
    for (let i = 0; i < s.length; i++) sum += s.charCodeAt(i);
    return sum % 5;
  };

  const insertKey = () => {
    const k = keyInput.trim();
    if (!k) return;
    const b = hashFn(k);
    const next = buckets.map((arr) => [...arr]);
    const existing = next[b].find((x) => x.k === k);
    if (existing) {
      existing.v += 1;
      setLog(`Ключ "${k}" → корзина #${b}: обновили значение до ${existing.v}.`);
    } else {
      const collision = next[b].length > 0;
      next[b].push({ k, v: Math.floor(Math.random() * 9) + 1 });
      setLog(`hash("${k}") % 5 = ${b}. ${collision ? '⚡ Коллизия! Добавлено в цепочку корзины #' + b : 'Свободная корзина #' + b + ' → O(1)!'}`);
    }
    setBuckets(next);
    setKeyInput('');
  };

  return (
    <div className="viz-box">
      <div className="viz-controls">
        <input className="viz-input" style={{ width: 120 }} value={keyInput} onChange={(e) => setKeyInput(e.target.value)} placeholder="Ключ (слово)" />
        <button className="btn btn-sm btn-primary" onClick={insertKey}><Plus size={14} /> Добавить ключ</button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {buckets.map((chain, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="badge badge-csharp" style={{ width: 82, justifyContent: 'center' }}>Bucket [{i}]</span>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {chain.length === 0 ? (
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>пусто</span>
              ) : (
                chain.map((e, j) => (
                  <span key={j} className="badge badge-basic" style={{ padding: '4px 9px', fontSize: 12 }}>
                    "{e.k}": {e.v}
                  </span>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="viz-log">{log}</div>
    </div>
  );
};

const BstViz: React.FC = () => {
  const [target, setTarget] = useState(60);
  const [path, setPath] = useState<number[]>([50, 70, 60]);
  const [log, setLog] = useState('Поиск 60: 50 → (60 > 50, вправо) → 70 → (60 < 70, влево) → 60 найден за 3 шага!');

  const nodes = [
    { val: 50, x: 180, y: 28, left: 30, right: 70 },
    { val: 30, x: 95, y: 88, left: 20, right: 40 },
    { val: 70, x: 265, y: 88, left: 60, right: 85 },
    { val: 20, x: 52, y: 148 },
    { val: 40, x: 138, y: 148 },
    { val: 60, x: 222, y: 148 },
    { val: 85, x: 308, y: 148 },
  ];

  const search = (val: number) => {
    setTarget(val);
    const p: number[] = [];
    let cur: number | undefined = 50;
    while (cur !== undefined) {
      p.push(cur);
      const node = nodes.find((n) => n.val === cur)!;
      if (val === cur) break;
      cur = val < cur ? node.left : node.right;
    }
    setPath(p);
    setLog(
      p[p.length - 1] === val
        ? `Путь поиска ${val}: ${p.join(' → ')} ✓ (за ${p.length} шага O(log n)!)`
        : `Путь поиска ${val}: ${p.join(' → ')} → null (не найдено)`
    );
  };

  return (
    <div className="viz-box">
      <div className="viz-controls">
        {[20, 40, 60, 85, 55].map((v) => (
          <button key={v} className={`btn btn-sm ${target === v ? 'btn-primary' : ''}`} onClick={() => search(v)}>
            <Search size={12} /> Найти {v}
          </button>
        ))}
      </div>
      <div className="viz-stage">
        <svg width="360" height="175" viewBox="0 0 360 175">
          {nodes.map((n) => (
            <React.Fragment key={n.val}>
              {n.left && (() => {
                const c = nodes.find((x) => x.val === n.left)!;
                return <line x1={n.x} y1={n.y} x2={c.x} y2={c.y} stroke="#475569" strokeWidth="2" />;
              })()}
              {n.right && (() => {
                const c = nodes.find((x) => x.val === n.right)!;
                return <line x1={n.x} y1={n.y} x2={c.x} y2={c.y} stroke="#475569" strokeWidth="2" />;
              })()}
            </React.Fragment>
          ))}
          {nodes.map((n) => {
            const onPath = path.includes(n.val);
            const found = n.val === target && onPath;
            return (
              <g key={n.val}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="19"
                  fill={found ? '#22c55e' : onPath ? '#0284c7' : '#1c2740'}
                  stroke={onPath ? '#38bdf8' : '#475569'}
                  strokeWidth="2"
                />
                <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">
                  {n.val}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="viz-log">{log}</div>
    </div>
  );
};

const HeapViz: React.FC = () => {
  const [heap, setHeap] = useState<number[]>([2, 5, 4, 12, 9, 8]);
  const [val, setVal] = useState('1');
  const [log, setLog] = useState('Min-Heap: корень heap[0] ВСЕГДА минимален. Хранится в плоском массиве!');

  const enqueue = () => {
    const n = parseInt(val, 10);
    if (isNaN(n) || heap.length >= 10) return;
    const h = [...heap, n];
    let i = h.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (h[p] <= h[i]) break;
      [h[p], h[i]] = [h[i], h[p]];
      i = p;
    }
    setHeap(h);
    setLog(`Enqueue(${n}): добавили в конец и «просеяли вверх» (SiftUp) за O(log n)! Новый min = ${h[0]}`);
  };

  const dequeueMin = () => {
    if (heap.length === 0) return;
    const min = heap[0];
    const h = [...heap];
    const last = h.pop()!;
    if (h.length > 0) {
      h[0] = last;
      let i = 0;
      while (true) {
        let sm = i;
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < h.length && h[l] < h[sm]) sm = l;
        if (r < h.length && h[r] < h[sm]) sm = r;
        if (sm === i) break;
        [h[i], h[sm]] = [h[sm], h[i]];
        i = sm;
      }
    }
    setHeap(h);
    setLog(`Dequeue() извлёк минимум ${min} и восстановил пирамиду (SiftDown) за O(log n)!`);
  };

  return (
    <div className="viz-box">
      <div className="viz-controls">
        <input className="viz-input" value={val} onChange={(e) => setVal(e.target.value)} />
        <button className="btn btn-sm btn-primary" onClick={enqueue}><Plus size={14} /> Enqueue</button>
        <button className="btn btn-sm" onClick={dequeueMin}><Trash2 size={13} /> Dequeue Min</button>
      </div>
      <div className="viz-stage">
        <div className="cell-row">
          {heap.map((v, i) => (
            <div key={i} className="cell-wrap">
              <div style={{ minHeight: 18 }}>
                {i === 0 && <span className="ptr-tag" style={{ background: '#22c55e' }}>MIN</span>}
              </div>
              <div className={`cell ${i === 0 ? 'highlighted' : ''}`}>{v}</div>
              <span className="cell-idx">[{i}]</span>
            </div>
          ))}
        </div>
      </div>
      <div className="viz-log">{log}</div>
    </div>
  );
};

const GraphViz: React.FC = () => {
  const [visited, setVisited] = useState<number[]>([0]);
  const [mode, setMode] = useState<'BFS' | 'DFS'>('BFS');
  const orderBfs = [0, 1, 2, 3, 4];
  const orderDfs = [0, 1, 3, 4, 2];

  const runOrder = (m: 'BFS' | 'DFS') => {
    setMode(m);
    const seq = m === 'BFS' ? orderBfs : orderDfs;
    setVisited([]);
    seq.forEach((node, idx) => {
      setTimeout(() => {
        setVisited((prev) => [...prev, node]);
      }, idx * 400);
    });
  };

  const pos = [
    { id: 0, x: 70, y: 80 },
    { id: 1, x: 165, y: 35 },
    { id: 2, x: 165, y: 125 },
    { id: 3, x: 265, y: 35 },
    { id: 4, x: 265, y: 125 },
  ];
  const edges: [number, number][] = [[0, 1], [0, 2], [1, 3], [3, 4], [2, 4]];

  return (
    <div className="viz-box">
      <div className="viz-controls">
        <button className="btn btn-sm btn-primary" onClick={() => runOrder('BFS')}><Play size={13} /> Запустить BFS (Волна)</button>
        <button className="btn btn-sm" onClick={() => runOrder('DFS')}><Play size={13} /> Запустить DFS (Вглубь)</button>
      </div>
      <div className="viz-stage">
        <svg width="340" height="160" viewBox="0 0 340 160">
          {edges.map(([a, b], i) => (
            <line key={i} x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y} stroke="#475569" strokeWidth="2.5" />
          ))}
          {pos.map((n) => {
            const stepIdx = visited.indexOf(n.id);
            const active = stepIdx !== -1;
            return (
              <g key={n.id}>
                <circle cx={n.x} cy={n.y} r="20" fill={active ? '#0284c7' : '#1c2740'} stroke={active ? '#38bdf8' : '#475569'} strokeWidth="2.5" />
                <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">{n.id}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="viz-log">Порядок обхода ({mode}): {visited.join(' → ') || '...'}</div>
    </div>
  );
};

const TrieViz: React.FC = () => {
  const words = ['app', 'apple', 'algo', 'api', 'car'];
  const [prefix, setPrefix] = useState('ap');
  const matches = words.filter((w) => w.startsWith(prefix.toLowerCase()));

  return (
    <div className="viz-box">
      <div className="viz-controls">
        <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Префикс StartsWith:</span>
        <input className="viz-input" style={{ width: 120 }} value={prefix} onChange={(e) => setPrefix(e.target.value)} placeholder="ap..." />
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {words.map((w) => {
          const ok = matches.includes(w);
          return (
            <div key={w} className={`cell ${ok ? 'highlighted' : ''}`} style={{ minWidth: 74, height: 38, fontSize: 13 }}>
              <span style={{ color: ok ? 'var(--accent)' : 'inherit' }}>{w.slice(0, ok ? prefix.length : 0)}</span>
              <span>{w.slice(ok ? prefix.length : 0)}</span>
            </div>
          );
        })}
      </div>
      <div className="viz-log">
        Пройдено шагов по Trie: {prefix.length} (O(P)) — найдено слов: {matches.length} ({matches.join(', ') || 'нет'})
      </div>
    </div>
  );
};

const DsuViz: React.FC = () => {
  const [parent, setParent] = useState<number[]>([0, 1, 2, 3, 4]);
  const [log, setLog] = useState('Изначально 5 отдельных элементов (5 компонент связности).');

  const find = (p: number[], x: number): number => (p[x] === x ? x : find(p, p[x]));

  const union = (a: number, b: number) => {
    const p = [...parent];
    const ra = find(p, a), rb = find(p, b);
    if (ra === rb) {
      setLog(`Union(${a}, ${b}): уже в одной группе (корень ${ra}) — обнаружен цикл!`);
      return;
    }
    p[rb] = ra;
    setParent(p);
    setLog(`Union(${a}, ${b}): объединили! Староста группы ${rb} теперь подчиняется ${ra}.`);
  };

  const colors = ['#38bdf8', '#22c55e', '#f59e0b', '#f472b6', '#a78bfa'];

  return (
    <div className="viz-box">
      <div className="viz-controls">
        <button className="btn btn-sm btn-primary" onClick={() => union(0, 1)}>Union(0, 1)</button>
        <button className="btn btn-sm btn-primary" onClick={() => union(2, 3)}>Union(2, 3)</button>
        <button className="btn btn-sm btn-primary" onClick={() => union(1, 3)}>Union(1, 3)</button>
        <button className="btn btn-sm" onClick={() => { setParent([0, 1, 2, 3, 4]); setLog('Сброшено: 5 групп.'); }}>
          <RotateCcw size={13} />
        </button>
      </div>
      <div className="cell-row">
        {parent.map((par, i) => {
          const root = find(parent, i);
          return (
            <div key={i} className="cell-wrap">
              <div className="cell" style={{ borderColor: colors[root], background: `${colors[root]}22` }}>{i}</div>
              <span className="cell-idx">root={root}</span>
            </div>
          );
        })}
      </div>
      <div className="viz-log">{log}</div>
    </div>
  );
};

const SegmentTreeViz: React.FC = () => {
  const [nums, setNums] = useState<number[]>([2, 5, 1, 4]);
  const [range, setRange] = useState<[number, number]>([1, 3]);
  const sum01 = nums[0] + nums[1];
  const sum23 = nums[2] + nums[3];
  const total = sum01 + sum23;
  const querySum = nums.slice(range[0], range[1] + 1).reduce((a, b) => a + b, 0);

  return (
    <div className="viz-box">
      <div className="viz-controls">
        <button className="btn btn-sm btn-primary" onClick={() => {
          const next = [...nums];
          next[2] = next[2] + 3;
          setNums(next);
        }}>Update(idx=2, +3) за O(log n)</button>
        <button className={`btn btn-sm ${range[0] === 0 && range[1] === 3 ? 'btn-primary' : ''}`} onClick={() => setRange([0, 3])}>Query [0..3]</button>
        <button className={`btn btn-sm ${range[0] === 1 && range[1] === 3 ? 'btn-primary' : ''}`} onClick={() => setRange([1, 3])}>Query [1..3]</button>
      </div>
      <div className="viz-stage">
        <div className="cell" style={{ borderColor: '#818cf8' }}>[0..3] = {total}</div>
        <div style={{ display: 'flex', gap: 28 }}>
          <div className="cell" style={{ borderColor: '#38bdf8' }}>[0..1] = {sum01}</div>
          <div className="cell" style={{ borderColor: '#38bdf8' }}>[2..3] = {sum23}</div>
        </div>
        <div className="cell-row">
          {nums.map((v, i) => (
            <div key={i} className="cell-wrap">
              <div className={`cell ${i >= range[0] && i <= range[1] ? 'in-window' : ''}`}>{v}</div>
              <span className="cell-idx">[{i}]</span>
            </div>
          ))}
        </div>
      </div>
      <div className="viz-log">Сумма на отрезке [{range[0]}..{range[1]}] = <strong>{querySum}</strong> (собирается из готовых узлов дерева за O(log n))</div>
    </div>
  );
};

