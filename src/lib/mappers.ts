import type {
  Service,
  Specialist,
  Branch,
  Testimonial,
  Package,
  BusinessConfig,
  Reservation,
} from "@/lib/types";

function safeParse<T>(str: string | null | undefined, fallback: T): T {
  if (!str) return fallback;
  try {
    return JSON.parse(str) as T;
  } catch {
    return fallback;
  }
}

export function mapService(s: any): Service {
  return {
    id: s.id,
    title: s.title,
    titleEn: s.titleEn ?? undefined,
    description: s.description,
    descriptionEn: s.descriptionEn ?? undefined,
    category: s.category,
    price: s.price,
    promoPrice: s.promoPrice ?? null,
    duration: s.duration,
    image: s.image,
    benefits: safeParse<string[]>(s.benefits, []),
    benefitsEn: safeParse<string[]>(s.benefitsEn, []),
    badge: s.badge ?? null,
    bookings: s.bookings,
    views: s.views,
    rating: s.rating,
    active: s.active,
  };
}

export function mapSpecialist(s: any): Specialist {
  return {
    id: s.id,
    name: s.name,
    specialty: s.specialty,
    specialtyEn: s.specialtyEn ?? undefined,
    image: s.image,
    available: s.available,
    categories: safeParse<string[]>(s.categories, []),
    branchIds: safeParse<string[]>(s.branchIds, []),
    rating: s.rating,
  };
}

export function mapBranch(b: any): Branch {
  return {
    id: b.id,
    name: b.name,
    address: b.address,
    phone: b.phone,
    hours: b.hours,
    isMain: b.isMain,
  };
}

export function mapTestimonial(t: any): Testimonial {
  return {
    id: t.id,
    name: t.name,
    avatar: t.avatar,
    rating: t.rating,
    comment: t.comment,
    commentEn: t.commentEn ?? undefined,
    serviceCategory: t.serviceCategory,
    serviceName: t.serviceName,
    date: t.date,
  };
}

export function mapPackage(p: any): Package {
  return {
    id: p.id,
    name: p.name,
    nameEn: p.nameEn ?? undefined,
    type: p.type,
    price: p.price,
    originalPrice: p.originalPrice ?? undefined,
    sessions: p.sessions ?? undefined,
    popular: p.popular ?? false,
    benefits: safeParse<string[]>(p.benefits, []),
    benefitsEn: safeParse<string[]>(p.benefitsEn, []),
    serviceId: p.serviceId ?? undefined,
  };
}

export function mapBusiness(b: any): BusinessConfig {
  return {
    name: b.name,
    nameEn: b.nameEn ?? undefined,
    tagline: b.tagline,
    whatsapp: b.whatsapp,
    email: b.email,
    address: b.address,
    instagram: b.instagram,
    facebook: b.facebook,
    tiktok: b.tiktok,
    hoursWeek: b.hoursWeek,
    hoursSat: b.hoursSat,
    hoursSun: b.hoursSun,
    logoText: b.logoText,
  };
}

export function mapReservation(r: any): Reservation {
  return {
    id: r.id,
    serviceId: r.serviceId,
    serviceTitle: r.serviceTitle,
    branchId: r.branchId,
    branchName: r.branchName,
    specialistId: r.specialistId ?? null,
    specialistName: r.specialistName,
    date: r.date,
    time: r.time,
    name: r.name,
    phone: r.phone,
    notes: r.notes,
    price: r.price,
    duration: r.duration,
    status: r.status,
    createdAt: r.createdAt,
  };
}
