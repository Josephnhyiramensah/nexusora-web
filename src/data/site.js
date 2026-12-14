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
    intro: { to: '/company/about', title: 'About Nexusora', text: 'Who we are, what we stand for, the people who lead the company and the work we have delivered.' },
    columns: [
      { heading: 'Company', links: [
        { label: 'About us', to: '/company/about' },
        { label: 'Our values', to: '/company/about#values' },
        { label: 'Leadership', to: '/company/leadership' },
        { label: 'Clients', to: '/clients' },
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

// Leadership. Photos are added only when real, unedited portraits are supplied.
export const leaders = [
  {
    name: 'Joseph Nhyira Mensah',
    role: 'Founder and Chief Technology Officer',
    photo: '',
    bio: 'Joseph founded Nexusora Technologies and leads its engineering. He designs and builds the company’s platforms, including Nexusora Books, Nexusora Workforce, Nexusora Excel Studio and Nexus Gold Engine, and the systems we deliver for clients.',
    bio2: 'His background covers front-end development, IT work in national service, network administration and full-stack engineering, with hands-on experience in cloud hosting and systems architecture.',
    expertise: ['Full-stack development (React, Node.js, MongoDB)', 'Python and Django', 'Systems architecture', 'Cloud hosting on DigitalOcean', 'Network administration', 'Product design for business software'],
  },
  {
    name: 'Mike William-Mensah',
    role: 'General Manager',
    photo: '',
    bio: 'Mike is the General Manager of Nexusora Technologies and a member of its board. He oversees the company’s operations and client relationships.',
    bio2: 'An HR consultant and psychology specialist, he leads our HR Consultancy and Psychology Support service, helping organisations build sound structures, recruit well and look after their people.',
    expertise: ['Operations and management', 'HR strategy and organisation structure', 'Workplace psychology and staff wellbeing', 'Recruitment and talent advisory'],
  },
]
