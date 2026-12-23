import { z } from 'zod';
import { ARTICLE_CATEGORIES } from '../types/models';

export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);

export const generateDocId = (prefix: string): string => {
  const rand = Math.random().toString(36).slice(2, 8);
  const stamp = Date.now().toString(36);
  return `${prefix}-${stamp}-${rand}`.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
};

export const generateBookingRef = (): string => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `NB-${code}`;
};

export const isSafeUrl = (value: string): boolean => {
  const trimmed = value.trim();
  return (
    trimmed === '' ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/src/assets/')
  );
};

export const appointmentSchema = z.object({
  fullName: z.string().trim().min(2, 'Veuillez saisir votre nom complet.').max(100),
  email: z.string().trim().email('Adresse e-mail invalide.').max(140),
  phone: z.string().trim().min(6, 'Numéro de téléphone invalide.').max(30),
  serviceReason: z.string().trim().min(2, 'Veuillez choisir un motif.').max(140),
  consultationType: z.enum(['Au cabinet', 'Visioconférence', 'Téléphone']),
  preferredDate: z
    .string()
    .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/, 'Veuillez sélectionner une date valide.'),
  preferredTime: z
    .string()
    .regex(/^[0-9]{2}:[0-9]{2}$/, 'Veuillez sélectionner un horaire valide.'),
  message: z.string().trim().max(1200, 'Message trop long (1200 caractères max).'),
});

export const contactMessageSchema = z.object({
  type: z.enum(['contact', 'programme']),
  fullName: z.string().trim().min(2, 'Veuillez saisir votre nom complet.').max(100),
  email: z.string().trim().email('Adresse e-mail invalide.').max(140),
  phone: z.string().trim().max(30),
  subject: z.string().trim().min(2, 'Veuillez préciser l’objet.').max(160),
  programName: z.string().trim().max(120),
  goal: z.string().trim().max(200),
  message: z
    .string()
    .trim()
    .min(10, 'Votre message doit contenir au moins 10 caractères.')
    .max(2000),
});

export const articleSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, 'Le slug ne doit contenir que des minuscules, chiffres et tirets.'),
  title: z.string().trim().min(4, 'Titre trop court.').max(160),
  category: z.enum(ARTICLE_CATEGORIES),
  excerpt: z.string().trim().min(10, 'Résumé trop court.').max(360),
  content: z.string().trim().min(30, 'Contenu trop court (30 caractères min).').max(12000),
  imageUrl: z.string().trim().max(400).refine(isSafeUrl, 'URL d’image invalide (https:// ou /src/assets/...).'),
  imageAlt: z.string().trim().max(200),
  authorName: z.string().trim().min(2).max(100),
  readTime: z.string().trim().min(1).max(24),
  published: z.boolean(),
  featured: z.boolean(),
});

export const serviceSchema = z.object({
  order: z.number().min(0).max(999),
  title: z.string().trim().min(3, 'Titre requis.').max(140),
  shortDescription: z.string().trim().min(10, 'Résumé requis.').max(260),
  description: z.string().trim().min(20, 'Description requise.').max(1600),
  objectives: z.array(z.string().trim().min(2).max(180)).min(1).max(6),
  duration: z.string().trim().min(1).max(40),
  format: z.string().trim().min(1).max(80),
  active: z.boolean(),
});

export const testimonialSchema = z.object({
  authorName: z.string().trim().min(2).max(80),
  role: z.string().trim().min(2).max(100),
  quote: z.string().trim().min(20, 'Témoignage trop court.').max(600),
  outcome: z.string().trim().max(120),
  rating: z.number().min(1).max(5),
  published: z.boolean(),
});

export const settingsSchema = z.object({
  cabinetName: z.string().trim().min(2).max(80),
  tagline: z.string().trim().min(4).max(160),
  practitionerName: z.string().trim().min(2).max(100),
  practitionerTitle: z.string().trim().min(2).max(140),
  address: z.string().trim().min(4).max(180),
  city: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(6).max(30),
  whatsapp: z.string().trim().min(6).max(30),
  email: z.string().trim().email().max(140),
  hoursWeek: z.string().trim().max(120),
  hoursSaturday: z.string().trim().max(120),
  facebookUrl: z.string().trim().max(240).refine(isSafeUrl, 'URL Facebook invalide.'),
  instagramUrl: z.string().trim().max(240).refine(isSafeUrl, 'URL Instagram invalide.'),
});

export function buildWhatsAppLink(phone: string, text: string): string {
  const digits = phone.replace(/[^\d]/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function formatFrenchDate(isoDate: string): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate;
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatTimestamp(value: unknown): string {
  if (!value) return '—';
  let date: Date | null = null;
  if (typeof value === 'object' && value !== null && 'toDate' in value && typeof (value as { toDate: () => Date }).toDate === 'function') {
    date = (value as { toDate: () => Date }).toDate();
  } else if (value instanceof Date) {
    date = value;
  } else if (typeof value === 'string') {
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) date = parsed;
  }
  if (!date) return '—';
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function downloadCalendarInvite(booking: {
  reference: string;
  fullName: string;
  serviceReason: string;
  consultationType: string;
  preferredDate: string;
  preferredTime: string;
  location: string;
}): void {
  const [y, m, d] = booking.preferredDate.split('-');
  const [hh, mm] = booking.preferredTime.split(':');
  const start = `${y}${m}${d}T${hh}${mm}00`;
  const endHour = String((Number(hh) + 1) % 24).padStart(2, '0');
  const end = `${y}${m}${d}T${endHour}${mm}00`;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Nutrition et Bien-Etre//Rendez-vous//FR',
    'BEGIN:VEVENT',
    `UID:${booking.reference}@nutrition-bien-etre.sn`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:Consultation – ${booking.serviceReason} (${booking.reference})`,
    `DESCRIPTION:Demande de rendez-vous pour ${booking.fullName}. Format : ${booking.consultationType}.`,
    `LOCATION:${booking.consultationType === 'Au cabinet' ? booking.location : booking.consultationType}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `rendez-vous-${booking.reference}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
