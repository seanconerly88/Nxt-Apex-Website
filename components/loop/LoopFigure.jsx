'use client';

import { useEffect, useRef, useState } from 'react';
import { startLoop } from '@/lib/loopEngine';

const NODES = ['Attract', 'Convert', 'Retain'];

// stages: [[title, detail] x3]; leaks: three labels for the gaps between stages
export default function LoopFigure({ stages, leaks, center, refer, cardSelector, ariaLabel }) {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const statRefs = [useRef(null), useRef(null), useRef(null)];
  const [mode, setMode] = useState('sys');
  const [sel, setSel] = useState(1);

  useEffect(() => {
    const engine = startLoop({
      canvas: canvasRef.current,
      nodes: NODES,
      leaks,
      center,
      refer,
      start: 1,
      onSelect: setSel,
      onStats: s => {
        [s.in, s.out, s.back].forEach((v, i) => {
          const el = statRefs[i].current;
          if (el && el.textContent !== String(v)) el.textContent = String(v);
        });
      },
    });
    engineRef.current = engine;
    return () => engine.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!cardSelector) return;
    document.querySelectorAll(cardSelector).forEach((c, k) => c.classList.toggle('hot', k === sel));
  }, [sel, cardSelector]);

  const pickMode = m => { setMode(m); engineRef.current?.setMode(m); };

  return (
    <div>
      <div className="switch" role="group" aria-label="Show the loop">
        <button type="button" data-m="leak" aria-pressed={mode === 'leak'} onClick={() => pickMode('leak')}>Without systems</button>
        <button type="button" data-m="sys" aria-pressed={mode === 'sys'} onClick={() => pickMode('sys')}>With systems</button>
      </div>
      <span className="hint">Click a stage on the loop</span>
      <div className="fig"><canvas ref={canvasRef} aria-label={ariaLabel} /></div>
      <div className="panel" aria-live="polite">
        <span className="k">{NODES[sel]}</span>
        <b>{stages[sel][0]}</b>
        <span>{stages[sel][1]}</span>
      </div>
      <div className="stats">
        <div className="stat"><b ref={statRefs[0]}>0</b><span>Came in</span></div>
        <div className="stat out"><b ref={statRefs[1]}>0</b><span>Fell out</span></div>
        <div className="stat back"><b ref={statRefs[2]}>0</b><span>Came back around</span></div>
      </div>
    </div>
  );
}
