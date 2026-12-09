'use client';

import { useState } from 'react';
import Tabs from './Tabs';

const M = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const SE = [
  { tab: ['Pest control', 'Spring and summer'], t: 'Pest control', w: 'Demand climbs in spring and stays high through summer.',
    lv: [0, 0, 1, 2, 2, 2, 2, 2, 1, 1, 0, 0],
    list: [['February', 'Past customers invited back before the spring rush'], ['Every quarter', 'Service reminders go out on their own'], ['Summer', 'After-hours calls answered and booked'], ['Winter', 'Rodent check offers to past customers']] },
  { tab: ['HVAC', 'Summer and winter'], t: 'HVAC', w: 'Two peaks: cooling in summer, heating in winter, with tune-up seasons in between.',
    lv: [2, 1, 1, 1, 2, 2, 2, 2, 1, 1, 1, 2],
    list: [['March', 'AC tune-up invites before the first heat wave'], ['Summer', 'Emergency calls answered around the clock'], ['October', "Furnace check-ins for last year's customers"], ['All year', 'Maintenance plan renewals']] },
  { tab: ['Lawn care', 'Spring to fall'], t: 'Lawn care', w: 'Sign-ups in late winter, the rush in spring, cleanups in fall.',
    lv: [0, 1, 2, 2, 2, 1, 1, 1, 1, 1, 0, 0],
    list: [['February', "Sign-up offers to last year's customers"], ['Spring', 'Every quote request answered same day'], ['Midseason', 'Aeration and mulch offers'], ['Fall', "Cleanup bookings and next year's sign-ups"]] },
  { tab: ['Accounting', 'January to April'], t: 'Accounting', w: 'Tax season runs to the April 15 deadline, with quarterly estimates and the October extension after it.',
    lv: [2, 2, 2, 2, 0, 1, 0, 0, 1, 1, 0, 1],
    list: [['January', 'Returning clients booked before the rush'], ['Every quarter', 'Estimated tax reminders before each due date'], ['October', 'Extension clients reminded before October 15'], ['December', 'Year-end planning check-ins']] },
];

export default function SeasonChart() {
  const [i, setI] = useState(0);
  const S = SE[i];
  return (
    <div className="tool">
      <Tabs items={SE.map(s => s.tab)} active={i} onChange={setI} label="Business types" panelId="seDetail" />
      <div className="detail" id="seDetail" role="tabpanel">
        <h3>{S.t}</h3>
        <p className="win">{S.w}</p>
        <div className="months" aria-hidden="true">
          {S.lv.map((v, k) => (
            <div key={k} className={`mon h${v}`}><i style={{ height: `${[18, 55, 100][v]}%` }} /><span>{M[k]}</span></div>
          ))}
        </div>
        <ul className="seasonlist">
          {S.list.map(([a, b]) => <li key={a}><b>{a}:</b> {b}</li>)}
        </ul>
        <p className="win" style={{ fontSize: 14, marginTop: 16 }}>Typical seasons. We build around your real calendar.</p>
      </div>
    </div>
  );
}
