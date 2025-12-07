export interface NavItem {
  label: string;
  path: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  iconName: string; // We'll map string to icon component
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  location: string;
}

export interface Leader {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Stat {
  value: number;
  label: string;
  suffix: string;
}