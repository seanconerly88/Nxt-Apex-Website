import { Inter } from 'next/font/google';
import ClientLayout from '@/components/ClientLayout';
import './globals.css';
import './loop.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const SITE_URL = 'https://nxtapexai.com';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: 'Nxt Apex AI',
  url: SITE_URL,
  logo: `${SITE_URL}/og-logo.png`,
  image: `${SITE_URL}/og-logo.png`,
  description: 'Nxt Apex AI is an AI consulting firm that helps businesses implement artificial intelligence through readiness assessments, custom AI strategies, and hands-on team training using the CILAS framework.',
  founder: { '@type': 'Person', '@id': `${SITE_URL}/#sean-conerly`, name: 'Sean Conerly' },
  email: 'sean@nxtapexai.com',
  telephone: '+15042904780',
  address: { '@type': 'PostalAddress', addressLocality: 'New Orleans', addressRegion: 'LA', addressCountry: 'US' },
  sameAs: [
    'https://www.linkedin.com/in/sean-conerly-49063054/',
  ],
  serviceType: ['AI Consulting', 'AI Readiness Assessment', 'AI Team Training', 'Business Automation', 'AI Implementation', 'AI Search Visibility', 'Answer Engine Optimization'],
  areaServed: 'US',
  priceRange: '$$$$',
  knowsAbout: ['Artificial Intelligence', 'Business Automation', 'AI Implementation', 'CILAS Framework', 'Claude AI', 'OpenAI', 'AI Strategy', 'Answer Engine Optimization', 'AEO', 'AI Search Optimization'],
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/#sean-conerly`,
  name: 'Sean Conerly',
  jobTitle: 'Founder & AI Strategist',
  description: 'MIT-trained AI strategist and founder of Nxt Apex AI. Specializes in helping businesses implement AI systems that drive measurable revenue and operational efficiency.',
  worksFor: { '@id': `${SITE_URL}/#organization` },
  url: SITE_URL,
  email: 'sean@nxtapexai.com',
  telephone: '+15042904780',
  knowsAbout: ['AI Strategy', 'Business Automation', 'CILAS Framework', 'AI Implementation', 'Revenue Operations'],
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Nxt Apex AI | Systems That Make Your Traffic Profitable',
  description: 'Traffic is not the problem. What happens after someone reaches out is. We help service businesses build the systems that answer every lead, follow up on every conversation, and turn attention into booked work.',
  keywords: ['AI consulting', 'AI implementation', 'business automation', 'AI readiness assessment', 'CILAS framework', 'Sean Conerly', 'AI team training', 'AI strategy'],
  authors: [{ name: 'Sean Conerly', url: SITE_URL }],
  creator: 'Sean Conerly',
  icons: {
    icon: '/og-logo.png',
    apple: '/og-logo.png',
  },
  openGraph: {
    title: 'Lead gen creates traffic. Systems create profit and retention.',
    description: 'Traffic is what you buy. Profit is what your systems keep. We help service businesses build the systems that turn the traffic they already have into booked work.',
    siteName: 'Nxt Apex AI',
    url: SITE_URL,
    type: 'website',
    images: [{ url: '/og-logo.png', width: 500, height: 500, alt: 'Nxt Apex AI' }],
  },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationSchema, personSchema]) }}
        />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
