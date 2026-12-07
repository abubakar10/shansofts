import {
  FiServer,
  FiUsers,
  FiBarChart2,
  FiGrid,
  FiTrendingUp,
  FiHome,
  FiGlobe,
  FiZap,
  FiShoppingCart,
  FiBriefcase,
  FiHeart,
  FiShield,
  FiMap,
  FiCpu,
} from 'react-icons/fi'

/**
 * Portfolio projects.
 * `kind`: 'live' = production client/business sites | 'demo' = deployed apps & product demos
 * `filter`: category chip used by Portfolio filters
 * Tech/features listed only when supported by prior project notes or visible site signals.
 */
export const projects = [
  // ——— Live production ———
  {
    slug: 'cpanel-for-less',
    title: 'cPanelForLess',
    category: 'SaaS / cPanel Licensing',
    filter: 'SaaS',
    kind: 'live',
    role: 'Lead Full Stack Developer',
    description:
      'A SaaS licensing platform for purchasing and managing cPanel licenses online. Built for hosting providers, agencies and businesses that need automated license sales, payments and partner workflows through a secure dashboard.',
    problem:
      'Hosting sellers need a reliable way to buy, renew and administer cPanel licenses without manual order handling.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'TypeScript', 'Stripe', 'Azure', 'REST APIs'],
    features: [
      'Customer & admin dashboards',
      'License purchasing & management',
      'Stripe payment integration',
      'Partner workflows',
      'Authentication & role access',
      'Azure deployment',
    ],
    url: 'https://www.cpanelforless.com/',
    icon: FiServer,
    gradient: 'bg-brand-600',
  },
  {
    slug: 'smart-property-checks',
    title: 'Smart Property Checks',
    category: 'WordPress / Property Compliance',
    filter: 'WordPress',
    kind: 'live',
    role: 'Web Developer',
    description:
      'A WordPress service website for UK landlords and letting agents to book Gas Safety (CP12), EICR, EPC, Fire Risk and related compliance inspections across London and surrounding counties, with digital certificates and online booking content.',
    problem:
      'Landlords need a clear, compliant way to understand mandatory safety certificates and arrange inspections quickly.',
    tech: ['WordPress', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'Service pages for CP12, EICR, EPC & FRA',
      'Coverage across London boroughs & Home Counties',
      'Booking-focused content & FAQs',
      'Reviews and trust content',
      'Responsive layout',
    ],
    url: 'https://smartpropertychecks.com/',
    icon: FiHome,
    gradient: 'bg-brand-600',
  },
  {
    slug: 'moneda-capital-group',
    title: 'Moneda Capital Group',
    category: 'Business Website / Financial Services',
    filter: 'Business Websites',
    kind: 'live',
    role: 'Full Stack Developer',
    description:
      'Corporate web presence for a financial services / investment brand, focused on a professional layout, company information and enquiry pathways for prospective clients.',
    problem:
      'A finance firm needs a credible online presence that presents services clearly and captures inbound interest.',
    tech: ['React', 'Node.js', 'MongoDB'],
    features: [
      'Corporate website structure',
      'Service / company information',
      'Contact / enquiry forms',
      'Responsive design',
    ],
    url: 'https://www.monedacapitalgroup.com/',
    icon: FiTrendingUp,
    gradient: 'bg-brand-600',
  },
  {
    slug: 'terichmir-hunting',
    title: 'Terich Mir Hunting',
    category: 'Tourism / Hunting Website',
    filter: 'WordPress',
    kind: 'live',
    role: 'WordPress Developer',
    description:
      'A tourism and hunting company website built to present destinations, tour information and enquiry/booking-oriented sections with a responsive WordPress/Elementor implementation.',
    problem:
      'An outdoor tourism operator needs a clear site for tours, destination content and visitor enquiries.',
    tech: ['WordPress', 'Elementor', 'CSS', 'JavaScript'],
    features: [
      'Tour / destination pages',
      'Booking-oriented sections',
      'Responsive layouts',
      'Contact & email integration',
    ],
    url: 'https://terichmirhunting.com/',
    icon: FiMap,
    gradient: 'bg-brand-600',
  },
  {
    slug: 'rk-and-co',
    title: 'RK & Co',
    category: 'Business Website / Management System',
    filter: 'Full Stack',
    kind: 'live',
    role: 'Full Stack Developer',
    description:
      'A business management system web app for RK & Co, providing an operational interface for internal company management workflows.',
    problem:
      'The business needs a dedicated management system interface for day-to-day operational use.',
    tech: ['React', 'Node.js', 'REST APIs'],
    features: [
      'Management system interface',
      'Operational dashboard entry',
      'Responsive web UI',
    ],
    url: 'https://rkandco.online/',
    icon: FiGrid,
    gradient: 'bg-brand-600',
  },
  {
    slug: 'ict-solutions',
    title: 'ICT Solutions',
    category: 'IT Services Website',
    filter: 'Business Websites',
    kind: 'live',
    role: 'Web Developer',
    description:
      'Corporate website for an Islamabad-based IT firm showcasing Microsoft cloud, cybersecurity, consulting, networking and managed IT services, with partner and testimonial sections.',
    problem:
      'An IT services company needs a modern site that communicates offerings, credibility and contact paths to enterprise buyers.',
    tech: ['React', 'JavaScript', 'CSS'],
    features: [
      'Services overview (cloud, security, consulting)',
      'Technology partners section',
      'Client testimonials',
      'Company contact & location content',
      'Responsive marketing UI',
    ],
    url: 'https://ictsolutions.com.pk/',
    icon: FiGlobe,
    gradient: 'bg-brand-600',
  },
  {
    slug: 'mahnoor-dental-clinic',
    title: 'Mahnoor Dental Clinic',
    category: 'Dental / Healthcare Website',
    filter: 'Healthcare',
    kind: 'live',
    role: 'Web Developer',
    description:
      'WordPress website for Dr. Mahnoor Dental & Aesthetic Clinic in DHA Phase II, Islamabad — presenting dental and aesthetic treatments, doctor profile, location and appointment calls-to-action.',
    problem:
      'A clinic needs a professional online presence so patients can understand services and get in touch for appointments.',
    tech: ['WordPress', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'Services & treatment pages',
      'Doctor / clinic introduction',
      'Location & hours',
      'Appointment CTAs',
      'Patient reviews content',
    ],
    url: 'https://mahnoordental.com.pk/',
    icon: FiHeart,
    gradient: 'bg-brand-600',
  },
  {
    slug: 'paul-danziger',
    title: 'Paul Danziger',
    category: 'Legal Services Website',
    filter: 'Legal',
    kind: 'live',
    role: 'Web Developer',
    description:
      'High-conversion legal marketing website for a mesothelioma / asbestos compensation practice, with case review CTAs, educational content, settlement result examples and contact pathways.',
    problem:
      'A specialized law practice needs a persuasive, clear site that educates families and drives confidential case reviews.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Lead capture / case review CTAs',
      'Practice education content',
      'Results & trust sections',
      'Video introduction placement',
      'Responsive conversion layout',
    ],
    url: 'https://www.pauldanziger.com/',
    icon: FiShield,
    gradient: 'bg-brand-600',
  },
  {
    slug: 'busfinder',
    title: 'BusFinder',
    category: 'Bus Ticket Booking Platform',
    filter: 'Booking Systems',
    kind: 'live',
    role: 'Full Stack Developer',
    description:
      'Pakistan bus ticket booking platform where travellers search routes, compare operators and book seats with JazzCash, Easypaisa, bank transfer or pay-at-counter options.',
    problem:
      'Travellers need a single place to search multiple operators and complete bus bookings with familiar local payment methods.',
    tech: ['JavaScript', 'Web Application'],
    features: [
      'Route search & booking flow',
      'Multiple transport operators',
      'Local payment options (JazzCash, Easypaisa, bank, counter)',
      'Popular routes / operators listing',
    ],
    url: 'https://www.busfinder.pk/',
    icon: FiMap,
    gradient: 'bg-brand-600',
  },

  // ——— Deployed apps & demos (clearly labeled) ———
  {
    slug: 'hrm-system',
    title: 'HRM System',
    category: 'HR Management Demo',
    filter: 'ERP',
    kind: 'demo',
    role: 'Full Stack Developer',
    description:
      'Deployed HR management application demo for organizations to manage employees, attendance, leave, holidays, expenses, approvals and reporting from a centralized interface.',
    problem:
      'HR teams need one place to run core people operations instead of fragmented spreadsheets and tools.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'TypeScript'],
    features: [
      'Employee management',
      'Attendance & leave',
      'Expense claims & approvals',
      'Reports & role management',
    ],
    url: 'https://hrm-itcs-client.vercel.app/',
    icon: FiUsers,
    gradient: 'bg-brand-600',
  },
  {
    slug: 'ai-restaurant',
    title: 'AI Restaurant',
    category: 'Restaurant Ops Demo',
    filter: 'SaaS',
    kind: 'demo',
    role: 'Full Stack Developer',
    description:
      'Restaurant inventory control demo with real-time stock health, PAR exposure views and AI-assisted purchase-order lines for procurement workflows.',
    problem:
      'Restaurants struggle to keep inventory above PAR levels and consolidate purchase suggestions.',
    tech: ['React', 'JavaScript'],
    features: [
      'Inventory control center',
      'PAR exposure ranking',
      'AI-assisted purchase lines',
      'Live-refresh style dashboard UI',
    ],
    url: 'https://ai-restaurant-client.vercel.app/',
    icon: FiCpu,
    gradient: 'bg-brand-600',
  },
  {
    slug: 'falcon-housing-erp',
    title: 'Falcon Housing ERP',
    category: 'Housing ERP Demo',
    filter: 'ERP',
    kind: 'demo',
    role: 'Full Stack Developer',
    description:
      'Housing operations ERP demo (AFOHS) for managing projects, teams, approvals and construction progress in a role-based workspace with secure sign-in.',
    problem:
      'Housing programs need structured digital operations for projects, approvals and progress tracking.',
    tech: ['Next.js', 'React'],
    features: [
      'Secure login',
      'Role-based access messaging',
      'Dashboard-oriented housing ops UI',
      'Project / approval oriented workspace',
    ],
    url: 'https://fazaia-housing.vercel.app/login',
    icon: FiBriefcase,
    gradient: 'bg-brand-600',
  },
  {
    slug: 'hiresync',
    title: 'HireSync',
    category: 'Recruiting SaaS Demo',
    filter: 'SaaS',
    kind: 'demo',
    role: 'Full Stack Developer',
    description:
      'Multi-platform job publishing demo that distributes openings to boards, syncs applications into one pipeline and tracks candidates from New through Hired. Board APIs are mocked until real credentials are connected.',
    problem:
      'Recruiters waste time posting and screening across disconnected job boards.',
    tech: ['React', 'JavaScript'],
    features: [
      'Create once, publish to multiple boards',
      'Candidate kanban pipeline',
      'Source tracking per application',
      'Demo adapters for major boards',
      'Recruiting analytics views',
    ],
    url: 'https://hire-sync-by-itcs-49e5.vercel.app/',
    icon: FiUsers,
    gradient: 'bg-brand-600',
  },
  {
    slug: 'oneup-dashboard',
    title: 'OneUp Dashboard',
    category: 'Sales / Finance Dashboard Demo',
    filter: 'Full Stack',
    kind: 'demo',
    role: 'Frontend / Full Stack Developer',
    description:
      'Business dashboard demo focused on sales and financial reporting — invoices, payments and performance views for decision-making.',
    problem:
      'Teams need a clearer view of invoices and sales performance than raw exports provide.',
    tech: ['React', 'Node.js', 'REST APIs', 'Charts'],
    features: [
      'Financial / invoice reporting views',
      'Interactive charts',
      'Business analytics UI',
      'Azure Static Web Apps hosting',
    ],
    url: 'https://ashy-sky-04325bc00.1.azurestaticapps.net/',
    icon: FiBarChart2,
    gradient: 'bg-brand-600',
  },
  {
    slug: 'hostel-management-system',
    title: 'Hostel Management System',
    category: 'Hostel Ops Demo',
    filter: 'ERP',
    kind: 'demo',
    role: 'Full Stack Developer',
    description:
      'Hostel office application demo for signing in to manage fees, rooms and daily hostel operations from a central web interface.',
    problem:
      'Hostel admins need a simple digital office for rooms, fees and daily work tracking.',
    tech: ['React', 'Node.js', 'MongoDB'],
    features: [
      'Sign-in for hostel office',
      'Fees & rooms oriented workflows',
      'Day-to-day operations UI',
    ],
    url: 'https://hostellmanagement.netlify.app/',
    icon: FiGrid,
    gradient: 'bg-brand-600',
  },

  // ——— Retained prior work (not duplicated by the lists above) ———
  {
    slug: 'progetto-santadi',
    title: 'Progetto Santadi',
    category: 'Corporate Website',
    filter: 'WordPress',
    kind: 'live',
    role: 'WordPress Developer',
    description:
      'Website work for an Italian organization including frontend improvements, responsive layouts, navigation redesign and multilingual content updates.',
    problem:
      'The organization needed a refreshed, mobile-friendly site structure and clearer navigation.',
    tech: ['WordPress', 'Elementor', 'CSS', 'JavaScript'],
    features: [
      'Header & navigation redesign',
      'Sticky header',
      'Responsive layout',
      'New content sections',
    ],
    url: 'https://www.progettosantadi.it/',
    icon: FiGlobe,
    gradient: 'bg-brand-600',
  },
  {
    slug: 'mavmet-automation-platform',
    title: 'Mavmet Automation Platform',
    category: 'Business Automation',
    filter: 'Full Stack',
    kind: 'live',
    role: 'Full Stack Developer',
    description:
      'Backend automation for RFQ and contact forms with email delivery, Supabase backend, Google Sheets sync and Resend email services.',
    problem:
      'Inbound RFQ/contact submissions needed reliable capture, notification and spreadsheet sync without manual copy-paste.',
    tech: ['Supabase', 'Resend', 'Google Sheets', 'JavaScript'],
    features: [
      'RFQ & contact form backends',
      'Email automation',
      'Google Sheets sync',
      'Spam protection',
    ],
    url: null,
    icon: FiZap,
    gradient: 'bg-brand-600',
  },
  {
    slug: 'property-dealer',
    title: 'Property Dealer',
    category: 'Real Estate Platform',
    filter: 'Full Stack',
    kind: 'live',
    role: 'Full Stack Developer',
    description:
      'Real estate platform for browsing properties, submitting inquiries and managing listings through an intuitive web interface.',
    problem:
      'Property seekers and dealers need a structured digital listing and inquiry experience.',
    tech: ['React', 'Node.js', 'MongoDB'],
    features: [
      'Property listings',
      'Search filters',
      'Inquiry forms',
      'Admin-oriented management',
    ],
    url: 'https://propertydealer.com.pk/',
    icon: FiHome,
    gradient: 'bg-brand-600',
  },
  {
    slug: 'toefit-ecommerce',
    title: 'ToeFit E-Commerce',
    category: 'E-Commerce',
    filter: 'Business Websites',
    kind: 'live',
    role: 'Full Stack Developer',
    description:
      'Online shopping platform with authentication, product management, cart flows and payment integration for a retail brand.',
    problem:
      'The brand needed a digital storefront to sell products online with catalog and checkout capability.',
    tech: ['React', 'Node.js', 'MongoDB'],
    features: [
      'Product catalog & cart',
      'Authentication',
      'Admin product management',
      'Payment gateway integration',
    ],
    url: null,
    icon: FiShoppingCart,
    gradient: 'bg-brand-600',
  },
]

export const liveProjects = projects.filter((p) => p.kind === 'live')
export const demoProjects = projects.filter((p) => p.kind === 'demo')

export const projectFilters = [
  'All',
  'WordPress',
  'Full Stack',
  'SaaS',
  'ERP',
  'Booking Systems',
  'Business Websites',
  'Healthcare',
  'Legal',
]
