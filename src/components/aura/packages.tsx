"use client";

import { motion } from "framer-motion";
import { Check, Sparkles, Crown, Zap, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useI18nStore } from "@/lib/stores/i18n";
import { usePackages } from "./hooks/use-data";
import { useUIStore } from "@/lib/stores/booking";
import { formatPrice } from "@/lib/format";
import { SectionHeading } from "./section-heading";
import type { DictKey } from "@/lib/i18n/dictionary";

const TYPE_ICONS: Record<string, typeof Sparkles> = {
  individual: Calendar,
  sessions5: Zap,
  sessions10: Crown,
  monthly: Sparkles,
};

export function Packages() {
  const t = useI18nStore((s) => s.t);
  const lang = useI18nStore((s) => s.lang);
  const { data: packages } = usePackages();
  const openBooking = useUIStore((s) => s.openBooking);

  return (
    <section id="packages" className="relative py-20 sm:py-28 scroll-mt-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={"nav.packages" as DictKey}
          title={t("packages.title")}
          subtitle="packages.subtitle"
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {packages?.map((pkg, i) => {
            const Icon = TYPE_ICONS[pkg.type] ?? Sparkles;
            const name = lang === "en" && pkg.nameEn ? pkg.nameEn : pkg.name;
            const benefits = lang === "en" && pkg.benefitsEn?.length ? pkg.benefitsEn : pkg.benefits;
            const savings = pkg.originalPrice
              ? Math.round((1 - pkg.price / pkg.originalPrice) * 100)
              : 0;
            const isPopular = pkg.popular;
            const typeLabel =
              pkg.type === "individual"
                ? t("packages.individual")
                : pkg.type === "monthly"
                ? t("packages.monthly")
                : `${pkg.sessions} ${t("packages.sessions")}`;
            const perSession = pkg.sessions ? Math.round(pkg.price / pkg.sessions) : null;

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`relative ${isPopular ? "lg:-mt-4 lg:mb-4" : ""}`}
              >
                {isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <Badge className="bg-gradient-to-r from-primary to-[var(--aura-glow)] text-primary-foreground border-0 shadow-lg px-4 py-1">
                      <Sparkles className="h-3 w-3 mr-1" />
                      {t("packages.popular")}
                    </Badge>
                  </div>
                )}
                <Card
                  className={`relative h-full p-6 flex flex-col overflow-hidden transition-all duration-300 ${
                    isPopular
                      ? "border-primary aura-card-glow bg-gradient-to-b from-primary/5 to-card"
                      : "border-border/50 hover:border-primary/30 bg-card/50"
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
                  )}
                  <div className="relative">
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-primary/20 to-[var(--aura-glow)]/20 flex items-center justify-center">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {typeLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold mb-1">{name}</h3>

                    <div className="flex items-baseline gap-2 mt-3">
                      <span className="font-display text-3xl font-bold text-foreground">
                        {formatPrice(pkg.price, t("misc.currency"))}
                      </span>
                      {pkg.type === "monthly" && (
                        <span className="text-sm text-muted-foreground">
                          {t("packages.month")}
                        </span>
                      )}
                    </div>

                    {pkg.originalPrice && savings > 0 && (
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-muted-foreground line-through">
                          {formatPrice(pkg.originalPrice, t("misc.currency"))}
                        </span>
                        <Badge className="bg-emerald-500 text-white border-0 text-[10px]">
                          {t("packages.save")} {savings}%
                        </Badge>
                      </div>
                    )}

                    {perSession && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {formatPrice(perSession, t("misc.currency"))}{" "}
                        {t("packages.perSession")}
                      </p>
                    )}
                  </div>

                  <ul className="mt-5 space-y-2.5 flex-1">
                    {benefits.map((b, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/15">
                          <Check className="h-2.5 w-2.5 text-primary" />
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={openBooking}
                    className={`mt-6 w-full gap-2 ${
                      isPopular ? "aura-glow-ring" : ""
                    }`}
                    variant={isPopular ? "default" : "outline"}
                  >
                    {t("packages.choose")}
                  </Button>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
