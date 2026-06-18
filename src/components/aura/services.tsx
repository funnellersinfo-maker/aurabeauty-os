"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useI18nStore } from "@/lib/stores/i18n";
import { useServices } from "./hooks/use-data";
import { ServiceCard } from "./service-card";
import { SectionHeading } from "./section-heading";
import type { Category } from "@/lib/types";
import type { DictKey } from "@/lib/i18n/dictionary";
import { Skeleton } from "@/components/ui/skeleton";

const CATEGORIES: (Category | "all")[] = [
  "all",
  "faciales",
  "corporales",
  "unas",
  "pestanas",
  "depilacion",
  "masajes",
  "rejuvenecimiento",
  "otros",
];

const CATEGORY_ICONS: Record<Category, string> = {
  faciales: "✨",
  corporales: "🌿",
  unas: "💅",
  pestanas: "👁️",
  depilacion: "💫",
  masajes: "🤲",
  rejuvenecimiento: "🌸",
  otros: "💎",
};

export function Services() {
  const t = useI18nStore((s) => s.t);
  const [category, setCategory] = useState<Category | "all">("all");
  const [search, setSearch] = useState("");

  const { data: services, isLoading } = useServices(category, search);

  const filteredCount = services?.length ?? 0;

  return (
    <section id="services" className="relative py-20 sm:py-28 scroll-mt-20">
      <div className="absolute inset-0 -z-10 aura-grid-bg opacity-40" />
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          title={t("services.title")}
          subtitle="services.subtitle"
        />

        {/* Search */}
        <div className="mt-10 max-w-xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("services.search.placeholder")}
              className="pl-11 pr-10 h-12 rounded-full border-border/60 bg-card/60 backdrop-blur"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category filters */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = category === cat;
            const label =
              cat === "all"
                ? t("services.filter.all")
                : t((`cat.${cat}`) as DictKey);
            const icon = cat === "all" ? "🌟" : CATEGORY_ICONS[cat];
            return (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                  isActive
                    ? "bg-primary text-primary-foreground border-primary shadow-md"
                    : "bg-card/60 backdrop-blur text-muted-foreground border-border/60 hover:border-primary/40 hover:text-foreground"
                }`}
              >
                <span className="text-xs">{icon}</span>
                {label}
              </button>
            );
          })}
        </div>

        {/* Count */}
        <p className="mt-6 text-center text-sm text-muted-foreground">
          {isLoading
            ? t("misc.loading")
            : `${filteredCount} ${filteredCount === 1 ? "tratamiento" : t("services.title").toLowerCase()}`}
        </p>

        {/* Grid */}
        {isLoading ? (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-96 rounded-3xl" />
            ))}
          </div>
        ) : filteredCount === 0 ? (
          <div className="mt-16 text-center">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
              <Search className="h-7 w-7 text-muted-foreground" />
            </div>
            <p className="text-lg font-medium text-foreground">
              {t("services.empty")}
            </p>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {services?.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
