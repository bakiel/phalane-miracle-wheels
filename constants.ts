import { NavItem, ServiceItem, Testimonial, Leader, Stat } from './types';

export const ASSETS = {
  LOGO_FULL: 'https://i.postimg.cc/KzF4kRcf/00-LOGO-icon.png',
  LOGO_ICON: 'https://i.postimg.cc/KzF4kRcf/00-LOGO-icon.png',
  HERO: 'https://i.postimg.cc/R0g2fY4Y/01-HERO-banner-16x9.png',
  ABOUT_PORTRAIT: 'https://i.postimg.cc/SKgH8Pk7/02-ABOUT-martin-portrait.png',
  TESTIMONIAL: 'https://i.postimg.cc/pds38SRs/03-TESTIMONIAL-family.png',
  SERVICES: 'https://i.postimg.cc/GpX6YfdK/04-SERVICES-workshop.png',
  IMPACT: 'https://i.postimg.cc/05TFpD18/05-IMPACT-collage.png',
  STORY: 'https://i.postimg.cc/QN2wp1ZN/06-STORY-delivery.png',
  CARE: 'https://i.postimg.cc/hPVwMvKD/07-CARE-student.png',
  EVENT: 'https://i.postimg.cc/W3tC771H/08-EVENT-community.jpg',
  CEO: 'https://i.postimg.cc/bJMMV2Gx/09-LEADER-martin-phalane-ceo.png',
  CODIR: 'https://i.postimg.cc/CMB9BJtj/10-LEADER-ponatshego-sebola-codirector.png',
  
  // New Illustrated Cut-outs
  ILLUSTRATION_FAMILY: 'https://i.postimg.cc/FH5f5WtV/11-ILLUSTRATION-family-greeting.png',
  ILLUSTRATION_HANDSHAKE: 'https://i.postimg.cc/T3MyM78V/12-ILLUSTRATION-handshake-girl.png',
  ILLUSTRATION_CAREGIVER: 'https://i.postimg.cc/GhsBf0fq/13-ILLUSTRATION-caregiver-student.png',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Impact', path: '/impact' },
  { label: 'Media', path: '/media' },
  { label: 'Contact', path: '/contact' },
];

export const SERVICES: ServiceItem[] = [
  { title: 'Wheelchair Repairs', description: 'From minor adjustments to major overhauls, we repair all types of manual wheelchairs.', iconName: 'Wrench' },
  { title: 'Custom Modifications', description: 'Tailored adaptations including seat cushioning and ergonomic improvements.', iconName: 'Settings' },
  { title: 'Parts & Components', description: 'Quality replacement parts including wheels, tyres, bearings, and footrests.', iconName: 'Box' },
  { title: 'Mobile Repair Service', description: 'We come to you with our fully-equipped mobile repair unit.', iconName: 'Truck' },
  { title: 'Training Programmes', description: 'Accredited wheelchair repair technician training for unemployed youth.', iconName: 'GraduationCap' },
  { title: 'E-Hailing Transport', description: 'Safe, accessible transport services specifically designed for wheelchair users.', iconName: 'Car' },
];

export const IMPACT_STATS: Stat[] = [
  { value: 500, label: 'Wheelchairs Repaired', suffix: '+' },
  { value: 7, label: 'Years Experience', suffix: '+' },
  { value: 100, label: 'Lives Changed', suffix: '+' },
  { value: 25, label: 'Jobs Created', suffix: '+' },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, quote: "Ntate Phalane and his team gave me back my independence. My wheelchair was in terrible condition... They fixed it at a price I could manage, and now I can move freely again.", author: "Happy Client", location: "Tembisa" },
  { id: 2, quote: "The service was quick, professional, and affordable. I highly recommend Phalane Miracle Wheels to anyone who needs wheelchair repairs.", author: "Satisfied Customer", location: "Ekurhuleni" },
  { id: 3, quote: "A beacon of hope in our community. Their dedication to dignity is inspiring.", author: "Community Leader", location: "Gauteng" },
];

export const LEADERS: Leader[] = [
  { name: 'Ntate Martin Phalane', role: 'CEO & Founder', bio: 'Known as "The Miracle Man" - survived a coma in 2009, now an award-winning wheelchair technician. DStv 1Life Life Changer Award recipient.', image: ASSETS.CEO },
  { name: 'Ponatshego Sebola', role: 'Co-Director', bio: 'Former UP Enactus student turned disability rights advocate. Nominated Ntate Phalane for the 1Life Award.', image: ASSETS.CODIR },
];

export const CONTACT_INFO = {
  address: 'Tembisa, Ekurhuleni',
  location: 'Gauteng, South Africa',
  phone1: '076 107 3898',
  phone2: '083 457 6843',
  email: 'phalanemiraclewheels@gmail.com',
  email2: 'ponamsebola@gmail.com',
};