import { Link } from 'react-router-dom'
import { FiLinkedin, FiTwitter, FiGithub, FiFacebook, FiMail, FiMapPin } from 'react-icons/fi'
import Logo from './Logo'
import { navLinks, site } from '../data/site'
import { services } from '../data/services'
import { locationList } from '../data/locations'
import { footerResources } from '../data/internalLinks'

const footerMarketLabel = {
  usa: 'Software development in the USA',
  uk: 'Software development in the UK',
  australia: 'Software development in Australia',
  europe: 'Software development in Europe',
  uae: 'Software development in Dubai & UAE',
  pakistan: 'Software house in Pakistan',
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative mt-0 bg-forest text-white/80">
      <div className="container-app grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            {site.tagline}. Remote-first custom software, web apps, mobile products and AI for buyers in{' '}
            <Link to="/usa" className="text-brand-300 hover:text-white">
              USA
            </Link>
            ,{' '}
            <Link to="/uk" className="text-brand-300 hover:text-white">
              UK
            </Link>
            ,{' '}
            <Link to="/australia" className="text-brand-300 hover:text-white">
              Australia
            </Link>{' '}
            &amp;{' '}
            <Link to="/europe" className="text-brand-300 hover:text-white">
              Europe
            </Link>
            , plus{' '}
            <Link to="/uae" className="text-brand-300 hover:text-white">
              UAE / Dubai
            </Link>{' '}
            and{' '}
            <Link to="/pakistan" className="text-brand-300 hover:text-white">
              Pakistan
            </Link>
            .
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={site.social.linkedin}
              aria-label="LinkedIn"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white/80 transition hover:border-brand-400 hover:text-white"
            >
              <FiLinkedin />
            </a>
            <a
              href={site.social.twitter}
              aria-label="Twitter"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white/80 transition hover:border-brand-400 hover:text-white"
            >
              <FiTwitter />
            </a>
            <a
              href={site.social.github}
              aria-label="GitHub"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white/80 transition hover:border-brand-400 hover:text-white"
            >
              <FiGithub />
            </a>
            <a
              href={site.social.facebook}
              aria-label="Facebook"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white/80 transition hover:border-brand-400 hover:text-white"
            >
              <FiFacebook />
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h2>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="text-sm text-white/70 transition-colors hover:text-brand-300">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h2>
          <ul className="mt-4 space-y-2.5">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/services/${s.slug}`}
                  className="text-sm text-white/70 transition-colors hover:text-brand-300"
                >
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/services" className="text-sm font-medium text-brand-300 hover:text-white">
                All services →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Markets we serve</h2>
          <ul className="mt-4 space-y-2.5">
            {locationList.map((loc) => (
              <li key={loc.slug}>
                <Link to={loc.path} className="text-sm text-white/70 transition-colors hover:text-brand-300">
                  {footerMarketLabel[loc.slug] || `Software development in ${loc.shortName}`}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/portfolio" className="text-sm text-white/70 transition-colors hover:text-brand-300">
                Live portfolio
              </Link>
            </li>
            <li>
              <Link to="/blog" className="text-sm text-white/70 transition-colors hover:text-brand-300">
                Blog &amp; guides
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Resources</h2>
          <ul className="mt-4 space-y-2.5">
            {footerResources.slice(0, 7).map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-white/70 transition-colors hover:text-brand-300">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-app flex flex-col items-center justify-between gap-3 py-6 text-sm text-white/50 sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>
            <Link to="/contact" className="hover:text-brand-300">
              Contact
            </Link>
            {' · '}
            <a href={`mailto:${site.email}`} className="hover:text-brand-300">
              {site.email}
            </a>
          </p>
        </div>
        <div className="container-app pb-6">
          <p className="flex items-start gap-2 text-xs text-white/40">
            <FiMapPin className="mt-0.5 shrink-0" />
            {site.address}
          </p>
          <p className="mt-2 flex items-center gap-2 text-xs text-white/40">
            <FiMail className="shrink-0" />
            <a href={`mailto:${site.email}`} className="hover:text-brand-300">
              {site.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
