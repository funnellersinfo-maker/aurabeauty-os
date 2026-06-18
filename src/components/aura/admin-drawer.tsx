"use client";

import { useMemo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Settings,
  Sparkles,
  CalendarHeart,
  CheckCircle2,
  TrendingUp,
  Star,
  MapPin,
  Phone,
  Clock,
  Mail,
  MessageCircle,
  Quote,
  Eye,
  CalendarCheck,
  Building2,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RTooltip,
  ResponsiveContainer,
} from "recharts";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/lib/stores/booking";
import { useI18nStore } from "@/lib/stores/i18n";
import { formatPrice } from "@/lib/format";
import type { DictKey } from "@/lib/i18n/dictionary";
import type {
  Service,
  Specialist,
  Branch,
  Testimonial,
  Reservation,
} from "@/lib/types";
import {
  useServices,
  useSpecialists,
  useBranches,
  useTestimonials,
  useBusiness,
  useAnalytics,
} from "./hooks/use-data";

const TAB_KEYS = [
  "admin.tab.dashboard",
  "admin.tab.services",
  "admin.tab.specialists",
  "admin.tab.branches",
  "admin.tab.testimonials",
  "admin.tab.analytics",
  "admin.tab.settings",
] as DictKey[];

const BADGE_STYLES: Record<string, string> = {
  destacado: "bg-primary text-primary-foreground",
  nuevo: "bg-emerald-500 text-white",
  promocion: "bg-rose-500 text-white",
  masVendido: "bg-amber-500 text-white",
  recomendado: "bg-violet-500 text-white",
};

const STATUS_STYLES: Record<Reservation["status"], string> = {
  pre: "bg-amber-500/15 text-amber-600 border-amber-500/30",
  confirmed: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30",
  cancelled: "bg-rose-500/15 text-rose-600 border-rose-500/30",
};

const STATUS_LABEL: Record<Reservation["status"], string> = {
  pre: "Pre-reserva",
  confirmed: "Confirmada",
  cancelled: "Cancelada",
};

function StatCard({
  index,
  icon: Icon,
  value,
  label,
  accent,
}: {
  index: number;
  icon: React.ElementType;
  value: React.ReactNode;
  label: string;
  accent?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.08, 0.4) }}
    >
      <Card className="relative overflow-hidden border-border/50 bg-card/50 backdrop-blur p-4 hover:aura-card-glow hover:border-primary/30 transition-all duration-300 h-full">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground truncate">
              {label}
            </p>
            <p
              className={cn(
                "font-display text-2xl sm:text-3xl font-bold mt-1 truncate",
                accent ?? "text-primary"
              )}
            >
              {value}
            </p>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon className="h-5 w-5" />
          </span>
        </div>
      </Card>
    </motion.div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-display text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3 mt-1">
      {children}
    </h3>
  );
}

function ChartCard({
  title,
  children,
  height = 220,
}: {
  title: string;
  children: React.ReactNode;
  height?: number;
}) {
  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur p-4 hover:border-primary/30 transition-all">
      <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
        {title}
      </p>
      <div className="text-muted-foreground" style={{ width: "100%", height }}>
        {children}
      </div>
    </Card>
  );
}

function chartTooltipStyle() {
  return {
    backgroundColor: "var(--popover)",
    border: "1px solid var(--border)",
    borderRadius: 12,
    color: "var(--popover-foreground)",
    fontSize: 12,
    boxShadow: "0 10px 30px -10px rgba(0,0,0,0.25)",
  };
}

function Stars({ rating, size = 12 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          style={{ width: size, height: size }}
          className={cn(
            i < rating
              ? "text-amber-400 fill-amber-400"
              : "text-muted-foreground/30"
          )}
        />
      ))}
    </div>
  );
}

function LoadingBlock({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} className="h-12 w-full rounded-xl" />
      ))}
    </div>
  );
}

