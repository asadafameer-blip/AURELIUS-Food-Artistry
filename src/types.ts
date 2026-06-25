export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: 'starters' | 'mains' | 'desserts' | 'drinks';
  price: number;
  image: string;
  isChefSpecial?: boolean;
  isVegan?: boolean;
  isGlutenFree?: boolean;
  rating?: number;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  category: string;
}

export interface GalleryItem {
  id: string;
  category: 'interior' | 'cuisine' | 'wine' | 'behind-the-scenes';
  title: string;
  image: string;
}

export interface JobListing {
  id: string;
  title: string;
  department: 'Kitchen' | 'Front of House' | 'Management' | 'Sommelier';
  type: 'Full-time' | 'Part-time' | 'Seasonal';
  salary: string;
  location: string;
  description: string;
  requirements: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Reservations' | 'Cuisine & Dietary' | 'Private Dining' | 'General';
}

export interface EventPackage {
  id: string;
  name: string;
  price: string;
  guests: string;
  description: string;
  highlights: string[];
  isPopular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  review: string;
  rating: number;
  date: string;
}
