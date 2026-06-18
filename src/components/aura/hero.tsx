"use client";

import { motion } from "framer-motion";
import { CalendarHeart, ChevronDown, Star, ArrowRight, ShieldCheck, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18nStore } from "@/lib/stores/i18n";
import { useUIStore } from "@/lib/stores/booking";
import { useBusiness } from "./hooks/use-data";
import Image from "next/image";

export function Hero() {
  const t = useI18nStore((s) => s.t);
  const lang = useI18nStore((s) => s.lang);
  const openBooking = useUIStore((s) => s.openBooking);
  const { data: business } = useBusiness();

  const scrollToServices = () =>
    document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });

  const stats = [
    { value: "12K+", key: "hero.stat.clients" as const },
    { value: "4.9★", key: "hero.stat.rating" as const },
    { value: "20+", key: "hero.stat.treatments" as const },
    { value: "8+", key: "hero.stat.years" as const },
  ];

  return (
    <section className="relative min-h-[100svh] flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/60 to-background/90" />
        <div className="absolute inset-0 aura-aurora opacity-70" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 relative">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <span className="text-xs font-semibold tracking-wide text-primary">
                {t("hero.badge")}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]"
            >
              <span className="block text-foreground">{t("hero.title.1")}</span>
              <span className="block aura-gradient-text">
                {t("hero.title.2")}
              </span>
              <span className="block text-foreground">{t("hero.title.3")}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              {t("hero.subtitle")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
            >
              <Button
                onClick={openBooking}
                size="lg"
                className="rounded-full h-12 px-7 text-base gap-2 aura-glow-ring group"
              >
                <CalendarHeart className="h-5 w-5" />
                {t("hero.cta.primary")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                onClick={scrollToServices}
                size="lg"
                variant="outline"
                className="rounded-full h-12 px-7 text-base gap-2"
              >
                {t("hero.cta.secondary")}
              </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs text-muted-foreground"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-primary" />
                {lang === "es" ? "Bioseguridad certificada" : "Certified safety"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-primary" />
                {lang === "es" ? "Reserva en 60s" : "Book in 60s"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 text-primary fill-primary" />
                {lang === "es" ? "+12K clientas" : "+12K clients"}
              </span>
            </motion.div>
          </div>

          {/* Right visual card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-5 hidden lg:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/30 to-[var(--aura-glow)]/30 blur-3xl rounded-full" />
              <div className="relative rounded-3xl overflow-hidden aura-card-glow border border-border/50 bg-card/40 backdrop-blur-xl p-6">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">
                      {lang === "es" ? "Reserva rápida" : "Quick booking"}
                    </p>
                    <p className="font-display text-2xl font-bold">
                      {business?.name ?? "Aura Beauty"}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1">
                    <Star className="h-3.5 w-3.5 text-primary fill-primary" />
                    <span className="text-xs font-bold">4.9</span>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { name: "Limpieza Facial Profunda", price: "$89.000", dur: "60 min", popular: true },
                    { name: "Manicura Semipermanente", price: "$65.000", dur: "60 min", popular: false },
                    { name: "Extensiones de Pestañas", price: "$95.000", dur: "90 min", popular: false },
                  ].map((s, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="flex items-center gap-3 rounded-2xl bg-background/60 backdrop-blur p-3 border border-border/40 hover:border-primary/40 transition-colors group cursor-pointer"
                      onClick={openBooking}
                    >
                      <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-primary/20 to-[var(--aura-glow)]/20 flex items-center justify-center">
                        <CalendarHeart className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">{s.name}</p>
                        <p className="text-xs text-muted-foreground">{s.dur}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-primary">{s.price}</p>
                        {s.popular && (
                          <span className="text-[10px] text-primary font-semibold uppercase">
                            {lang === "es" ? "Top" : "Top"}
                          </span>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <Button
                  onClick={openBooking}
                  className="w-full mt-4 rounded-xl gap-2"
                >
                  <CalendarHeart className="h-4 w-4" />
                  {t("hero.cta.primary")}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto lg:mx-0"
        >
          {stats.map((s) => (
            <div
              key={s.key}
              className="text-center lg:text-left rounded-2xl bg-card/40 backdrop-blur border border-border/40 p-4"
            >
              <p className="font-display text-2xl sm:text-3xl font-bold aura-gradient-text">
                {s.value}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{t(s.key)}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToServices}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
        aria-label={t("hero.scroll")}
      >
        <span className="text-[10px] uppercase tracking-widest">
          {t("hero.scroll")}
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
