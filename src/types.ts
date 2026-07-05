export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon identifier
  details: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Kitchens' | 'Wardrobes' | 'Furniture' | 'Roofing Projects' | 'Commercial Projects';
  image: string;
  beforeImage?: string; // Optional before-image for showcase
  description: string;
  location: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  comment: string;
  rating: number;
  avatar: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
  timeframe?: string;
  image: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface QuoteRequest {
  name: string;
  email: string;
  phone: string;
  whatsappEnabled: boolean;
  service: string;
  description: string;
  dimensions?: string;
  location: string;
}
