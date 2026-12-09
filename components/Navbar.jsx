'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useBooking } from '@/contexts/BookingContext';

const SOLUTIONS = {
  insurance: { href: '/insurance', name: 'Insurance Loop', line: 'Attract, convert, and retain leads.' },
  med: { href: '/med-spa', name: 'Med Loop', line: 'Systems that make every client feel remembered, so first visits turn into regulars.' },
  home: { href: '/home-services', name: 'Home Loop', line: 'Home services, pest control, accountants. Every call answered, every customer back next season.' },
};

const LINKS = [
  { label: 'Case studies', href: '/case-studies' },
  { label: 'Field notes', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
];

function Mark() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
      <ellipse cx="15" cy="15" rx="12" ry="6.5" fill="none" stroke="#C6A62C" strokeWidth="3" />
      <circle cx="25.4" cy="18.2" r="3" fill="#E8C84A" />
    </svg>
  );
}

export default function Navbar({ ctaLabel, ctaHref }) {
  const { openModal } = useBooking();
  const [solOpen, setSolOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const solRef = useRef(null);
  const closeTimer = useRef(null);

  useEffect(() => {
    const onDoc = e => { if (solRef.current && !solRef.current.contains(e.target)) setSolOpen(false); };
    const onKey = e => { if (e.key === 'Escape') { setSolOpen(false); setMobileOpen(false); } };
    document.addEventListener('click', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('click', onDoc); document.removeEventListener('keydown', onKey); };
  }, []);

  const hoverable = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;
  const item = s => (
    <Link className="mitem" href={s.href} onClick={() => setSolOpen(false)}>
      <b>{s.name}</b><span>{s.line}</span>
    </Link>
  );

  const cta = ctaHref
    ? <Link className="btn gold" href={ctaHref}>{ctaLabel || 'Book a call'}</Link>
    : <button type="button" className="btn gold" onClick={openModal}>Book a call</button>;

  return (
    <header className="nx">
      <div className="wrap nav">
        <Link className="logo" href="/" aria-label="Nxt Apex AI home"><Mark />Nxt Apex</Link>
        <nav className="links" aria-label="Main">
          <div
            ref={solRef}
            className={`sol${solOpen ? ' open' : ''}`}
            onMouseEnter={() => { if (hoverable()) { clearTimeout(closeTimer.current); setSolOpen(true); } }}
            onMouseLeave={() => { if (hoverable()) closeTimer.current = setTimeout(() => setSolOpen(false), 160); }}
          >
            <button type="button" className="solbtn" aria-expanded={solOpen} aria-controls="nx-mega" onClick={() => setSolOpen(v => !v)}>
              Solutions
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
            <div className="mega" id="nx-mega">
              <div className="mcol"><div className="mhead">Insurance</div>{item(SOLUTIONS.insurance)}</div>
              <div className="mcol"><div className="mhead">Local businesses</div>{item(SOLUTIONS.med)}{item(SOLUTIONS.home)}</div>
              <div className="mfeat">
                <div className="mhead">Insurance</div>
                <b>Insurance Loop</b>
                <p>An agency we work with went from 13 hours to 90 seconds to call back a new lead.</p>
                <Link href="/insurance" onClick={() => setSolOpen(false)}>Explore Insurance Loop →</Link>
              </div>
            </div>
          </div>
          {LINKS.map(l => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <span className="phone">(504) 290-4780</span>
        {cta}
        <button type="button" className="menubtn" aria-expanded={mobileOpen} aria-controls="nx-mobile" aria-label="Open menu" onClick={() => setMobileOpen(v => !v)}>
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
      </div>
      <div className={`wrap mobile${mobileOpen ? ' open' : ''}`} id="nx-mobile" onClick={e => { if (e.target.closest('a')) setMobileOpen(false); }}>
        <div className="mgrp">Insurance</div>
        <Link href="/insurance">Insurance Loop</Link>
        <div className="mgrp">Local businesses</div>
        <Link href="/med-spa">Med Loop</Link>
        <Link href="/home-services">Home Loop</Link>
        {LINKS.map(l => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        {ctaHref
          ? <Link className="btn gold" href={ctaHref}>{ctaLabel || 'Book a call'}</Link>
          : <button type="button" className="btn gold" onClick={() => { setMobileOpen(false); openModal(); }}>Book a call</button>}
      </div>
    </header>
  );
}
