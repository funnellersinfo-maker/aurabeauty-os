"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Flame, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useI18nStore } from "@/lib/stores/i18n";
import { useUIStore } from "@/lib/stores/booking";
import { SectionHeading } from "./section-heading";

function useCountdown(target: Date) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  return { days, hours, mins, secs };
}

export function Promotions() {
  const t = useI18nStore((s) => s.t);
  const openBooking = useUIStore((s) => s.openBooking);
  // countdown to 7 days from now (stable per mount)
  const [target] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    d.setHours(23, 59, 59, 0);
    return d;
  });
  const { days, hours, mins, secs } = useCountdown(target);

  const promos = [
    {
      title: "Mes de la Mujer",
      desc:
        "20% OFF en todos los tratamientos faciales. Renueva tu piel esta temporada.",
      code: "AURA20",
      discount: "20%",
      image: "/images/promo.jpg",
    },
  ];

  return (
    <section className="relative py-16 sm:py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={"badge.promocion" as any}
          title={t("promo.title")}
          subtitle="promo.subtitle"
        />

        <div className="mt-12 grid gap-6">
          {promos.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-3xl border border-border/50 aura-card-glow"
            >
              <div className="grid md:grid-cols-2">
                {/* Image */}
                <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[320px]">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/80 md:to-background" />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-rose-600 text-white border-0 shadow-lg gap-1">
                      <Flame className="h-3 w-3" />
                      -{p.discount}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-3">
                    <Flame className="h-4 w-4 text-rose-500" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-rose-500">
                      {t("badge.promocion")}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold mb-2">
                    {p.title}
                  </h3>
                  <p className="text-muted-foreground mb-5">{p.desc}</p>

                  {/* Countdown */}
                  <div className="mb-5">
                    <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {t("promo.endsIn")}
                    </p>
                    <div className="flex gap-2">
                      {[
                        { v: days, l: t("promo.days") },
                        { v: hours, l: t("promo.hours") },
                        { v: mins, l: t("promo.mins") },
                        { v: secs, l: "" },
                      ].map((unit, j) => (
                        <div
                          key={j}
                          className="flex flex-col items-center justify-center bg-card border border-border/60 rounded-xl px-3 py-2 min-w-[52px]"
                        >
                          <span className="font-display text-lg font-bold tabular-nums text-primary">
                            {String(unit.v).padStart(2, "0")}
                          </span>
                          <span className="text-[9px] text-muted-foreground uppercase">
                            {unit.l || "s"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Button
                      onClick={openBooking}
                      className="gap-2 aura-glow-ring"
                    >
                      {t("promo.claim")}
                    </Button>
                    <div className="flex items-center gap-2 rounded-lg border border-dashed border-primary/40 px-3 py-1.5">
                      <span className="text-xs text-muted-foreground">
                        {t("services.from")}
                      </span>
                      <span className="font-mono font-bold text-primary">
                        {p.code}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
