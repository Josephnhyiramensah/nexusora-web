// Central content and navigation model for nexusoratech.com.
import { products } from './products.js'
import { services } from './services.js'
export { products, services }

export const company = {
  name: 'Nexusora Technologies',
  legalName: 'Nexusora Technologies',
  tagline: 'Innovation Today, A Smarter Tomorrow',
  meaning: 'The Connected Wisdom of Technology',
  blurb:
    'An IT company based in Kumasi, Ghana. We build and host business software, set up and secure networks and systems, and train organisations and individuals across Africa.',
  siteUrl: 'https://nexusoratech.com',
  email: 'info@nexusoratech.com',
  email2: 'joseph@nexusoratech.com',
  phone: '+233 54 821 1310',
  phoneLocal: '054 821 1310',
  phone2: '+233 24 301 0495',
  phone2Local: '024 301 0495',
  // Both lines take calls and WhatsApp.
  lines: [
    { local: '054 821 1310', intl: '+233548211310', wa: '233548211310' },
    { local: '024 301 0495', intl: '+233243010495', wa: '233243010495' },
  ],
  hours: 'Monday to Saturday, 7:00 to 17:30',
  web: 'nexusoratech.com',
  booksUrl: 'https://nexusorabooks.com',
  booksRegister: 'https://nexusorabooks.com/register',
  offices: [
    { city: 'Kumasi', area: 'Atonsu, Ashanti Region', tag: 'Head office' },
    { city: 'Accra', area: 'Taiman, Greater Accra Region', tag: 'Branch office' },
  ],
}

export const tel = (n) => `tel:${n.replace(/\s/g, '')}`
export const whatsappLink = (text = '', number = company.lines[0].wa) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`



export const nav = [
  {
    label: 'Products', key: 'products',
    intro: { to: '/products', title: 'Our platforms', text: 'Business software we build, host and support for organisations across Africa.' },
    columns: [
      { heading: 'Platforms', links: products.map(p => ({ label: p.name, desc: p.tag, to: `/products/${p.slug}` })) },
      { heading: 'Explore', links: [
        { label: 'All products', desc: 'Compare our platforms', to: '/products' },
        { label: 'Request a demo', desc: 'See a product on your own data', to: '/contact' },
      ] },
    ],
  },
  {
    label: 'Services', key: 'services',
    intro: { to: '/services', title: 'Services', text: 'From a single system to your whole IT operation, delivered and maintained by one accountable team.' },
    columns: [
      { heading: 'Build, host and secure', links: services.filter(s => s.group === 'build').map(s => ({ label: s.name, to: `/services#${s.slug}` })) },
      { heading: 'Advise and train', links: services.filter(s => s.group === 'advise').map(s => ({ label: s.name, to: `/services#${s.slug}` })) },
    ],
  },
  {
    label: 'Company', key: 'company',
    intro: { to: '/company/about', title: 'About Nexusora', text: 'Who we are, what we stand for and the people who lead the company.' },
    columns: [
      { heading: 'Company', links: [
        { label: 'About us', to: '/company/about' },
        { label: 'Our values', to: '/company/about#values' },
        { label: 'Leadership', to: '/company/leadership' },
      ] },
      { heading: 'Get in touch', links: [
        { label: 'Contact us', to: '/contact' },
        { label: 'Request a quote', to: '/contact' },
      ] },
    ],
  },
]

// Facts only. Counts (clients, people trained) are added once we track them.
export const stats = [
  { value: '2025', label: 'Founded in Kumasi' },
  { value: '2', label: 'Offices, Kumasi and Accra' },
  { value: '3', label: 'Live software platforms' },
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
