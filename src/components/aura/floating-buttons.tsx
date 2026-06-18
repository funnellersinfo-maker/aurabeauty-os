"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, CalendarHeart, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18nStore } from "@/lib/stores/i18n";
import { useUIStore } from "@/lib/stores/booking";
import { WHATSAPP_LINK } from "@/lib/format";

export function FloatingButtons() {
  const t = useI18nStore((s) => s.t);
  const lang = useI18nStore((s) => s.lang);
  const openBooking = useUIStore((s) => s.openBooking);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-40 flex flex-col items-end gap-3">
      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.div
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 20 }}
          >
            <Button
              size="icon"
              variant="outline"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="h-10 w-10 rounded-full bg-background/80 backdrop-blur shadow-lg border-border"
              aria-label={t("float.top")}
            >
              <ArrowUp className="h-4 w-4" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reserve now */}
      <motion.div
        initial={{ opacity: 0, scale: 0, x: 40 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
        className="hidden sm:block"
      >
        <Button
          onClick={openBooking}
          className="rounded-full h-12 px-5 gap-2 shadow-xl aura-glow-ring"
        >
          <CalendarHeart className="h-4 w-4" />
          {t("float.reserve")}
        </Button>
      </motion.div>

      {/* WhatsApp */}
      <motion.a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0, x: 40 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl"
        aria-label={t("float.whatsapp")}
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
        <MessageCircle className="h-7 w-7 relative" />
        <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-rose-500 border-2 border-white" />
      </motion.a>
    </div>
  );
}
