'use client';

import { useState } from 'react';
import { useBooking } from '@/contexts/BookingContext';

const NAMES = ['Attract', 'Convert', 'Retain'];
const KEYS = ['attract', 'convert', 'retain'];
const QUESTIONS = [
  ['When someone asks Google or ChatGPT for a business like yours, what happens?', ['We show up near the top', 'Sometimes. Hard to say.', "We don't show up"]],
  ['A new lead fills out your form at 8pm. When do they hear from you?', ['Within 5 minutes', 'The next morning', 'Whenever someone gets to it']],
  ['A customer bought six months ago. What have they heard from you since?', ['Scheduled check-ins and offers', 'An occasional email', 'Nothing']],
];
const WHY = [
  "People who need you aren't finding you, or aren't picking you. We start with AI search, after-hours chat and reviews.",
  'Interest is showing up and going cold before anyone books it. We start with speed to lead and an AI receptionist.',
  "Customers buy once and drift. That's the cheapest growth you're leaving out. We start with follow-ups and rebooking.",
];

export default function LeakFinder() {
  const { openModal } = useBooking();
  const [ans, setAns] = useState([null, null, null]);

  const max = Math.max(...ans.map(x => x ?? -1));
  const worst = max > 0 ? [1, 0, 2].find(i => ans[i] === max) : -1;
  const done = ans.every(x => x !== null);

  let verdict = 'Answer the three questions';
  let text = 'Your biggest leak shows up here as you go.';
  if (worst >= 0) { verdict = `Biggest leak: ${NAMES[worst]}`; text = WHY[worst]; }
  else if (done) { verdict = 'No obvious leak'; text = 'Your loop looks healthy. On a call we can check the numbers behind it.'; }

  return (
    <div className="quiz">
      <form className="qs" onSubmit={e => e.preventDefault()}>
        {QUESTIONS.map(([q, opts], i) => (
          <fieldset className="q" key={q}>
            <legend><span className="st">{NAMES[i]}</span>{q}</legend>
            <div className="opts">
              {opts.map((o, v) => (
                <label key={o}>
                  <input type="radio" name={KEYS[i]} value={v} checked={ans[i] === v}
                    onChange={() => setAns(a => a.map((x, k) => (k === i ? v : x)))} />
                  <span>{o}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </form>

      <aside className="result" aria-live="polite">
        <div className={`verdict${worst >= 0 ? ' leak' : ''}`}>{verdict}</div>
        <p className="vtext">{text}</p>
        <div className="meters">
          {NAMES.map((n, i) => (
            <div key={n} className={`meter${i === worst ? ' worst' : ''}`}>
              <span>{n}</span>
              <span className="bar"><i style={{ width: `${ans[i] === null ? 0 : [12, 55, 100][ans[i]]}%` }} /></span>
              <em>{ans[i] === null ? '' : ['Low', 'Some', 'High'][ans[i]]}</em>
            </div>
          ))}
        </div>
        <button type="button" className="btn gold" style={{ width: '100%' }} onClick={openModal}>Book a call to fix it</button>
      </aside>
    </div>
  );
}