function DashboardTab() {
  const t = useI18nStore((s) => s.t);
  const { data: services } = useServices();
  const { data: analytics, isLoading } = useAnalytics();

  const topServices = analytics?.topServices ?? [];
  const topTimes = analytics?.topTimes ?? [];
  const totalServices = services?.length ?? 0;

  return (
    <div className="space-y-5">
      {/* Stat cards 2x2 */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          index={0}
          icon={Sparkles}
          value={totalServices}
          label={t("admin.totalServices")}
        />
        <StatCard
          index={1}
          icon={CalendarHeart}
          value={
            isLoading ? (
              <span className="text-muted-foreground/60">...</span>
            ) : (
              analytics?.bookingStarted ?? 0
            )
          }
          label={t("admin.totalBookings")}
        />
        <StatCard
          index={2}
          icon={CheckCircle2}
          value={
            isLoading ? (
              <span className="text-muted-foreground/60">...</span>
            ) : (
              analytics?.bookingCompleted ?? 0
            )
          }
          label={t("admin.completedBookings")}
        />
        <StatCard
          index={3}
          icon={TrendingUp}
          value={
            isLoading ? (
              <span className="text-muted-foreground/60">...</span>
            ) : (
              `${analytics?.conversionRate ?? 0}%`
            )
          }
          label={t("admin.conversionRate")}
          accent="text-foreground"
        />
      </div>

      {/* Top services bar chart */}
      <ChartCard title={t("admin.topServices")}>
        {isLoading ? (
          <LoadingBlock lines={2} />
        ) : topServices.length === 0 ? (
          <p className="text-xs text-muted-foreground/70">—</p>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={topServices}
              margin={{ top: 4, right: 8, left: -16, bottom: 0 }}
            >
              <defs>
                <linearGradient id="barPrimary" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.95} />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity={0.4} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--border)"
                opacity={0.5}
                vertical={false}
              />
              <XAxis
                dataKey="title"
                tick={{ fill: "currentColor", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                interval={0}
                height={50}
                tickFormatter={(v: string) =>
                  v.length > 10 ? `${v.slice(0, 10)}…` : v
                }
              />
              <YAxis
                tick={{ fill: "currentColor", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                width={36}
              />
              <RTooltip
                cursor={{ fill: "var(--accent)", opacity: 0.3 }}
                contentStyle={chartTooltipStyle()}
              />
              <Bar
                dataKey="views"
                fill="url(#barPrimary)"
                radius={[6, 6, 0, 0]}
                maxBarSize={42}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </ChartCard>

      {/* Top times area chart */}
      <ChartCard title={t("admin.topTimes")}>
        {isLoading ? (
          <LoadingBlock lines={2} />
        ) : topTimes.length === 0 ? (
          <p className="text-xs text-muted-foreground/70">—</p>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={topTimes}
              margin={{ top: 4, right: 8, left: -16, bottom: 0 }}
            >
              <defs>
                <linearGradient id="areaGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--aura-glow)" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="var(--aura-glow)" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--border)"
                opacity={0.5}
                vertical={false}
              />
              <XAxis
                dataKey="hour"
                tick={{ fill: "currentColor", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tick={{ fill: "currentColor", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                width={36}
              />
              <RTooltip
                cursor={{ stroke: "var(--primary)", strokeWidth: 1 }}
                contentStyle={chartTooltipStyle()}
              />
              <Area
                type="monotone"
                dataKey="count"
                stroke="var(--primary)"
                strokeWidth={2}
                fill="url(#areaGlow)"
                dot={{ r: 3, fill: "var(--primary)", strokeWidth: 0 }}
                activeDot={{ r: 5 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </ChartCard>
    </div>
  );
}

function ServicesTab() {
  const t = useI18nStore((s) => s.t);
  const lang = useI18nStore((s) => s.lang);
  const { data: services, isLoading } = useServices();

  if (isLoading) return <LoadingBlock lines={5} />;

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur p-0 overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-border/60 hover:bg-transparent">
            <TableHead className="pl-3">{t("admin.tab.services")}</TableHead>
            <TableHead className="text-right pr-3">
              {t("admin.views")}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {services?.map((s: Service) => {
            const title = lang === "en" && s.titleEn ? s.titleEn : s.title;
            const badgeKey = s.badge
              ? (`badge.${s.badge}` as DictKey)
              : null;
            return (
              <TableRow
                key={s.id}
                className="border-border/40 hover:bg-primary/5"
              >
                <TableCell className="pl-3 py-2.5">
                  <div className="flex items-center gap-3">
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-border/60">
                      <Image
                        src={s.image}
                        alt={title}
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate">{title}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[10px] uppercase tracking-wide text-muted-foreground">
                          {t((`cat.${s.category}`) as DictKey)}
                        </span>
                        <span className="text-muted-foreground/40">·</span>
                        <span className="text-[11px] font-medium text-primary">
                          {formatPrice(s.promoPrice ?? s.price, t("misc.currency"))}
                        </span>
                        {badgeKey && (
                          <Badge
                            className={cn(
                              "h-4 px-1.5 text-[9px] font-bold uppercase border-0",
                              BADGE_STYLES[s.badge as string]
                            )}
                          >
                            {t(badgeKey)}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="pr-3 text-right align-middle">
                  <div className="flex flex-col items-end">
                    <span className="inline-flex items-center gap-1 text-xs font-bold">
                      <Eye className="h-3 w-3 text-primary/70" />
                      {s.views}
                    </span>
                    <span className="text-[10px] text-muted-foreground mt-0.5">
                      {s.bookings} {t("services.bookings")}
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </Card>
  );
}

function SpecialistsTab() {
  const t = useI18nStore((s) => s.t);
  const { data: specialists, isLoading } = useSpecialists();

  if (isLoading) return <LoadingBlock lines={3} />;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {specialists?.map((sp: Specialist, i: number) => {
        const initials = sp.name
          .split(" ")
          .slice(0, 2)
          .map((n) => n[0])
          .join("");
        return (
          <motion.div
            key={sp.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: Math.min(i * 0.05, 0.3) }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur p-4 hover:aura-card-glow hover:border-primary/30 transition-all duration-300 h-full">
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12 border-2 border-primary/20">
                  <AvatarImage src={sp.image} alt={sp.name} />
                  <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-sm truncate">{sp.name}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {sp.specialty}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className={cn(
                    "text-[10px] border",
                    sp.available
                      ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/30"
                      : "bg-muted text-muted-foreground border-border/60"
                  )}
                >
                  {sp.available ? t("specialist.available") : "—"}
                </Badge>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <Stars rating={Math.round(sp.rating)} />
                <span className="text-xs font-semibold text-foreground">
                  {sp.rating.toFixed(1)}
                </span>
              </div>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}

function BranchesTab() {
  const { data: branches, isLoading } = useBranches();

  if (isLoading) return <LoadingBlock lines={3} />;

  return (
    <div className="space-y-3">
      {branches?.map((b: Branch, i: number) => (
        <motion.div
          key={b.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: Math.min(i * 0.05, 0.3) }}
        >
          <Card className="border-border/50 bg-card/50 backdrop-blur p-4 hover:aura-card-glow hover:border-primary/30 transition-all duration-300">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Building2 className="h-4 w-4" />
                </span>
                <p className="font-display text-base font-bold truncate">
                  {b.name}
                </p>
              </div>
              {b.isMain && (
                <Badge className="bg-primary text-primary-foreground border-0 text-[10px] font-bold uppercase shrink-0">
                  Main
                </Badge>
              )}
            </div>
            <div className="space-y-1.5 text-xs text-muted-foreground">
              <p className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 text-primary/70 shrink-0 mt-0.5" />
                <span className="text-foreground/80">{b.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-primary/70 shrink-0" />
                <span className="text-foreground/80">{b.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-primary/70 shrink-0" />
                <span className="text-foreground/80">{b.hours}</span>
              </p>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}

function TestimonialsTab() {
  const { data: testimonials, isLoading } = useTestimonials();

  if (isLoading) return <LoadingBlock lines={3} />;

  return (
    <div className="space-y-3">
      {testimonials?.map((tm: Testimonial, i: number) => {
        const initials = tm.name
          .split(" ")
          .slice(0, 2)
          .map((n) => n[0])
          .join("");
        return (
          <motion.div
            key={tm.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.3) }}
          >
            <Card className="border-border/50 bg-card/50 backdrop-blur p-4 hover:border-primary/30 transition-all">
              <div className="flex items-start gap-3">
                <Avatar className="h-10 w-10 border-2 border-primary/20 shrink-0">
                  <AvatarImage src={tm.avatar} alt={tm.name} />
                  <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold truncate">{tm.name}</p>
                    <Quote className="h-4 w-4 text-primary/30 shrink-0" />
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Stars rating={tm.rating} />
                    <span className="text-[11px] text-muted-foreground truncate">
                      · {tm.serviceName}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 line-clamp-2 italic">
                    “{tm.comment}”
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}

function AnalyticsTab() {
  const t = useI18nStore((s) => s.t);
  const { data: analytics, isLoading } = useAnalytics();

  const topServices = analytics?.topServices ?? [];
  const topTimes = analytics?.topTimes ?? [];
  const recent = analytics?.recentBookings ?? [];

  return (
    <div className="space-y-5">
      <ChartCard title={t("admin.topServices")}>
        {isLoading ? (
          <LoadingBlock lines={2} />
        ) : topServices.length === 0 ? (
          <p className="text-xs text-muted-foreground/70">—</p>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={topServices}
              margin={{ top: 4, right: 8, left: -16, bottom: 0 }}
            >
              <defs>
                <linearGradient id="barPrimary2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.95} />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity={0.4} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--border)"
                opacity={0.5}
                vertical={false}
              />
              <XAxis
                dataKey="title"
                tick={{ fill: "currentColor", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                interval={0}
                height={50}
                tickFormatter={(v: string) =>
                  v.length > 10 ? `${v.slice(0, 10)}…` : v
                }
              />
              <YAxis
                tick={{ fill: "currentColor", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                width={36}
              />
              <RTooltip
                cursor={{ fill: "var(--accent)", opacity: 0.3 }}
                contentStyle={chartTooltipStyle()}
              />
              <Bar
                dataKey="views"
                fill="url(#barPrimary2)"
                radius={[6, 6, 0, 0]}
                maxBarSize={42}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </ChartCard>

      <ChartCard title={t("admin.topTimes")}>
        {isLoading ? (
          <LoadingBlock lines={2} />
        ) : topTimes.length === 0 ? (
          <p className="text-xs text-muted-foreground/70">—</p>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={topTimes}
              margin={{ top: 4, right: 8, left: -16, bottom: 0 }}
            >
              <defs>
                <linearGradient id="areaGlow2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--aura-glow)" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="var(--aura-glow)" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--border)"
                opacity={0.5}
                vertical={false}
              />
              <XAxis
                dataKey="hour"
                tick={{ fill: "currentColor", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tick={{ fill: "currentColor", fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                width={36}
              />
              <RTooltip
                cursor={{ stroke: "var(--primary)", strokeWidth: 1 }}
                contentStyle={chartTooltipStyle()}
              />
              <Area
                type="monotone"
                dataKey="count"
                stroke="var(--primary)"
                strokeWidth={2}
                fill="url(#areaGlow2)"
                dot={{ r: 3, fill: "var(--primary)", strokeWidth: 0 }}
                activeDot={{ r: 5 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </ChartCard>

      <div>
        <SectionTitle>{t("admin.recentBookings")}</SectionTitle>
        {isLoading ? (
          <LoadingBlock lines={4} />
        ) : recent.length === 0 ? (
          <Card className="border-border/50 bg-card/50 backdrop-blur p-6 text-center">
            <p className="text-sm text-muted-foreground">
              {t("admin.noBookings")}
            </p>
          </Card>
        ) : (
          <div className="space-y-2">
            {recent.map((r: Reservation) => {
              const status = r.status;
              let dateStr: string;
              try {
                dateStr = new Date(r.date).toLocaleDateString();
              } catch {
                dateStr = r.date;
              }
              return (
                <Card
                  key={r.id}
                  className="border-border/50 bg-card/50 backdrop-blur p-3 hover:border-primary/30 transition-all"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <CalendarCheck className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate">
                          {r.serviceTitle}
                        </p>
                        <p className="text-[11px] text-muted-foreground truncate">
                          {dateStr} · {r.time} · {r.name}
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[10px] border shrink-0",
                        STATUS_STYLES[status]
                      )}
                    >
                      {STATUS_LABEL[status]}
                    </Badge>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function SettingsTab() {
  const t = useI18nStore((s) => s.t);
  const { data: business, isLoading } = useBusiness();

  if (isLoading) return <LoadingBlock lines={4} />;

  const whatsappDisplay = business?.whatsapp
    ? business.whatsapp.replace(/(\d{2})(\d{3})(\d{3})(\d{4})/, "+$1 $2 $3 $4")
    : "—";

  return (
    <div className="space-y-4">
      {/* WhatsApp prominent */}
      <Card className="relative overflow-hidden border-border/50 bg-card/50 backdrop-blur p-5 aura-aurora">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-lg">
            <MessageCircle className="h-6 w-6" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-bold">
              {t("admin.whatsapp")}
            </p>
            <p className="font-display text-xl font-bold truncate">
              {whatsappDisplay}
            </p>
          </div>
        </div>
      </Card>

      <Card className="border-border/50 bg-card/50 backdrop-blur p-5 space-y-4">
        <div className="space-y-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-bold">
              {t("admin.businessName")}
            </p>
            <p className="font-display text-lg font-bold mt-0.5">
              {business?.name ?? "—"}
            </p>
            {business?.tagline && (
              <p className="text-xs text-muted-foreground italic">
                {business.tagline}
              </p>
            )}
          </div>

          <div className="h-px bg-border/50" />

          <div className="flex items-start gap-3">
            <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-bold">
                {t("admin.address")}
              </p>
              <p className="text-sm text-foreground/90 mt-0.5">
                {business?.address ?? "—"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-bold">
                Email
              </p>
              <p className="text-sm text-foreground/90 mt-0.5 truncate">
                {business?.email ?? "—"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-bold">
                {t("branch.phone")}
              </p>
              <p className="text-sm text-foreground/90 mt-0.5">
                {whatsappDisplay}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-bold">
                {t("footer.hours.title")}
              </p>
              <div className="text-xs text-foreground/90 mt-1 space-y-0.5">
                <p>
                  <span className="text-muted-foreground">
                    {t("footer.hours.week")}:
                  </span>{" "}
                  {business?.hoursWeek ?? "—"}
                </p>
                <p>
                  <span className="text-muted-foreground">
                    {t("footer.hours.sat")}:
                  </span>{" "}
                  {business?.hoursSat ?? "—"}
                </p>
                <p>
                  <span className="text-muted-foreground">
                    {t("footer.hours.sun")}:
                  </span>{" "}
                  {business?.hoursSun ?? "—"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <p className="text-[11px] text-muted-foreground/70 italic text-center px-4">
        {t("brand.os")} — configuración gestionada vía base de datos / seed.
      </p>
    </div>
  );
}

export function AdminDrawer() {
  const open = useUIStore((s) => s.adminOpen);
  const close = useUIStore((s) => s.closeAdmin);
  const t = useI18nStore((s) => s.t);

  const defaultValue = useMemo(() => "admin.tab.dashboard", []);

  return (
    <Sheet open={open} onOpenChange={(o) => !o && close()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-2xl overflow-y-auto aura-scrollbar-thin gap-0 flex flex-col p-0"
      >
        {/* Sticky header */}
        <SheetHeader className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b border-border/50 px-5 pt-5 pb-3 pr-12">
          <SheetTitle className="font-display text-xl sm:text-2xl font-bold flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Settings className="h-4 w-4" />
            </span>
            {t("admin.title")}
          </SheetTitle>
          <SheetDescription className="text-xs">
            {t("admin.subtitle")}
          </SheetDescription>
        </SheetHeader>

        {/* Tabs */}
        <div className="px-5 py-4 flex-1">
          <Tabs defaultValue={defaultValue} className="w-full">
            <TabsList
              className="bg-muted/60 h-auto w-full overflow-x-auto aura-no-scrollbar p-1 flex gap-1 rounded-xl mb-4"
            >
              {TAB_KEYS.map((key) => (
                <TabsTrigger
                  key={key}
                  value={key}
                  className="flex-none px-3 py-1.5 text-xs font-medium rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  {t(key)}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="admin.tab.dashboard" className="mt-0">
              <DashboardTab />
            </TabsContent>
            <TabsContent value="admin.tab.services" className="mt-0">
              <ServicesTab />
            </TabsContent>
            <TabsContent value="admin.tab.specialists" className="mt-0">
              <SpecialistsTab />
            </TabsContent>
            <TabsContent value="admin.tab.branches" className="mt-0">
              <BranchesTab />
            </TabsContent>
            <TabsContent value="admin.tab.testimonials" className="mt-0">
              <TestimonialsTab />
            </TabsContent>
            <TabsContent value="admin.tab.analytics" className="mt-0">
              <AnalyticsTab />
            </TabsContent>
            <TabsContent value="admin.tab.settings" className="mt-0">
              <SettingsTab />
            </TabsContent>
          </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  );
}
