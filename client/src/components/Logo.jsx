import { Link } from 'react-router-dom'

// Tightly trimmed WebP logos (source: src/assets/Shansofts-header.png, 800x195).
// "light" turns the dark-green lettering white so it stays legible on the dark footer.
const LOGOS = {
  default: '/images/brand/shansofts-logo-trim.webp',
  light: '/images/brand/shansofts-logo-light.webp',
}

const SIZES = {
  header: 'h-8 sm:h-9 md:h-10',
  footer: 'h-10 md:h-11',
}

export default function Logo({ className = '', variant = 'default', size = 'header' }) {
  return (
    <Link
      to="/"
      className={`inline-flex shrink-0 items-center ${className}`}
      aria-label="Shansofts home"
    >
      <img
        src={LOGOS[variant] || LOGOS.default}
        alt="Shansofts logo"
        className={`${SIZES[size] || SIZES.header} w-auto object-contain object-left`}
        width="800"
        height="195"
        decoding="async"
      />
    </Link>
  )
}
