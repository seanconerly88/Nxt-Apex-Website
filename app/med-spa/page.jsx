import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookButton from '@/components/loop/BookButton';
import LiveFeed from '@/components/loop/LiveFeed';
import LoopFigure from '@/components/loop/LoopFigure';
import CountUp from '@/components/loop/CountUp';
import RebookClock from '@/components/loop/RebookClock';
import { TrustGrid, ClosingCta } from '@/components/loop/Bits';

const URL = 'https://nxtapexai.com/med-spa';

export const metadata = {
  title: 'Med Loop: AI Systems for Med Spas | Nxt Apex AI',
  description: 'The first visit is the easy part. The tenth is the business. Systems that answer every inquiry, book the consult, and bring each client back when their treatment says it is time.',
  keywords: ['AI for med spas', 'med spa rebooking', 'med spa client retention', 'med spa lead follow up', 'med spa AI receptionist', 'aesthetics practice automation'],
  openGraph: { title: 'The first visit is the easy part. The tenth is the business.', description: 'The Med Loop: systems that make every client feel remembered.', url: URL, type: 'website' },
  alternates: { canonical: URL },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Med Loop',
  serviceType: 'Inquiry response, booking, and rebooking systems for med spas',
  provider: { '@type': 'Organization', name: 'Nxt Apex AI', url: 'https://nxtapexai.com' },
  audience: { '@type': 'BusinessAudience', audienceType: 'Med spas and aesthetics practices' },
  url: URL,
};

const FEED = [
  ['a', 'Instagram DM at 10:40 PM', 'Question answered, consult booked'],
  ['c', 'Consult no-show at 11:00 AM', 'Rebooked by text within the hour'],
  ['r', 'Neurotoxin client, week 11', 'Rebook reminder sent, booked'],
  ['a', 'Facial yesterday', 'Review request sent, 5 stars on Google'],
  ['r', 'Client birthday this month', 'Offer sent, booked'],
  ['c', 'Website chat about laser pricing', 'Answered, consult booked'],
  ['a', 'Searched for lip filler nearby', "Your spa showed up in Google's AI answer"],
  ['r', 'Membership renews Friday', 'Reminder sent, renewed'],
];

export default function MedSpaPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <div className="nx nxpage">
        <section className="hero">
          <div className="wrap hgrid">
            <div>
              <span className="pill">Med Loop</span>
              <h1 className="vh1">The first visit is the easy part. <em>The tenth is the business.</em></h1>
              <p className="sub">Med spas grow on clients who come back on schedule. We build the systems that answer every inquiry, book the consult, and bring each client back when their treatment says it&apos;s time.</p>
              <p className="proof">A wellness practice we work with went from answering new inquiries in <b>6 hours</b> to <b>60 seconds</b>, and collected <b>20+</b> five star reviews in 48 hours.</p>
              <div className="ctas"><BookButton>Book a strategy call</BookButton><a className="btn ghost" href="#clock">See the rebooking clock</a></div>
            </div>
            <LiveFeed title="Your spa today" label="Example activity from a med spa's loop" events={FEED} />
          </div>
        </section>

        <section className="band alt" id="loop">
          <div className="wrap lgrid">
            <div className="lcopy">
              <h2>One visit is a sale. A schedule is a business.</h2>
              <p>Most med spas spend their money getting the first appointment. Then the client leaves, life gets busy, and nobody reminds them their results are fading. They rebook somewhere else, or not at all.</p>
              <p><strong>The loop keeps every client on a schedule.</strong> Questions answered at 10pm, consults booked the same day, and a reminder timed to each treatment.</p>
            </div>
            <LoopFigure
              stages={[
                ['Get found and get chosen', 'Answer DMs and site questions at 10pm, show up when people search for treatments nearby, and ask happy clients for reviews.'],
                ['Turn questions into consults', 'Every inquiry answered in minutes, every no-show rebooked, every old consult followed up.'],
                ['Bring them back on time', 'Aftercare check-ins, rebooking reminders timed to each treatment, and birthday and membership offers.'],
              ]}
              leaks={['DM never answered', 'No rebook reminder', 'Never asked for a review']}
              center="clients in the loop"
              refer="+ rebooked"
              ariaLabel="Clients moving around a med spa's loop"
            />
          </div>
        </section>

        <section className="band" id="clock">
          <div className="wrap">
            <h2>Every treatment has a rebooking clock.</h2>
            <p className="lead">Pick a treatment to see when the loop reaches out, from aftercare to the next appointment.</p>
            <RebookClock />
          </div>
        </section>

        <section className="band alt" id="trust">
          <div className="wrap">
            <h2>Client trust, built in.</h2>
            <p className="lead">Fast replies only help if clients feel looked after.</p>
            <TrustGrid items={[
              ['Answers, not advice', 'The AI answers questions about services, pricing, and booking. Anything medical goes to your providers.'],
              ['Private by default', 'Treatment details stay out of texts and emails.'],
              ['Photos with permission', 'Before and after photos are only used with written consent.'],
              ['Opt-in only', 'Offers only go to clients who asked for them, and STOP always works.'],
            ]} />
          </div>
        </section>

        <section className="band" id="proof">
          <div className="wrap">
            <h2>Already running at a wellness practice</h2>
            <div className="pgrid">
              <div className="pcard"><div className="big"><CountUp to={6} /> hrs<small>to</small><CountUp to={60} /> sec</div><div className="pwho">Response time</div><p>How fast a new inquiry hears back, before and after.</p></div>
              <div className="pcard"><div className="big"><CountUp to={20} />+<small>reviews</small></div><div className="pwho">Five star Google reviews</div><p>Collected in the first 48 hours after review requests went live.</p></div>
              <div className="pcard"><div className="big"><CountUp to={24} /><small>hours</small></div><div className="pwho">Found in Google AI Mode</div><p>Time from setup to showing up in Google&apos;s AI answers.</p></div>
            </div>
          </div>
        </section>

        <ClosingCta title="See where your clients slip away." text="On a 30 minute strategy call we map your treatments, your rebooking rates, and where clients drop out." />
      </div>
      <Footer />
    </main>
  );
}
