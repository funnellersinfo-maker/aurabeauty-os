"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import {
  Menu,
  X,
  Moon,
  Sun,
  Globe,
  Palette,
  Settings,
  CalendarHeart,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useI18nStore } from "@/lib/stores/i18n";
import type { DictKey } from "@/lib/i18n/dictionary";
import { useUIStore } from "@/lib/stores/booking";
import { useBusiness } from "./hooks/use-data";
import { trackEvent } from "./hooks/use-data";

const NAV_ITEMS: { label: DictKey; href: string }[] = [
  { label: "nav.services", href: "#services" },
  { label: "nav.packages", href: "#packages" },
  { label: "nav.testimonials", href: "#testimonials" },
  { label: "nav.faq", href: "#faq" },
  { label: "nav.contact", href: "#footer" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const t = useI18nStore((s) => s.t);
  const lang = useI18nStore((s) => s.lang);
  const setLang = useI18nStore((s) => s.setLang);
  const openBooking = useUIStore((s) => s.openBooking);
  const openThemePanel = useUIStore((s) => s.openThemePanel);
  const openAdmin = useUIStore((s) => s.openAdmin);
  const { data: business } = useBusiness();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // track visit once on mount
  useEffect(() => {
    trackEvent("visit");
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const logoText = business?.logoText ?? "AURA";

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 30 }}
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          scrolled
            ? "aura-glass border-b border-border/50 py-2"
            : "bg-transparent py-4"
        )}
      >
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5 group"
          >
            <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[var(--aura-glow)] text-primary-foreground shadow-lg aura-animate-pulse-glow">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-none text-left">
              <span className="font-display text-lg font-bold tracking-tight text-foreground">
                {logoText}
              </span>
              <span className="text-[10px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
                Beauty OS
              </span>
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNav(item.href)}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 rounded-lg transition-colors"
              >
                {t(item.label)}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Language */}
            <div className="hidden sm:flex items-center rounded-full border border-border bg-background/60 p-0.5">
              {(["es", "en"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={cn(
                    "px-2.5 py-1 text-xs font-semibold rounded-full transition-colors",
                    lang === l
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Theme panel */}
            <Button
              variant="ghost"
              size="icon"
              onClick={openThemePanel}
              className="rounded-full"
              aria-label="Theme"
            >
              <Palette className="h-5 w-5" />
            </Button>

            {/* Dark mode */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full"
              aria-label="Toggle dark mode"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === "dark" ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun className="h-5 w-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon className="h-5 w-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>

            {/* Admin */}
            <Button
              variant="ghost"
              size="icon"
              onClick={openAdmin}
              className="rounded-full hidden sm:inline-flex"
              aria-label="Admin"
            >
              <Settings className="h-5 w-5" />
            </Button>

            {/* Reserve CTA */}
            <Button
              onClick={openBooking}
              className="rounded-full hidden sm:inline-flex gap-2 aura-glow-ring"
              size="sm"
            >
              <CalendarHeart className="h-4 w-4" />
              {t("nav.reserve")}
            </Button>

            {/* Mobile menu */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden rounded-full"
              aria-label="Menu"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden aura-glass border-t border-border/50"
            >
              <nav className="container mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => handleNav(item.href)}
                    className="px-4 py-3 text-left text-sm font-medium text-foreground hover:bg-accent/50 rounded-lg transition-colors"
                  >
                    {t(item.label)}
                  </button>
                ))}
                <div className="flex items-center gap-2 mt-2 px-2">
                  {(["es", "en"] as const).map((l) => (
                    <button
                      key={l}
                      onClick={() => setLang(l)}
                      className={cn(
                        "px-3 py-1.5 text-xs font-semibold rounded-full transition-colors border",
                        lang === l
                          ? "bg-primary text-primary-foreground border-primary"
                          : "text-muted-foreground border-border"
                      )}
                    >
                      {l.toUpperCase()}
                    </button>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={openAdmin}
                    className="ml-auto gap-1.5"
                  >
                    <Settings className="h-4 w-4" />
                    {t("nav.admin")}
                  </Button>
                </div>
                <Button
                  onClick={() => {
                    setMobileOpen(false);
                    openBooking();
                  }}
                  className="mt-3 gap-2"
                >
                  <CalendarHeart className="h-4 w-4" />
                  {t("nav.reserve")}
                </Button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
