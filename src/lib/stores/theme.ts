"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type VisualTheme = "rose" | "fuchsia" | "lilac" | "rosegold";
export type Decoration = "minimal" | "flowers" | "stars" | "butterflies";

interface ThemeState {
  visualTheme: VisualTheme;
  decoration: Decoration;
  setVisualTheme: (t: VisualTheme) => void;
  setDecoration: (d: Decoration) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      visualTheme: "rose",
      decoration: "flowers",
      setVisualTheme: (visualTheme) => set({ visualTheme }),
      setDecoration: (decoration) => set({ decoration }),
    }),
    { name: "aura-theme" }
  )
);

export const VISUAL_THEMES: {
  id: VisualTheme;
  key: string;
  swatch: string;
  swatch2: string;
}[] = [
  { id: "rose", key: "theme.rose", swatch: "#f4a6c0", swatch2: "#f7d6e2" },
  { id: "fuchsia", key: "theme.fuchsia", swatch: "#ff2d87", swatch2: "#ff7ab6" },
  { id: "lilac", key: "theme.lilac", swatch: "#9d7bb0", swatch2: "#c9b3dc" },
  { id: "rosegold", key: "theme.rosegold", swatch: "#b76e79", swatch2: "#e8c4a0" },
];

export const DECORATIONS: { id: Decoration; key: string }[] = [
  { id: "minimal", key: "deco.minimal" },
  { id: "flowers", key: "deco.flowers" },
  { id: "stars", key: "deco.stars" },
  { id: "butterflies", key: "deco.butterflies" },
];
