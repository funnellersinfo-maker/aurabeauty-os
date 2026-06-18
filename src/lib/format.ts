export function formatPrice(price: number, currency: string): string {
  const symbol = currency === "COP" ? "$" : currency === "USD" ? "$" : "$";
  if (currency === "COP") {
    return `${symbol}${price.toLocaleString("es-CO")}`;
  }
  return `${symbol}${(price / 1000).toFixed(0)},${(price % 1000).toString().padStart(3, "0")}`;
}

export function formatDuration(minutes: number, lang: "es" | "en"): string {
  if (minutes < 60) return `${minutes} ${lang === "es" ? "min" : "min"}`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (m === 0) return `${h} ${lang === "es" ? "h" : "h"}`;
  return `${h}h ${m}min`;
}

export function formatDate(date: Date, lang: "es" | "en"): string {
  const days = lang === "es"
    ? ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]
    : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = lang === "es"
    ? ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"]
    : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${days[date.getDay()]} ${date.getDate()} ${months[date.getMonth()]}`;
}

export const WHATSAPP_NUMBER = "573202761748";
export const WHATSAPP_LINK = "https://wa.me/573202761748";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
