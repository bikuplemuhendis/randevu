import type { Bilingual, Locale } from "./types";

export function tx(locale: Locale, value: Bilingual): string {
  return value[locale];
}

export function formatDate(iso: string, locale: Locale, options?: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    ...options,
  }).format(new Date(iso));
}

export function formatShortDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", {
    day: "numeric",
    month: "short",
  }).format(new Date(iso));
}

export function formatTime(iso: string, locale: Locale = "tr") {
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function formatPrice(amount: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "tr" ? "tr-TR" : "en-GB", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDuration(min: number, locale: Locale) {
  if (min < 60) return locale === "tr" ? `${min} dk` : `${min} min`;
  const hours = Math.floor(min / 60);
  const rest = min % 60;
  if (!rest) return locale === "tr" ? `${hours} sa` : `${hours}h`;
  return locale === "tr" ? `${hours} sa ${rest} dk` : `${hours}h ${rest}m`;
}

export function greeting(locale: Locale, name: string) {
  const hour = new Date().getHours();
  if (locale === "tr") {
    if (hour < 12) return `Günaydın, ${name}`;
    if (hour < 18) return `İyi günler, ${name}`;
    return `İyi akşamlar, ${name}`;
  }
  if (hour < 12) return `Good morning, ${name}`;
  if (hour < 18) return `Good afternoon, ${name}`;
  return `Good evening, ${name}`;
}

export function startOfDay(date: Date) {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  return next;
}

export function addDays(date: Date, amount: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

export function toDateIso(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function combineDateAndSlot(dateIso: string, slot: string) {
  const [hours, minutes] = slot.split(":").map(Number);
  const date = new Date(`${dateIso}T00:00:00`);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
}

export function weekdayIndex(date: Date): 0 | 1 | 2 | 3 | 4 | 5 | 6 {
  return date.getDay() as 0 | 1 | 2 | 3 | 4 | 5 | 6;
}
