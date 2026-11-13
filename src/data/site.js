// Central content + navigation model.
// Real content merged from the live Nexusora site. Images use branded
// placeholders until final photography is supplied.

export const company = {
  name: 'Nexusora Technologies',
  tagline: 'Innovation Today, A Smarter Tomorrow',
  meaning: 'The Connected Wisdom of Technology',
  blurb:
    'A premier multi-service IT firm — building cutting-edge software, training tomorrow’s tech talent, and driving digital transformation for businesses across Africa.',
  email: 'info@nexusoratech.com',
  email2: 'joseph@nexusoratech.com',
  phone: '+233 548 211 310',
  phone2: '+233 24 301 0495',
  web: 'nexusoratech.com',
  booksUrl: 'https://nexusorabooks.com',
  booksRegister: 'https://nexusorabooks.com/register',
  offices: [
    { city: 'Kumasi', area: 'Atonsu — Ashanti Region', tag: 'Head Office' },
    { city: 'Accra', area: 'Taiman — Greater Accra', tag: 'Branch' },
  ],
}

export const products = [
  {
    slug: 'books',
    name: 'Nexusora Books',
    tag: 'Accounting platform',
    live: true,
    summary: 'Ghana’s first multi-tenant SaaS accounting platform — built natively for GHS and the Ghanaian business environment. Live now.',
    points: ['GHS-native accounting', 'Double-entry engine', 'Mobile money & bank tracking', 'Real-time financial reports'],
    features: [
      'Multi-tenant architecture — each client database fully isolated',
      'Chart of Accounts with Ghana-standard codes (1000–6999)',
      'Double-entry bookkeeping engine with journal entries',
      'Invoice & bill management with real-time posting status',
      'MTN MoMo, Vodafone Cash, AirtelTigo & bank payment tracking',
      'Financial reports — P&L, Balance Sheet, Trial Balance, Cash Flow',
      'Live cash-flow dashboards with real-time KPI metrics',
      'AI-powered insights — anomaly detection & smart categorisation (Pro & Enterprise)',
    ],
    tiers: [
      { name: 'Starter', price: 'Free', desc: 'For individuals & micro-businesses', features: ['1 user', '1 company', 'Core accounting modules', 'Basic reports'] },
      { name: 'Professional', price: 'GHS 150/mo', desc: 'For growing Ghanaian businesses', badge: 'Popular', features: ['5 users', 'AI-powered insights', 'Advanced reports', 'Priority support'] },
      { name: 'Enterprise', price: 'Custom', desc: 'For large organisations & teams', features: ['Unlimited users', 'API access', 'Custom integrations', 'Dedicated support'] },
    ],
    users: ['Koinonia Minerals Investment Ltd (KGR) — founding client', 'Trading & retail businesses', 'Professional service firms', 'Schools & institutions', 'SMEs across Ghana'],
  },
  {
    slug: 'workforce',
    name: 'Nexusora Workforce',
    tag: 'HR & payroll platform',
    summary: 'Multi-tenant HR and payroll for teams that have outgrown spreadsheets — accurate, auditable and built for multi-branch, multi-country organisations.',
    points: ['Employee profiles & records', 'Payroll runs & payslips', 'Attendance & leave', 'Workforce Intelligence (AI)'],
    features: [
      'Rich employee profiles with documents & dependents',
      'Payroll runs with pay components and payslip delivery',
      'Attendance, leave and org-structure management',
      'Customer-managed picklists — adapts to any industry',
      'Role-based access and multi-tenant isolation',
      'Workforce Intelligence — AI analytics on your HR data',
    ],
  },
  {
    slug: 'gold-engine',
    name: 'Nexus Gold Engine',
    tag: 'Gold valuation tool',
    live: true,
    free: true,
    visitUrl: 'https://nge.nexusorabooks.com/',
    summary: 'A fast, transparent gold calculator for traders and refineries — live rates, purity conversion and clean valuations. Free to use, online now.',
    points: ['Purity conversion', 'Live rate inputs', 'Instant valuation', 'Free to use'],
    features: [
      'Karat & purity conversion',
      'Live rate inputs for accurate pricing',
      'Instant, transparent valuations',
      'Clean, shareable results',
      'Completely free to use today',
      'Evolving into a full multi-tenant platform',
    ],
  },
]

