// The legal and policy pages. Edit the words here; the pages, footer links and sitemap follow.
//
// IMPORTANT: these were drafted to describe what the website and the client app actually do. They are not legal
// advice. A lawyer should review them, and they must be updated whenever what we collect or how we use it changes
// (a new tracking tool, a new form, a new text-message programme, a payment processor).
//
// Facts these pages rely on (check them when anything changes):
//  - The website sets no cookies of its own and runs no analytics or advertising trackers.
//  - The only third-party tool that may set cookies is the booking calendar (GoHighLevel / LeadConnector) on /book.
//  - Two choices are saved in the visitor's own browser (localStorage), not on our servers: pause animations, and
//    whether the booking calendar may load.
//  - Fonts load from Google Fonts. The site is hosted on Vercel.
import { SITE } from './site';

export type Legal = {
  path: string;
  nav: string;
  title: string;
  description: string;
  h1: string;
  updated: string;
  intro: string;
  controls?: boolean; // show the privacy and animation switches on this page
  sections: { h2: string; body?: string[]; bullets?: string[] }[];
};

const UPDATED = 'November 30, 2026';
const CONTACT = `Email ${SITE.email} or call ${SITE.phone}.`;

export const LEGAL: Legal[] = [
  {
    path: '/privacy',
    nav: 'Privacy Policy',
    title: 'Privacy Policy | Growth Lab Media',
    description: 'What information Growth Lab Media collects on this website and in its client app, how it is used, who it is shared with, and the choices you have.',
    h1: 'Privacy Policy',
    updated: UPDATED,
    intro: 'This policy explains what information Growth Lab Media (“we”, “us”) collects through this website and our client app, how we use it, and the choices you have. We have tried to write it in plain words.',
    sections: [
      {
        h2: 'Who we are',
        body: [`Growth Lab Media is a marketing agency based in Staten Island, New York. ${CONTACT}`],
      },
      {
        h2: 'Information we collect',
        bullets: [
          'Information you give us: when you book a Growth Audit or contact us, we collect what you enter, such as your name, business name, email address, phone number and anything you tell us about your business.',
          'Information from the booking calendar: our booking calendar is provided by GoHighLevel (LeadConnector). When it loads, it may collect technical information such as your IP address and may set cookies. See our Cookie Policy.',
          'Technical information: our hosting provider, Vercel, keeps standard server logs (such as IP address, browser type and the pages requested) to run and protect the site.',
          'Client app: if you are a client or a member of a client’s team, the app holds your name, email address, a securely stored password, your messages with us, videos and feedback, and notification settings.',
          'Information about our clients’ customers: as part of our service, we handle enquiries (“leads”) on behalf of our clients, such as a lead’s name, phone number, email address and what they asked about. We handle this on our clients’ instructions. If you contacted one of our clients, that business is responsible for your information and you should contact them first.',
        ],
      },
      {
        h2: 'What we do not do',
        bullets: [
          'We do not sell your personal information.',
          'We do not share your personal information for cross-context behavioural advertising.',
          'We do not share mobile phone numbers or text-message consent with third parties or affiliates for their marketing or promotional purposes.',
          'This website does not run analytics or advertising trackers.',
        ],
      },
      {
        h2: 'How we use information',
        bullets: [
          'To respond to you, schedule and hold your Growth Audit, and send appointment confirmations and reminders.',
          'To provide our services to clients, including running the client app.',
          'To send messages about our services to people who have asked to hear from us. You can opt out at any time.',
          'To keep the website and app secure, prevent abuse and meet our legal obligations.',
        ],
      },
      {
        h2: 'Text messages (SMS)',
        body: [
          'If you give us your mobile number and agree to receive texts, we may text you about your appointment and your enquiry. Message frequency varies. Message and data rates may apply.',
          'You can opt out at any time by replying STOP. Reply HELP for help, or contact us using the details above. Agreeing to receive texts is not a condition of buying anything from us.',
          'We do not sell or share your mobile number or your text-message opt-in with third parties or affiliates for their marketing or promotional purposes. Text-message opt-in data and consent are not shared with any third parties, apart from the service providers that deliver the messages for us.',
        ],
      },
      {
        h2: 'Who we share information with',
        body: ['We share information only with service providers that help us run our business, and only as needed for that purpose:'],
        bullets: [
          'GoHighLevel (LeadConnector): booking calendar, customer records, email and text messaging.',
          'Vercel: website and app hosting.',
          'Neon: the app’s database.',
          'Anthropic: the AI features in the client app. Content is sent to be processed and is not used by us for advertising.',
          'Meta (Facebook and Instagram): when we run advertising for clients.',
          'Google: fonts on this website, and email.',
          'We may also disclose information if the law requires it, or to protect our rights, our clients or the public.',
        ],
      },
      {
        h2: 'How long we keep information',
        body: ['We keep information for as long as we need it for the purposes above: for enquiries, while we are in contact and for a reasonable period afterwards; for clients, for the length of our agreement and as needed afterwards for legal, tax and accounting reasons. You can ask us to delete your information sooner.'],
      },
      {
        h2: 'Your choices and rights',
        body: [
          'You can ask us for a copy of the personal information we hold about you, ask us to correct it, or ask us to delete it. You can opt out of marketing emails using the link in any email, and out of texts by replying STOP.',
          'Depending on where you live, you may have additional rights under state privacy law, including the right to opt out of the sale or sharing of personal information. We do not sell or share personal information in that sense. We will not treat you differently for using any of these rights.',
          `To make a request, ${CONTACT.charAt(0).toLowerCase()}${CONTACT.slice(1)} We may need to confirm your identity before acting on it. See also Your Privacy Choices.`,
        ],
      },
      {
        h2: 'Browser privacy signals',
        body: ['If your browser sends a Global Privacy Control signal, this website does not load the third-party booking calendar until you choose to load it.'],
      },
      {
        h2: 'Security',
        body: ['We use reasonable safeguards to protect information, including encrypted connections, securely stored passwords, limits on sign-in attempts and access controls in the client app so that each client sees only their own business. No system is completely secure, and we cannot guarantee absolute security.'],
      },
      {
        h2: 'Children',
        body: ['Our website and services are for businesses. They are not directed at children under 13, and we do not knowingly collect personal information from them.'],
      },
      {
        h2: 'Changes to this policy',
        body: ['We may update this policy. When we do, we will change the “Last updated” date at the top. If the changes are significant, we will take reasonable steps to let you know.'],
      },
    ],
  },
  {
    path: '/terms',
    nav: 'Terms of Service',
    title: 'Terms of Service | Growth Lab Media',
    description: 'The terms that apply to using the Growth Lab Media website and booking a Growth Audit, including text message terms and a results disclaimer.',
    h1: 'Terms of Service',
    updated: UPDATED,
    intro: 'These terms apply to your use of this website. By using the site or booking a Growth Audit, you agree to them. If you become a client, your signed service agreement governs our services and takes priority over these terms wherever the two differ.',
    sections: [
      {
        h2: 'Using this website',
        body: ['You may use this website to learn about our services and to contact us. Please do not misuse it: do not try to break or overload it, access it by automated means in a way that harms it, or use it for anything unlawful.'],
      },
      {
        h2: 'The Growth Audit',
        body: ['The Local Growth Audit is a free consultation with no obligation to buy. It is general guidance about your marketing, not a guarantee of any outcome, and booking one does not create a client relationship. We may decline or reschedule a booking.'],
      },
      {
        h2: 'Results are not guaranteed',
        body: [
          'The case studies, testimonials and figures on this website describe results for specific clients. They are examples, not promises. Results depend on many things we do not control, including your market, your offer, your pricing, your budget, how quickly enquiries are answered and how your business performs.',
          'Statements such as a goal of “10-20 qualified appointments a month” describe what we aim for. They are not a guarantee that any client will achieve those results. Past results do not guarantee future results.',
        ],
      },
      {
        h2: 'Text message terms',
        body: [
          'If you provide your mobile number and agree to receive texts from Growth Lab Media, you consent to receive text messages about your appointment and your enquiry. Message frequency varies. Message and data rates may apply.',
          'Reply STOP to cancel at any time. Reply HELP for help. Consent is not a condition of any purchase. Carriers are not liable for delayed or undelivered messages. How we handle your number is described in our Privacy Policy.',
        ],
      },
      {
        h2: 'Our content',
        body: ['The content on this website, including the text, graphics, logo and the names Growth Lab Media and Local Growth Engine, belongs to us or our licensors. You may not copy or reuse it for commercial purposes without our written permission.'],
      },
      {
        h2: 'Links to other sites',
        body: ['This website links to and embeds services run by others, such as our booking calendar and social media profiles. We are not responsible for their content or their privacy practices.'],
      },
      {
        h2: 'No professional advice',
        body: ['The information on this website is general information about marketing. It is not legal, financial or other professional advice.'],
      },
      {
        h2: 'Disclaimers and limits on liability',
        body: [
          'This website is provided “as is”, without warranties of any kind, to the fullest extent the law allows. We do not promise that it will always be available or free of errors.',
          'To the fullest extent the law allows, Growth Lab Media is not liable for indirect, incidental or consequential losses arising from your use of this website. Nothing in these terms limits liability that cannot be limited by law.',
        ],
      },
      {
        h2: 'Governing law',
        body: ['These terms are governed by the laws of the State of New York, without regard to its conflict-of-law rules. Any dispute will be brought in the state or federal courts located in New York.'],
      },
      {
        h2: 'Changes and contact',
        body: [`We may update these terms, and the “Last updated” date shows when. Questions? ${CONTACT}`],
      },
    ],
  },
  {
    path: '/cookies',
    nav: 'Cookie Policy',
    title: 'Cookie Policy | Growth Lab Media',
    description: 'Which cookies and similar technologies the Growth Lab Media website uses. The site sets none of its own; the booking calendar is the only third-party tool that may.',
    h1: 'Cookie Policy',
    updated: UPDATED,
    intro: 'This page explains the cookies and similar technologies used on this website, and how to control them. The short version: this website sets no cookies of its own and runs no analytics or advertising trackers.',
    controls: true,
    sections: [
      {
        h2: 'What this website stores on your device',
        bullets: [
          'Your preferences: if you pause animations or choose whether the booking calendar may load, that choice is saved in your own browser so the site remembers it. It is not sent to us and does not identify you.',
          'Nothing else. We do not use analytics cookies, advertising cookies or tracking pixels on this website.',
        ],
      },
      {
        h2: 'Third-party tools',
        bullets: [
          'Booking calendar (GoHighLevel / LeadConnector): shown on the booking page. It is provided by a third party and may set its own cookies and collect technical information such as your IP address when it loads. You can stop it loading using the switch on this page.',
          'Fonts (Google Fonts): the site’s typeface is loaded from Google, which receives your IP address in order to deliver it. Google states that it does not use this to track visitors.',
          'Hosting (Vercel): keeps standard server logs to run and protect the site.',
        ],
      },
      {
        h2: 'How to control cookies',
        body: [
          'Use the switches on this page to choose whether the booking calendar may load. If your browser sends a Global Privacy Control signal, the calendar stays off until you turn it on.',
          'You can also block or delete cookies in your browser’s settings. If you block the booking calendar, you can still book by emailing or calling us.',
        ],
      },
      {
        h2: 'The client app',
        body: ['The Growth Lab client app uses one essential cookie to keep you signed in. It is not used for tracking or advertising.'],
      },
    ],
  },
  {
    path: '/privacy-choices',
    nav: 'Your Privacy Choices',
    title: 'Your Privacy Choices | Growth Lab Media',
    description: 'Control how the Growth Lab Media website treats your information: third-party tools, animations, and how to access, correct or delete your data.',
    h1: 'Your Privacy Choices',
    updated: UPDATED,
    intro: 'Here you can control how this website behaves for you, and find out how to see, correct or delete the information we hold about you.',
    controls: true,
    sections: [
      {
        h2: 'We do not sell or share your personal information',
        body: ['Growth Lab Media does not sell personal information, and does not share it for cross-context behavioural advertising. This website runs no advertising or analytics trackers, so there is nothing of that kind to opt out of.'],
      },
      {
        h2: 'Access, correct or delete your information',
        body: [`You can ask for a copy of the personal information we hold about you, ask us to correct it, or ask us to delete it. ${CONTACT} Tell us what you would like us to do and the email address or phone number you used with us. We may need to confirm your identity, and we aim to respond within 45 days.`],
      },
      {
        h2: 'Stop emails and texts',
        bullets: ['Emails: use the unsubscribe link in any email, or contact us.', 'Texts: reply STOP to any message.'],
      },
      {
        h2: 'If you contacted one of our clients',
        body: ['If you gave your details to a business we work with, that business decides how your information is used. Please contact them directly, and we will help them respond to your request.'],
      },
    ],
  },
  {
    path: '/refunds',
    nav: 'Refund Policy',
    title: 'Refund Policy | Growth Lab Media',
    description: 'How refunds and cancellations work at Growth Lab Media. The Growth Audit is free; paid services are governed by your signed service agreement.',
    h1: 'Refund Policy',
    updated: UPDATED,
    intro: 'This page explains how payments, cancellations and refunds work.',
    sections: [
      {
        h2: 'The Growth Audit is free',
        body: ['The Local Growth Audit costs nothing and carries no obligation, so there is nothing to refund. You can cancel or reschedule it at any time.'],
      },
      {
        h2: 'Paid services',
        body: [
          'We do not sell anything through this website. Our services are provided under a written service agreement that you review and sign before any payment is made. That agreement sets out the fees, the billing schedule, the term, and how cancellation and refunds work for your engagement.',
          'If anything on this page differs from your signed agreement, the agreement applies.',
        ],
      },
      {
        h2: 'Advertising spend',
        body: ['Money spent on advertising platforms such as Meta on your behalf is paid to those platforms. Once it has been spent, we cannot refund it.'],
      },
      {
        h2: 'Billing questions',
        body: [`If you think you have been charged in error, or have a question about an invoice, contact us and we will look into it promptly. ${CONTACT}`],
      },
    ],
  },
  {
    path: '/accessibility',
    nav: 'Accessibility',
    title: 'Accessibility Statement | Growth Lab Media',
    description: 'Growth Lab Media’s commitment to an accessible website, the steps taken so far, known limitations, and how to report a problem or ask for help.',
    h1: 'Accessibility Statement',
    updated: UPDATED,
    intro: 'We want everyone to be able to use this website, including people who use screen readers, keyboard navigation or other assistive technology.',
    controls: true,
    sections: [
      {
        h2: 'What we aim for',
        body: ['Our goal is to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA. We have not yet had an independent audit, so we do not claim full conformance.'],
      },
      {
        h2: 'What we have done',
        bullets: [
          'Every page is delivered as real text with a clear heading structure.',
          'Links and buttons can be reached with a keyboard and show a visible outline when focused.',
          'Menus and expandable questions are labelled for screen readers.',
          'A “Pause animations” control stops moving content, and the site respects your device’s reduced-motion setting.',
          'Text can be resized using your browser’s zoom without loss of content.',
        ],
      },
      {
        h2: 'Known limitations',
        bullets: [
          'The booking calendar is provided by a third party and may not fully meet accessibility standards. If you have trouble with it, contact us and we will book your appointment for you.',
          'Some videos on our social media channels may not have captions.',
        ],
      },
      {
        h2: 'Tell us about a problem',
        body: [`If you have difficulty using any part of this website, or need information in another format, please tell us. ${CONTACT} Let us know the page and what went wrong, and we will do our best to help and to fix it. We aim to reply within two business days.`],
      },
    ],
  },
  {
    path: '/contact',
    nav: 'Contact',
    title: 'Contact Growth Lab Media | Staten Island, NY',
    description: 'Contact Growth Lab Media by phone, text or email, or book a free 45-minute Local Growth Audit. Based in Staten Island, serving NJ and NYC.',
    h1: 'Contact Growth Lab Media',
    updated: UPDATED,
    intro: 'The quickest way to start is to book a free Local Growth Audit. You can also reach us directly.',
    sections: [
      {
        h2: 'Get in touch',
        bullets: [`Phone or text: ${SITE.phone}`, `Email: ${SITE.email}`, 'Book a free 45-minute Growth Audit on our booking page.'],
      },
      {
        h2: 'Where we are',
        body: ['Growth Lab Media is based in Staten Island, New York. We come to our clients: we work with businesses across North and Central New Jersey, Staten Island, Brooklyn and Manhattan.'],
      },
      {
        h2: 'Privacy and data requests',
        body: ['To ask about the information we hold about you, or to have it corrected or deleted, use the details above and see Your Privacy Choices.'],
      },
    ],
  },
  {
    path: '/dpa',
    nav: 'Data Processing Addendum',
    title: 'Data Processing Addendum | Growth Lab Media',
    description: 'The Data Processing Addendum that applies when Growth Lab Media handles personal information on behalf of its clients.',
    h1: 'Data Processing Addendum',
    updated: UPDATED,
    intro: 'This Data Processing Addendum (“DPA”) forms part of the service agreement between Growth Lab Media (“we”, the “processor” or “service provider”) and the client named in that agreement (“you”, the “controller” or “business”). It applies whenever we handle personal information on your behalf.',
    sections: [
      {
        h2: '1. What we process and why',
        body: ['We process personal information only to provide the services in our agreement and on your documented instructions. This typically includes information about your customers and prospective customers (“leads”), such as names, phone numbers, email addresses, appointment details and what they enquired about, and the contact details of your staff who use our client app. We do not sell this information, and we do not use it for our own purposes or combine it with other data except as needed to provide the services.'],
      },
      {
        h2: '2. Your responsibilities',
        body: ['You are responsible for having a lawful basis to collect and use this information, for giving any notices and obtaining any consents required by law (including consent to receive text messages and emails), and for the accuracy of the instructions you give us.'],
      },
      {
        h2: '3. Confidentiality',
        body: ['We make sure that everyone we authorise to handle this information is bound by a duty of confidentiality.'],
      },
      {
        h2: '4. Security',
        body: ['We maintain reasonable technical and organisational measures to protect personal information, including encrypted connections, securely stored passwords, encrypted storage of the access tokens for your accounts, limits on sign-in attempts, and access controls so that each client’s users see only that client’s information.'],
      },
      {
        h2: '5. Sub-processors',
        body: ['You authorise us to use the following sub-processors, each bound by obligations consistent with this DPA: GoHighLevel (customer records, messaging and booking), Vercel (hosting), Neon (database), Anthropic (AI features), Meta (advertising) and Google (email and related services). We will tell you before we add or replace a sub-processor, and you may object on reasonable grounds.'],
      },
      {
        h2: '6. Requests from individuals',
        body: ['If someone asks us to access, correct or delete their information and the request relates to information we hold for you, we will pass it to you promptly and help you respond.'],
      },
      {
        h2: '7. Security incidents',
        body: ['If we become aware of a breach of security leading to the accidental or unlawful loss, alteration or disclosure of personal information we process for you, we will notify you without undue delay and give you the information we reasonably can to help you meet your own obligations.'],
      },
      {
        h2: '8. Return and deletion',
        body: ['When our agreement ends, we will delete or return the personal information we processed for you, at your choice, unless the law requires us to keep it.'],
      },
      {
        h2: '9. Checks and co-operation',
        body: ['On reasonable written request, and no more than once a year unless there has been a security incident, we will give you the information reasonably necessary to show that we are meeting this DPA.'],
      },
      {
        h2: '10. Health information',
        body: ['Our services are not designed to store or process protected health information as defined by HIPAA. If you are a healthcare provider, do not send us protected health information unless we have signed a separate business associate agreement with you.'],
      },
      {
        h2: '11. Order of priority',
        body: [`If this DPA and the service agreement conflict on the handling of personal information, this DPA applies. Questions about this DPA: ${CONTACT}`],
      },
    ],
  },
];
