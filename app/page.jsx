import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TestimonialsSection from '@/components/TestimonialsSection';
import BookButton from '@/components/loop/BookButton';
import LiveFeed from '@/components/loop/LiveFeed';
import LoopFigure from '@/components/loop/LoopFigure';
import CountUp from '@/components/loop/CountUp';
import LeakFinder from '@/components/loop/LeakFinder';

const SITE_URL = 'https://nxtapexai.com';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What does Nxt Apex AI do?',
      acceptedAnswer: { '@type': 'Answer', text: 'Nxt Apex AI sets up and runs the systems behind three stages of growth: attract, convert, and retain. That means showing up in AI search and answering site questions after hours, answering every new lead and call fast enough to book it, and following up, rebooking, and asking for reviews and referrals on schedule.' },
    },
    {
      '@type': 'Question',
      name: 'Is Nxt Apex AI a marketing agency?',
      acceptedAnswer: { '@type': 'Answer', text: 'No. Nxt Apex AI does not run ads or coach sales teams. It builds the systems that sit between the two, in the tools a business already uses, so the leads it already pays for get answered, booked, and kept.' },
    },
    {
      '@type': 'Question',
      name: 'How long does setup take?',
      acceptedAnswer: { '@type': 'Answer', text: 'In week one the leak costing the business the most gets fixed first, which is usually conversion. By day 30 attract, convert, and retain are all running. After that the system is run, measured, and adjusted every week.' },
    },
    {
      '@type': 'Question',
      name: 'How fast should a business respond to a new lead?',
      acceptedAnswer: { '@type': 'Answer', text: 'As fast as possible. Leads go to whoever answers first. One insurance agency working with Nxt Apex AI went from calling new leads back 13 hours later to 90 seconds.' },
    },
    {
      '@type': 'Question',
      name: 'Which industries does Nxt Apex AI work with?',
      acceptedAnswer: { '@type': 'Answer', text: 'Insurance agencies through the Insurance Loop, med spas through the Med Loop, and home services, pest control, HVAC, lawn care, and accounting firms through the Home Loop.' },
    },
  ],
};

export const metadata = {
  title: 'Lead Gen Creates Traffic. Systems Create Profit. | Nxt Apex AI',
  description: 'Nxt Apex AI sets up and runs systems that attract and answer every new lead, book them on your calendar, and keep customers coming back. Built for insurance agencies, med spas, and home services.',
  keywords: ['AI receptionist', 'speed to lead', 'lead follow up automation', 'customer retention systems', 'AI for insurance agencies', 'AI for med spas', 'AI for home services', 'Nxt Apex AI'],
  openGraph: {
    title: 'Lead gen creates traffic. Systems create profit.',
    description: 'Systems that attract and answer every new lead, book them, and keep them coming back.',
    url: SITE_URL,
    type: 'website',
  },
  alternates: { canonical: SITE_URL },
};

const FEED = [
  ['a', 'Website chat at 9:12 PM', 'Question answered, lead captured'],
  ['c', 'New lead from a Facebook form', 'Texted back in 0:52'],
  ['c', 'Missed call at 2:14 PM', 'AI receptionist picked up, booked Thu 10:00'],
  ['r', 'Renewal coming up in 30 days', 'Check-in sent, call booked'],
  ['a', 'Job finished yesterday', 'Review request sent, 5 stars on Google'],
  ['c', 'Lead from March, never booked', 'Replied "still interested", booked Fri 2:30'],
  ['r', 'Client referred a friend', 'New lead started at Attract'],
  ['a', 'Asked ChatGPT who to call nearby', 'Your business was recommended'],
];

const STAGES = [
  ['Get found and get chosen', 'AI search, website chat after hours, and reviews asked for at the right moment.'],
  ['Turn interest into booked appointments', 'Speed to lead, an AI receptionist on every call, and old leads in your CRM worked again.'],
  ['Keep them on your books', 'Follow-ups, renewals, rebooking and referral asks that go out on schedule.'],
];

