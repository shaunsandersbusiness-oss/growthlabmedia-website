// Every service, industry, area and guide page. To change a page, edit its entry here; to add one, add an entry.
// The address list (sitemap), the footer links and the structured data all follow automatically.
//
// Writing rules for this file:
//  - Only state facts that are true of Growth Lab Media. No invented numbers, clients or guarantees.
//  - Lead each section with the direct answer, then explain. Search engines and AI assistants quote the first lines.
//  - Each page must say something the others don't. No copy-paste pages with the town name swapped.

export type Page = {
  path: string;
  kind: 'service' | 'industry' | 'area' | 'guide' | 'case';
  nav: string; // short name used in links
  title: string; // browser tab and search result title (aim for under 60 characters)
  description: string; // search result description (aim for under 160 characters)
  h1: string;
  intro: string;
  sections: { h2: string; body: string[]; bullets?: string[] }[];
  faqs: { q: string; a: string }[];
  related: string[];
  areas?: string[]; // only for area pages
  // Case studies only. Keep every case study to the same shape: four facts, four numbers, and the same five
  // section headings (Where they started / What we did / The results / Why it worked / What these numbers do and don’t show).
  facts?: [string, string][];
  stats?: { value: string; label: string; note: string }[];
  statsNote?: string; // where the numbers come from and what periods they cover
};

const NORTH = ['Bergen County, NJ', 'Hudson County, NJ', 'Essex County, NJ', 'Passaic County, NJ', 'Morris County, NJ', 'Union County, NJ', 'Sussex County, NJ', 'Warren County, NJ'];
const CENTRAL = ['Middlesex County, NJ', 'Monmouth County, NJ', 'Somerset County, NJ', 'Hunterdon County, NJ', 'Mercer County, NJ'];
const NYC = ['Staten Island, NY', 'Brooklyn, NY', 'Manhattan, NY'];

