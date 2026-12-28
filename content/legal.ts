import { SITE } from './site';

// Privacy Policy and Terms. Phone carriers read these when they review our business texting (A2P 10DLC) registration, so:
//  - Keep the company name (SITE.legalName) exactly as registered in HighLevel.
//  - Keep the "Text messages" sections: no sharing of mobile numbers or consent, message types, frequency, rates, STOP, HELP.
//  - Reviewers scan for these, so don't mention affiliates, or buying or selling leads, here or on the rest of the site.
//  - If the site starts using ads pixels or analytics, or the texting program changes, update these pages to match.
export type LegalPage = { path: string; nav: string; title: string; description: string; h1: string; updated: string; intro: string; sections: { h2: string; body: string[]; bullets?: string[] }[] };

const contact = `${SITE.legalName}. Mailing address: ${SITE.mailingAddress}. This address is for mail only. It is not an office or storefront and is not open to visitors; we meet clients by video call, in person, or at their location. Email: ${SITE.email}. Phone: ${SITE.phone}.`;

export const LEGAL: LegalPage[] = [
  {
    path: '/privacy-policy',
    nav: 'Privacy Policy',
    title: 'Privacy Policy | Growth Lab Media',
    description: 'How Growth Lab Media LLC collects, uses and protects your information, including your phone number and text message consent.',
    h1: 'Privacy Policy',
    updated: 'December 28, 2026',
    intro: `This policy explains what ${SITE.legalName} (“Growth Lab Media”, “we”, “us”) collects through ${SITE.url.replace('https://', '')}, how we use it, and the choices you have.`,
    sections: [
      { h2: 'What we collect', body: ['We collect what you choose to give us, and basic technical information that comes with visiting a website.'], bullets: [
        'Contact details you enter in our chat widget or booking calendar, such as your name, phone number and email address.',
        'What you tell us in a message, a booking form, a call or a text.',
        'Your text message consent: whether you agreed, when, and through which form.',
        'Technical information such as your IP address, browser and device type, and cookies or similar storage used to run the site, the chat widget and the booking calendar.',
      ] },
      { h2: 'How we use it', body: ['We use your information to run our business and to talk with you:'], bullets: [
        'To answer your questions and follow up on your enquiry.',
        'To book, confirm and remind you about calls and appointments.',
        'To provide our services if you become a client.',
        'To send you marketing by text or email, if you have agreed to receive it.',
        'To keep the site secure and meet our legal obligations.',
      ] },
      { h2: 'Text messages and your mobile number', body: [
        'We do not sell, rent or share your mobile phone number, your text message opt-in or your consent with any third party for their marketing or promotional purposes.',
        'Text message opt-in data and consent are not shared with any third party, except the service providers that help us deliver the messages, such as our messaging platform and phone carriers. They may use it only to provide that service.',
        'You can stop our texts at any time by replying STOP. Reply HELP for help. Message frequency varies. Message and data rates may apply. The full texting terms are in our Terms and Conditions.',
      ] },
      { h2: 'Who we share information with', body: ['We do not sell your personal information. We share it only with:'], bullets: [
        'Companies that provide the tools we use to run the business, such as website hosting, our customer database, chat, booking, phone, text and email. They may use it only to provide those services to us.',
        'Authorities or advisers, when the law requires it or to protect our rights or someone’s safety.',
        'A buyer or successor, if the business is sold or reorganized. Text message consent would remain covered by the section above.',
      ] },
      { h2: 'How long we keep it, and security', body: ['We keep your information for as long as we need it for the purposes above, including records of consent, and then delete it or remove what identifies you. We use reasonable safeguards to protect it, but no method of sending or storing information is completely secure.'] },
      { h2: 'Your choices', body: [`You can ask to see, correct or delete the information we hold about you by emailing ${SITE.email}. You can unsubscribe from marketing emails using the link in the email, and stop texts by replying STOP. You can block cookies in your browser, though the chat or booking calendar may then not work properly. Depending on where you live, you may have other rights under your state’s law.`] },
      { h2: 'Children', body: ['Our site and services are for business owners and are not meant for anyone under 18. We do not knowingly collect information from children.'] },
      { h2: 'Changes to this policy', body: ['If we change this policy we will post the new version here and update the date at the top.'] },
      { h2: 'Contact us', body: [contact] },
    ],
  },
  {
    path: '/terms-and-conditions',
    nav: 'Terms and Conditions',
    title: 'Terms and Conditions | Growth Lab Media',
    description: 'The terms for using the Growth Lab Media LLC website and for receiving text messages from us, including how to opt out.',
    h1: 'Terms and Conditions',
    updated: 'December 28, 2026',
    intro: `These terms cover your use of ${SITE.url.replace('https://', '')} and the text messages you can choose to receive from ${SITE.legalName} (“Growth Lab Media”, “we”, “us”).`,
    sections: [
      { h2: 'Text message terms', body: [
        'Program name: Growth Lab Media text messages.',
        'What we send: depending on what you agree to, marketing messages about our services, offers and tips for local businesses, and informational messages such as replies to your enquiry and appointment confirmations and reminders.',
      ], bullets: [
        'How you opt in: by entering your phone number in a form on our website, such as the chat widget, and agreeing to the text message notice shown there. Consent to receive texts is not a condition of buying anything.',
        'Message frequency varies.',
        'Message and data rates may apply. Check with your mobile carrier about your plan.',
        'To stop: reply STOP to any message. You will get one message confirming you are unsubscribed, and then no more unless you opt in again.',
        `For help: reply HELP, email ${SITE.email} or call ${SITE.phone}.`,
        'Carriers are not liable for delayed or undelivered messages.',
        'You must be 18 or older and the owner or authorized user of the phone number you give us.',
        'We do not share your mobile number or text message consent with third parties for their marketing. See our Privacy Policy.',
      ] },
      { h2: 'Using this website', body: ['You may use this site to learn about our services and to contact us. Please do not misuse it, for example by trying to break its security, submitting false information, or entering a phone number that is not yours.'] },
      { h2: 'Our services', body: ['The information on this site is general and is not a promise of specific results. Results described for past clients are theirs; yours will depend on your business and market. If you become a client, your services, fees and responsibilities are set out in a separate written agreement, and that agreement applies if it differs from these terms.'] },
      { h2: 'Content and links', body: ['The text, video, images and branding on this site belong to Growth Lab Media or are used with permission. Please ask before reusing them. Some links go to sites we do not control, and we are not responsible for their content or policies.'] },
      { h2: 'Limits on our responsibility', body: ['We provide this site as it is, without warranties. To the extent the law allows, we are not liable for indirect or consequential losses that come from using it.'] },
      { h2: 'Changes to these terms', body: ['If we change these terms we will post the new version here and update the date at the top.'] },
      { h2: 'Contact us', body: [contact] },
    ],
  },
];