function Arc({ d }) {
  return (
    <svg className="arc" viewBox="0 0 56 56" aria-hidden="true">
      <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="5" />
      <path d={d} fill="none" stroke="#E8C84A" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <div className="nx nxpage">
        <section className="hero">
          <div className="wrap hgrid">
            <div>
              <div className="stages"><span>Attract</span><i>→</i><span>Convert</span><i>→</i><span>Retain</span></div>
              <h1><span className="h1a">Lead gen creates traffic.</span><span className="h1b shine">Systems create profit.</span></h1>
              <p className="sub">We set up and run systems that attract and answer every new lead, get them booked on your calendar, and make sure they stay around longer.</p>
              <p className="proof">An insurance agency we work with used to call new leads back <b>13 hours</b> later. Now it&apos;s <b>90 seconds</b>.</p>
              <div className="ctas"><a className="btn gold" href="#leak">Find where your loop leaks</a><BookButton className="btn ghost" /></div>
            </div>
            <LiveFeed title="Your loop today" label="Example activity from a running loop" events={FEED} />
          </div>
        </section>

        <section className="band alt" id="loop">
          <div className="wrap lgrid">
            <div className="lcopy">
              <h2>Growth is a loop. Most businesses build a funnel.</h2>
              <p>A funnel ends at the sale. A loop keeps going. A happy lead buys from you and becomes a happy customer. A happy customer leaves a review and sends a referral, and that referral becomes your next happy lead.</p>
              <p><strong>It only works if nobody falls out.</strong> Every missed call, every slow reply, every client who never hears from you after the sale is someone who didn&apos;t make it around.</p>
              <p>We build the systems that keep people moving: attract, convert, retain, and around again.</p>
            </div>
            <LoopFigure stages={STAGES} leaks={['Missed call', 'No follow-up', 'Never asked back']} cardSelector=".nx .scard" ariaLabel="People moving around a loop of attract, convert and retain" />
          </div>
        </section>

        <section className="band" id="stages">
          <div className="wrap">
            <h2>What runs in each stage</h2>
            <div className="sgrid">
              <article className="scard"><Arc d="M28 6 A22 22 0 0 1 47.05 39" />
                <h3>Attract</h3><p className="lede">Get found and get chosen.</p>
                <p className="d">Show up when people ask ChatGPT or Google who to call. Answer questions on your site at 9pm. Ask for reviews while customers are still happy.</p>
                <div className="chips"><span>AI search</span><span>Website chat</span><span>Reviews</span></div></article>
              <article className="scard"><Arc d="M47.05 39 A22 22 0 0 1 8.95 39" />
                <h3>Convert</h3><p className="lede">Turn interest into booked appointments.</p>
                <p className="d">Every new lead answered in under 90 seconds, every call picked up, every old lead in your CRM worked again.</p>
                <div className="chips"><span>Speed to lead</span><span>AI receptionist</span><span>Database reactivation</span></div></article>
              <article className="scard"><Arc d="M8.95 39 A22 22 0 0 1 28 6" />
                <h3>Retain</h3><p className="lede">Keep them on your books.</p>
                <p className="d">Follow-ups, renewals, rebooking and referral asks that go out on schedule.</p>
                <div className="chips"><span>Follow-up</span><span>Renewals and rebooking</span><span>Referral asks</span></div></article>
            </div>
            <div className="under">
              <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="22" width="6" height="12" rx="2" fill="#C6A62C" /><rect x="17" y="14" width="6" height="20" rx="2" fill="#E8C84A" /><rect x="29" y="6" width="6" height="28" rx="2" fill="#C6A62C" /></svg>
              <p><strong>Underneath all three:</strong> one view of your whole pipeline, so you can see exactly where people drop out.</p>
            </div>
          </div>
        </section>

        <section className="band alt" id="how">
          <div className="wrap">
            <div className="hhead"><h2>The whole loop, set up in 30 days.</h2><p>We don&apos;t run your ads or coach your sales team. We build the systems that sit between the two, in the tools you already use.</p></div>
            <div className="track">
              <div className="stop"><b>Week one</b><p>We fix the leak costing you the most. Usually that&apos;s conversion.</p></div>
              <div className="stop"><b>By day 30</b><p>Attract, convert and retain are all running.</p></div>
              <div className="stop"><b>After that</b><p>We run it, watch the numbers, and adjust every week.</p></div>
            </div>
          </div>
        </section>

        <section className="band" id="proof">
          <div className="wrap">
            <h2>What it looks like when it&apos;s running</h2>
            <div className="pgrid">
              <div className="pcard"><div className="big"><CountUp to={13} /> hrs<small>to</small><CountUp to={90} /> sec</div><div className="pwho">Insurance agency</div><p>Time to call back a new lead, after we set up speed to lead.</p></div>
              <div className="pcard"><div className="big"><CountUp to={118} /><small>calls</small><CountUp to={22} /><small>booked</small></div><div className="pwho">Medicare agency</div><p>An AI phone agent answered every call for five weeks and never gave coverage advice across 65 conversations.</p></div>
              <div className="pcard"><div className="big"><CountUp to={6} /> hrs<small>to</small><CountUp to={60} /> sec</div><div className="pwho">Wellness practice</div><p>Response time on new leads, plus 20 or more five star Google reviews in 48 hours.</p></div>
            </div>
            <Link className="more" href="/case-studies">Read the case studies →</Link>
          </div>
        </section>
      </div>

      <TestimonialsSection />

      <div className="nx">
        <section className="band alt" id="solutions">
          <div className="wrap">
            <h2>One loop, built for your industry</h2>
            <div className="lgrid3">
              <Link className="lcard" href="/insurance"><span className="for">Insurance</span><h3>Insurance Loop</h3><p>Attract, convert, and retain leads. Every policy starts with a moment: turning 65, a new home, a new car. We make sure you&apos;re the agency that shows up first.</p><span className="go">Explore Insurance Loop →</span></Link>
              <Link className="lcard" href="/med-spa"><span className="for">Med spas</span><h3>Med Loop</h3><p>Systems that make every client feel remembered, so first visits turn into regulars.</p><span className="go">Explore Med Loop →</span></Link>
              <Link className="lcard" href="/home-services"><span className="for">Local businesses</span><h3>Home Loop</h3><p>Home services, pest control, accountants. Every call answered, every job booked, every customer back next season.</p><span className="go">Explore Home Loop →</span></Link>
            </div>
          </div>
        </section>

        <section className="band" id="leak">
          <div className="wrap">
            <h2>Find where your loop leaks</h2>
            <p className="lead">Three questions, one per stage. Your answers show which part of the loop is losing you the most people.</p>
            <LeakFinder />
          </div>
        </section>

        <section className="band" style={{ paddingTop: 0 }}>
          <div className="wrap"><div className="ctabox">
            <div><h2>Stop paying for traffic that falls out.</h2><p>On a 30 minute strategy call we map your loop and show you the first system we&apos;d build.</p></div>
            <div className="ctas"><BookButton /><a className="btn ghost" href="#solutions">See your industry</a></div>
          </div></div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
