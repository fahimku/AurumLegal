export const images = {
  hero: '/images/justice-scales.png',
  about: '/images/signing-document.png',
  team: '/images/team-meeting.jpg',
  office: '/images/law-office.jpg',
  documents: '/images/legal-documents.jpg',
  business: '/images/business-law.jpg',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Practice Areas', href: '#practice-areas' },
  { label: 'Our Services', href: '#services' },
  { label: 'Resources', href: '#resources' },
  { label: 'Contact Us', href: '#contact' },
]

export const heroValueProps = [
  { title: 'Client Focused', subtitle: 'Your goals are our priority', icon: 'users' },
  { title: 'Experienced', subtitle: 'Experienced legal professionals', icon: 'award' },
  { title: 'Practical Solutions', subtitle: 'Clear advice. Effective outcomes', icon: 'lightbulb' },
]

export const whyChooseUs = [
  { title: 'Client Focused', description: 'Your goals are our priority.', icon: 'users', image: images.team },
  { title: 'Experienced', description: 'Experienced legal professionals.', icon: 'award', image: images.office },
  { title: 'Practical Solutions', description: 'Clear advice. Effective outcomes.', icon: 'lightbulb', image: images.documents },
]

export const practiceAreas = [
  {
    title: 'Conveyancing',
    description: 'Buying or selling property? We make the process smooth and stress-free.',
    short: 'Property',
    image: images.office,
  },
  {
    title: 'Family Law',
    description: 'Compassionate and practical advice for family law matters.',
    short: 'Family',
    image: images.team,
  },
  {
    title: 'Wills & Estates',
    description: 'Protect your legacy and provide peace of mind for your family.',
    short: 'Wills',
    image: images.about,
  },
  {
    title: 'Commercial Law',
    description: 'Helping businesses with contracts, disputes and commercial matters.',
    short: 'Business',
    image: images.business,
  },
  {
    title: 'Litigation & Disputes',
    description: 'Effective representation and resolution when disputes arise.',
    short: 'Disputes',
    image: images.hero,
  },
  {
    title: 'Employment Law',
    description: 'Advice for employers and employees on workplace matters.',
    short: 'Employment',
    image: images.documents,
  },
]

export const galleryImages = [
  { src: images.hero, alt: 'Justice scales', caption: 'Justice & Integrity' },
  { src: images.about, alt: 'Signing legal document', caption: 'Trusted Counsel' },
  { src: images.team, alt: 'Legal team meeting', caption: 'Expert Team' },
  { src: images.office, alt: 'Law office', caption: 'Professional Service' },
]

export const marqueeItems = [
  'Client Focused',
  'Experienced Legal Professionals',
  'Practical Solutions',
  'Based in Australia',
  'Melbourne VIC',
  'Nationwide Service',
  'Conveyancing',
  'Family Law',
  'Commercial Law',
  'Wills & Estates',
]

export const footerLinks = {
  quick: [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Our Services', href: '#services' },
    { label: 'Contact Us', href: '#contact' },
    { label: 'Practice Areas', href: '#practice-areas' },
    { label: 'Resources', href: '#resources' },
  ],
  practice: [
    { label: 'Conveyancing', href: '#practice-areas' },
    { label: 'Family Law', href: '#practice-areas' },
    { label: 'Wills & Estates', href: '#practice-areas' },
    { label: 'Commercial Law', href: '#practice-areas' },
    { label: 'Litigation & Disputes', href: '#practice-areas' },
    { label: 'Employment Law', href: '#practice-areas' },
  ],
}

export const contact = {
  address: 'Level 10, 123 Collins Street, Melbourne VIC 3000, Australia',
  phone: '(03) 9123 4567',
  email: 'info@aurumlegalsolutions.com.au',
  hours: 'Mon – Fri: 9:00am – 5:00pm',
}
