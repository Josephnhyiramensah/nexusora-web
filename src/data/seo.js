// Page titles and descriptions. Used in the browser (PageMeta) and at build
// time (scripts/build-meta.mjs) to write a static <head> for every route.
import { company, products } from './site.js'
import { legalPages } from './legal.js'

export const SITE_URL = company.siteUrl
export const SITE_NAME = company.name
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`

const t = (s) => `${s} | ${SITE_NAME}`

export const pages = [
  {
    path: '/',
    title: `${SITE_NAME} | Software, IT Infrastructure and Training in Kumasi, Ghana`,
    description: 'Nexusora Technologies builds and hosts business software, sets up and secures networks and systems, and trains organisations and individuals. Offices in Kumasi and Accra.',
  },
  {
    path: '/products',
    title: t('Products'),
    description: 'Business platforms built, hosted and supported by Nexusora Technologies: accounting, HR and payroll, Excel business apps and a free gold valuation tool.',
  },
  ...products.map(p => ({
    path: `/products/${p.slug}`,
    title: t(p.name),
    description: p.summary,
  })),
  {
    path: '/services',
    title: t('IT Services'),
    description: 'Custom and subscription software, network infrastructure, cybersecurity, system administration, Excel consultancy, data analysis, HR consultancy and IT training for organisations, children and adults.',
  },
  {
    path: '/company/about',
    title: t('About Us'),
    description: 'Nexusora Technologies is an IT company founded in Kumasi, Ghana, in 2025, with offices in Kumasi and Accra, serving organisations and individuals across Africa.',
  },
  {
    path: '/company/leadership',
    title: t('Leadership'),
    description: 'The leadership of Nexusora Technologies: the Founder and Chief Technology Officer and the General Manager.',
  },
  {
    path: '/clients',
    title: t('Clients'),
    description: 'Business software and websites Nexusora Technologies has built for Koinonia Gold Refinery, Essence Kapital, Delorey Trading Enterprise and ShopAlot GH.',
  },
  {
    path: '/contact',
    title: t('Contact Us'),
    description: `Call or WhatsApp ${company.lines.map(l => l.local).join(' or ')}, email ${company.email}, or visit our offices in Atonsu, Kumasi and Taiman, Accra.`,
  },
  ...legalPages.map(l => ({ path: l.path, title: t(l.title), description: l.intro })),
]

export const notFound = {
  title: t('Page Not Found'),
  description: 'The page you are looking for does not exist.',
}

export const findPage = (pathname) => {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return pages.find(p => p.path === clean) || null
}

// Organisation details for search engines (schema.org JSON-LD).
export const organisationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/nexusora-lockup.png`,
  image: OG_IMAGE,
  email: company.email,
  telephone: company.phone.replace(/\s/g, ''),
  foundingDate: '2025',
  slogan: company.tagline,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Atonsu, Kumasi',
    addressRegion: 'Ashanti Region',
    addressCountry: 'GH',
  },
  location: company.offices.map(o => ({
    '@type': 'Place',
    name: `${SITE_NAME}, ${o.city}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: `${o.area.split(',')[0]}, ${o.city}`,
      addressRegion: o.area.split(',')[1]?.trim(),
      addressCountry: 'GH',
    },
  })),
  contactPoint: [
    { '@type': 'ContactPoint', contactType: 'customer service', telephone: company.phone.replace(/\s/g, ''), email: company.email, areaServed: 'Africa', availableLanguage: ['English'] },
    { '@type': 'ContactPoint', contactType: 'sales', telephone: company.phone2.replace(/\s/g, ''), areaServed: 'Africa', availableLanguage: ['English'] },
  ],
}
