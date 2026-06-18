"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar } from "@/components/ui/calendar";
import {
  ChevronLeft,
  ChevronRight,
  Check,
  MessageCircle,
  CalendarHeart,
  MapPin,
  User,
  Clock,
  Sparkles,
  PartyPopper,
  Star,
} from "lucide-react";
import { useUIStore, useBookingStore } from "@/lib/stores/booking";
import { useI18nStore } from "@/lib/stores/i18n";
import { useServices, useBranches, useSpecialists, trackEvent } from "./hooks/use-data";
import { formatPrice, formatDuration, formatDate } from "@/lib/format";
import type { DictKey } from "@/lib/i18n/dictionary";
import { toast } from "sonner";

const STEPS = [
  "booking.step.service",
  "booking.step.branch",
  "booking.step.specialist",
  "booking.step.datetime",
  "booking.step.confirm",
] as DictKey[];

// Generate time slots 9:00 - 18:00
const ALL_SLOTS = (() => {
  const slots: string[] = [];
  for (let h = 9; h <= 18; h++) {
    slots.push(`${String(h).padStart(2, "0")}:00`);
    if (h < 18) slots.push(`${String(h).padStart(2, "0")}:30`);
  }
  return slots;
})();

// Pseudo-random "taken" slots based on date+time seed (deterministic per day)
function getTakenSlots(date: Date): Set<string> {
  const seed = date.getDate() + date.getMonth() * 31;
  const taken = new Set<string>();
  ALL_SLOTS.forEach((slot, i) => {
    if ((seed * (i + 1)) % 3 === 0) taken.add(slot);
    if ((seed * (i + 3)) % 7 === 0) taken.add(slot);
  });
  // Block lunch
  taken.add("13:00");
  taken.add("13:30");
  return taken;
}

