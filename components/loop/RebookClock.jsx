'use client';

import { useState } from 'react';
import Tabs from './Tabs';

const TX = [
  { tab: ['Neurotoxin', 'Every 12 to 16 weeks'], t: 'Neurotoxin',
    w: 'Results usually last 3 to 4 months. The rebook reminder goes out before they wear off.',
    pts: [[1, 'Aftercare'], [14, 'Results check'], [79, 'Rebook reminder'], [100, 'Next visit']],
    touch: [['Day 1', 'Aftercare text with what to expect'], ['Week 2', "Results check, and a review request if they're happy"], ['Week 11', 'Rebook reminder before results fade'], ['Week 13', 'Next visit, booked']] },
  { tab: ['Filler', 'Every 6 to 12 months'], t: 'Filler',
    w: 'Results usually last 6 to 12 months, depending on the product and the area.',
    pts: [[1, 'Aftercare'], [6, 'Review ask'], [45, 'Check-in'], [88, 'Rebook reminder'], [100, 'Next visit']],
    touch: [['Day 2', 'Aftercare check-in'], ['Week 2', 'Review request'], ['Month 4', 'Check-in, with a skincare offer'], ['Month 8', 'Rebook reminder'], ['Month 9', 'Next visit, booked']] },
  { tab: ['Facial', 'Every 4 weeks'], t: 'Facial',
    w: 'Most facials work best on a monthly rhythm.',
    pts: [[4, 'Aftercare'], [11, 'Review ask'], [75, 'Rebook reminder'], [100, 'Next visit']],
    touch: [['Day 1', 'Aftercare tips'], ['Day 3', 'Review request'], ['Week 3', 'Rebook reminder, or a membership offer'], ['Week 4', 'Next visit, booked']] },
  { tab: ['Laser hair removal', '4 to 6 weeks between sessions'], t: 'Laser hair removal',
    w: 'A series usually needs several sessions, spaced 4 to 6 weeks apart.',
    pts: [[0, 'Next session booked'], [3, 'Aftercare'], [80, 'Reminder'], [100, 'Next session']],
    touch: [['Day 0', 'Next session booked before they leave'], ['Day 1', 'Aftercare check-in'], ['Week 4', 'Reminder for the next session'], ['After the series', 'Maintenance check-in']] },
];

export default function RebookClock() {
  const [i, setI] = useState(0);
  const T = TX[i];
  return (
    <div className="tool">
      <Tabs items={TX.map(t => t.tab)} active={i} onChange={setI} label="Treatments" panelId="txDetail" />
      <div className="detail" id="txDetail" role="tabpanel">
        <h3>{T.t}</h3>
        <p className="win">{T.w}</p>
        <div className="clock">
          <div className="ctrack">
            <div className="cprog" style={{ width: '100%' }} />
            <div className="runner" />
            {T.pts.map(([p, l], k) => {
              const align = p < 10 ? { left: 0, transform: 'none' } : p > 90 ? { left: 'auto', right: 0, transform: 'none' } : undefined;
              return (
                <div key={l} className={`cdot${p === 100 ? ' end' : ''}${k % 2 ? ' low' : ''}`} style={{ left: `${p}%` }}>
                  <i style={align}>{l}</i>
                </div>
              );
            })}
          </div>
        </div>
        <ul className="touches">
          {T.touch.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}
        </ul>
        <p className="win" style={{ fontSize: 14, marginTop: 16 }}>Typical ranges. Your providers set the real schedule.</p>
      </div>
    </div>
  );
}
