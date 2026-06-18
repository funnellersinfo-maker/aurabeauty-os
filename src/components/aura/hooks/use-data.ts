"use client";

import { useQuery } from "@tanstack/react-query";
import type {
  Service,
  Specialist,
  Branch,
  Testimonial,
  Package,
  BusinessConfig,
  Analytics,
  Reservation,
} from "@/lib/types";

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`fetch ${url} failed`);
  return res.json();
}

export function useServices(category?: string, search?: string) {
  return useQuery<Service[]>({
    queryKey: ["services", category ?? "all", search ?? ""],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (category && category !== "all") params.set("category", category);
      if (search) params.set("search", search);
      const data = await fetchJson<{ services: Service[] }>(
        `/api/services?${params}`
      );
      return data.services;
    },
  });
}

export function useSpecialists(category?: string, branchId?: string) {
  return useQuery<Specialist[]>({
    queryKey: ["specialists", category ?? "all", branchId ?? "all"],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (category) params.set("category", category);
      if (branchId) params.set("branchId", branchId);
      const data = await fetchJson<{ specialists: Specialist[] }>(
        `/api/specialists?${params}`
      );
      return data.specialists;
    },
  });
}

export function useBranches() {
  return useQuery<Branch[]>({
    queryKey: ["branches"],
    queryFn: async () => {
      const data = await fetchJson<{ branches: Branch[] }>("/api/branches");
      return data.branches;
    },
  });
}

export function useTestimonials(category?: string) {
  return useQuery<Testimonial[]>({
    queryKey: ["testimonials", category ?? "all"],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (category && category !== "all") params.set("category", category);
      const data = await fetchJson<{ testimonials: Testimonial[] }>(
        `/api/testimonials?${params}`
      );
      return data.testimonials;
    },
  });
}

export function usePackages() {
  return useQuery<Package[]>({
    queryKey: ["packages"],
    queryFn: async () => {
      const data = await fetchJson<{ packages: Package[] }>("/api/packages");
      return data.packages;
    },
  });
}

export function useBusiness() {
  return useQuery<BusinessConfig>({
    queryKey: ["business"],
    queryFn: async () => {
      const data = await fetchJson<{ business: BusinessConfig }>(
        "/api/business"
      );
      return data.business;
    },
  });
}

export function useAnalytics() {
  return useQuery<Analytics>({
    queryKey: ["analytics"],
    queryFn: async () => {
      const data = await fetchJson<Analytics>("/api/analytics");
      return data;
    },
  });
}

export function useReservations() {
  return useQuery<Reservation[]>({
    queryKey: ["reservations"],
    queryFn: async () => {
      const data = await fetchJson<{ reservations: Reservation[] }>(
        "/api/reservations"
      );
      return data.reservations;
    },
  });
}

export async function trackEvent(type: string, serviceId?: string) {
  try {
    await fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, serviceId }),
    });
  } catch {
    // silent
  }
}
