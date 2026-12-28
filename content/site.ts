// The facts about the business, in one place. Page titles, search descriptions, the business details search engines
// read (structured data), the sitemap and llms.txt are all generated from this file and content/pages.ts.
export const SITE = {
  url: 'https://www.growthlabmedia.com',
  name: 'Growth Lab Media',
  legalName: 'Growth Lab Media LLC', // must match the business texting (A2P) registration in HighLevel
  tagline: 'From invisible to inevitable.',
  email: 'shaun.sanders@growthlabmedia.com',
  phone: '(917) 683-8034', // as shown on the Google and Bing business listings; keep all three identical
  phoneHref: 'tel:+19176838034',
  founder: 'Shaun Sanders',
  founderLinkedIn: 'https://www.linkedin.com/in/shaunsanders/',
  instagram: 'https://www.instagram.com/_shaunsanders/',
  mailingAddress: '59 Mimosa Ln, Staten Island, NY 10312', // must match the business texting (A2P) registration; shown in the footer and policies as mail only, never as a place to visit
  base: { city: 'Staten Island', region: 'NY', country: 'US' },
  system: 'Local Growth Engine™',
  summary:
    'Growth Lab Media is a local AI video marketing agency based in Staten Island, New York, that fills the calendar for local service businesses, including contractors, HVAC and home service companies, pool installers, auto shops and dental practices, in North and Central New Jersey, Staten Island, Brooklyn and Manhattan. Its Local Growth Engine™ combines video production, paid ads, lead capture, follow-up automation and reporting under one team, built over a 90-day implementation. It uses AI to understand each client’s customers, to build the plan, SEO, website and strategy, to create content and ads that convert into booked appointments, and to adapt as trends and the market change.',
  audience: 'Local service businesses doing about $250K or more in annual revenue: contractors and remodelers, HVAC, plumbing and electrical companies, roofers, landscapers, pool installers, auto shops, dental practices and similar',
  // Service area: North and Central New Jersey counties, plus three New York City boroughs.
  areas: [
    'Bergen County, NJ', 'Hudson County, NJ', 'Essex County, NJ', 'Passaic County, NJ', 'Morris County, NJ', 'Union County, NJ', 'Sussex County, NJ', 'Warren County, NJ',
    'Middlesex County, NJ', 'Monmouth County, NJ', 'Somerset County, NJ', 'Hunterdon County, NJ', 'Mercer County, NJ',
    'Staten Island, NY', 'Brooklyn, NY', 'Manhattan, NY',
  ],
  services: ['AI video marketing', 'Marketing strategy and planning', 'Website design', 'Search engine optimization (SEO)', 'Video marketing', 'Facebook and Instagram advertising', 'Lead generation', 'CRM and follow-up automation', 'Appointment setting', 'Marketing analytics and reporting'],
};

export const HOME = {
  title: 'Growth Lab Media | Local AI Video Marketing Agency, NJ & NYC',
  description:
    'A local AI video marketing agency for contractors, dental practices and other local service businesses in NJ and NYC. Video, ads and follow-up from one team.',
};
export const BOOK = {
  title: 'Book a Free Local Growth Audit | Growth Lab Media',
  description:
    'A free 45-minute audit of your ads, content, CRM and follow-up. See where leads are being lost and what a complete system looks like for your trade.',
};

export const HOME_FAQS = [
  { q: 'Do you only work with contractors and dental practices?', a: "No. They are who we work with most, but the same system fits any local service business where a customer picks who to call and trust matters: HVAC, plumbing and electrical companies, roofers, landscapers, pool installers, auto shops and more. If yours isn't on that list but works the same way, book an audit and we'll tell you honestly whether we're the right fit." },
  { q: 'What does “AI video marketing” mean?', a: 'We use AI to understand your customers and to build your plan, your SEO, your website and your strategy around them. The content and ads we create from that are made to convert into booked appointments. We also use AI to keep up with changes in trends and in your market and adapt your marketing as they shift. You do not have to learn or manage any of it.' },
  { q: 'How soon will I see leads?', a: 'Plan on 90 days for the full system. Month 1 is strategy, filming and build. Month 2 the ads go live and we gather data. Month 3 we tune what is working and scale it. One client had 15 qualified prospects within two weeks, but we would rather you plan on the full 90 days.' },
  { q: 'How is this different from hiring an agency or an ads person?', a: "Most of those do one piece: the video, or the ads, or the software. We do all of it as one team, so the video matches the ad, the ad matches the page, and every enquiry gets a reply. The leads come from your own ads and go to you alone." },
  { q: 'Do I have to create content or be on camera?', a: 'We handle the scripting, filming and editing. We come out to your business for a day of filming with you and your team, and we make it easy even if you have never been on camera.' },
  { q: 'What happens to a lead after they enquire?', a: 'They get an automatic text and email reply with a way to book, including outside office hours. Your office or front desk sees one list of who to call, so nothing sits in an inbox while you are on a job or with a customer.' },
  { q: 'How much does it cost?', a: 'It depends on your market, your competition and how fast you want to grow, so we scope it with you on the Growth Audit call and give you a clear number before you commit to anything. For context, owners who piece this together from a video company, an ads person and software typically spend $5,500 or more a month across the three.' },
  { q: 'Why only five new clients per quarter?', a: 'Because we do the work ourselves. We write the copy, shoot the video, build the follow-up and manage the ads. Limiting intake is how we keep the quality up.' },
  { q: 'What happens after the first 90 days?', a: "Most clients stay on. We move from building to running: tuning the ads, refreshing the video and adding new services or towns as you grow." },
  { q: 'Do you work with businesses outside NJ and NYC?', a: "Not right now. We work in North and Central New Jersey, Staten Island, Brooklyn and Manhattan. Staying local is part of why it works: we know this market and we film at your business." },
];
