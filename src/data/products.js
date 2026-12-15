// Nexusora products. Every figure and feature here matches the live product
// (checked December 2026). Update this file when a product changes.

export const products = [
  {
    slug: 'books',
    name: 'Nexusora Books',
    tag: 'Accounting platform',
    status: 'live',
    live: true,
    url: 'https://nexusorabooks.com',
    urlLabel: 'nexusorabooks.com',
    summary: 'Online accounting for businesses in Ghana: invoicing, payments, payroll, bank and mobile-money reconciliation and financial reports, with a 30-day free trial.',
    lead: 'Online accounting for businesses in Ghana and across Africa. Invoices, bills, payments, payroll, bank and mobile-money reconciliation and financial reports in one secure platform.',
    points: ['Invoicing, bills and payments', 'Payroll with PAYE and SSNIT', 'Bank and MoMo reconciliation', 'Excel and PDF reports'],
    primary: { label: 'Start free trial', href: 'https://nexusorabooks.com/register', external: true },
    secondary: { label: 'Sign in', href: 'https://nexusorabooks.com/login', external: true },
    overview: {
      title: 'Your full accounts, in one place',
      text: [
        'Nexusora Books is our cloud accounting platform. Each company works in its own separate database, signs in from any browser and keeps its double-entry ledger, documents and reports together.',
        'It is built around how businesses here pay and get paid. Bank and mobile-money statements import straight into reconciliation, payroll follows GRA PAYE and SSNIT, and every report exports to branded Excel and PDF.',
        'Other systems can post into it too: its API turns transactions from a company’s own sales or purchasing software into vouchers and journals in the right accounts and branches.',
      ],
      facts: ['30-day free trial, no card required', 'Pay by Mobile Money, card or bank transfer', 'Works in any browser, on computer or phone', 'Each company in its own database'],
    },
    groups: [
      { heading: 'Accounting', icon: 'book', items: ['Double-entry ledger and chart of accounts', 'Journals, vouchers and credit notes', 'Invoices, bills, receipts and payments', 'Recurring invoices', 'Multi-currency invoicing with exchange gains and losses', 'Budgets'] },
      { heading: 'Money and payroll', icon: 'wallet', items: ['Bank statement import', 'Mobile-money statement import', 'Reconciliation against your ledger', 'Payroll with GRA PAYE and SSNIT', 'Inventory and fixed assets'] },
      { heading: 'Reports', icon: 'chart', items: ['Profit and loss, balance sheet and trial balance', 'Customer statements', 'Branded Excel and PDF exports', 'Several branches under one company'] },
      { heading: 'Control and AI', icon: 'shield', items: ['Roles for administrators and accountants', 'Full audit trail', 'Approval workflows (maker-checker)', 'AI anomaly detection and cash-flow forecast', 'Smart categorisation', 'API access'] },
    ],
    pricing: {
      title: 'Plans and pricing',
      note: 'Start free for 30 days, no card required. Pay monthly through Paystack by Mobile Money, bank card or bank transfer; card and bank payments can also be made in US dollars.',
      plans: [
        { name: 'Free trial', price: 'GHS 0', period: '30 days', items: ['2 user accounts', '1 accountant', 'Core accounting modules', 'Journals, invoicing and reports'], cta: { label: 'Start free trial', href: 'https://nexusorabooks.com/register', external: true } },
        { name: 'Starter', price: 'GHS 300', period: 'per month', items: ['5 user accounts', '2 accountants', 'All core modules', 'Inventory and fixed assets', 'Payroll (PAYE and SSNIT)', 'Recurring invoices', 'Branded PDF and Excel exports', 'Email support'], cta: { label: 'Choose Starter', href: 'https://nexusorabooks.com/register', external: true } },
        { name: 'Professional', price: 'GHS 990', period: 'per month', badge: 'Most popular', items: ['20 user accounts', '5 accountants', 'Everything in Starter', 'AI anomaly detection', 'AI cash-flow forecast', 'Smart categorisation', 'Multi-currency invoicing', 'Bank and MoMo reconciliation', 'Audit trail', 'Priority support'], cta: { label: 'Choose Professional', href: 'https://nexusorabooks.com/register', external: true } },
        { name: 'Enterprise', price: 'GHS 2,400', period: 'per month', items: ['Unlimited users', 'Unlimited accountants', 'Everything in Professional', 'Approval workflows (maker-checker)', 'API access', 'White-label option', 'Dedicated support', 'Custom onboarding'], cta: { label: 'Contact us', href: '/contact?topic=quote&product=books' } },
      ],
    },
    audience: ['Trading and retail businesses', 'Manufacturers and processors', 'Professional service firms', 'Schools and institutions', 'NGOs and associations', 'Growing SMEs'],
  },

  {
    slug: 'excel-studio',
    name: 'Nexusora Excel Studio',
    tag: 'Excel business apps',
    status: 'live',
    live: true,
    url: 'https://excelstudio.nexusoratech.com',
    urlLabel: 'excelstudio.nexusoratech.com',
    summary: 'Ready-made Excel business apps for shops, pharmacies, schools, restaurants, microfinance, hotels and accounting, plus an AI app designer and data analysis.',
    lead: 'Professional Excel apps for your business, designed in the browser and downloaded ready to use. Choose a ready-made app or describe your business to the AI designer, preview it free, and pay only when you download.',
    points: ['Seven ready-made industry apps', 'AI designer for any business', 'Upload data for analysis', 'Preview free, pay to download'],
    primary: { label: 'Open Excel Studio', href: 'https://excelstudio.nexusoratech.com', external: true },
    secondary: { label: 'Talk to us', href: '/contact' },
    screens: [
      { src: '/images/excel-studio-retail.webp', alt: 'Shop & Inventory app home page with sample data', kind: 'wide' },
      { src: '/images/excel-studio-school.webp', alt: 'School Management app home page with sample data', kind: 'wide' },
      { src: '/images/excel-studio-accounting.webp', alt: 'Accounting & Books app home page with sample data', kind: 'wide' },
    ],
    overview: {
      title: 'An Excel app built for your business',
      text: [
        'Each workbook opens on a start page with your logo and business name, a dashboard of the figures that matter with a 12-month trend, and data-entry screens with search, forms and drop-down lists. It runs in Microsoft Excel on your own computer.',
        'Upload a spreadsheet of your own sales, fees or staff and Excel Studio checks the data, reports what the figures say, answers questions about them and builds an Excel board you can download.',
      ],
      facts: ['Design and preview free', 'Pay with Mobile Money, card or bank through Paystack', 'Buttons-and-forms (.xlsm) or formulas-only (.xlsx)', 'Your logo, colours, screens and fields'],
    },
    catalogue: {
      title: 'Ready-made apps',
      note: 'One-off price per workbook. Yours to keep and use on all your own computers.',
      items: [
        { name: 'Shop & Inventory', desc: 'Stock, sales and money in one workbook', price: 'GHS 250' },
        { name: 'Pharmacy', desc: 'Medicines, expiry dates, sales and money', price: 'GHS 300' },
        { name: 'School Management', desc: 'Students, staff, fees, terminal reports, attendance and the school calendar', price: 'GHS 400' },
        { name: 'Restaurant', desc: 'Orders, menu, food cost and money', price: 'GHS 250' },
        { name: 'Microfinance & Susu', desc: 'Members, savings, loans and repayments', price: 'GHS 350' },
        { name: 'Hotel & Guesthouse', desc: 'Rooms, bookings, guests and payments', price: 'GHS 300' },
        { name: 'Accounting & Books', desc: 'Chart of accounts, balanced journals, trial balance, profit and loss, balance sheet', price: 'GHS 350' },
      ],
      extras: [
        { name: 'Custom app, designed by AI', desc: 'Describe the business; the AI designs the screens, lists and dashboard.', price: 'GHS 500' },
        { name: 'Analyse your data', desc: 'Upload a spreadsheet; get the report, ask questions, download an Excel board.', price: 'GHS 150' },
      ],
    },
    groups: [
      { heading: 'Your app', icon: 'grid', items: ['Start page with your logo and business name', 'Dashboard with a 12-month trend', 'Screens with search, list and form', 'Your own screens and fields', 'Drop-down lists you control', 'Colour themes or your brand colours'] },
      { heading: 'Data analysis', icon: 'chart', items: ['Data health check', 'Charts and period comparisons', 'Plain-language findings', 'Questions answered by the Data Scientist', 'Downloadable Excel board'] },
      { heading: 'Plans and teams', icon: 'users', items: ['Weekly and monthly plans, paid once', 'Plans do not renew by themselves', 'Saved data sets and weekly email summary', 'Team access for managers and viewers', 'Discount on apps while a plan is active'] },
    ],
    pricing: {
      title: 'Plans for regular analysis',
      note: 'Paid once, in advance. A plan does not renew by itself; buying again before it ends adds the days on.',
      plans: [
        { name: 'Weekly', price: 'GHS 250', period: 'per week', items: ['Excel boards for your data', 'Data Scientist questions', 'Saved data sets', 'Team access', 'Discount on apps'], cta: { label: 'Open Excel Studio', href: 'https://excelstudio.nexusoratech.com', external: true } },
        { name: 'Monthly', price: 'GHS 600', period: 'per month', badge: 'Best value', items: ['Everything in Weekly', 'Weekly email summary of your figures', 'Saved data kept while the plan is active'], cta: { label: 'Open Excel Studio', href: 'https://excelstudio.nexusoratech.com', external: true } },
      ],
    },
    audience: ['Shops and supermarkets', 'Pharmacies', 'Schools', 'Restaurants', 'Microfinance and susu groups', 'Hotels and guesthouses', 'Accountants and bookkeepers'],
  },

  {
    slug: 'workforce',
    name: 'Nexusora Workforce',
    tag: 'HR and payroll platform',
    status: 'demo',
    live: false,
    domain: 'https://nexusoraworkforce.com', // registered; linked once the platform is hosted publicly
    summary: 'HR and payroll for organisations with branches in one or more countries: employee records, organisation structure, payroll, attendance, leave and HR analytics.',
    lead: 'HR and payroll for organisations that have outgrown spreadsheets. Employee records, organisation structure, payroll, attendance and leave, with built-in HR analytics, for companies with branches in one country or several.',
    points: ['Employee records and documents', 'Payroll runs and payslips', 'Attendance and leave', 'HR analytics and dashboards'],
    primary: { label: 'Request a demo', href: '/contact?topic=demo&product=workforce' },
    secondary: { label: 'WhatsApp us', whatsapp: 'Hello Nexusora, I would like a demo of Nexusora Workforce.' },
    overview: {
      title: 'Your people, structured and accounted for',
      text: [
        'Nexusora Workforce keeps every employee’s profile, documents, dependants and pay in one place, organised by branch, department and position. Head office sees across branches and countries; each branch sees its own.',
        'Its analytics engine reads your HR records, and spreadsheets you upload, to build dashboards and reports on headcount, attendance, absenteeism, training and turnover, and answers questions about your workforce in plain language.',
        'Workforce is in pilot with an organisation operating in Ghana and Liberia. We onboard new organisations through a guided demo.',
      ],
      facts: ['Branches in one country or several', 'Role-based access', 'Each organisation in its own database', 'Excel dashboard export'],
    },
    groups: [
      { heading: 'People and structure', icon: 'users', items: ['Employee profiles with photos, documents and dependants', 'Departments, units and positions', 'Vacancy tracking by position', 'Lists you manage: grades, worker classes, employment types', 'Branches by country'] },
      { heading: 'Pay and time', icon: 'wallet', items: ['Payroll runs with pay components', 'Payslips', 'Attendance', 'Leave'] },
      { heading: 'HR analytics', icon: 'chart', items: ['Dashboards you design', 'Headcount, attendance, absenteeism and training analysis', 'Questions answered in plain language', 'Executive brief report', 'Excel dashboard export with data-entry forms'] },
      { heading: 'Security', icon: 'shield', items: ['Eight roles with scoped access', 'Each organisation in its own database', 'Head office and branch views'] },
    ],
    pricingNote: 'Plans are available for organisations of every size. We share pricing after a short demo on your own structure.',
    audience: ['Companies with several branches', 'Organisations operating in more than one country', 'Schools and institutions', 'NGOs', 'Manufacturing and mining', 'Professional service firms'],
  },

  {
    slug: 'gold-engine',
    name: 'Nexus Gold Engine',
    tag: 'Gold valuation tool',
    status: 'free',
    live: true,
    free: true,
    url: 'https://nge.nexusorabooks.com',
    urlLabel: 'nge.nexusorabooks.com',
    visitUrl: 'https://nge.nexusorabooks.com',
    summary: 'A free gold calculator for buyers and refiners: weight and water weight to density, karat, purity and value in GHS. Works on any phone, no sign-up.',
    lead: 'A free gold calculator for buyers, sellers and refiners. Enter the weight, water weight and price per pound, and it gives the density, karat, purity, pounds and value in Ghana cedis.',
    points: ['Density, karat and purity', 'Value in GHS', 'Water density or XRF', 'Free, no sign-up'],
    primary: { label: 'Open the calculator', href: 'https://nge.nexusorabooks.com', external: true },
    secondary: { label: 'Talk to us', href: '/contact' },
    screens: [{ src: '/images/gold-engine-mobile.webp', alt: 'Nexus Gold Engine calculator on a phone', kind: 'phone' }],
    overview: {
      title: 'Built the way gold is bought here',
      text: [
        'Nexus Gold Engine follows how gold is traded on the ground: weight in grams, water weight for the density test, and price per pound in cedis, with the test margin set for water density or XRF.',
        'Work out several lots in one session, then print, share or save the results. It runs in the browser on any phone or computer, installs like an app, needs no account and is available in English and Twi.',
      ],
      facts: ['Free to use', 'No account needed', 'English and Twi', 'Installs on your phone'],
    },
    groups: [
      { heading: 'Calculation', icon: 'spark', items: ['Refine and balls modes', 'Weight and water weight in grams', 'Water density (0.7%) or XRF (0.1%) test', 'Density, karat and purity', 'Pounds and rate per pound', 'Value in GHS'] },
      { heading: 'Your results', icon: 'doc', items: ['Several lots in one session', 'Print', 'Share', 'Save'] },
    ],
    audience: ['Gold buyers and traders', 'Refineries', 'Small-scale miners', 'Assayers'],
  },
]
