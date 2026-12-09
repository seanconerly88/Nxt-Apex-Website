import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookButton from '@/components/loop/BookButton';
import LiveFeed from '@/components/loop/LiveFeed';
import LoopFigure from '@/components/loop/LoopFigure';
import CountUp from '@/components/loop/CountUp';
import InsuranceLines from '@/components/loop/InsuranceLines';
import { TrustGrid, ClosingCta } from '@/components/loop/Bits';

const URL = 'https://nxtapexai.com/insurance';

export const metadata = {
  title: 'Insurance Loop: AI Systems for Insurance Agencies | Nxt Apex AI',
  description: 'Every policy starts with a moment, and the agency that shows up first writes it. Systems that answer quote requests in minutes, book every call, and keep clients through renewal, inside consent and Medicare rules.',
  keywords: ['AI for insurance agencies', 'insurance agency speed to lead', 'AI receptionist insurance', 'Medicare agency automation', 'insurance lead follow up', 'insurance client retention'],
  openGraph: { title: 'Every policy starts with a moment. The agency that shows up first writes it.', description: 'The Insurance Loop: attract, convert, and retain leads, inside the rules.', url: URL, type: 'website' },
  alternates: { canonical: URL },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Insurance Loop',
  serviceType: 'Lead response and client retention systems for insurance agencies',
  provider: { '@type': 'Organization', name: 'Nxt Apex AI', url: 'https://nxtapexai.com' },
  audience: { '@type': 'BusinessAudience', audienceType: 'Insurance agencies' },
  url: URL,
};

const FEED = [
  ['c', 'Auto quote request at 6:41 PM', 'Texted back in 0:48, call booked'],
  ['c', 'Missed call at 4:51 PM', 'AI receptionist answered, booked with an agent'],
  ['r', 'Policy renews in 45 days', 'Review call booked'],
  ['a', 'Claim closed last week', 'Review request sent, 5 stars on Google'],
  ['r', 'Client just bought a home', 'Homeowners quote offered'],
  ['c', 'Quote from February, never bound', 'Followed up, call booked'],
  ['a', 'Asked ChatGPT for a Medicare agent nearby', 'Your agency was recommended'],
  ['r', 'Client referred her sister', 'New lead started at Attract'],
];

export default function InsurancePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <div className="nx nxpage">
        <section className="hero">
          <div className="wrap hgrid">
            <div>
              <span className="pill">Insurance Loop</span>
              <h1 className="vh1">Every policy starts with a moment. <em>The agency that shows up first writes it.</em></h1>
              <p className="sub">Someone turns 65. Closes on a house. Buys a car. Has a kid. Opens a business. That moment opens a short window, and they&apos;re talking to more than one agency. We build the systems that make sure you&apos;re the one who answers.</p>
              <p className="proof">A senior benefits agency we work with went from calling new leads back in <b>13 hours</b> to <b>90 seconds</b>.</p>
              <div className="ctas"><BookButton>Book a strategy call</BookButton><a className="btn ghost" href="#lines">See your line of business</a></div>
            </div>
            <LiveFeed title="Your agency today" label="Example activity from an agency's loop" events={FEED} />
          </div>
        </section>

        <section className="band alt" id="loop">
          <div className="wrap lgrid">
            <div className="lcopy">
              <h2>Quoting isn&apos;t the hard part. Keeping people in the loop is.</h2>
              <p>A prospect asks for a quote and doesn&apos;t hear back until tomorrow. A client buys a policy and doesn&apos;t hear from you again until renewal. Each one is a lap that doesn&apos;t finish, and a policy someone else writes.</p>
              <p><strong>The loop fixes the gaps between the stages.</strong> Every request answered while they&apos;re still shopping, every client checked on before they shop again.</p>
            </div>
            <LoopFigure
              stages={[
                ['Be the agency they find', 'Show up when people search for coverage in your area, answer site questions after hours, and turn happy clients into reviews.'],
                ["Answer while they're still shopping", 'Every quote request answered in minutes, every call picked up, every old quote followed up.'],
                ['Keep the policy, and the next one', 'Renewal check-ins, life-event check-ins, and cross-sell offers that go out on schedule.'],
              ]}
              leaks={['Quote never followed up', 'Policy sold, then silence', 'Renewal missed']}
              center="prospects and clients"
              ariaLabel="Prospects and clients moving around an agency's loop"
            />
          </div>
        </section>

        <section className="band" id="lines">
          <div className="wrap">
            <h2>Different line. Same window.</h2>
            <p className="lead">Pick a line of business to see the moment that starts it, how long the window stays open, and what the loop does inside it.</p>
            <InsuranceLines />
          </div>
        </section>

        <section className="band alt" id="rules">
          <div className="wrap">
            <h2>Fast, and inside the rules.</h2>
            <p className="lead">Speed doesn&apos;t matter if it gets your agency in trouble.</p>
            <TrustGrid items={[
              ['Opt-in only', 'We only contact people who asked to hear from you. Consent is captured and logged on every record.'],
              ['Opt-outs stick', 'STOP works on every channel, immediately, and nobody gets contacted again by accident.'],
              ['Quiet hours', "Texts and calls only go out during allowed hours in the contact's time zone."],
              ['No advice, no quotes', 'The AI never quotes a price or gives coverage advice. It answers, qualifies, and books time with a licensed agent.'],
            ]} />
            <p className="callout"><b>Selling Medicare?</b> The CMS rules are built in: no unsolicited contact, the required disclaimer, and recorded calls. Across 65 real conversations with Medicare callers, our AI phone agent never quoted a plan, a price, or a coverage detail.</p>
          </div>
        </section>

        <section className="band" id="proof">
          <div className="wrap">
            <h2>Already running at agencies</h2>
            <div className="pgrid two">
              <div className="pcard"><div className="big"><CountUp to={13} /> hrs<small>to</small><CountUp to={90} /> sec</div><div className="pwho">Senior benefits agency</div><p>Time to call back a new lead, after we set up speed to lead.</p></div>
              <div className="pcard"><div className="big"><CountUp to={118} /><small>calls</small><CountUp to={22} /><small>booked</small></div><div className="pwho">Medicare agency</div><p>An AI phone agent answered every call for five weeks, including a day with 36 calls, and booked 22 prospects onto advisor calendars.</p></div>
            </div>
          </div>
        </section>

        <ClosingCta title="See where your agency's loop leaks." text="On a 30 minute strategy call we map your lines, your lead sources, and where people drop out." />
      </div>
      <Footer />
    </main>
  );
}
