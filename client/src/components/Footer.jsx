import { Link } from 'react-router-dom'
import { FiLinkedin, FiTwitter, FiGithub, FiFacebook, FiMail, FiMapPin } from 'react-icons/fi'
import Logo from './Logo'
import { site } from '../data/site'
import { services } from '../data/services'
import { locationList } from '../data/locations'

const socialLinks = [
  { key: 'linkedin', label: 'LinkedIn', Icon: FiLinkedin },
  { key: 'twitter', label: 'X (Twitter)', Icon: FiTwitter },
  { key: 'github', label: 'GitHub', Icon: FiGithub },
  { key: 'facebook', label: 'Facebook', Icon: FiFacebook },
]

// Short, unambiguous labels: the column heading ("Markets we serve") gives the context.
const footerMarketLabel = {
  usa: 'United States',
  uk: 'United Kingdom',
  australia: 'Australia',
  europe: 'Europe',
  pakistan: 'Pakistan',
}

// One practical guide per market + two global guides. Labels say exactly what the guide is.
const footerGuides = [
  { to: '/blog/website-development-cost-usa', label: 'Website cost guide (USA)' },
  { to: '/blog/website-development-cost-uk-2026', label: 'Website cost guide (UK)' },
  { to: '/blog/app-development-cost-australia-2026', label: 'App cost guide (Australia)' },
  { to: '/blog/gdpr-compliant-app-development-checklist', label: 'GDPR app checklist (Europe)' },
  { to: '/blog/how-to-choose-a-custom-software-development-company-2026', label: 'How to choose a software partner' },
  { to: '/blog/saas-mvp-cost-timeline-2026', label: 'SaaS MVP cost & timeline' },
]

const companyLinks = [
  { to: '/about', label: 'About us' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

const linkClass = 'text-sm text-white/70 transition-colors hover:text-brand-300'
const headingClass = 'text-sm font-semibold uppercase tracking-wider text-white'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative mt-0 bg-forest text-white/80">
      <div className="container-app grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo variant="light" size="footer" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70 [text-wrap:pretty]">
            Remote-first custom software, web apps, mobile products and AI for businesses in the USA, UK,
            Australia and Europe.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-brand-300"
          >
            <FiMail aria-hidden="true" className="shrink-0" />
            {site.email}
          </a>
          <div className="mt-5 flex gap-3">
            {socialLinks
              .filter(({ key }) => site.social[key])
              .map(({ key, label, Icon }) => (
                <a
                  key={key}
                  href={site.social[key]}
                  aria-label={`Shansofts on ${label}`}
                  rel="noopener"
                  target="_blank"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-brand-400 hover:text-white"
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
          </div>
        </div>

        <nav aria-label="Services" className="lg:col-span-3">
          <h2 className={headingClass}>Services</h2>
          <ul className="mt-4 space-y-2.5">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className={linkClass}>
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/services" className="text-sm font-medium text-brand-300 transition-colors hover:text-white">
                All services →
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Markets we serve" className="lg:col-span-2">
          <h2 className={headingClass}>Markets we serve</h2>
          <ul className="mt-4 space-y-2.5">
            {locationList.map((loc) => (
              <li key={loc.slug}>
                <Link to={loc.path} className={linkClass}>
                  {footerMarketLabel[loc.slug] || loc.name}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className={`${headingClass} mt-8`}>Company</h2>
          <ul className="mt-4 space-y-2.5">
            {companyLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Guides" className="lg:col-span-3">
          <h2 className={headingClass}>Guides</h2>
          <ul className="mt-4 space-y-2.5">
            {footerGuides.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/blog" className="text-sm font-medium text-brand-300 transition-colors hover:text-white">
                All guides →
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="container-app flex flex-col gap-2 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <FiMapPin aria-hidden="true" className="shrink-0" />
            {site.address}
          </p>
        </div>
      </div>
    </footer>
  )
}