export const services = [
  { slug: 'custom-software', name: 'Custom Software Development', icon: 'code',
    summary: 'Secure web and mobile systems, SaaS platforms and APIs — built to scale and designed to last.',
    bullets: ['React, Node.js, Django, FastAPI, Flask', 'Mobile apps — Flutter & React Native', 'SaaS platform architecture', 'Paystack & MTN MoMo integration', 'E-commerce & CMS development', 'PostgreSQL, MongoDB, REST APIs'] },
  { slug: 'cybersecurity', name: 'Cybersecurity', icon: 'shield',
    summary: 'Protect your systems and data — assessment, hardening, monitoring and response.',
    bullets: ['Security assessments & audits', 'System & network hardening', 'Vulnerability scanning', 'Monitoring & incident response', 'Staff security-awareness training', 'Data protection & backups'] },
  { slug: 'network', name: 'Network Infrastructure', icon: 'network',
    summary: 'Professional networks for offices, schools and enterprises — designed, installed and maintained.',
    bullets: ['LAN / WAN design & installation', 'Router, switch & firewall config', 'VPN & remote access setup', 'Server room design & build', 'Wireless network planning', 'Monthly maintenance retainers'] },
  { slug: 'data-ai', name: 'Data Analysis & AI Training', icon: 'spark',
    summary: 'Turn raw data into business intelligence, and train your team to work with modern AI tools.',
    bullets: ['Python — Pandas, NumPy, Scikit-learn', 'TensorFlow & machine learning', 'Power BI & DAX reporting', 'Excel & Power Query automation', 'Custom analytics web apps', 'Data cleaning & ETL pipelines'] },
  { slug: 'excel', name: 'Excel Consultancy', icon: 'grid',
    summary: 'Models, dashboards and automation that make your spreadsheets do real work.',
    bullets: ['Dashboards & reporting models', 'Power Query & Power Pivot', 'Formula & macro automation', 'Data cleaning & validation', 'Templates for daily operations', 'Training on your own files'] },
  { slug: 'hr-consultancy', name: 'HR Consultancy & Psychology Support', icon: 'people',
    summary: 'People systems backed by professional psychology — hiring, structure and workplace wellbeing.',
    bullets: ['Organisational structure design', 'Hiring & talent advisory', 'Workplace psychology & wellbeing', 'HR policy & handbooks', 'Performance frameworks', 'People systems setup (Workforce)'] },
  { slug: 'sysadmin', name: 'System Administration', icon: 'server',
    summary: 'Ongoing management of your servers, cloud and day-to-day IT operations.',
    bullets: ['Server & cloud management', 'DigitalOcean deployment & scaling', 'Backups & disaster recovery', 'User & access management', 'Monitoring & uptime', 'Day-to-day IT operations'] },
  { slug: 'it-training', name: 'IT Training', icon: 'cap',
    summary: 'Intensive bootcamps and corporate training — producing job-ready Ghanaian tech professionals.',
    bullets: ['Web dev bootcamp (HTML → React)', 'Python & Django (8 weeks)', 'Data science (Python, BI, Excel)', 'Network engineering', 'Cybersecurity fundamentals', 'Microsoft Office suite'] },
]

