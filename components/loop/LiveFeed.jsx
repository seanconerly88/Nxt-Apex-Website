'use client';

import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/lib/loopEngine';

const STAGE = { a: 'Attract', c: 'Convert', r: 'Retain' };
const AGO = ['now', '2m', '6m', '11m', '19m'];

// events: [stageKey, title, detail]
export default function LiveFeed({ title, events, label }) {
  const [rows, setRows] = useState(() => events.slice(0, 5).map((e, i) => ({ e, id: i, fresh: false })));
  const [running, setRunning] = useState(false);
  const next = useRef(5);

  useEffect(() => { setRunning(!prefersReducedMotion()); }, []);

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => {
      const id = next.current++;
      setRows(r => [{ e: events[id % events.length], id, fresh: true }, ...r].slice(0, 5));
    }, 2800);
    return () => clearInterval(timer);
  }, [running, events]);

  return (
    <div className="feed" aria-label={label}>
      <div className="fhead">
        <b>{title}</b>
        <button type="button" className={`live${running ? '' : ' paused'}`} aria-pressed={!running} onClick={() => setRunning(v => !v)}>
          <i />{running ? 'Running' : 'Paused'}
        </button>
      </div>
      <ul className="rows">
        {rows.map((r, k) => (
          <li key={r.id} className={`row${r.fresh ? ' in' : ''}`}>
            <span className={`tag t-${r.e[0]}`}>{STAGE[r.e[0]]}</span>
            <div><b>{r.e[1]}</b><span>{r.e[2]}</span></div>
            <time>{AGO[k]}</time>
          </li>
        ))}
      </ul>
      <div className="fnote">Example activity. Times and events are illustrative.</div>
    </div>
  );
}
