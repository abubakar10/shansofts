import {
  FiCode,
  FiSmartphone,
  FiCloud,
  FiCpu,
  FiShoppingCart,
  FiLayout,
  FiDatabase,
  FiShield,
  FiLayers,
  FiGlobe,
  FiMonitor,
  FiSettings,
  FiLock,
  FiZap,
  FiServer,
  FiTrendingUp,
  FiHeart,
  FiTruck,
  FiBookOpen,
  FiHome,
  FiRadio,
} from 'react-icons/fi'

export const images = {
  hero: '/images/home/hero.webp',
  success: '/images/home/client-success.webp',
  team1: '/images/brand/malik-abubakar-founder.webp',
  team2: '/images/brand/malik-abubakar-founder.webp',
  industry: {
    healthcare: '/images/home/industry-healthcare.webp',
    finance: '/images/home/industry-finance.webp',
    retail: '/images/home/industry-retail.webp',
    education: '/images/home/industry-education.webp',
    logistics: '/images/home/industry-logistics.webp',
    realestate: '/images/home/industry-real-estate.webp',
    manufacturing: '/images/home/industry-manufacturing.webp',
    media: '/images/home/industry-media.webp',
  },
}

export const trustServices = [
  {
    icon: FiCode,
    title: 'Custom Software',
    description: 'Bespoke platforms engineered around your workflows, from MVPs to enterprise systems.',
  },
  {
    icon: FiSmartphone,
    title: 'Web & Mobile Apps',
    description: 'High-performance apps for web, iOS and Android with clean UX and reliable backends.',
  },
  {
    icon: FiCloud,
    title: 'Cloud & DevOps',
    description: 'Secure cloud architecture, CI/CD pipelines and infrastructure that scales with demand.',
  },
  {
    icon: FiCpu,
    title: 'AI Solutions',
    description: 'Practical AI integrations, automation and intelligent features that create real ROI.',
  },
  {
    icon: FiLayout,
    title: 'UI/UX Design',
    description: 'Research-led product design that feels premium, accessible and conversion-focused.',
  },
  {
    icon: FiShield,
    title: 'Security & QA',
    description: 'Testing, audits and hardened architecture so your product stays reliable and safe.',
  },
]

export const capabilities = [
  { icon: FiMonitor, title: 'App Development' },
  { icon: FiGlobe, title: 'Web Platforms' },
  { icon: FiCloud, title: 'Cloud Solutions' },
  { icon: FiLock, title: 'Cybersecurity' },
  { icon: FiCpu, title: 'AI & ML' },
  { icon: FiDatabase, title: 'Data Engineering' },
  { icon: FiShoppingCart, title: 'E-Commerce' },
  { icon: FiSettings, title: 'System Integration' },
  { icon: FiLayers, title: 'SaaS Products' },
  { icon: FiZap, title: 'Automation' },
]

export const industries = [
  { title: 'Healthcare', image: images.industry.healthcare, imageAlt: 'Doctor in a white coat holding a smartphone, stethoscope around the neck', icon: FiHeart },
  { title: 'Finance', image: images.industry.finance, imageAlt: 'Bank office towers with a BANK sign on the facade', icon: FiTrendingUp },
  { title: 'Retail', image: images.industry.retail, imageAlt: 'Clothing and bag displays on store shelves', icon: FiShoppingCart },
  { title: 'Education', image: images.industry.education, imageAlt: 'Teacher at a whiteboard in a classroom with students at desks', icon: FiBookOpen },
  { title: 'Logistics', image: images.industry.logistics, imageAlt: 'Warehouse racks stacked with yellow parcels', icon: FiTruck },
  { title: 'Real Estate', image: images.industry.realestate, imageAlt: 'Modern apartment blocks with lit windows at dusk', icon: FiHome },
  { title: 'Manufacturing', image: images.industry.manufacturing, imageAlt: 'Robotic welding arms on an automotive production line', icon: FiServer },
  { title: 'Media', image: images.industry.media, imageAlt: 'Cinema camera and monitor on a film set', icon: FiRadio },
]

export const excellenceSteps = [
  {
    title: 'Discovery & Strategy',
    description: 'We align on goals, constraints and success metrics before a single screen is designed.',
  },
  {
    title: 'Design Systems',
    description: 'Clear UX, prototypes and visual systems so stakeholders approve with confidence.',
  },
  {
    title: 'Agile Delivery',
    description: 'Short sprints, transparent demos and continuous feedback keep momentum high.',
  },
  {
    title: 'Launch & Optimize',
    description: 'Hardened releases, monitoring and iteration so the product keeps improving after go-live.',
  },
]


export const leaders = [
  {
    name: 'Malik Abubakar',
    role: 'Founder & Strategy Lead',
    image: images.team1,
    imageAlt: 'Malik Abubakar, founder of Shansofts',
  },
]

export const packages = [
  {
    title: 'Starter Build',
    description: 'Landing pages, corporate sites and focused MVPs with clean design and fast delivery.',
    features: ['Responsive website', 'Basic SEO setup', 'Contact & lead forms', '2 revision rounds'],
  },
  {
    title: 'Growth Product',
    description: 'Full-stack web or mobile products with dashboards, auth and scalable APIs.',
    features: ['Custom UI/UX', 'MERN / mobile stack', 'Admin panel', 'Cloud deployment'],
  },
  {
    title: 'Enterprise Partner',
    description: 'Dedicated squad for complex platforms, integrations and ongoing product ownership.',
    features: ['Dedicated team', 'Architecture & security', 'Integrations', 'SLA support'],
  },
]

export const faqs = [
  {
    q: 'How long does a typical project take?',
    a: 'Most MVPs ship in 4–8 weeks. Larger platforms depend on scope, but we share a clear timeline after discovery.',
  },
  {
    q: 'Do you work with startups and enterprises?',
    a: 'Yes. We partner with early-stage founders and established teams that need reliable engineering and design.',
  },
  {
    q: 'What tech stack do you use?',
    a: 'We specialize in the MERN stack, React Native, modern cloud services, and the tools that best fit your product.',
  },
  {
    q: 'Can you take over an existing codebase?',
    a: 'Absolutely. We audit, stabilize and extend existing products — including legacy systems that need modernization.',
  },
  {
    q: 'How do we get started?',
    a: 'Share your goals via the contact form. We’ll schedule a discovery call and propose a clear next step.',
  },
]

export const homeStats = [
  { value: '120+', label: 'Projects Delivered' },
  { value: '60+', label: 'Happy Clients' },
  { value: '8+', label: 'Years Experience' },
  { value: '24/7', label: 'Support Available' },
]
