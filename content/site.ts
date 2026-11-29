// The facts about the business, in one place. Page titles, search descriptions, the business details search engines
// read (structured data), the sitemap and llms.txt are all generated from this file and content/pages.ts.
export const SITE = {
  url: 'https://www.growthlabmedia.com',
  name: 'Growth Lab Media',
  legalName: 'Growth Lab Media',
  tagline: 'From invisible to inevitable.',
  email: 'hello@growthlabmedia.com',
  founder: 'Shaun Sanders',
  founderLinkedIn: 'https://www.linkedin.com/in/shaunsanders/',
  instagram: 'https://www.instagram.com/_shaunsanders/',
  base: { city: 'Staten Island', region: 'NY', country: 'US' },
  system: 'Local Growth Engine™',
  summary:
    'Growth Lab Media is a marketing agency based in Staten Island, New York, that builds complete lead-generation systems for local service businesses in North and Central New Jersey, Staten Island, Brooklyn and Manhattan. Its Local Growth Engine™ combines video production, paid ads, lead capture, follow-up automation and reporting under one team, built over a 90-day implementation.',
  // Service area: North and Central New Jersey counties, plus three New York City boroughs.
  areas: [
    'Bergen County, NJ', 'Hudson County, NJ', 'Essex County, NJ', 'Passaic County, NJ', 'Morris County, NJ', 'Union County, NJ', 'Sussex County, NJ', 'Warren County, NJ',
    'Middlesex County, NJ', 'Monmouth County, NJ', 'Somerset County, NJ', 'Hunterdon County, NJ', 'Mercer County, NJ',
    'Staten Island, NY', 'Brooklyn, NY', 'Manhattan, NY',
  ],
  services: ['Video marketing', 'Facebook and Instagram advertising', 'Lead generation', 'CRM and follow-up automation', 'Appointment setting', 'Marketing analytics and reporting'],
};

export const HOME = {
  title: 'Growth Lab Media | Local Business Marketing Agency, NJ & NYC',
  description:
    'One team for video, ads, lead capture and follow-up. We build lead-generation systems for local service businesses in New Jersey and New York City.',
};
export const BOOK = {
  title: 'Book a Free Local Growth Audit | Growth Lab Media',
  description:
    'A free 45-minute audit of your ads, content, CRM and follow-up. See where leads are being lost and what a complete system looks like for your trade.',
};

export const HOME_FAQS = [
  { q: 'How is this different from hiring multiple agencies?', a: "Instead of managing 3 different vendors (video, ads, automation) who don't talk to each other, you get one integrated team. We align every stage of the funnel so your messaging, targeting, and follow-up work in perfect harmony." },
  { q: "What does '90-day implementation' mean exactly?", a: "It takes about 90 days to build, launch, and optimize a complete system. Month 1 is strategy and build. Month 2 is launch and data gathering. Month 3 is optimization and scaling. We don't do quick fixes; we build engines." },
  { q: 'Why only 5 clients per quarter?', a: 'Building a local growth engine requires deep attention. We write the copy, shoot the video, build the CRM, and manage the ads. To maintain our quality standards and results, we strictly limit our intake.' },
  { q: 'Do I need to provide the content?', a: 'No. Our video production team handles the creative. We just need your expertise for a shoot day, and we handle the editing, scripting, and distribution.' },
  { q: 'What happens after the 90-day implementation?', a: "Most clients stay on as long-term growth partners. We switch from 'build mode' to 'scale mode', continuously optimizing ads and expanding into new territories." },
  { q: 'How much does the Local Growth Engine cost?', a: 'Pricing depends on your market, competition, and growth goals. Every system is custom-scoped during your Growth Audit. What we can tell you: most clients replace $5,500+/mo in fragmented vendor spend with one integrated investment — and see measurably better results.' },
  { q: 'Do you work with businesses outside NJ and NYC?', a: "Right now, we're focused exclusively on the NJ and NYC metro area: North and Central New Jersey, Staten Island, Brooklyn and Manhattan. This hyper-local focus is what makes the system work. We know your market, your competitors, and your customers." },
];
