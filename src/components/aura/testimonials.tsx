"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, BadgeCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useI18nStore } from "@/lib/stores/i18n";
import { useTestimonials } from "./hooks/use-data";
import { SectionHeading } from "./section-heading";
import type { Category } from "@/lib/types";
import type { DictKey } from "@/lib/i18n/dictionary";
import Image from "next/image";

const FILTERS: (Category | "all")[] = [
  "all",
  "faciales",
  "corporales",
  "unas",
  "pestanas",
  "depilacion",
  "masajes",
  "rejuvenecimiento",
];

export function Testimonials() {
  const t = useI18nStore((s) => s.t);
  const lang = useI18nStore((s) => s.lang);
  const [filter, setFilter] = useState<Category | "all">("all");
  const { data: testimonials } = useTestimonials(filter);

  return (
    <section
      id="testimonials"
      className="relative py-20 sm:py-28 scroll-mt-20 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 aura-aurora opacity-50" />
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={"nav.testimonials" as DictKey}
          title={t("testimonials.title")}
          subtitle="testimonials.subtitle"
        />

        {/* Filters */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {FILTERS.map((cat) => {
            const isActive = filter === cat;
            const label =
              cat === "all"
                ? t("testimonials.filter.all")
                : t((`cat.${cat}`) as DictKey);
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border ${
                  isActive
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card/60 text-muted-foreground border-border/60 hover:border-primary/40"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="mt-10 columns-1 md:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          <AnimatePresence mode="popLayout">
            {testimonials?.map((tm, i) => {
              const comment =
                lang === "en" && tm.commentEn ? tm.commentEn : tm.comment;
              const initials = tm.name
                .split(" ")
                .slice(0, 2)
                .map((n) => n[0])
                .join("");
              return (
                <motion.div
                  key={tm.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.3) }}
                  className="break-inside-avoid mb-5"
                >
                  <Card className="p-5 border-border/50 hover:aura-card-glow hover:border-primary/30 transition-all duration-300 bg-card/70 backdrop-blur">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <Star
                            key={j}
                            className={`h-3.5 w-3.5 ${
                              j < tm.rating
                                ? "text-amber-400 fill-amber-400"
                                : "text-muted-foreground/30"
                            }`}
                          />
                        ))}
                      </div>
                      <Quote className="h-6 w-6 text-primary/20" />
                    </div>

                    <p className="text-sm text-foreground/90 leading-relaxed mb-4 italic">
                      “{comment}”
                    </p>

                    <div className="flex items-center gap-3 pt-3 border-t border-border/40">
                      <Avatar className="h-10 w-10 border-2 border-primary/20">
                        <AvatarImage src={tm.avatar} alt={tm.name} />
                        <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate flex items-center gap-1">
                          {tm.name}
                          <BadgeCheck className="h-3.5 w-3.5 text-primary shrink-0" />
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {tm.serviceName}
                        </p>
                      </div>
                    </div>
                    <p className="mt-2 text-[10px] text-muted-foreground/70 uppercase tracking-wide">
                      {t("testimonials.verified")} · {tm.date}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
