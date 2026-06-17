export type Category =
  | "faciales"
  | "corporales"
  | "unas"
  | "pestanas"
  | "depilacion"
  | "masajes"
  | "rejuvenecimiento"
  | "otros";

export type Badge = "destacado" | "nuevo" | "promocion" | "masVendido" | "recomendado" | null;

export interface Service {
  id: string;
  title: string;
  titleEn?: string;
  description: string;
  descriptionEn?: string;
  category: Category;
  price: number;
  duration: number; // minutes
  image: string;
  benefits: string[];
  benefitsEn?: string[];
  badge: Badge;
  bookings: number;
  views: number;
  rating: number;
  active: boolean;
  promoPrice?: number | null;
}

export interface Specialist {
  id: string;
  name: string;
  specialty: string;
  specialtyEn?: string;
  image: string;
  available: boolean;
  categories: Category[];
  branchIds: string[];
  rating: number;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  isMain: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  commentEn?: string;
  serviceCategory: Category;
  serviceName: string;
  date: string;
}

export interface Package {
  id: string;
  name: string;
  nameEn?: string;
  type: "individual" | "sessions5" | "sessions10" | "monthly";
  price: number;
  originalPrice?: number;
  sessions?: number;
  popular?: boolean;
  benefits: string[];
  benefitsEn?: string[];
  serviceId?: string;
}

export interface BusinessConfig {
  name: string;
  nameEn?: string;
  tagline: string;
  whatsapp: string;
  email: string;
  address: string;
  instagram: string;
  facebook: string;
  tiktok: string;
  hoursWeek: string;
  hoursSat: string;
  hoursSun: string;
  logoText: string;
}

export interface Reservation {
  id: string;
  serviceId: string;
  serviceTitle: string;
  branchId: string;
  branchName: string;
  specialistId: string | null;
  specialistName: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  notes: string;
  price: number;
  duration: number;
  status: "pre" | "confirmed" | "cancelled";
  createdAt: string;
}

export interface Analytics {
  visits: number;
  bookingStarted: number;
  bookingCompleted: number;
  conversionRate: number;
  topServices: { title: string; views: number; bookings: number }[];
  topTimes: { hour: string; count: number }[];
  recentBookings: Reservation[];
}
