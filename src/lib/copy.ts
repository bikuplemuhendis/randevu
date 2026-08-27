import type { Bilingual } from "./types";

export const product = {
  name: "Krona",
  mark: "KRONA",
  tagline: {
    tr: "Randevuyu zanaat seviyesinde tut.",
    en: "Hold the appointment at the level of craft.",
  } satisfies Bilingual,
  kicker: {
    tr: "Randevu işletim arayüzü",
    en: "Appointment operating surface",
  } satisfies Bilingual,
};

export const navCopy = {
  product: { tr: "Ürün", en: "Product" },
  verticals: { tr: "Dikeyler", en: "Verticals" },
  themes: { tr: "Temalar", en: "Themes" },
  pricing: { tr: "Fiyat", en: "Pricing" },
  book: { tr: "Müşteri uygulaması", en: "Customer app" },
  admin: { tr: "Operatör", en: "Operator" },
  cta: { tr: "Vitrini aç", en: "Open the vitrine" },
};

export const statusCopy: Record<string, Bilingual> = {
  pending: { tr: "Onay bekliyor", en: "Pending" },
  confirmed: { tr: "Onaylı", en: "Confirmed" },
  completed: { tr: "Tamamlandı", en: "Completed" },
  cancelled: { tr: "İptal", en: "Cancelled" },
  no_show: { tr: "Gelmedi", en: "No-show" },
};

export const customerNav = [
  { href: "/book", id: "home", label: { tr: "Ana sayfa", en: "Home" } },
  { href: "/book/appointments", id: "appointments", label: { tr: "Randevular", en: "Bookings" } },
  { href: "/book/notifications", id: "notifications", label: { tr: "Bildirim", en: "Alerts" } },
  { href: "/book/profile", id: "profile", label: { tr: "Profil", en: "Profile" } },
] as const;

export const adminNav = [
  { href: "/admin", id: "overview", label: { tr: "Özet", en: "Overview" } },
  { href: "/admin/calendar", id: "calendar", label: { tr: "Takvim", en: "Calendar" } },
  { href: "/admin/bookings", id: "bookings", label: { tr: "Kayıtlar", en: "Bookings" } },
  { href: "/admin/staff", id: "staff", label: { tr: "Ekip", en: "Staff" } },
  { href: "/admin/services", id: "services", label: { tr: "Hizmetler", en: "Services" } },
  { href: "/admin/customers", id: "customers", label: { tr: "Müşteriler", en: "Customers" } },
  { href: "/admin/settings", id: "settings", label: { tr: "Ayarlar", en: "Settings" } },
] as const;
