"use client";

import { create } from "zustand";
import type { Service, Branch, Specialist } from "@/lib/types";

export interface BookingState {
  step: number; // 0..4
  service: Service | null;
  branch: Branch | null;
  specialist: Specialist | null;
  date: Date | null;
  time: string | null;
  name: string;
  phone: string;
  notes: string;
  preReserved: boolean;
  setStep: (s: number) => void;
  setService: (s: Service | null) => void;
  setBranch: (b: Branch | null) => void;
  setSpecialist: (s: Specialist | null) => void;
  setDate: (d: Date | null) => void;
  setTime: (t: string | null) => void;
  setName: (n: string) => void;
  setPhone: (p: string) => void;
  setNotes: (n: string) => void;
  setPreReserved: (v: boolean) => void;
  next: () => void;
  prev: () => void;
  reset: () => void;
}

export const useBookingStore = create<BookingState>()((set, get) => ({
  step: 0,
  service: null,
  branch: null,
  specialist: null,
  date: null,
  time: null,
  name: "",
  phone: "",
  notes: "",
  preReserved: false,
  setStep: (step) => set({ step }),
  setService: (service) => set({ service }),
  setBranch: (branch) => set({ branch }),
  setSpecialist: (specialist) => set({ specialist }),
  setDate: (date) => set({ date }),
  setTime: (time) => set({ time }),
  setName: (name) => set({ name }),
  setPhone: (phone) => set({ phone }),
  setNotes: (notes) => set({ notes }),
  setPreReserved: (preReserved) => set({ preReserved }),
  next: () => set({ step: Math.min(4, get().step + 1) }),
  prev: () => set({ step: Math.max(0, get().step - 1) }),
  reset: () =>
    set({
      step: 0,
      service: null,
      branch: null,
      specialist: null,
      date: null,
      time: null,
      name: "",
      phone: "",
      notes: "",
      preReserved: false,
    }),
}));

// UI store for modals/drawers
interface UIState {
  bookingOpen: boolean;
  adminOpen: boolean;
  themePanelOpen: boolean;
  openBooking: () => void;
  closeBooking: () => void;
  openAdmin: () => void;
  closeAdmin: () => void;
  openThemePanel: () => void;
  closeThemePanel: () => void;
}

export const useUIStore = create<UIState>()((set) => ({
  bookingOpen: false,
  adminOpen: false,
  themePanelOpen: false,
  openBooking: () => set({ bookingOpen: true }),
  closeBooking: () => set({ bookingOpen: false }),
  openAdmin: () => set({ adminOpen: true }),
  closeAdmin: () => set({ adminOpen: false }),
  openThemePanel: () => set({ themePanelOpen: true }),
  closeThemePanel: () => set({ themePanelOpen: false }),
}));
