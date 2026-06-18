"use client";

import { motion } from "framer-motion";
import { useThemeStore } from "@/lib/stores/theme";
import { Sparkles, Flower2 } from "lucide-react";

/**
 * Decorative overlay — subtle floating elements based on decoration preference.
 * Renders fixed-position, pointer-events-none layer behind content.
 */
export function Decorations() {
  const decoration = useThemeStore((s) => s.decoration);

  if (decoration === "minimal") return null;

  const items = Array.from({ length: 12 });

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      {items.map((_, i) => {
        const left = (i * 83) % 100;
        const top = (i * 47) % 100;
        const delay = (i % 6) * 0.7;
        const size = 14 + ((i * 7) % 22);
        const duration = 8 + (i % 5) * 2;

        return (
          <motion.div
            key={i}
            className="absolute text-primary/20"
            style={{ left: `${left}%`, top: `${top}%` }}
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0.8],
              y: [20, -30, -60],
              x: [0, i % 2 === 0 ? 20 : -20, 0],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              repeatDelay: 3 + (i % 4),
              ease: "easeInOut",
            }}
          >
            {decoration === "flowers" && <Flower2 size={size} />}
            {decoration === "stars" && <Sparkles size={size} />}
            {decoration === "butterflies" && <ButterflyIcon size={size} />}
          </motion.div>
        );
      })}
    </div>
  );
}

function ButterflyIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 4c-1 0-2 1-2 2.5S11 9 12 9s2-1 2-2.5S13 4 12 4zm0 6c-2 0-5 1.5-6 4-1 2.5 0 5 2 5 2 0 3.5-2 4-4 .5 2 2 4 4 4 2 0 3-2.5 2-5-1-2.5-4-4-6-4z" />
    </svg>
  );
}