export const nav = [
  {
    label: 'Products', key: 'products',
    intro: { title: 'Platforms we build and run', text: 'Subscription software that organisations across Ghana rely on every day.' },
    columns: [
      { heading: 'Platforms', links: products.map(p => ({ label: p.name, desc: p.tag, to: `/products/${p.slug}` })) },
      { heading: 'Explore', links: [
        { label: 'All products', desc: 'The full Nexusora suite', to: '/products' },
        { label: 'Pricing', desc: 'Plans for every size', to: '/pricing' },
        { label: 'Request a demo', desc: 'See it on your data', to: '/contact' },
      ] },
    ],
  },
  {
    label: 'Services', key: 'services',
    intro: { title: 'Services & solutions', text: 'From a single system to your whole IT backbone — delivered and maintained.' },
    columns: [
      { heading: 'Build & secure', links: services.slice(0, 4).map(s => ({ label: s.name, to: `/services#${s.slug}` })) },
      { heading: 'Advise & operate', links: services.slice(4).map(s => ({ label: s.name, to: `/services#${s.slug}` })) },
    ],
  },
  {
    label: 'Company', key: 'company',
    intro: { title: 'About Nexusora', text: 'Who we are, what we stand for, and the people behind the work.' },
    columns: [
      { heading: 'Who we are', links: [
        { label: 'About us', to: '/company/about' },
        { label: 'Our objectives', to: '/company/about#objectives' },
        { label: 'Leadership', to: '/company/leadership' },
      ] },
      { heading: 'Beyond the work', links: [
        { label: 'Partners', to: '/company/partners' },
        { label: 'Newsroom', to: '/company/news' },
        { label: 'Careers', to: '/company/careers' },
      ] },
    ],
  },
  {
    label: 'Resources', key: 'resources',
    intro: { title: 'Resources', text: 'Guides, stories and documentation to help you get more from technology.' },
    columns: [
      { heading: 'Learn', links: [
        { label: 'Blog', to: '/resources/blog' },
        { label: 'Case studies', to: '/resources/case-studies' },
        { label: 'Documentation', to: '/resources/docs' },
      ] },
      { heading: 'Support', links: [
        { label: 'Help centre', to: '/resources/support' },
        { label: 'Contact us', to: '/contact' },
      ] },
    ],
  },
]

export const stats = [
  { value: '6', label: 'Service divisions', sub: 'Full-spectrum IT under one roof' },
  { value: '5+', label: 'Years of expertise', sub: 'Software, data & networks' },
  { value: '50+', label: 'Clients served', sub: 'SMEs, schools & enterprises' },
  { value: '100+', label: 'Students trained', sub: 'Nexusora Academy graduates' },
]

export const clients = [
  { title: 'Koinonia Minerals (KGR)', tag: 'Gold buying & refinery systems', img: './images/work-1.jpg' },
  { title: 'Shopalot Ghana', tag: 'Software & network engineering', img: './images/work-2.jpg', url: 'https://shopalotgh.com' },
  { title: 'Network Infrastructure', tag: 'LAN/WAN & server rooms — Kumasi', img: './images/svc-network.jpg' },
]

export const leaders = [
  {
    name: 'Joseph Nhyira Mensah',
    role: 'Founder & Chief Technology Officer',
    photo: '',
    bio: 'A software engineer, technology educator and digital solutions architect based in Kumasi. With hands-on expertise across full-stack development, Python/Django, network infrastructure, data science and cybersecurity, he has delivered solutions for clients in education, health, finance, commerce and government.',
    bio2: 'As Founder and CTO, he leads a team building high-quality, scalable and affordable products for the African market — and mentors the next generation of Ghanaian tech talent.',
    expertise: ['Full-Stack (MERN, PERN, Django)', 'Python & Django web apps', 'Mobile (Flutter, React Native)', 'Network infrastructure', 'Data science & ML', 'Cybersecurity', 'SaaS architecture & DevOps'],
  },
  {
    name: 'Mike William-Mensah',
    role: 'General Manager · HR Consultant & Psychology Specialist · Board Member',
    photo: '',
    bio: 'General Manager at Nexusora and a member of the board. An HR consultant and psychology specialist, he leads operations and brings professional people expertise to both the company and its clients.',
    bio2: 'His work anchors Nexusora’s HR Consultancy & Psychology Support service — helping organisations build healthy structures, hire well and look after their people.',
    expertise: ['Operations & management', 'HR strategy & structure', 'Psychology & wellbeing', 'People & talent advisory'],
  },
]
