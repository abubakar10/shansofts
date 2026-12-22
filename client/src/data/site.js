export const site = {
  name: 'Shansofts',
  // Footer sentence reads "{tagline}. Custom software..." so keep it a short noun phrase.
  tagline: 'IT Consulting & Software Solutions',
  coverage: 'Remote-first · Serving USA, UK, Australia & Europe',
  domain: 'https://shansofts.com',
  email: 'info@shansofts.com',
  // Shown in Footer/Contact as the location line; no street address (remote-first business).
  address: 'Remote-first · Serving USA, UK, Australia & Europe',
  twitterHandle: '@shansofts',
  // Default social share image (1200x630). Prerender and SEO.jsx use this absolute URL.
  ogImage: 'https://shansofts.com/og-image.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  social: {
    linkedin: 'https://www.linkedin.com/company/shansofts',
    twitter: 'https://twitter.com/shansofts',
    github: 'https://github.com/shansofts',
    facebook: 'https://facebook.com/shansofts',
  },
}

// Target markets. Primary = USA, UK, Australia, Europe. Secondary kept for existing pages.
export const markets = [
  { slug: 'usa', name: 'United States', locale: 'en_US', hreflang: 'en-US', path: '/usa', tier: 'primary' },
  { slug: 'uk', name: 'United Kingdom', locale: 'en_GB', hreflang: 'en-GB', path: '/uk', tier: 'primary' },
  { slug: 'australia', name: 'Australia', locale: 'en_AU', hreflang: 'en-AU', path: '/australia', tier: 'primary' },
  { slug: 'europe', name: 'Europe', locale: 'en_IE', hreflang: 'en-IE', path: '/europe', tier: 'primary' },
  { slug: 'uae', name: 'United Arab Emirates', locale: 'en_AE', hreflang: 'en-AE', path: '/uae', tier: 'secondary' },
  { slug: 'pakistan', name: 'Pakistan', locale: 'en_PK', hreflang: 'en-PK', path: '/pakistan', tier: 'secondary' },
]

export const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Blog', path: '/blog' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
]

export const stats = [
  { value: '120+', label: 'Projects Delivered' },
  { value: '60+', label: 'Happy Clients' },
  { value: '8+', label: 'Years Experience' },
  { value: '24/7', label: 'Support' },
]

export const techStack = [
  'React',
  'Node.js',
  'MongoDB',
  'Express',
  'Next.js',
  'React Native',
  'TypeScript',
  'Tailwind CSS',
  'AWS',
  'Docker',
  'GraphQL',
  'PostgreSQL',
  'Flutter',
  'Python',
]
