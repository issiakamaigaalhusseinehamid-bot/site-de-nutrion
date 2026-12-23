import type { Timestamp } from 'firebase/firestore';

export const ARTICLE_CATEGORIES = [
  'Bases & équilibre',
  'Fruits & légumes',
  'Hydratation',
  'Habitudes saines',
  'Nutrition infantile',
  'Nutrition sportive',
  'Gestion du poids',
  'Erreurs à éviter',
] as const;

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: ArticleCategory;
  excerpt: string;
  content: string;
  imageUrl: string;
  imageAlt: string;
  authorName: string;
  readTime: string;
  published: boolean;
  featured: boolean;
  createdAt?: Timestamp | Date | string;
  updatedAt?: Timestamp | Date | string;
  createdBy?: string;
}

export interface ServiceItem {
  id: string;
  order: number;
  title: string;
  shortDescription: string;
  description: string;
  objectives: string[];
  duration: string;
  format: string;
  active: boolean;
  createdAt?: Timestamp | Date | string;
  updatedAt?: Timestamp | Date | string;
}

export interface Testimonial {
  id: string;
  authorName: string;
  role: string;
  quote: string;
  outcome: string;
  rating: number;
  published: boolean;
  createdAt?: Timestamp | Date | string;
  updatedAt?: Timestamp | Date | string;
}

export type ConsultationType = 'Au cabinet' | 'Visioconférence' | 'Téléphone';
export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface Appointment {
  id: string;
  reference: string;
  fullName: string;
  email: string;
  phone: string;
  serviceReason: string;
  consultationType: ConsultationType;
  preferredDate: string;
  preferredTime: string;
  message: string;
  status: AppointmentStatus;
  createdAt?: Timestamp | Date | string;
  updatedAt?: Timestamp | Date | string;
}

export type MessageType = 'contact' | 'programme';
export type MessageStatus = 'new' | 'read' | 'replied' | 'archived';

export interface ContactMessage {
  id: string;
  type: MessageType;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  programName: string;
  goal: string;
  message: string;
  status: MessageStatus;
  createdAt?: Timestamp | Date | string;
  updatedAt?: Timestamp | Date | string;
}

export interface SiteSettings {
  cabinetName: string;
  tagline: string;
  practitionerName: string;
  practitionerTitle: string;
  address: string;
  city: string;
  phone: string;
  whatsapp: string;
  email: string;
  hoursWeek: string;
  hoursSaturday: string;
  facebookUrl: string;
  instagramUrl: string;
  updatedAt?: Timestamp | Date | string;
}

export interface NutritionProgram {
  id: string;
  title: string;
  audience: string;
  duration: string;
  summary: string;
  highlights: string[];
  sampleDay: {
    breakfast: string;
    lunch: string;
    snack: string;
    dinner: string;
  };
  imageUrl?: string;
  imageAlt?: string;
}
