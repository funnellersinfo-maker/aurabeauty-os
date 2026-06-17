"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CalendarHeart, MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18nStore } from "@/lib/stores/i18n";
import { useUIStore } from "@/lib/stores/booking";
import { WHATSAPP_LINK } from "@/lib/format";

export function CTASection() {
  const t = useI18nStore((s) => s.t);
  const openBooking = useUIStore((s) => s.openBooking);

  return (
    <section className="relative py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] border border-border/50"
        >
          {/* Background */}
          <div className="absolute inset-0 -z-10">
            <Image
              src="/images/cta-bg.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-[var(--aura-glow)]/90" />
          </div>

          <div className="relative px-6 py-16 sm:px-12 sm:py-20 text-center text-primary-foreground">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur border border-white/20 mb-6"
            >
              <CalendarHeart className="h-4 w-4" />
              <span className="text-xs font-semibold tracking-wide">
                {t("hero.badge")}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight max-w-3xl mx-auto"
            >
              {t("cta.title")}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-4 text-base sm:text-lg text-primary-foreground/90 max-w-xl mx-auto"
            >
              {t("cta.subtitle")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="mt-8 flex flex-col sm:flex-row gap-3 justify-center"
            >
              <Button
                onClick={openBooking}
                size="lg"
                variant="secondary"
                className="rounded-full h-12 px-7 text-base gap-2 group bg-white text-primary hover:bg-white/90"
              >
                <CalendarHeart className="h-5 w-5" />
                {t("cta.button")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full h-12 px-7 text-base gap-2 bg-white/10 backdrop-blur border-white/30 text-primary-foreground hover:bg-white/20 hover:text-primary-foreground"
              >
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5" />
                  {t("cta.whatsapp")}
                </a>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
