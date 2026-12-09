'use client';

import { useRef } from 'react';

// Vertical tab list with arrow-key support. items: [[label, sublabel]]
export default function Tabs({ items, active, onChange, label, panelId }) {
  const refs = useRef([]);
  const go = (i, focus) => {
    onChange(i);
    if (focus) refs.current[i]?.focus();
  };
  return (
    <div className="tabs" role="tablist" aria-label={label}>
      {items.map(([name, sub], i) => (
        <button
          key={name}
          ref={el => { refs.current[i] = el; }}
          type="button"
          role="tab"
          aria-selected={active === i}
          aria-controls={panelId}
          tabIndex={active === i ? 0 : -1}
          onClick={() => go(i)}
          onKeyDown={e => {
            const n = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
            if (n) { e.preventDefault(); go((i + n + items.length) % items.length, true); }
          }}
        >
          {name} <span>{sub}</span>
        </button>
      ))}
    </div>
  );
}
