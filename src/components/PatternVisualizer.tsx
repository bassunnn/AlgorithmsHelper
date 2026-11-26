import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, RotateCcw } from 'lucide-react';
import { PatternVisualStep } from '../types';

interface PatternVisualizerProps {
  steps: PatternVisualStep[];
}

export const PatternVisualizer: React.FC<PatternVisualizerProps> = ({ steps }) => {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setIdx(0);
    setPlaying(false);
  }, [steps]);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setIdx((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
    return () => clearInterval(timer);
  }, [playing, steps.length]);

  const step = steps[idx] ?? steps[0];
  if (!step) return null;

  return (
    <div className="viz-box">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 700 }}>{step.title}</div>
          <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 2 }}>{step.description}</div>
        </div>
        <div className="viz-controls">
          <span className="badge badge-csharp">Шаг {idx + 1} / {steps.length}</span>
          <button className="btn btn-sm" onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0}>
            <ChevronLeft size={14} /> Назад
          </button>
          <button
            className="btn btn-sm btn-primary"
            onClick={() => {
              if (idx >= steps.length - 1) setIdx(0);
              setPlaying((p) => !p);
            }}
          >
            {playing ? <Pause size={14} /> : <Play size={14} />}
            {playing ? 'Пауза' : 'Авто'}
          </button>
          <button className="btn btn-sm" onClick={() => setIdx((i) => Math.min(steps.length - 1, i + 1))} disabled={idx >= steps.length - 1}>
            Далее <ChevronRight size={14} />
          </button>
          <button className="btn btn-sm" onClick={() => { setIdx(0); setPlaying(false); }}>
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      <div className="viz-stage">
        {step.array && (
          <div className="cell-row">
            {step.array.map((val, i) => {
              const hl = step.highlights?.find((h) => h.index === i);
              const inWin = step.window && i >= step.window.start && i <= step.window.end;
              const ptrs = step.pointers?.filter((p) => p.index === i) ?? [];

              return (
                <div key={i} className="cell-wrap">
                  <div style={{ minHeight: 20, display: 'flex', gap: 3 }}>
                    {ptrs.map((p, pi) => (
                      <span key={pi} className="ptr-tag" style={{ background: p.color }}>
                        {p.label}
                      </span>
                    ))}
                  </div>
                  <div
                    className={`cell ${inWin ? 'in-window' : ''}`}
                    style={
                      hl
                        ? { borderColor: hl.color, background: `${hl.color}25`, transform: 'translateY(-3px)' }
                        : undefined
                    }
                  >
                    {val}
                  </div>
                  <span className="cell-idx">[{i}]</span>
                </div>
              );
            })}
          </div>
        )}

        {step.secondaryArray && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>prefix[] (длина n + 1):</span>
            <div className="cell-row">
              {step.secondaryArray.map((val, i) => (
                <div key={i} className="cell-wrap">
                  <div className="cell" style={{ height: 38, minWidth: 42, fontSize: 13, borderColor: '#818cf8' }}>
                    {val}
                  </div>
                  <span className="cell-idx">p[{i}]</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {(step.stack || step.hashMap) && (
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
            {step.stack && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>Буфер / Стек:</span>
                {step.stack.map((item, si) => (
                  <span key={si} className="badge badge-csharp" style={{ padding: '4px 10px', fontSize: 12 }}>
                    {item}
                  </span>
                ))}
              </div>
            )}
            {step.hashMap && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>Dictionary:</span>
                {step.hashMap.map((entry, hi) => (
                  <span key={hi} className="badge badge-basic" style={{ padding: '4px 10px', fontSize: 12 }}>
                    {entry.key} → {entry.value}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {step.extraNote && <div className="viz-log">💡 {step.extraNote}</div>}
    </div>
  );
};

