"use client";

import { motion } from "framer-motion";
import {
  Award,
  Sparkles,
  CalendarCheck,
  ShieldCheck,
  HeartHandshake,
  Clock,
  MessageCircle,
} from "lucide-react";
import { useI18nStore } from "@/lib/stores/i18n";
import type { DictKey } from "@/lib/i18n/dictionary";
import { SectionHeading } from "./section-heading";

const BENEFITS: {
  icon: typeof Award;
  titleKey: DictKey;
  descKey: DictKey;
  delay: number;
}[] = [
  { icon: Award, titleKey: "benefit.expertise.title", descKey: "benefit.expertise.desc", delay: 0 },
  { icon: Sparkles, titleKey: "benefit.premium.title", descKey: "benefit.premium.desc", delay: 0.05 },
  { icon: CalendarCheck, titleKey: "benefit.booking.title", descKey: "benefit.booking.desc", delay: 0.1 },
  { icon: ShieldCheck, titleKey: "benefit.hygienic.title", descKey: "benefit.hygienic.desc", delay: 0.15 },
  { icon: HeartHandshake, titleKey: "benefit.personalized.title", descKey: "benefit.personalized.desc", delay: 0.2 },
  { icon: Clock, titleKey: "benefit.flexible.title", descKey: "benefit.flexible.desc", delay: 0.25 },
  { icon: MessageCircle, titleKey: "benefit.whatsapp.title", descKey: "benefit.whatsapp.desc", delay: 0.3 },
];

export function Benefits() {
  const t = useI18nStore((s) => s.t);

  return (
    <section className="relative py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={"nav.services" as DictKey}
          title={t("benefits.title")}
          subtitle="benefits.subtitle"
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {BENEFITS.map((b, i) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.titleKey}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: b.delay }}
                className="group relative rounded-3xl border border-border/50 bg-card/50 backdrop-blur p-6 hover:aura-card-glow hover:border-primary/30 transition-all duration-300"
              >
                <div className="relative h-12 w-12 rounded-2xl bg-gradient-to-br from-primary/20 to-[var(--aura-glow)]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display text-lg font-bold mb-2 text-foreground">
                  {t(b.titleKey)}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(b.descKey)}
                </p>
              </motion.div>
            );
          })}

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="relative rounded-3xl bg-gradient-to-br from-primary to-[var(--aura-glow)] p-6 text-primary-foreground overflow-hidden flex flex-col justify-between"
          >
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10 blur-2xl" />
            <div>
              <Sparkles className="h-8 w-8 mb-3" />
              <h3 className="font-display text-xl font-bold mb-2">
                {t("cta.title")}
              </h3>
              <p className="text-sm text-primary-foreground/80">
                {t("cta.subtitle")}
              </p>
            </div>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#services")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold hover:gap-2.5 transition-all"
            >
              {t("hero.cta.secondary")} →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
