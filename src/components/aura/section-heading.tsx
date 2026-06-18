"use client";

import { motion } from "framer-motion";
import { useI18nStore } from "@/lib/stores/i18n";
import type { DictKey } from "@/lib/i18n/dictionary";

interface SectionHeadingProps {
  eyebrow?: DictKey;
  title: string;
  subtitle?: DictKey;
  align?: "center" | "left";
  highlight?: string; // part of title to highlight
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  highlight,
}: SectionHeadingProps) {
  const t = useI18nStore((s) => s.t);

  return (
    <div
      className={
        align === "center"
          ? "text-center max-w-2xl mx-auto"
          : "text-left max-w-2xl"
      }
    >
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wider uppercase mb-3"
        >
          {t(eyebrow)}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-tight"
      >
        {highlight ? (
          <>
            {title.replace(highlight, "")}{" "}
            <span className="aura-gradient-text">{highlight}</span>
          </>
        ) : (
          title
        )}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed"
        >
          {t(subtitle)}
        </motion.p>
      )}
    </div>
  );
}
