import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookButton from '@/components/loop/BookButton';
import LiveFeed from '@/components/loop/LiveFeed';
import LoopFigure from '@/components/loop/LoopFigure';
import CountUp from '@/components/loop/CountUp';
import SeasonChart from '@/components/loop/SeasonChart';
import { TrustGrid, ClosingCta } from '@/components/loop/Bits';

const URL = 'https://nxtapexai.com/home-services';

export const metadata = {
  title: 'Home Loop: AI Systems for Home Services and Local Businesses | Nxt Apex AI',
  description: 'The job goes to whoever picks up. Systems for pest control, HVAC, home services, and accountants that answer every call, book the job, and bring the customer back next season.',
  keywords: ['AI receptionist for home services', 'missed call text back', 'pest control lead follow up', 'HVAC answering service AI', 'accounting firm client reminders', 'home services customer retention'],
  openGraph: { title: "The job goes to whoever picks up. Make sure it's you.", description: 'The Home Loop: every call answered, every customer back next season.', url: URL, type: 'website' },
  alternates: { canonical: URL },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Home Loop',
  serviceType: 'Call answering, booking, and seasonal retention systems for local service businesses',
  provider: { '@type': 'Organization', name: 'Nxt Apex AI', url: 'https://nxtapexai.com' },
  audience: { '@type': 'BusinessAudience', audienceType: 'Home services, pest control, HVAC, lawn care, and accounting firms' },
  url: URL,
};

const FEED = [
  ['c', 'Missed call at 7:42 PM', 'Answered, service call booked tomorrow 9:00'],
  ['a', 'Asked Google for pest control nearby', 'Your business was recommended'],
  ['r', 'Quarterly service due', 'Reminder sent, visit booked'],
  ['a', 'Job finished this morning', 'Review request sent, 5 stars on Google'],
  ['c', 'Estimate sent last week', 'Follow-up sent, approved'],
  ['r', 'Tune-up season starting', 'Past customers invited back'],
  ['c', 'Website chat at 9:30 PM', 'Question answered, estimate booked'],
  ['r', 'Customer referred a neighbor', 'New lead started at Attract'],
];

export default function HomeServicesPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar />
      <div className="nx nxpage">
        <section className="hero">
          <div className="wrap hgrid">
            <div>
              <span className="pill">Home Loop</span>
              <h1 className="vh1">The job goes to whoever picks up. <em>Make sure it&apos;s you.</em></h1>
              <p className="sub">Pest control, HVAC, home services, accountants. When someone needs help, they call the first few names they find and book whoever answers. We build the systems that answer, book the job, and bring the customer back next season.</p>
              <p className="proof">The same systems took an insurance agency from calling new leads back in <b>13 hours</b> to <b>90 seconds</b>. Built here around your season.</p>
              <div className="ctas"><BookButton>Book a strategy call</BookButton><a className="btn ghost" href="#season">See your season</a></div>
            </div>
            <LiveFeed title="Your business today" label="Example activity from a local business's loop" events={FEED} />
          </div>
        </section>

        <section className="band alt" id="loop">
          <div className="wrap lgrid">
            <div className="lcopy">
              <h2>One job is a sale. Every season is a business.</h2>
              <p>Most local businesses pay to make the phone ring, then miss the call while they&apos;re on a job. The customer books the next name on the list. The ones you do serve never hear from you again until something breaks.</p>
              <p><strong>The loop answers every call and brings every customer back.</strong> Including the call at 9pm and the reminder next spring.</p>
            </div>
            <LoopFigure
              stages={[
                ['Be the name they find', 'Show up when people search for help nearby or ask ChatGPT who to call, and turn finished jobs into reviews.'],
                ["Answer while they're still dialing", "Every call picked up, including after hours. Every estimate followed up until it's a yes or a no."],
                ['Back every season', 'Service reminders, seasonal check-ins, and maintenance plan renewals.'],
              ]}
              leaks={['Call went to voicemail', 'Estimate never followed up', 'No reminder next season']}
              center="customers in the loop"
              ariaLabel="Customers moving around a local business's loop"
            />
          </div>
        </section>

        <section className="band" id="season">
          <div className="wrap">
            <h2>Every business has a season.</h2>
            <p className="lead">Pick your business to see when demand peaks and what the loop sends when.</p>
            <SeasonChart />
          </div>
        </section>

        <section className="band alt" id="trust">
          <div className="wrap">
            <h2>Answered right, even at 9pm.</h2>
            <p className="lead">Picking up fast only counts if the customer gets what they need.</p>
            <TrustGrid items={[
              ['Emergencies reach a person', "After-hours emergencies get routed to whoever's on call."],
              ['No surprise promises', "The AI only quotes prices and arrival windows you've approved."],
              ['Opt-in only', 'Reminders and offers only go to customers who asked for them, and STOP always works.'],
              ['Quiet hours', 'Marketing messages only go out at reasonable hours.'],
            ]} />
          </div>
        </section>

        <section className="band" id="proof">
          <div className="wrap">
            <h2>Same engine, proven in other loops</h2>
            <p className="lead">We don&apos;t have a Home Loop case study to show yet. These are the same systems at work for other clients.</p>
            <div className="pgrid">
              <div className="pcard"><div className="big"><CountUp to={13} /> hrs<small>to</small><CountUp to={90} /> sec</div><div className="pwho">Insurance agency</div><p>Time to call back a new lead.</p></div>
              <div className="pcard"><div className="big"><CountUp to={118} /><small>calls</small><CountUp to={22} /><small>booked</small></div><div className="pwho">Medicare agency</div><p>Every call answered by an AI receptionist for five weeks.</p></div>
              <div className="pcard"><div className="big"><CountUp to={6} /> hrs<small>to</small><CountUp to={60} /> sec</div><div className="pwho">Wellness practice</div><p>Response time on new inquiries.</p></div>
            </div>
          </div>
        </section>

        <ClosingCta title="Find the calls you're missing." text="On a 30 minute strategy call we map your season, your lead sources, and where customers drop out." />
      </div>
      <Footer />
    </main>
  );
}