export const PAGES: Page[] = [
  // ------------------------------------------------------------------ services
  {
    path: '/video-marketing',
    kind: 'service',
    nav: 'AI video marketing',
    title: 'AI Video Marketing for Local Service Businesses | NJ & NYC',
    description: 'We plan, shoot and edit video for local service businesses in NJ and NYC, then put it to work in ads and follow-up so it produces leads, not just views.',
    h1: 'AI video marketing for local service businesses in New Jersey and New York City',
    intro: 'Growth Lab Media plans, shoots and edits video for local service businesses, then uses that video in ads, landing pages and follow-up. The goal is that people in your area already know and trust you before they call.',
    sections: [
      {
        h2: 'What you get',
        body: ['Video is part of the Brand Foundation, the first part of our Local Growth Engine™, where the research, plan, scripts and content come together. Our own production team handles it, so you are not hiring a videographer and then working out what to do with the footage.'],
        bullets: [
          'We come out to your business and film you, your team and your work. You bring the expertise; we handle the scripting, filming and editing.',
          'A library of videos built for different jobs: introducing you, answering common customer questions, showing your work, and ads.',
          'Brand identity and messaging, so every video sounds like the same business.',
          'A plan for where each video goes: organic social, paid ads, your landing pages and your follow-up messages.',
        ],
      },
      {
        h2: 'Where AI comes in',
        body: ['We use AI to understand your customers and to build the plan, the SEO, the website and the strategy around them. That shapes the video and the ads, so they convert into booked appointments. We also use it to keep up with changes in trends and in your market, and adapt your marketing as they shift.'],
      },
      {
        h2: 'Why video on its own rarely pays for itself',
        body: [
          'A typical video agency delivers good-looking content and leaves you to figure out distribution. Nothing connects a view to a booked job, so there is no way to tell what the video earned.',
          'We build video as one part of a system. The same team that films you also runs the ads the video appears in, builds the page people land on, and sets up the follow-up when they enquire. That is how a video turns into an appointment on your calendar.',
        ],
      },
      {
        h2: 'Who this suits',
        body: ['Local businesses where trust decides who gets the call: contractors, HVAC, plumbing and electrical companies, roofers, landscapers, pool installers, auto shops and dental practices, and similar. We work with businesses doing roughly $250K or more a year that can commit to a 90-day build.'],
      },
    ],
    faqs: [
      { q: 'Do I need to write scripts or provide footage?', a: 'No. Our video production team handles the creative. We come out to your business for a day of filming, and we handle the scripting, editing and distribution.' },
      { q: 'Can I hire you for video only?', a: 'Video is built as part of the Local Growth Engine™, alongside ads, lead capture and follow-up. That is what makes it produce leads. The free Growth Audit is where we scope what your business actually needs.' },
      { q: 'Where do you film?', a: 'On location at your business. We are based in Staten Island and work across North and Central New Jersey, Staten Island, Brooklyn and Manhattan.' },
    ],
    related: ['/facebook-ads-for-local-businesses', '/lead-generation', '/marketing-for-contractors', '/local-business-marketing-guide'],
  },
  {
    path: '/facebook-ads-for-local-businesses',
    kind: 'service',
    nav: 'Facebook & Instagram ads',
    title: 'Facebook & Instagram Ads for Local Businesses | NJ & NYC',
    description: 'Paid ads for local service businesses, built around real video of your business and a landing page and follow-up system that turn clicks into booked appointments.',
    h1: 'Facebook and Instagram ads for local service businesses',
    intro: 'We run paid ad campaigns on Facebook and Instagram for local service businesses in New Jersey and New York City. The ads use video of your actual business, send people to a page built for that offer, and feed a follow-up system so enquiries get answered.',
    sections: [
      {
        h2: 'How our ad campaigns are built',
        body: ['Ads are half of the Attention Engine, the second part of the Local Growth Engine™ (the other half is SEO). Each campaign has three parts that are built together:'],
        bullets: [
          'The ad itself, made from video we film at your business. People see you, your team and your real work, not stock footage.',
          'A landing page written for that one offer, instead of sending traffic to a generic home page.',
          'Lead capture that drops every enquiry straight into your CRM, where follow-up starts automatically.',
        ],
      },
      {
        h2: 'Why most local ad campaigns leak money',
        body: [
          'The common set-up is an ads freelancer who runs campaigns with no content strategy, sends clicks to a generic page, and has no CRM or follow-up behind it. Leads arrive, nobody replies quickly, and the spend looks wasted.',
          'The fix is rarely a cleverer ad. It is making sure the ad, the page and the follow-up are owned by one team, so a problem at any stage gets noticed and fixed.',
        ],
      },
      {
        h2: 'What we report on',
        body: ['You see what was spent, how many leads came in, what each lead cost and which campaigns produced them. We track through to appointments in your pipeline, because a cheap lead that never books is not a result.'],
      },
    ],
    faqs: [
      { q: 'How long before ads produce leads?', a: 'Our full system takes about 90 days to build, launch and optimize. Month 1 is strategy and build, month 2 is launch and data gathering, and month 3 is optimization and scaling.' },
      { q: 'Is ad spend included in your fee?', a: 'Every system is custom-scoped during the Growth Audit, including how the ad budget is handled for your market. Pricing depends on your market, competition and growth goals.' },
      { q: 'Do you only run the ads, or also handle what happens after someone enquires?', a: 'Both. The same team builds the landing page, the CRM and the automated follow-up, so leads from the ads are contacted and booked.' },
    ],
    related: ['/video-marketing', '/lead-generation', '/crm-and-follow-up-automation', '/hvac-plumbing-electrical-marketing'],
  },
  {
    path: '/lead-generation',
    kind: 'service',
    nav: 'Lead generation',
    title: 'Lead Generation for Local Service Businesses | NJ & NYC',
    description: 'A complete lead-generation system for local service businesses: video, ads, landing pages and automated follow-up from one team, built in 90 days.',
    h1: 'Lead generation for local service businesses in NJ and NYC',
    intro: 'Growth Lab Media builds a complete lead-generation system for local service businesses, called the Local Growth Engine™. One team handles how people find you, how they enquire, how they are followed up and how the results are measured. Our goal for a client is 10 to 20 qualified appointments a month.',
    sections: [
      {
        h2: 'The four parts',
        body: ['Each part feeds the next, and all four are run by the same team.'],
        bullets: [
          'Brand Foundation: we use AI to research your customers and market, then build the plan and strategy, write the scripts and create the content.',
          'Attention Engine: ads and SEO put that content in front of the right local people, so when someone in your area needs what you do, you are the one they call.',
          'Conversion Mechanism: every enquiry is followed up automatically by text and email, with a way to book.',
          'Growth Loop: using the data and your feedback, we amplify what works, remove what doesn’t, and test new things.',
        ],
      },
      {
        h2: 'Why one system beats three vendors',
        body: [
          'Many owners end up with a video agency, an ads person and an automation tool that do not talk to each other. In our experience that typically costs $5,500 or more a month across the three, with nobody accountable for the result.',
          'When one team owns the whole pipeline, the message in the video matches the ad, the ad matches the page, and every enquiry gets a reply. That is where predictable lead flow comes from.',
        ],
      },
      {
        h2: 'What a client said',
        body: ['“15 qualified prospects in 2 weeks. Closed a $30K deal from the first batch. The Local Growth Engine™ actually works.” Jaime Sanchez, Vanguard AV, Hackensack, NJ.'],
      },
    ],
    faqs: [
      { q: 'What counts as a qualified lead?', a: 'Someone in your service area who needs what you sell and has asked to be contacted. We care about appointments that show up on your calendar, not form fills.' },
      { q: 'How many clients do you take on?', a: 'Five new businesses per quarter. We write the copy, shoot the video, build the CRM and manage the ads ourselves, so we limit intake to keep quality up.' },
      { q: 'Who is this a fit for?', a: 'Local service businesses, from contractors and HVAC companies to pool installers, auto shops and dental practices, in North or Central New Jersey, Staten Island, Brooklyn or Manhattan, doing about $250K or more in annual revenue, that are ready to commit to 90 days.' },
    ],
    related: ['/video-marketing', '/facebook-ads-for-local-businesses', '/crm-and-follow-up-automation', '/local-business-marketing-guide'],
  },
  {
    path: '/crm-and-follow-up-automation',
    kind: 'service',
    nav: 'CRM & follow-up automation',
    title: 'CRM & Lead Follow-Up Automation for Local Businesses',
    description: 'We set up your CRM, automated follow-up and appointment setting on GoHighLevel, so every lead gets a fast reply and a clear path to booking.',
    h1: 'CRM and lead follow-up automation for local service businesses',
    intro: 'We build and manage the follow-up side of your marketing: a CRM, automated replies, appointment setting and a pipeline you can actually read. Growth Lab Media is GoHighLevel certified, and we set the system up for you instead of handing you software to figure out.',
    sections: [
      {
        h2: 'What we set up',
        body: ['This is the Conversion Mechanism, the third part of the Local Growth Engine™. It exists because most lost leads are lost after they enquire, when nobody gets back to them in time.'],
        bullets: [
          'A CRM with a pipeline that matches how your business really sells, from new lead to booked to won.',
          'Automated follow-up by text and email, so a new enquiry hears back straight away, including outside office hours.',
          'Appointment setting, with a calendar your leads can book into.',
          'Reporting on how many leads came in, how many booked, and how many became customers.',
        ],
      },
      {
        h2: 'Why buying the tool is not enough',
        body: [
          'Automation software is good technology, but on its own it has no strategy behind it and you have to do all the set-up yourself. Owners tell us they pay for a tool every month and use a fraction of it.',
          'We connect the follow-up to the ads and video that generate the leads, so the first message a lead receives matches what they just watched and asked about.',
        ],
      },
      {
        h2: 'What you can see at any time',
        body: ['You should never have to ask how the marketing is going. The pipeline shows each lead and where they stand, the calendar shows booked appointments, and the reporting ties both back to the campaigns that produced them.'],
      },
    ],
    faqs: [
      { q: 'Which CRM do you use?', a: 'GoHighLevel. We are GoHighLevel certified and build each client their own account with their own pipeline, calendars and follow-up.' },
      { q: 'Do I have to set anything up myself?', a: 'No. We build the pipeline, the automations and the calendar, and connect them to your ads and landing pages.' },
      { q: 'We already get leads. Can you just fix our follow-up?', a: 'Follow-up is built as part of the complete system. The free Growth Audit reviews your current ads, content, CRM and follow-up and shows where leads are being lost.' },
    ],
    related: ['/lead-generation', '/facebook-ads-for-local-businesses', '/dental-practice-marketing', '/local-business-marketing-guide'],
  },

  // ------------------------------------------------------------------ industries
  {
    path: '/marketing-for-contractors',
    kind: 'industry',
    nav: 'Contractors & home services',
    title: 'Marketing for Contractors & Home Services | NJ & NYC',
    description: 'Lead generation for contractors, roofers, remodelers, landscapers and pool installers in NJ and NYC: video of your real work, local ads and follow-up that books estimates.',
    h1: 'Marketing for contractors and home service businesses',
    intro: 'We build lead-generation systems for contractors, roofers, remodelers, landscapers, pool installers and other home service businesses in New Jersey and New York City. Homeowners hire the company they trust, so the system starts with video of your real work and crew, then uses local ads and fast follow-up to book estimates.',
    sections: [
      {
        h2: 'The problem most contractors describe to us',
        body: [
          'Work comes in waves. Referrals are great until they slow down, and then the calendar has gaps. Paid lead services sell the same lead to several companies, so you race competitors to the phone and compete on price.',
          'What is missing is a pipeline you own: people in your towns who have seen your work, recognise your name and contact you directly.',
        ],
      },
      {
        h2: 'What we build for a contractor',
        body: [],
        bullets: [
          'Video of finished jobs, your crew and you explaining how you work. We come out to your jobs and film it.',
          'Ad campaigns aimed at homeowners in the specific towns and counties you want to work in.',
          'A landing page for each service you want more of, with a simple way to request an estimate.',
          'Automatic follow-up by text and email, so an enquiry at 9pm still gets a reply, and a calendar for booking the estimate.',
          'A pipeline showing every lead from first contact to signed job.',
        ],
      },
      {
        h2: 'Seasonal trades',
        body: ['Roofing, landscaping and exterior work all have busy and quiet months. Because the content library and the follow-up are already built, the system keeps you in front of local homeowners through the slow season, so the pipeline is not starting from zero when demand returns.'],
      },
    ],
    faqs: [
      { q: 'Are the leads exclusive to my business?', a: 'Yes. The leads come from your own ads, pages and videos and go into your own CRM. They are not sold to anyone else.' },
      { q: 'Which trades do you work with?', a: 'General contractors, remodeling, roofing, landscaping, pool installation and other home services, along with HVAC, plumbing and electrical companies.' },
      { q: 'How big does my company need to be?', a: 'We work with businesses doing about $250K or more in annual revenue, that can commit to a 90-day build.' },
    ],
    related: ['/hvac-plumbing-electrical-marketing', '/video-marketing', '/lead-generation', '/north-jersey-marketing-agency'],
  },
  {
    path: '/hvac-plumbing-electrical-marketing',
    kind: 'industry',
    nav: 'HVAC, plumbing & electrical',
    title: 'HVAC, Plumbing & Electrician Marketing | NJ & NYC',
    description: 'Marketing for HVAC, plumbing and electrical companies in NJ and NYC. Video, local ads and instant follow-up that turn urgent searches into booked jobs.',
    h1: 'Marketing for HVAC, plumbing and electrical companies',
    intro: 'We build lead-generation systems for HVAC, plumbing and electrical companies in New Jersey and New York City. These trades win on speed and trust: the company that is recognised and replies first usually gets the job. Our system is built around both.',
    sections: [
      {
        h2: 'Two kinds of customer, two kinds of marketing',
        body: [
          'Emergency work is decided in minutes. Someone has no heat or a leak, and they contact whoever they already know or whoever answers first. Planned work, such as a new system, a repipe or a panel upgrade, is researched over days or weeks.',
          'We build for both. Ongoing video and local ads make your name familiar before anything breaks. Fast automated follow-up makes sure that when someone does reach out, they hear back immediately.',
        ],
      },
      {
        h2: 'What we build',
        body: [],
        bullets: [
          'Video that shows your technicians, explains common problems and answers the questions customers ask before they book.',
          'Local ad campaigns for the services with the best margins, in the towns you want to serve.',
          'Landing pages with a clear way to request service or a quote.',
          'Instant text and email follow-up, appointment booking, and a pipeline that tracks every job from enquiry to completion.',
        ],
      },
      {
        h2: 'Evening out the seasons',
        body: ['Heating and cooling demand spikes with the weather. We plan campaigns ahead of each season and use the quieter months to promote maintenance and planned replacements, which smooths out the calendar.'],
      },
    ],
    faqs: [
      { q: 'Can you help us get more high-ticket installs, not just service calls?', a: 'Yes. We build separate campaigns and landing pages for the services you want more of, so budget goes toward the work with the best return.' },
      { q: 'What happens when a lead comes in after hours?', a: 'The follow-up system replies automatically by text and email and offers a way to book, so the enquiry is not waiting until morning.' },
      { q: 'Do you serve my area?', a: 'We work with businesses across North and Central New Jersey, Staten Island, Brooklyn and Manhattan.' },
    ],
    related: ['/marketing-for-contractors', '/facebook-ads-for-local-businesses', '/crm-and-follow-up-automation', '/central-jersey-marketing-agency'],
  },
  {
    path: '/dental-practice-marketing',
    kind: 'industry',
    nav: 'Dental practices',
    title: 'Dental Practice Marketing | New Patients | NJ & NYC',
    description: 'New-patient marketing for dental practices in NJ and NYC: video that builds trust, local ads, and follow-up that turns enquiries into booked visits.',
    h1: 'Marketing for dental practices that want more new patients',
    intro: 'We build new-patient systems for dental practices in New Jersey and New York City. Choosing a dentist is a decision about trust, so it starts with video that lets people meet the dentist and the team, then uses local ads and prompt follow-up to turn enquiries into booked visits.',
    sections: [
      {
        h2: 'Where practices lose new patients',
        body: [
          'Most practices we talk to already get enquiries. The loss happens afterwards: a form or a call comes in while the front desk is busy with patients in the office, nobody follows up that day, and the person books somewhere else.',
          'The front desk is not the problem. They need a system that replies for them straight away and puts the enquiry in front of them when they are free.',
        ],
      },
      {
        h2: 'What we build for a dental practice',
        body: [],
        bullets: [
          'Video introducing the dentist and team, and explaining the treatments you most want to grow, such as implants, clear aligners or cosmetic work.',
          'Local ad campaigns for those specific treatments, each with its own landing page.',
          'Automatic text and email follow-up for every new enquiry, with online booking.',
          'One list the front desk works from: new enquiry, contacted, booked, showed.',
          'Monthly reporting on enquiries, bookings and show rates.',
        ],
      },
      {
        h2: 'A result from a dental practice',
        body: ['For World Smiles NYC, we built the website, the ad campaigns and the text and email follow-up. In under a month, their lead campaign produced 40 leads at $20.77 each and 5 qualified appointments from $830.91 in ad spend. The full numbers are in the World Smiles case study, linked below.'],
      },
      {
        h2: 'Growing the treatments you want, not just the schedule',
        body: ['A full hygiene schedule and a full treatment schedule are different goals. We build separate campaigns for the higher-value treatments you want more of, so the budget goes toward the cases that matter most to the practice.'],
      },
      {
        h2: 'Built around your front desk',
        body: ['We set the follow-up up around how your front desk already works, so new enquiries show up as people to call back and nothing depends on someone remembering to check a form inbox.'],
      },
    ],
    faqs: [
      { q: 'Can you promote specific treatments rather than the practice in general?', a: 'Yes. Campaigns and landing pages are built around the specific treatments you want more of.' },
      { q: 'Will my front desk have to set up new software?', a: 'No. We build and manage the system. Your team works from a list of new enquiries and a calendar of booked visits.' },
      { q: 'Does the dentist have to be on camera?', a: 'It works best when patients can meet the dentist before they visit, and we come to the practice and make the filming easy. We handle the scripting, filming and editing.' },
      { q: 'Do you work with practices outside NJ and NYC?', a: 'No. We focus on North and Central New Jersey, Staten Island, Brooklyn and Manhattan.' },
    ],
    related: ['/case-studies/world-smiles', '/crm-and-follow-up-automation', '/video-marketing', '/nyc-marketing-agency'],
  },

  // ------------------------------------------------------------------ areas
  {
    path: '/north-jersey-marketing-agency',
    kind: 'area',
    nav: 'North Jersey',
    areas: NORTH,
    title: 'North Jersey Marketing Agency for Local Service Businesses',
    description: 'Marketing for local service businesses in Bergen, Hudson, Essex, Passaic, Morris, Union, Sussex and Warren counties. Video, ads and follow-up from one team.',
    h1: 'Marketing agency for local service businesses in North Jersey',
    intro: 'Growth Lab Media works with local service businesses across North Jersey: Bergen, Hudson, Essex, Passaic, Morris, Union, Sussex and Warren counties. We build one system that covers video, ads, lead capture and follow-up, and we come to you for the shoot.',
    sections: [
      {
        h2: 'Where we work in North Jersey',
        body: [
          'North Jersey is the largest part of our client base. We work with businesses serving towns such as Saddle River, Ridgewood and Paramus in Bergen County, and Short Hills, Montclair, West Orange and Livingston in Essex County, as well as Summit in Union County.',
          'One of our clients, Vanguard AV, is based in Hackensack. Owner Jaime Sanchez told us: “15 qualified prospects in 2 weeks. Closed a $30K deal from the first batch.”',
        ],
      },
      {
        h2: 'Why local focus matters here',
        body: ['North Jersey is dense and competitive, and neighbouring towns can be very different markets. Ads and video that name the towns you serve and show real local work do better than generic campaigns. Because we only work in this region, we build every campaign for it.'],
      },
      {
        h2: 'What we do',
        body: ['Our Local Growth Engine™ has four parts: Brand Foundation (research, plan, strategy, scripts and content), Attention Engine (ads and SEO), Conversion Mechanism (automated follow-up by text and email) and Growth Loop (amplify what works, remove what doesn’t, test new things). It takes about 90 days to build, launch and optimize.'],
      },
    ],
    faqs: [
      { q: 'Do you come to our location?', a: 'Yes. We are based in Staten Island and film on location at your business anywhere in North Jersey.' },
      { q: 'Which North Jersey counties do you serve?', a: 'Bergen, Hudson, Essex, Passaic, Morris, Union, Sussex and Warren counties.' },
      { q: 'What kinds of businesses do you work with?', a: 'Local service businesses: contractors, HVAC, plumbing and electrical companies, roofers, landscapers, pool installers, auto shops and dental practices, and similar.' },
    ],
    related: ['/central-jersey-marketing-agency', '/nyc-marketing-agency', '/marketing-for-contractors', '/lead-generation'],
  },
  {
    path: '/central-jersey-marketing-agency',
    kind: 'area',
    nav: 'Central Jersey',
    areas: CENTRAL,
    title: 'Central Jersey Marketing Agency for Local Service Businesses',
    description: 'Marketing for local service businesses in Middlesex, Monmouth, Somerset, Hunterdon and Mercer counties. Video, local ads and follow-up from one team.',
    h1: 'Marketing agency for local service businesses in Central Jersey',
    intro: 'Growth Lab Media works with local service businesses across Central Jersey: Middlesex, Monmouth, Somerset, Hunterdon and Mercer counties. One team handles your video, ads, lead capture and follow-up, built as a single system over 90 days.',
    sections: [
      {
        h2: 'Where we work in Central Jersey',
        body: ['We work with businesses serving Monmouth County towns such as Manalapan, Marlboro and Freehold, across Middlesex County, and out through Somerset, Hunterdon and Mercer counties. Staten Island, where we are based, is a short drive from most of the region.'],
      },
      {
        h2: 'What Central Jersey businesses ask us for',
        body: [
          'The owners we meet here usually have a good reputation and steady referrals, and want growth they can plan around instead of depending on word of mouth. Many have tried an ads freelancer or a video shoot before and could not tell what it produced.',
          'We replace separate vendors with one accountable team, and report on leads, appointments and cost per lead so you can see what the spend returned.',
        ],
      },
      {
        h2: 'How the engagement works',
        body: ['It starts with a free 45-minute Local Growth Audit, where we review your ads, content, CRM and follow-up. If we are a fit, month 1 is strategy and build, month 2 is launch and data gathering, and month 3 is optimization and scaling.'],
      },
    ],
    faqs: [
      { q: 'Which Central Jersey counties do you serve?', a: 'Middlesex, Monmouth, Somerset, Hunterdon and Mercer counties.' },
      { q: 'Do you work in South Jersey?', a: 'No. We focus on North and Central New Jersey, plus Staten Island, Brooklyn and Manhattan.' },
      { q: 'How do we start?', a: 'Book a free Local Growth Audit. It is a 45-minute call with no obligation.' },
    ],
    related: ['/north-jersey-marketing-agency', '/nyc-marketing-agency', '/hvac-plumbing-electrical-marketing', '/lead-generation'],
  },
  {
    path: '/nyc-marketing-agency',
    kind: 'area',
    nav: 'Staten Island, Brooklyn & Manhattan',
    areas: NYC,
    title: 'Marketing Agency in Staten Island, Brooklyn & Manhattan',
    description: 'Staten Island-based marketing agency for local service businesses in Staten Island, Brooklyn and Manhattan. Video, ads, CRM and follow-up from one team.',
    h1: 'Marketing agency for local service businesses in Staten Island, Brooklyn and Manhattan',
    intro: 'Growth Lab Media is based in Staten Island and works with local service businesses in Staten Island, Brooklyn and Manhattan. We build one system for video, ads, lead capture and follow-up, so you have a single team accountable for bringing in appointments.',
    sections: [
      {
        h2: 'Where we work in New York City',
        body: ['Staten Island is home. In Brooklyn we work with businesses serving neighbourhoods such as Bay Ridge, Bensonhurst and Dyker Heights, and we work with practices and service businesses in Manhattan. We do not currently take clients in Queens or the Bronx.'],
      },
      {
        h2: 'Marketing a local business in the city',
        body: [
          'City customers have a lot of choice within a few blocks, and they decide quickly. Being recognised matters more than being the cheapest: people call the business they have already seen and feel they know.',
          'That is why we lead with video of your real people and premises, target ads tightly to the neighbourhoods you serve, and make sure every enquiry gets an immediate reply.',
        ],
      },
      {
        h2: 'How we start',
        body: ['Everything begins with a free 45-minute Local Growth Audit. We review your current ads, content, CRM and follow-up, and map what a complete system would look like for your trade and your neighbourhoods. We take on five new businesses per quarter.'],
      },
    ],
    faqs: [
      { q: 'Where are you located?', a: 'Growth Lab Media is based in Staten Island, New York.' },
      { q: 'Which boroughs do you serve?', a: 'Staten Island, Brooklyn and Manhattan, along with North and Central New Jersey.' },
      { q: 'Can we meet in person?', a: 'Yes. We film on location at your business, and the first step is a free 45-minute Local Growth Audit call.' },
    ],
    related: ['/north-jersey-marketing-agency', '/central-jersey-marketing-agency', '/dental-practice-marketing', '/video-marketing'],
  },

  // ------------------------------------------------------------------ case studies
  // Only numbers we can show a source for. Say what was measured, over what period, and what it does NOT show.
  {
    path: '/case-studies/world-smiles',
    kind: 'case',
    nav: 'World Smiles NYC',
    title: 'World Smiles NYC Case Study: 40 Dental Leads in Under a Month',
    description: 'How World Smiles NYC, a dental practice, got 40 leads at $20.77 each and 5 qualified appointments in under a month from $830.91 in ads.',
    h1: 'World Smiles NYC: 40 leads and 5 qualified appointments in under a month',
    intro: 'World Smiles NYC is a dental practice in New York City. We built them the full system: a website, ad campaigns, and automatic follow-up by text and email. In under a month, the lead campaign brought in 40 leads at $20.77 each, and 5 became qualified appointments.',
    facts: [
      ['Client', 'World Smiles NYC'],
      ['Business', 'Dental practice, New York City'],
      ['What we built', 'Website, ads, text and email follow-up'],
      ['Timeframe', 'Under one month'],
    ],
    stats: [
      { label: 'Leads', value: '40', note: 'from one campaign' },
      { label: 'Cost per lead', value: '$20.77', note: '$830.91 total ad spend' },
      { label: 'Qualified appointments', value: '5', note: 'from the ads, 1 in 8 leads' },
      { label: 'Per qualified appointment', value: '$166', note: 'in ad spend' },
    ],
    statsNote: 'Source: the World Smiles lead campaign in Meta Ads, campaign to date as of November 29, 2026 (6,160 people reached, 12,813 impressions). Qualified appointments are counted by Growth Lab Media.',
    sections: [
      {
        h2: 'Where they started',
        body: ['World Smiles needed a dependable way to bring in new patients, and one place to see what their marketing was producing. The pieces had to work together: somewhere to send people, a way to reach them, and a way to follow up.'],
      },
      {
        h2: 'What we did',
        body: ['We put every part of the Local Growth Engine™ in place, run by one team:'],
        bullets: [
          'A website for the practice.',
          'Ad campaigns on Facebook and Instagram aimed at new patients.',
          'A conversion mechanism: every enquiry is followed up automatically by text and email.',
          'One system that keeps leads, appointments and results in one place.',
        ],
      },
      {
        h2: 'The results',
        body: [
          'In under a month, the lead campaign spent $830.91 and produced 40 leads, a cost of $20.77 per lead. Five of those leads became qualified appointments, which works out to about $166 in ad spend per qualified appointment.',
          'Beyond the ads, World Smiles is also getting organic enquiries from people who found the practice through AI assistants, and its Instagram following is growing. Those are counted separately from the ad numbers above.',
        ],
      },
      {
        h2: 'Why it worked',
        body: ['A lead is only a name and a number until someone replies. Because every enquiry gets an automatic text and email with a way to book, leads are not left waiting while the front desk is busy with patients. That is the difference between 40 form fills and 5 appointments on the calendar.'],
      },
      {
        h2: 'What these numbers do and don’t show',
        body: ['These are the campaign’s results to date: leads, cost and qualified appointments. They do not include treatment revenue, and the organic enquiries and Instagram growth are described without figures. The campaign is still running.'],
      },
    ],
    faqs: [
      { q: 'How long did this take?', a: 'Under one month from the campaign starting.' },
      { q: 'What did the ads cost per lead?', a: '$20.77. The campaign spent $830.91 and produced 40 leads.' },
      { q: 'How many leads turned into appointments?', a: 'Five qualified appointments from 40 leads, which is about $166 of ad spend per qualified appointment. Enquiries that came through AI assistants are counted separately.' },
    ],
    related: ['/dental-practice-marketing', '/facebook-ads-for-local-businesses', '/crm-and-follow-up-automation', '/case-studies/aker'],
  },
  {
    path: '/case-studies/aker',
    kind: 'case',
    nav: 'Aker',
    title: 'Aker Case Study: 17,378 Views and 12,913 People in 30 Days',
    description: 'How Aker went from 61 Instagram views to 17,378 in 30 days, reaching 12,913 people, by building brand awareness with short video before running ads.',
    h1: 'Aker: 17,378 views and 12,913 people reached in 30 days',
    intro: 'Before we started, almost nobody was seeing Aker online: 61 views from 5 people. Thirty days of short video later, 12,913 people had seen them. This is the Brand Foundation, the first part of the Local Growth Engine™: people need to know who you are before ads can work.',
    facts: [
      ['Client', 'Aker'],
      ['Focus', 'Brand awareness'],
      ['What we did', 'Short video for Instagram'],
      ['Timeframe', '30 days'],
    ],
    stats: [
      { label: 'Views', value: '17,378', note: 'up from 61' },
      { label: 'People reached', value: '12,913', note: 'up from 5' },
      { label: 'Views on Reels', value: '17K', note: 'up from 12' },
      { label: 'Views from followers', value: '6,389', note: 'up from 7' },
    ],
    statsNote: 'Source: Aker’s Instagram dashboard. Before: August 24 to September 10. After: the 30 days from October 23 to November 21.',
    sections: [
      {
        h2: 'Where they started',
        body: ['In late August and early September, Aker’s Instagram had 61 views in total, from 5 people. Short video had produced 12 of them. Whatever the quality of the work, almost nobody was seeing it.'],
      },
      {
        h2: 'What we did',
        body: ['We started with the Brand Foundation of the Local Growth Engine™: short video content, published consistently as Instagram Reels, built to introduce the business to people who had never heard of it.'],
      },
      {
        h2: 'The results',
        body: ['In the 30 days to November 21, Aker’s content was seen 17,378 times by 12,913 people. Reels went from 12 views to about 17,000 and account for nearly all of the growth. Posts and stories grew too, to 423 and 351 views.'],
      },
      {
        h2: 'Why it worked',
        body: ['Before you run ads, people need to know who you are. An ad from a business someone has already seen a few times gets a very different response from an ad by a stranger. Building that recognition first is what makes the later stages, ads and follow-up, cheaper and more effective.'],
      },
      {
        h2: 'What these numbers do and don’t show',
        body: ['These are views and people reached, not leads or sales. They show that Aker went from unseen to seen by thousands of people in a month. Turning that attention into enquiries and booked work is the job of the next stages.'],
      },
    ],
    faqs: [
      { q: 'How long did this take?', a: 'The results cover 30 days, from October 23 to November 21. The “before” numbers cover August 24 to September 10.' },
      { q: 'Were these results from paid ads?', a: 'This case study is about brand awareness from short video. We build awareness first because ads work better once people already recognise the business.' },
      { q: 'Does awareness turn into customers?', a: 'On its own, no. Views are the first step. The system then uses ads, landing pages and automatic follow-up to turn that attention into booked appointments.' },
    ],
    related: ['/video-marketing', '/lead-generation', '/case-studies/world-smiles', '/local-business-marketing-guide'],
  },

  // ------------------------------------------------------------------ guide
  {
    path: '/local-business-marketing-guide',
    kind: 'guide',
    nav: 'How local service businesses get more leads',
    title: 'How Local Service Businesses Get More Leads: A Plain Guide',
    description: 'Straight answers for local service business owners: how to get more leads, agency versus separate vendors, how long marketing takes and what to ask before hiring.',
    h1: 'How local service businesses get more leads: straight answers',
    intro: 'This guide answers the questions local service business owners ask us most, in plain words. It is written by Growth Lab Media, a marketing agency for local service businesses in New Jersey and New York City, and reflects how we work and what we see with clients.',
    sections: [
      {
        h2: 'How does a local service business get more leads?',
        body: [
          'By doing four things together: becoming known in your area, giving people an easy way to enquire, replying to every enquiry fast, and measuring what worked. Most businesses do one or two of these and wonder why results are uneven.',
          'In practice that means video and content that show who you are, ads aimed at the towns you serve, a landing page for each service, automatic follow-up by text and email, and a pipeline that tracks each lead to a booked job.',
        ],
      },
      {
        h2: 'Why am I getting leads but not customers?',
        body: ['Usually because of what happens after the enquiry. Leads who wait hours for a reply book with someone else. The other common cause is leads who know nothing about you when they enquire, so they compare you on price alone. Faster follow-up fixes the first; video that builds trust before the call fixes the second.'],
      },
      {
        h2: 'Should I hire one agency or separate specialists?',
        body: [
          'Separate specialists can each be good at their job and still fail as a group. A video agency makes content with no plan for distribution. An ads freelancer sends traffic to a generic page with no follow-up behind it. An automation tool sits half set-up. In our experience that combination typically costs $5,500 or more a month with nobody accountable for the outcome.',
          'One team that owns the full pipeline costs less to manage and can be held to a single result. The trade-off is that you are relying on one partner, so check that they genuinely do every part in-house.',
        ],
      },
      {
        h2: 'How long does marketing take to work?',
        body: ['Plan on about 90 days for a complete system. In our process, month 1 is strategy and build, month 2 is launch and data gathering, and month 3 is optimization and scaling. Individual campaigns can produce leads sooner, but anyone promising a full pipeline in a week or two is skipping steps.'],
      },
      {
        h2: 'What should I ask a marketing agency before hiring them?',
        body: [],
        bullets: [
          'Who actually does the work: your own team, or contractors you pass it to?',
          'What happens to a lead in the first five minutes after they enquire?',
          'Will I own the ad accounts, the CRM and the content if we stop working together?',
          'What will you report on: clicks and views, or leads, appointments and cost per lead?',
          'How many clients do you take on at once, and who is my day-to-day contact?',
          'How long before I should expect results, and what happens in each month?',
        ],
      },
      {
        h2: 'Is my business big enough to hire a marketing agency?',
        body: ['A full system makes sense once the business is established and can handle more work. We work with local service businesses doing about $250K or more a year. Below that, the better investment is usually getting the basics right: a complete Google Business Profile, asking every happy customer for a review, and replying to every enquiry the same day.'],
      },
    ],
    faqs: [
      { q: 'What is the Local Growth Engine™?', a: 'It is Growth Lab Media’s system for local service businesses. It has four parts run by one team: Brand Foundation (research, plan, strategy, scripts and content), Attention Engine (ads and SEO), Conversion Mechanism (automated follow-up by text and email) and Growth Loop (amplify what works, remove what doesn’t, test new things).' },
      { q: 'How much does local business marketing cost?', a: 'It depends on your market, competition and goals. Owners who piece it together from separate vendors typically spend $5,500 or more a month across video, ads and automation. We scope each system individually during a free Growth Audit.' },
      { q: 'Where does Growth Lab Media work?', a: 'North and Central New Jersey, Staten Island, Brooklyn and Manhattan. The agency is based in Staten Island, New York.' },
    ],
    related: ['/lead-generation', '/video-marketing', '/facebook-ads-for-local-businesses', '/crm-and-follow-up-automation'],
  },
];
