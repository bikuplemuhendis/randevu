export type ThemeId = "klinik" | "atelier";
export type Locale = "tr" | "en";
export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "no_show";

export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type Bilingual = {
  tr: string;
  en: string;
};

export type Service = {
  id: string;
  name: Bilingual;
  description: Bilingual;
  durationMin: number;
  priceTry: number;
  category: Bilingual;
  active: boolean;
  accent: string;
};

export type Staff = {
  id: string;
  name: string;
  title: Bilingual;
  bio: Bilingual;
  specialties: string[];
  active: boolean;
  rating: number;
  reviewCount: number;
  nextFreeLabel: Bilingual;
  initials: string;
  tone: string;
};

export type Customer = {
  id: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
  visits: number;
  lastVisitIso: string | null;
  tags: string[];
};

export type Appointment = {
  id: string;
  serviceId: string;
  staffId: string;
  customerId: string;
  startIso: string;
  durationMin: number;
  status: AppointmentStatus;
  notes?: string;
  createdIso: string;
};

export type NotificationItem = {
  id: string;
  title: Bilingual;
  body: Bilingual;
  timeLabel: Bilingual;
  read: boolean;
  kind: "reminder" | "confirm" | "promo" | "system";
};

export type DayHours = {
  weekday: Weekday;
  open: string | null;
  close: string | null;
};

export type BusinessProfile = {
  name: string;
  tagline: Bilingual;
  neighborhood: string;
  city: string;
  phone: string;
  email: string;
  address: string;
  hours: DayHours[];
};

export type VerticalWorld = {
  themeId: ThemeId;
  business: BusinessProfile;
  services: Service[];
  staff: Staff[];
  customers: Customer[];
  appointments: Appointment[];
  notifications: NotificationItem[];
};

export type BookingDraft = {
  serviceId: string | null;
  staffId: string | null;
  dateIso: string | null;
  slot: string | null;
};

export type ThemeMeta = {
  id: ThemeId;
  name: Bilingual;
  vertical: Bilingual;
  mood: Bilingual;
  description: Bilingual;
  preview: {
    canvas: string;
    ink: string;
    accent: string;
  };
};
