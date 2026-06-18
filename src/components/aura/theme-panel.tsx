"use client";

import { motion } from "framer-motion";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { Moon, Sun, Check, Sparkles } from "lucide-react";
import {
  useThemeStore,
  VISUAL_THEMES,
  DECORATIONS,
} from "@/lib/stores/theme";
import { useI18nStore } from "@/lib/stores/i18n";
import { useUIStore } from "@/lib/stores/booking";
import type { DictKey } from "@/lib/i18n/dictionary";

export function ThemePanel() {
  const open = useUIStore((s) => s.themePanelOpen);
  const close = useUIStore((s) => s.closeThemePanel);
  const { theme, setTheme } = useTheme();
  const t = useI18nStore((s) => s.t);
  const lang = useI18nStore((s) => s.lang);
  const setLang = useI18nStore((s) => s.setLang);
  const visualTheme = useThemeStore((s) => s.visualTheme);
  const setVisualTheme = useThemeStore((s) => s.setVisualTheme);
  const decoration = useThemeStore((s) => s.decoration);
  const setDecoration = useThemeStore((s) => s.setDecoration);

  return (
    <Sheet open={open} onOpenChange={(o) => !o && close()}>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto aura-scrollbar-thin">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            {t("theme.title")}
          </SheetTitle>
          <SheetDescription>
            {t("admin.subtitle")}
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Visual themes */}
          <section>
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3">
              {t("admin.theme")}
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {VISUAL_THEMES.map((th) => {
                const active = visualTheme === th.id;
                return (
                  <button
                    key={th.id}
                    onClick={() => setVisualTheme(th.id)}
                    className={`relative rounded-2xl p-4 border-2 transition-all text-left overflow-hidden ${
                      active
                        ? "border-primary aura-card-glow"
                        : "border-border/60 hover:border-primary/40"
                    }`}
                  >
                    <div
                      className="absolute inset-x-0 top-0 h-16"
                      style={{
                        background: `linear-gradient(135deg, ${th.swatch}, ${th.swatch2})`,
                      }}
                    />
                    <div className="relative pt-14">
                      <p className="text-sm font-semibold">{t(th.key as DictKey)}</p>
                    </div>
                    {active && (
                      <span className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Mode */}
          <section>
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3">
              {t("admin.darkMode")}
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setTheme("light")}
                className={`flex items-center justify-center gap-2 rounded-2xl p-4 border-2 transition-all ${
                  theme !== "dark"
                    ? "border-primary bg-primary/5"
                    : "border-border/60 hover:border-primary/40"
                }`}
              >
                <Sun className="h-5 w-5 text-amber-500" />
                <span className="text-sm font-semibold">{t("theme.lightMode")}</span>
              </button>
              <button
                onClick={() => setTheme("dark")}
                className={`flex items-center justify-center gap-2 rounded-2xl p-4 border-2 transition-all ${
                  theme === "dark"
                    ? "border-primary bg-primary/5"
                    : "border-border/60 hover:border-primary/40"
                }`}
              >
                <Moon className="h-5 w-5 text-indigo-400" />
                <span className="text-sm font-semibold">{t("theme.darkMode")}</span>
              </button>
            </div>
          </section>

          {/* Decoration */}
          <section>
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3">
              {t("admin.decoration")}
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {DECORATIONS.map((d) => {
                const active = decoration === d.id;
                return (
                  <button
                    key={d.id}
                    onClick={() => setDecoration(d.id)}
                    className={`flex items-center gap-2 rounded-xl px-4 py-3 border-2 transition-all text-sm font-medium ${
                      active
                        ? "border-primary bg-primary/5"
                        : "border-border/60 hover:border-primary/40"
                    }`}
                  >
                    {active && <Check className="h-4 w-4 text-primary" />}
                    {t(d.key as DictKey)}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Language */}
          <section>
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3">
              {t("admin.language")}
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {(["es", "en"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`flex items-center justify-center gap-2 rounded-2xl p-4 border-2 transition-all ${
                    lang === l
                      ? "border-primary bg-primary/5"
                      : "border-border/60 hover:border-primary/40"
                  }`}
                >
                  <span className="text-2xl">
                    {l === "es" ? "🇪🇸" : "🇺🇸"}
                  </span>
                  <span className="text-sm font-semibold">
                    {l === "es" ? "Español" : "English"}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Preview */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-2xl border border-border/60 overflow-hidden"
          >
            <div className="aura-aurora p-5 text-center">
              <p className="font-display text-lg font-bold aura-gradient-text">
                {t("brand.name")}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {t("brand.tagline")}
              </p>
              <Button size="sm" className="mt-3 gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                {t("nav.reserve")}
              </Button>
            </div>
          </motion.div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
