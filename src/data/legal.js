// Company-wide legal pages. Product-specific terms (for example Nexusora Excel
// Studio's) apply to that product in addition to these. Update `updated` on
// every change. Have these reviewed by a lawyer before relying on them.

const updated = '15 December 2026'
const contact = 'info@nexusoratech.com, 054 821 1310 or 024 301 0495 (calls and WhatsApp)'

export const legal = {
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy',
    updated,
    intro: 'This policy explains what personal data Nexusora Technologies collects, why, how we protect it and the rights you have under the Data Protection Act, 2012 (Act 843).',
    sections: [
      { h: 'Who we are', p: [`Nexusora Technologies, Atonsu, Kumasi, Ghana, is responsible for the personal data described here. Contact: ${contact}.`] },
      { h: 'What this policy covers', p: [
        'This policy covers nexusoratech.com, enquiries made to us by any means, the services we provide and the use of our platforms: Nexusora Books, Nexusora Workforce, Nexusora Excel Studio and Nexus Gold Engine.',
        'A product may have its own privacy notice with more detail, such as Nexusora Excel Studio. Where it does, that notice applies to the product together with this policy.',
      ] },
      { h: 'Information we collect', list: [
        'Enquiries: your name, phone number, email address (if you give it), organisation, the subject of your enquiry and your message. We also record the page you sent it from, your internet address and browser type, to protect the form against abuse.',
        'Calls, WhatsApp and email: the contact details and messages you send us.',
        'Clients: contact details of the people we work with, and the information needed to deliver and invoice the work.',
        'Platform accounts: your name, email, phone, organisation and role, and the business data you or your organisation enter into the platform, such as accounts, staff or customer records.',
        'Payments: Paystack processes payments. We never see card, Mobile Money PIN or bank login details. Paystack sends us the payment reference, amount, status and the email address given for the receipt.',
        'Training: learners’ names and contact details, and for children, the details of a parent or guardian.',
      ] },
      { h: 'How we use it', list: [
        'To reply to enquiries, prepare quotes and keep a record of what was asked.',
        'To deliver, support and invoice our services and platforms.',
        'To keep our systems and your accounts secure, and to prevent fraud and abuse.',
        'To meet our legal, tax and accounting obligations.',
        'To send you information about our services, only where you have asked for it or are an existing client. You can ask us to stop at any time.',
      ] },
      { h: 'Your organisation’s data on our platforms', p: [
        'When an organisation uses Nexusora Books, Workforce or a system we built for it, that organisation decides what data is entered and why. We process that data on its behalf and only to provide the service. Each organisation’s data is kept in its own database and is not used for any other client.',
      ] },
      { h: 'Who we share it with', p: [
        'We do not sell personal data. We share it only with providers that help us run our services, under their security and confidentiality terms:',
      ], list: [
        'Hosting and databases: DigitalOcean and MongoDB Atlas.',
        'Email: Brevo (system emails) and Zoho Mail (our mailboxes).',
        'Payments: Paystack.',
        'File storage for uploaded photos and documents: Cloudinary.',
        'AI features: Anthropic, which receives only what a feature needs to answer a question. Anthropic’s commercial terms do not allow it to train its models on this data.',
        'Maps: the Contact page shows Google Maps; Google receives your internet address when the map loads.',
      ], p2: ['We also disclose data where the law requires it.'] },
      { h: 'Where data is stored', p: [
        'Our servers and databases may be located outside Ghana. Where data is transferred abroad, we use providers that protect it to a standard comparable to Ghanaian law.',
      ] },
      { h: 'How long we keep it', list: [
        'Enquiries that do not lead to work: up to two years after our last contact.',
        'Client and payment records: as long as the law requires for accounting and tax.',
        'Platform data: for as long as the account is active, and afterwards as set out in that product’s terms or our agreement with your organisation.',
        'Security logs: up to 30 days.',
      ] },
      { h: 'Security', p: [
        'We use encrypted connections, access control by role, separate databases for each client organisation, backups, and audit trails on our platforms. Staff access personal data only when their work requires it.',
      ] },
      { h: 'Children', p: [
        'We collect children’s details only for our training programmes and only with the consent of a parent or guardian. Our platforms are not meant for use by children.',
      ] },
      { h: 'Cookies', p: [
        'This website uses no advertising or tracking cookies. Google Maps on the Contact page may set its own cookies. Our platforms use a cookie or similar storage only to keep you signed in and to remember your settings.',
      ] },
      { h: 'Your rights', p: [
        `You may ask what personal data we hold about you, ask us to correct or delete it, object to its use for marketing, and withdraw consent you have given. Write to ${contact}. We reply within 21 days. You may also complain to the Data Protection Commission of Ghana.`,
      ] },
      { h: 'Changes', p: ['We may update this policy. The version on this page, with its date, is the one that applies.'] },
    ],
  },

  terms: {
    path: '/terms',
    title: 'Terms of Service',
    updated,
    intro: 'These terms apply when you use nexusoratech.com, engage Nexusora Technologies for a service, enrol in our training or subscribe to one of our platforms.',
    sections: [
      { h: 'Who we are', p: [`Nexusora Technologies, Atonsu, Kumasi, Ghana. Contact: ${contact}.`] },
      { h: 'How these terms fit together', p: [
        'A product may have its own terms, such as Nexusora Excel Studio. Where it does, those terms apply to that product together with these. A written agreement or accepted quote for a project takes precedence over these terms where the two differ.',
      ] },
      { h: 'Quotes and projects', list: [
        'We confirm every project in a written quote or proposal that sets out the scope, price, timeline and payment schedule.',
        'Work starts when you accept the quote and pay any agreed deposit.',
        'Changes to the agreed scope are quoted separately and added only when you approve them.',
        'You provide the access, information and decisions the project needs on time; delays on either side move the timeline accordingly.',
      ] },
      { h: 'Payments', list: [
        'Prices are in Ghana cedis unless stated otherwise.',
        'We accept payment through Paystack by Mobile Money, bank card or bank transfer. Card and bank payments can also be made in US dollars.',
        'Invoices are due by the date shown on them.',
      ] },
      { h: 'Subscriptions', list: [
        'Platform subscriptions are paid in advance for the period shown on the plan.',
        'Free trials let you test a platform before paying; when a trial ends, paid features stop until you choose a plan.',
        'You may cancel at any time. Access continues to the end of the period already paid for.',
        'Before a subscription ends you can ask us to help you export your data.',
      ] },
      { h: 'Software we build for you', list: [
        'When the project is paid in full, you own the software built specifically for you, its content and your data.',
        'Our own platforms, tools and reusable components remain ours; you receive a licence to use them as part of your software for as long as you use it.',
        'Hosting, support and maintenance after delivery are provided under a separate agreement.',
      ] },
      { h: 'Training', list: [
        'Programmes run for 3, 6 or 12 months, or on a schedule agreed with the organisation or learner.',
        'Fees, schedules and locations are confirmed in writing before the programme starts.',
        'Learners under 18 need the written consent of a parent or guardian.',
        'Learners must follow the rules of our lab and of any site where training takes place.',
      ] },
      { h: 'Using our website and platforms', list: [
        'Use them lawfully and only for your own organisation’s business.',
        'Keep your passwords and sign-in codes private and tell us at once if you suspect misuse.',
        'Do not try to access other clients’ data, test our security without our written permission, or overload our systems.',
        'We may suspend access that puts our services or other clients at risk.',
      ] },
      { h: 'Intellectual property', p: [
        'The content, design, names and logos on this website and in our platforms belong to Nexusora Technologies. You may not copy or resell them without our written permission.',
      ] },
      { h: 'Our responsibility', list: [
        'We carry out our work with reasonable skill and care and fix faults in what we deliver.',
        'Our platforms and reports help you run your organisation; they are not accounting, tax, legal or financial advice. Check figures you file with any authority with a qualified professional.',
        'Our total responsibility for any claim is limited to the amount you paid us for the service concerned in the 12 months before the claim.',
        'We are not responsible for losses caused by third-party services, internet or power failures, or changes made by others to systems we delivered.',
      ] },
      { h: 'Disputes and law', p: [
        'If something goes wrong, contact us first and we will work to resolve it. These terms are governed by the laws of the Republic of Ghana, and the courts of Ghana have jurisdiction.',
      ] },
      { h: 'Changes', p: ['We may update these terms. The version on this page applies to new orders and subscription periods from its date.'] },
    ],
  },

  refunds: {
    path: '/refunds',
    title: 'Refund Policy',
    updated,
    intro: 'This policy explains when Nexusora Technologies refunds a payment and how to ask for one.',
    sections: [
      { h: 'Subscriptions', list: [
        'Use the free trial, where a platform offers one, to check that it fits before paying.',
        'A subscription period that has started is not refunded.',
        'If a fault on our side stops you using a platform and we cannot fix it within 5 working days, we refund the days left in the period.',
        'If you were charged twice for the same period, we refund the extra payment.',
      ] },
      { h: 'Excel Studio workbooks and boards', p: [
        'You can design and preview every workbook free before paying. A workbook that was downloaded and works as previewed is not refunded, because it cannot be returned. If a paid file will not download, will not open or does not work as shown, and we cannot fix it within 5 working days, we refund the full amount. The full rules are in the Excel Studio refund policy.',
      ], link: { label: 'Excel Studio refund policy', href: 'https://excelstudio.nexusoratech.com/#refunds' } },
      { h: 'Projects and services', list: [
        'If you cancel a project before work starts, we refund the deposit in full.',
        'If you cancel after work has started, we refund what you paid for work not yet done, less the work completed and any equipment, licences or third-party costs already paid for you.',
        'Completed and accepted work is not refunded; faults in it are fixed under our support terms.',
        'Equipment we supply is covered by its manufacturer’s warranty.',
      ] },
      { h: 'Training', list: [
        'Cancel at least 7 days before a programme starts for a full refund.',
        'Cancel less than 7 days before it starts and we move you to a later intake, or refund the fee less a 20% administration charge.',
        'After a programme has started, sessions already held are not refunded.',
        'If we cancel a programme, we refund the full fee or move you to a later intake, as you choose.',
      ] },
      { h: 'How to ask for a refund', p: [
        `Write to ${contact} within 7 days of the payment or the event you are asking about. Include the Paystack reference from your receipt or the invoice number. We reply within 5 working days. Approved refunds go back the way you paid (Mobile Money, card or bank) through Paystack; the time to reach you depends on your bank or network.`,
      ] },
    ],
  },
}

export const legalPages = Object.values(legal)
