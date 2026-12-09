import Link from 'next/link';
import BookButton from './BookButton';

// Shared server-rendered pieces for the industry loop pages.

export function Check() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
      <circle cx="11" cy="11" r="10" fill="rgba(198,166,44,.18)" />
      <path d="M6.5 11.5l3 3 6-6.5" stroke="#E8C84A" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function TrustGrid({ items }) {
  return (
    <div className="trust">
      {items.map(([t, d]) => <div key={t}><Check /><p><b>{t}</b>{d}</p></div>)}
    </div>
  );
}

export function ClosingCta({ title, text }) {
  return (
    <section className="band" style={{ paddingTop: 0 }}>
      <div className="wrap"><div className="ctabox">
        <div><h2>{title}</h2><p>{text}</p></div>
        <div className="ctas"><BookButton>Book a strategy call</BookButton><Link className="btn ghost" href="/#solutions">All loops</Link></div>
      </div></div>
    </section>
  );
}
