"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Clock,
  Star,
  TrendingUp,
  CalendarHeart,
  Check,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Service } from "@/lib/types";
import { useI18nStore } from "@/lib/stores/i18n";
import { useUIStore, useBookingStore } from "@/lib/stores/booking";
import { formatPrice, formatDuration } from "@/lib/format";
import type { DictKey } from "@/lib/i18n/dictionary";
import { trackEvent } from "./hooks/use-data";
import { useState } from "react";

const BADGE_STYLES: Record<string, string> = {
  destacado: "bg-primary text-primary-foreground",
  nuevo: "bg-emerald-500 text-white",
  promocion: "bg-rose-500 text-white",
  masVendido: "bg-amber-500 text-white",
  recomendado: "bg-violet-500 text-white",
};

export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  const t = useI18nStore((s) => s.t);
  const lang = useI18nStore((s) => s.lang);
  const openBooking = useUIStore((s) => s.openBooking);
  const setService = useBookingStore((s) => s.setService);
  const [expanded, setExpanded] = useState(false);

  const title = lang === "en" && service.titleEn ? service.titleEn : service.title;
  const desc = lang === "en" && service.descriptionEn ? service.descriptionEn : service.description;
  const benefits = lang === "en" && service.benefitsEn?.length ? service.benefitsEn : service.benefits;
  const badgeKey = service.badge ? (`badge.${service.badge}` as DictKey) : null;

  const handleBook = () => {
    setService(service);
    trackEvent("booking_start", service.id);
    openBooking();
  };

  const handleView = () => {
    trackEvent("service_view", service.id);
  };

  const displayPrice = service.promoPrice ?? service.price;
  const hasPromo = service.promoPrice && service.promoPrice < service.price;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.3) }}
      onMouseEnter={handleView}
    >
      <Card className="group relative overflow-hidden border-border/50 hover:aura-card-glow hover:border-primary/30 transition-all duration-300 p-0 h-full flex flex-col">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={service.image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {badgeKey && (
              <Badge
                className={`${BADGE_STYLES[service.badge!]} border-0 shadow-md text-[10px] font-bold uppercase tracking-wide`}
              >
                {t(badgeKey)}
              </Badge>
            )}
            {hasPromo && (
              <Badge className="bg-rose-600 text-white border-0 shadow-md text-[10px] font-bold">
                -{Math.round((1 - service.promoPrice! / service.price) * 100)}%
              </Badge>
            )}
          </div>

          {/* Rating */}
          <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/50 backdrop-blur px-2 py-1">
            <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
            <span className="text-xs font-bold text-white">{service.rating}</span>
          </div>

          {/* Category chip */}
          <div className="absolute bottom-3 left-3">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-white/90 bg-black/30 backdrop-blur px-2 py-0.5 rounded-full">
              {t((`cat.${service.category}`) as DictKey)}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-5">
          <h3 className="font-display text-lg font-bold leading-tight mb-1.5 line-clamp-1">
            {title}
          </h3>
          <p
            className={`text-sm text-muted-foreground leading-relaxed mb-3 ${
              expanded ? "" : "line-clamp-2"
            }`}
          >
            {desc}
          </p>

          {/* Benefits */}
          {expanded && benefits.length > 0 && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mb-3 space-y-1.5"
            >
              {benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <Check className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </motion.ul>
          )}

          {/* Meta */}
          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {formatDuration(service.duration, lang)}
            </span>
            <span className="inline-flex items-center gap-1">
              <TrendingUp className="h-3.5 w-3.5" />
              {service.bookings} {t("services.bookings")}
            </span>
          </div>

          {/* Price + CTA */}
          <div className="mt-auto flex items-end justify-between gap-3">
            <div>
              {hasPromo && (
                <p className="text-xs text-muted-foreground line-through">
                  {formatPrice(service.price, t("misc.currency"))}
                </p>
              )}
              <div className="flex items-baseline gap-1">
                <span className="text-xs text-muted-foreground">
                  {t("services.from")}
                </span>
                <span className="font-display text-xl font-bold text-primary">
                  {formatPrice(displayPrice, t("misc.currency"))}
                </span>
              </div>
            </div>
            <div className="flex gap-1.5">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setExpanded((v) => !v)}
                className="text-xs h-9"
              >
                {expanded ? "−" : "+"}
              </Button>
              <Button
                size="sm"
                onClick={handleBook}
                className="gap-1.5 h-9"
              >
                <CalendarHeart className="h-3.5 w-3.5" />
                {t("services.book")}
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
