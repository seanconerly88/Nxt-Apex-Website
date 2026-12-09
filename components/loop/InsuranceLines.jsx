'use client';

import { useState } from 'react';
import Tabs from './Tabs';

const LINES = [
  { tab: ['Medicare', 'Turning 65'], t: 'Turning 65',
    w: 'The initial enrollment window runs seven months: three before the birthday month, the month itself, and three after.',
    fill: [0, 100], mark: 50, lab: ['3 months before', 'Birthday month', '3 months after'],
    acr: ['Show up when people search for Medicare help near them, and when they ask ChatGPT who to call.',
      'Every call answered and booked with a licensed agent, with the disclaimer and call recording built in.',
      'An annual review before enrollment season, so they stay with you instead of shopping.'] },
  { tab: ['Homeowners', 'Closing on a house'], t: 'Closing on a house',
    w: 'Coverage has to be in place before closing. The lender asks for proof before the keys change hands.',
    fill: [30, 92], mark: 92, lab: ['Offer accepted', 'Shopping for coverage', 'Closing'],
    acr: ['Referral partners send buyers your way, and buyers searching online find you first.',
      "Quote requests answered in minutes, because the closing date doesn't move.",
      'Check-ins at renewal and after big changes, like a new roof or a pool.'] },
  { tab: ['Auto', 'Buying a car'], t: 'Buying a car',
    w: 'Usually the same day. They need proof of insurance before they drive it home.',
    fill: [65, 98], mark: 98, lab: ['Test drive', 'At the dealership', 'Drive home'],
    acr: ['Show up when they search for a quote from the dealership parking lot.',
      "Answered in under 90 seconds, because they'll call the next agency in five minutes.",
      'Renewal reminders, and a home or renters offer when it fits.'] },
  { tab: ['Life', 'A wedding, a baby, a mortgage'], t: 'A wedding, a baby, a mortgage',
    w: 'The reason to buy is strongest in the months right after the event, and it fades.',
    fill: [2, 55], mark: 2, lab: ['The event', 'The window', 'The reason fades'],
    acr: ['Clients who mention a new baby or a new home get flagged for a life conversation.',
      'Every inquiry answered and booked while the reason is still fresh.',
      'Coverage reviews as the family and the mortgage grow.'] },
  { tab: ['Commercial', 'A new business or a renewal'], t: 'A new business or a renewal',
    w: 'Renewal dates are on the calendar a year out. Start the conversation months before, not the week of.',
    fill: [20, 78], mark: 98, lab: ['Months out', 'The conversation', 'Renewal date'],
    acr: ['Show up when new owners search for business coverage.',
      'Every request answered and booked with the right producer.',
      'Renewal outreach that starts months ahead, so no account gets shopped at the last minute.'] },
];

export default function InsuranceLines() {
  const [i, setI] = useState(0);
  const L = LINES[i];
  return (
    <div className="tool">
      <Tabs items={LINES.map(l => l.tab)} active={i} onChange={setI} label="Lines of business" panelId="lineDetail" />
      <div className="detail" id="lineDetail" role="tabpanel">
        <h3>{L.t}</h3>
        <p className="win">{L.w}</p>
        <div className="window">
          <div className="wbar">
            <div className="wfill" style={{ left: `${L.fill[0]}%`, width: `${L.fill[1] - L.fill[0]}%` }} />
            <div className="wmark" style={{ left: `calc(${L.mark}% - 1.5px)` }} />
          </div>
          <div className="wlab"><span>{L.lab[0]}</span><b>{L.lab[1]}</b><span>{L.lab[2]}</span></div>
        </div>
        <div className="acr">
          {['Attract', 'Convert', 'Retain'].map((n, k) => <div key={n}><b>{n}</b><span>{L.acr[k]}</span></div>)}
        </div>
      </div>
    </div>
  );
}