export function BookingModal() {
  const open = useUIStore((s) => s.bookingOpen);
  const close = useUIStore((s) => s.closeBooking);
  const booking = useBookingStore();
  const t = useI18nStore((s) => s.t);
  const lang = useI18nStore((s) => s.lang);

  const { data: services } = useServices();
  const { data: branches } = useBranches();
  const { data: specialists } = useSpecialists(
    booking.service?.category,
    booking.branch?.id
  );

  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const takenSlots = useMemo(() => {
    if (!booking.date) return new Set<string>();
    return getTakenSlots(booking.date);
  }, [booking.date]);

  const step = booking.step;
  const currentStep = STEPS[step];

  const handleClose = () => {
    close();
    // reset after animation
    setTimeout(() => {
      booking.reset();
      setWhatsappUrl(null);
    }, 300);
  };

  const canProceed = (() => {
    switch (step) {
      case 0:
        return !!booking.service;
      case 1:
        return !!booking.branch;
      case 2:
        return !!booking.specialist; // any specialist counts
      case 3:
        return !!booking.date && !!booking.time;
      case 4:
        return !!booking.name.trim();
      default:
        return false;
    }
  })();

  const handleNext = () => {
    if (step < 4) {
      booking.next();
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    if (!booking.service || !booking.branch || !booking.date || !booking.time) return;
    setSubmitting(true);
    try {
      const dateStr = formatDate(booking.date, lang);
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: booking.service.id,
          serviceTitle: lang === "en" && booking.service.titleEn ? booking.service.titleEn : booking.service.title,
          branchId: booking.branch.id,
          branchName: booking.branch.name,
          specialistId: booking.specialist?.id ?? null,
          specialistName: booking.specialist?.name ?? t("booking.anySpecialist"),
          date: dateStr,
          time: booking.time,
          name: booking.name,
          phone: booking.phone,
          notes: booking.notes,
          price: booking.service.promoPrice ?? booking.service.price,
          duration: booking.service.duration,
        }),
      });
      const data = await res.json();
      if (data.whatsappUrl) {
        setWhatsappUrl(data.whatsappUrl);
        booking.setPreReserved(true);
        toast.success(t("booking.preReserved"));
      }
    } catch (e) {
      toast.error("Error al crear la reserva");
    } finally {
      setSubmitting(false);
    }
  };

  const specialistName = booking.specialist?.name ?? t("booking.anySpecialist");
  const displayPrice = booking.service?.promoPrice ?? booking.service?.price ?? 0;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent className="max-w-2xl max-h-[92vh] overflow-hidden p-0 gap-0 flex flex-col">
        {/* Header with steps */}
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-border/50 shrink-0">
          <DialogTitle className="font-display text-2xl flex items-center gap-2">
            <CalendarHeart className="h-5 w-5 text-primary" />
            {t("booking.title")}
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            {t("booking.subtitle")}
          </DialogDescription>

          {/* Stepper */}
          {!booking.preReserved && (
            <div className="mt-4 flex items-center gap-1">
              {STEPS.map((s, i) => (
                <div key={i} className="flex items-center gap-1 flex-1">
                  <div
                    className={`flex-1 h-1.5 rounded-full transition-colors ${
                      i <= step ? "bg-primary" : "bg-muted"
                    }`}
                  />
                  <span
                    className={`text-[10px] font-medium whitespace-nowrap hidden sm:block ${
                      i === step ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {i + 1}. {t(s)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </DialogHeader>

        {/* Body */}
        <div className="flex-1 overflow-y-auto aura-scrollbar-thin px-6 py-5">
          <AnimatePresence mode="wait">
            {booking.preReserved ? (
              <SuccessView whatsappUrl={whatsappUrl} onClose={handleClose} />
            ) : (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                {/* STEP 0: Service */}
                {step === 0 && (
                  <div>
                    <StepLabel icon={Sparkles} text={t("booking.selectService")} />
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[50vh] overflow-y-auto aura-scrollbar-thin pr-1">
                      {services?.map((s) => {
                        const active = booking.service?.id === s.id;
                        const title = lang === "en" && s.titleEn ? s.titleEn : s.title;
                        return (
                          <button
                            key={s.id}
                            onClick={() => booking.setService(s)}
                            className={`text-left rounded-2xl border p-3 transition-all flex gap-3 items-center ${
                              active
                                ? "border-primary bg-primary/5 aura-card-glow"
                                : "border-border/60 hover:border-primary/40 bg-card/40"
                            }`}
                          >
                            <div className="relative h-14 w-14 rounded-xl overflow-hidden shrink-0 bg-muted">
                              <img
                                src={s.image}
                                alt={title}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold truncate">{title}</p>
                              <p className="text-xs text-muted-foreground">
                                {formatDuration(s.duration, lang)} ·{" "}
                                <span className="text-primary font-medium">
                                  {formatPrice(s.promoPrice ?? s.price, t("misc.currency"))}
                                </span>
                              </p>
                            </div>
                            {active && (
                              <Check className="h-4 w-4 text-primary shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 1: Branch */}
                {step === 1 && (
                  <div>
                    <StepLabel icon={MapPin} text={t("booking.selectBranch")} />
                    <RadioGroup
                      value={booking.branch?.id ?? ""}
                      onValueChange={(v) => {
                        const b = branches?.find((x) => x.id === v);
                        if (b) booking.setBranch(b);
                      }}
                      className="mt-4 space-y-2.5"
                    >
                      {branches?.map((b) => (
                        <label
                          key={b.id}
                          htmlFor={b.id}
                          className={`flex gap-3 rounded-2xl border p-4 cursor-pointer transition-all ${
                            booking.branch?.id === b.id
                              ? "border-primary bg-primary/5 aura-card-glow"
                              : "border-border/60 hover:border-primary/40 bg-card/40"
                          }`}
                        >
                          <RadioGroupItem value={b.id} id={b.id} className="mt-1" />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="font-semibold">{b.name}</p>
                              {b.isMain && (
                                <span className="text-[10px] bg-primary/15 text-primary px-2 py-0.5 rounded-full font-semibold uppercase">
                                  {lang === "es" ? "Principal" : "Main"}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mt-1 flex items-start gap-1.5">
                              <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                              {b.address}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {b.hours}
                            </p>
                          </div>
                        </label>
                      ))}
                    </RadioGroup>
                  </div>
                )}

                {/* STEP 2: Specialist */}
                {step === 2 && (
                  <div>
                    <StepLabel icon={User} text={t("booking.selectSpecialist")} />
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {/* Any specialist */}
                      <button
                        onClick={() =>
                          booking.setSpecialist({
                            id: "any",
                            name: t("booking.anySpecialist"),
                            specialty: "",
                            image: "",
                            available: true,
                            categories: [],
                            branchIds: [],
                            rating: 5,
                          })
                        }
                        className={`text-left rounded-2xl border p-4 transition-all flex gap-3 items-center ${
                          booking.specialist?.id === "any"
                            ? "border-primary bg-primary/5 aura-card-glow"
                            : "border-border/60 hover:border-primary/40 bg-card/40"
                        }`}
                      >
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <Sparkles className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold">
                            {t("booking.anySpecialist")}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {lang === "es" ? "Sin preferencia" : "No preference"}
                          </p>
                        </div>
                      </button>

                      {specialists?.map((sp) => {
                        const active = booking.specialist?.id === sp.id;
                        const specialty = lang === "en" && sp.specialtyEn ? sp.specialtyEn : sp.specialty;
                        return (
                          <button
                            key={sp.id}
                            onClick={() => booking.setSpecialist(sp)}
                            disabled={!sp.available}
                            className={`text-left rounded-2xl border p-4 transition-all flex gap-3 items-center disabled:opacity-50 ${
                              active
                                ? "border-primary bg-primary/5 aura-card-glow"
                                : "border-border/60 hover:border-primary/40 bg-card/40"
                            }`}
                          >
                            <Avatar className="h-12 w-12 border-2 border-primary/20 shrink-0">
                              <AvatarImage src={sp.image} alt={sp.name} />
                              <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                                {sp.name.split(" ").map((n) => n[0]).join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5">
                                <p className="text-sm font-semibold truncate">{sp.name}</p>
                                <span
                                  className={`h-2 w-2 rounded-full shrink-0 ${
                                    sp.available ? "bg-emerald-500" : "bg-muted-foreground"
                                  }`}
                                />
                              </div>
                              <p className="text-xs text-muted-foreground truncate">
                                {specialty}
                              </p>
                              <p className="text-xs flex items-center gap-1 mt-0.5">
                                <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                                <span className="font-medium">{sp.rating}</span>
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 3: Date & Time */}
                {step === 3 && (
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <StepLabel icon={CalendarHeart} text={t("booking.selectDate")} />
                      <div className="mt-3 flex justify-center">
                        <Calendar
                          mode="single"
                          selected={booking.date ?? undefined}
                          onSelect={(d) => {
                            booking.setDate(d ?? null);
                            booking.setTime(null);
                          }}
                          disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                          locale={lang === "es" ? undefined : undefined}
                          className="rounded-2xl border border-border/60 p-3"
                        />
                      </div>
                    </div>
                    <div>
                      <StepLabel icon={Clock} text={t("booking.selectTime")} />
                      {booking.date ? (
                        <div className="mt-3 grid grid-cols-3 gap-2 max-h-[320px] overflow-y-auto aura-scrollbar-thin pr-1">
                          {ALL_SLOTS.map((slot) => {
                            const taken = takenSlots.has(slot);
                            const active = booking.time === slot;
                            return (
                              <button
                                key={slot}
                                disabled={taken}
                                onClick={() => booking.setTime(slot)}
                                className={`text-sm font-medium rounded-xl py-2.5 transition-all border ${
                                  taken
                                    ? "bg-muted/50 text-muted-foreground/40 line-through cursor-not-allowed border-transparent"
                                    : active
                                    ? "bg-primary text-primary-foreground border-primary shadow-md"
                                    : "bg-card/60 hover:border-primary/40 border-border/60"
                                }`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="mt-3 flex items-center justify-center h-[200px] rounded-2xl border border-dashed border-border/60 text-sm text-muted-foreground">
                          {t("booking.selectDate")}
                        </div>
                      )}
                      {booking.date && (
                        <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <span className="h-2.5 w-2.5 rounded bg-primary" />
                            {t("booking.available")}
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="h-2.5 w-2.5 rounded bg-muted" />
                            {t("booking.taken")}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* STEP 4: Confirm */}
                {step === 4 && (
                  <div className="grid md:grid-cols-2 gap-5">
                    {/* Form */}
                    <div className="space-y-3">
                      <StepLabel icon={User} text={t("booking.confirm.title")} />
                      <div>
                        <Label htmlFor="bk-name" className="text-xs">
                          {t("booking.confirm.name")}
                        </Label>
                        <Input
                          id="bk-name"
                          value={booking.name}
                          onChange={(e) => booking.setName(e.target.value)}
                          placeholder={t("booking.confirm.namePlaceholder")}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="bk-phone" className="text-xs">
                          {t("booking.confirm.phone")}
                        </Label>
                        <Input
                          id="bk-phone"
                          value={booking.phone}
                          onChange={(e) => booking.setPhone(e.target.value)}
                          placeholder={t("booking.confirm.phonePlaceholder")}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="bk-notes" className="text-xs">
                          {t("booking.confirm.notes")}
                        </Label>
                        <Textarea
                          id="bk-notes"
                          value={booking.notes}
                          onChange={(e) => booking.setNotes(e.target.value)}
                          placeholder={t("booking.confirm.notesPlaceholder")}
                          className="mt-1 min-h-[70px] resize-none"
                        />
                      </div>
                    </div>

                    {/* Summary */}
                    <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4">
                      <p className="text-sm font-bold mb-3 flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-primary" />
                        {t("booking.summary.title")}
                      </p>
                      <dl className="space-y-2.5 text-sm">
                        <SummaryRow
                          label={t("booking.summary.service")}
                          value={
                            lang === "en" && booking.service?.titleEn
                              ? booking.service.titleEn
                              : booking.service?.title ?? "—"
                          }
                        />
                        <SummaryRow
                          label={t("booking.summary.branch")}
                          value={booking.branch?.name ?? "—"}
                        />
                        <SummaryRow
                          label={t("booking.summary.specialist")}
                          value={specialistName}
                        />
                        <SummaryRow
                          label={t("booking.summary.date")}
                          value={
                            booking.date ? formatDate(booking.date, lang) : "—"
                          }
                        />
                        <SummaryRow
                          label={t("booking.summary.time")}
                          value={booking.time ?? "—"}
                        />
                        <SummaryRow
                          label={t("booking.summary.duration")}
                          value={
                            booking.service
                              ? formatDuration(booking.service.duration, lang)
                              : "—"
                          }
                        />
                        <div className="pt-2.5 mt-2.5 border-t border-primary/20 flex items-center justify-between">
                          <dt className="font-semibold">{t("booking.summary.price")}</dt>
                          <dd className="font-display text-lg font-bold text-primary">
                            {formatPrice(displayPrice, t("misc.currency"))}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer actions */}
        {!booking.preReserved && (
          <div className="px-6 py-4 border-t border-border/50 flex items-center justify-between gap-3 shrink-0 bg-card/30">
            <Button
              variant="ghost"
              onClick={() => (step === 0 ? handleClose() : booking.prev())}
              className="gap-1"
              disabled={submitting}
            >
              <ChevronLeft className="h-4 w-4" />
              {step === 0
                ? t("admin.cancel")
                : t("booking.back")}
            </Button>
            <Button
              onClick={handleNext}
              disabled={!canProceed || submitting}
              className="gap-1.5"
            >
              {submitting ? (
                <>
                  <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  {t("misc.loading")}
                </>
              ) : step === 4 ? (
                <>
                  <Check className="h-4 w-4" />
                  {t("booking.complete")}
                </>
              ) : (
                <>
                  {t("booking.next")}
                  <ChevronRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function StepLabel({
  icon: Icon,
  text,
}: {
  icon: typeof Sparkles;
  text: string;
}) {
  return (
    <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-4 w-4" />
      </span>
      {text}
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <dt className="text-muted-foreground text-xs shrink-0">{label}</dt>
      <dd className="font-medium text-right text-xs">{value}</dd>
    </div>
  );
}

function SuccessView({
  whatsappUrl,
  onClose,
}: {
  whatsappUrl: string | null;
  onClose: () => void;
}) {
  const t = useI18nStore((s) => s.t);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-6"
    >
      <motion.div
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
        className="mx-auto h-20 w-20 rounded-full bg-emerald-500/15 flex items-center justify-center mb-5"
      >
        <PartyPopper className="h-10 w-10 text-emerald-500" />
      </motion.div>
      <h3 className="font-display text-2xl font-bold mb-2">
        {t("booking.preReserved")}
      </h3>
      <p className="text-sm text-muted-foreground max-w-sm mx-auto mb-6">
        {t("booking.preReservedDesc")}
      </p>
      <div className="flex flex-col sm:flex-row gap-2.5 justify-center max-w-sm mx-auto">
        {whatsappUrl && (
          <Button asChild className="gap-2 bg-[#25D366] hover:bg-[#1eb858] aura-glow-ring">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" />
              {t("booking.confirmWhatsapp")}
            </a>
          </Button>
        )}
        <Button variant="outline" onClick={onClose} className="gap-2">
          {t("booking.newBooking")}
        </Button>
      </div>
    </motion.div>
  );
}
