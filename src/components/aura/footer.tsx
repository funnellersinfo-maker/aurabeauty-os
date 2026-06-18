"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Clock,
  Sparkles,
  MessageCircle,
  CalendarHeart,
} from "lucide-react";
import { useI18nStore } from "@/lib/stores/i18n";
import { useBusiness } from "./hooks/use-data";
import { useUIStore } from "@/lib/stores/booking";
import { WHATSAPP_LINK } from "@/lib/format";
import type { DictKey } from "@/lib/i18n/dictionary";

const LINKS: { label: DictKey; href: string }[] = [
  { label: "nav.home", href: "#top" },
  { label: "nav.services", href: "#services" },
  { label: "nav.packages", href: "#packages" },
  { label: "nav.testimonials", href: "#testimonials" },
  { label: "nav.faq", href: "#faq" },
];

export function Footer() {
  const t = useI18nStore((s) => s.t);
  const lang = useI18nStore((s) => s.lang);
  const { data: business } = useBusiness();
  const openBooking = useUIStore((s) => s.openBooking);

  const name = business?.name ?? "Aura Beauty & Spa";
  const tagline = business?.tagline ?? t("brand.tagline");

  const handleNav = (href: string) => {
    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      id="footer"
      className="relative mt-auto border-t border-border/50 bg-card/40 backdrop-blur scroll-mt-20"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[var(--aura-glow)] text-primary-foreground shadow-lg">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-bold">
                {business?.logoText ?? "AURA"}
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {t("footer.about.desc")}
            </p>
            <div className="flex items-center gap-2">
              <SocialLink href={business?.instagram ?? "#"} icon={Instagram} label="Instagram" />
              <SocialLink href={business?.facebook ?? "#"} icon={Facebook} label="Facebook" />
              <SocialLink
                href={WHATSAPP_LINK}
                icon={MessageCircle}
                label="WhatsApp"
              />
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider mb-4">
              {t("footer.links.title")}
            </h4>
            <ul className="space-y-2.5">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => handleNav(l.href)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {t(l.label)}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={openBooking}
                  className="text-sm text-primary font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <CalendarHeart className="h-3.5 w-3.5" />
                  {t("footer.quickBook")}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider mb-4">
              {t("footer.contact.title")}
            </h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <span>{business?.address ?? "—"}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <a
                  href={`tel:+${business?.whatsapp ?? ""}`}
                  className="hover:text-primary transition-colors"
                >
                  +{business?.whatsapp ? `${business.whatsapp.slice(0, 2)} ${business.whatsapp.slice(2)}` : "—"}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <a
                  href={`mailto:${business?.email ?? ""}`}
                  className="hover:text-primary transition-colors truncate"
                >
                  {business?.email ?? "—"}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider mb-4">
              {t("footer.hours.title")}
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  {t("footer.hours.week")}
                </span>
                <span className="font-medium text-foreground text-xs">
                  {business?.hoursWeek ?? "9AM - 8PM"}
                </span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 pl-6">
                  {t("footer.hours.sat")}
                </span>
                <span className="font-medium text-foreground text-xs">
                  {business?.hoursSat ?? "9AM - 6PM"}
                </span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 pl-6">
                  {t("footer.hours.sun")}
                </span>
                <span className="font-medium text-foreground text-xs">
                  {business?.hoursSun ?? t("footer.closed")}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground text-center sm:text-left">
            © {new Date().getFullYear()} {name}. {t("footer.rights")}
          </p>
          <p className="text-xs text-muted-foreground inline-flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-primary" />
            {t("footer.poweredBy")}{" "}
            <span className="font-display font-bold aura-gradient-text">
              {t("brand.os")}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: typeof Instagram;
  label: string;
}) {
  return (
    <motion.a
      whileHover={{ y: -2, scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
    >
      <Icon className="h-4 w-4" />
    </motion.a>
  );
}
