import { addDays, startOfDay, toDateIso } from "./format";
import type {
  Appointment,
  BusinessProfile,
  Customer,
  DayHours,
  NotificationItem,
  Service,
  Staff,
  ThemeId,
  VerticalWorld,
} from "./types";

const WEEK: DayHours[] = [
  { weekday: 1, open: "09:00", close: "18:00" },
  { weekday: 2, open: "09:00", close: "18:00" },
  { weekday: 3, open: "09:00", close: "18:00" },
  { weekday: 4, open: "09:00", close: "18:00" },
  { weekday: 5, open: "09:00", close: "18:00" },
  { weekday: 6, open: "10:00", close: "14:00" },
  { weekday: 0, open: null, close: null },
];

const ATELIER_WEEK: DayHours[] = [
  { weekday: 1, open: null, close: null },
  { weekday: 2, open: "11:00", close: "21:00" },
  { weekday: 3, open: "11:00", close: "21:00" },
  { weekday: 4, open: "11:00", close: "21:00" },
  { weekday: 5, open: "11:00", close: "21:00" },
  { weekday: 6, open: "10:00", close: "20:00" },
  { weekday: 0, open: "11:00", close: "18:00" },
];

function isoAt(daysFromNow: number, hour: number, minute = 0) {
  const date = addDays(startOfDay(new Date()), daysFromNow);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
}

const SHARED_CUSTOMERS: Customer[] = [
  {
    id: "c-ayse",
    name: "Ayşe Demir",
    phone: "0532 441 19 08",
    email: "ayse.demir@example.com",
    notes: "Sabah saatlerini tercih eder. Hassas diş eti.",
    visits: 11,
    lastVisitIso: isoAt(-12, 10, 30),
    tags: ["sadık", "sabah"],
  },
  {
    id: "c-mehmet",
    name: "Mehmet Korkmaz",
    phone: "0533 902 44 17",
    email: "mehmet.k@example.com",
    notes: "İş seyahati sık. Kısa hatırlatma ister.",
    visits: 4,
    lastVisitIso: isoAt(-3, 16, 0),
    tags: ["yeni"],
  },
  {
    id: "c-elif",
    name: "Elif Şahin",
    phone: "0541 218 33 90",
    email: "elif.sahin@example.com",
    notes: "Çocuğu Deniz ile birlikte gelir.",
    visits: 7,
    lastVisitIso: isoAt(-20, 11, 0),
    tags: ["aile"],
  },
  {
    id: "c-burak",
    name: "Burak Öztürk",
    phone: "0505 671 28 44",
    email: "burak.ozturk@example.com",
    notes: "",
    visits: 2,
    lastVisitIso: isoAt(-40, 14, 0),
    tags: ["aday"],
  },
  {
    id: "c-deniz",
    name: "Deniz Acar",
    phone: "0536 110 72 65",
    email: "deniz.acar@example.com",
    notes: "Fotoğraf çekimi öncesi randevu.",
    visits: 9,
    lastVisitIso: isoAt(-6, 13, 30),
    tags: ["etkinlik"],
  },
  {
    id: "c-selin",
    name: "Selin Yücel",
    phone: "0542 889 01 23",
    email: "selin.yucel@example.com",
    notes: "Akşam 18:00 sonrası.",
    visits: 15,
    lastVisitIso: isoAt(-2, 18, 0),
    tags: ["vip"],
  },
];

const KLINIK_SERVICES: Service[] = [
  {
    id: "ks-check",
    name: { tr: "Kontrol & tarama", en: "Check-up & scan" },
    description: {
      tr: "Dijital tarama, diş eti ölçümü, sakin bir muayene ritüeli.",
      en: "Digital scan, gum charting, a quiet exam ritual.",
    },
    durationMin: 30,
    priceTry: 950,
    category: { tr: "Koruyucu", en: "Preventive" },
    active: true,
    accent: "#2f6f68",
  },
  {
    id: "ks-white",
    name: { tr: "Ofis tipi beyazlatma", en: "In-office whitening" },
    description: {
      tr: "Tek seans, klinik ışığında kontrollü beyazlatma.",
      en: "Single-session, clinically controlled whitening.",
    },
    durationMin: 75,
    priceTry: 4200,
    category: { tr: "Estetik", en: "Aesthetic" },
    active: true,
    accent: "#7a8f86",
  },
  {
    id: "ks-hygiene",
    name: { tr: "Detertraj & polisaj", en: "Hygiene & polish" },
    description: {
      tr: "Ultrasonik temizlik, mineyi yormayan polisaj.",
      en: "Ultrasonic clean and enamel-kind polish.",
    },
    durationMin: 45,
    priceTry: 1600,
    category: { tr: "Hijyen", en: "Hygiene" },
    active: true,
    accent: "#4d7c74",
  },
  {
    id: "ks-fill",
    name: { tr: "Estetik dolgu", en: "Aesthetic filling" },
    description: {
      tr: "Katmanlı kompozit, dişin kendi ışığını taklit eder.",
      en: "Layered composite that mimics the tooth’s own light.",
    },
    durationMin: 60,
    priceTry: 2800,
    category: { tr: "Restoratif", en: "Restorative" },
    active: true,
    accent: "#3e5c68",
  },
  {
    id: "ks-child",
    name: { tr: "Çocuk muayenesi", en: "Children’s visit" },
    description: {
      tr: "Oyun ritmiyle, ebeveyn içeride. Fluorid cila dahil.",
      en: "Play-paced, parent stays in. Fluoride varnish included.",
    },
    durationMin: 30,
    priceTry: 1100,
    category: { tr: "Pedodonti", en: "Pediatric" },
    active: true,
    accent: "#c08a6a",
  },
  {
    id: "ks-implant",
    name: { tr: "İmplant konsültasyonu", en: "Implant consult" },
    description: {
      tr: "3D plan, net zaman çizelgesi, ikinci görüş olmadan netlik.",
      en: "3D plan, a clear timeline, certainty without a second opinion.",
    },
    durationMin: 40,
    priceTry: 0,
    category: { tr: "Cerrahi", en: "Surgery" },
    active: true,
    accent: "#1b2430",
  },
];

const ATELIER_SERVICES: Service[] = [
  {
    id: "as-cut",
    name: { tr: "Klasik kesim", en: "Classic cut" },
    description: {
      tr: "Makas ağırlıklı, kafa biçimine göre. Acele yok.",
      en: "Scissor-led, mapped to the skull. No hurry.",
    },
    durationMin: 45,
    priceTry: 900,
    category: { tr: "Kesim", en: "Cut" },
    active: true,
    accent: "#c45c26",
  },
  {
    id: "as-fade",
    name: { tr: "Skin fade", en: "Skin fade" },
    description: {
      tr: "Sıfırdan geçiş, keskin hat, sıcak havlu kapanışı.",
      en: "Zero-to-blend, sharp line, hot-towel close.",
    },
    durationMin: 50,
    priceTry: 1100,
    category: { tr: "Kesim", en: "Cut" },
    active: true,
    accent: "#8a3b1c",
  },
  {
    id: "as-shave",
    name: { tr: "Ustura tıraşı", en: "Straight-razor shave" },
    description: {
      tr: "Çift geçiş, okaliptüs buharı, alum taşı.",
      en: "Two-pass, eucalyptus steam, alum block.",
    },
    durationMin: 40,
    priceTry: 750,
    category: { tr: "Sakal", en: "Beard" },
    active: true,
    accent: "#d7b58a",
  },
  {
    id: "as-beard",
    name: { tr: "Sakal mimarisi", en: "Beard architecture" },
    description: {
      tr: "Çene hattı, yoğunluk, yağ seçimi. Portre gibi.",
      en: "Jawline, density, oil pairing. Like a portrait.",
    },
    durationMin: 30,
    priceTry: 550,
    category: { tr: "Sakal", en: "Beard" },
    active: true,
    accent: "#6b5344",
  },
  {
    id: "as-color",
    name: { tr: "Gri kapatma", en: "Grey blending" },
    description: {
      tr: "Doğal pigment, fotoğrafta belli olmaz.",
      en: "Natural pigment, invisible in photographs.",
    },
    durationMin: 35,
    priceTry: 850,
    category: { tr: "Renk", en: "Color" },
    active: true,
    accent: "#3d2a22",
  },
  {
    id: "as-groom",
    name: { tr: "Damat paketi", en: "Groom package" },
    description: {
      tr: "Kesim, tıraş, cilt, proof fotoğraf. İki saatlik ritüel.",
      en: "Cut, shave, skin, proof photo. A two-hour rite.",
    },
    durationMin: 120,
    priceTry: 3200,
    category: { tr: "Ritüel", en: "Ritual" },
    active: true,
    accent: "#f4ebdf",
  },
];

const KLINIK_STAFF: Staff[] = [
  {
    id: "kd-elif",
    name: "Dt. Elif Yılmaz",
    title: { tr: "Estetik diş hekimi", en: "Aesthetic dentist" },
    bio: {
      tr: "Gülüş tasarımında az müdahale, çok ışık. Nişantaşı’nda 9 yıl.",
      en: "Smile design with less intervention, more light. Nine years in Nişantaşı.",
    },
    specialties: ["Beyazlatma", "Bonding", "Gülüş"],
    active: true,
    rating: 4.9,
    reviewCount: 214,
    nextFreeLabel: { tr: "Yarın 11:30", en: "Tomorrow 11:30" },
    initials: "EY",
    tone: "#2f6f68",
  },
  {
    id: "kd-can",
    name: "Dt. Can Aydın",
    title: { tr: "Ağız cerrahı", en: "Oral surgeon" },
    bio: {
      tr: "İmplant ve çekim. Sessiz operasyon odası, net anlatım.",
      en: "Implants and extractions. Quiet operatory, plain speech.",
    },
    specialties: ["İmplant", "Cerrahi", "3D plan"],
    active: true,
    rating: 4.8,
    reviewCount: 167,
    nextFreeLabel: { tr: "Cuma 16:00", en: "Friday 16:00" },
    initials: "CA",
    tone: "#3e5c68",
  },
  {
    id: "kd-zeynep",
    name: "Dt. Zeynep Kaya",
    title: { tr: "Pedodontist", en: "Pediatric dentist" },
    bio: {
      tr: "Çocukların ilk randevusunu bir oyun gibi kurar.",
      en: "Turns a first visit into a game, not a trial.",
    },
    specialties: ["Çocuk", "Koruyucu", "Sedasyon"],
    active: true,
    rating: 5,
    reviewCount: 98,
    nextFreeLabel: { tr: "Bugün 15:00", en: "Today 15:00" },
    initials: "ZK",
    tone: "#c08a6a",
  },
  {
    id: "kd-mert",
    name: "Hyg. Mert Arslan",
    title: { tr: "Diş hijyenisti", en: "Dental hygienist" },
    bio: {
      tr: "Hassas diş etinde yavaş temizlik. Müzik seçimine izin verir.",
      en: "Slow hygiene for tender gums. Lets you pick the music.",
    },
    specialties: ["Detertraj", "Polisaj", "Bakım"],
    active: true,
    rating: 4.7,
    reviewCount: 301,
    nextFreeLabel: { tr: "Bugün 17:30", en: "Today 17:30" },
    initials: "MA",
    tone: "#7a8f86",
  },
];

const ATELIER_STAFF: Staff[] = [
  {
    id: "ad-kemal",
    name: "Kemal Usta",
    title: { tr: "Usta berber", en: "Master barber" },
    bio: {
      tr: "1978’den beri makas. Konuşmaz, bakışı yeter.",
      en: "Scissors since 1978. He barely speaks; the look is enough.",
    },
    specialties: ["Klasik", "Ustura", "Damat"],
    active: true,
    rating: 5,
    reviewCount: 420,
    nextFreeLabel: { tr: "Cumartesi 12:00", en: "Saturday 12:00" },
    initials: "KU",
    tone: "#c45c26",
  },
  {
    id: "ad-atlas",
    name: "Atlas Demir",
    title: { tr: "Fade mimarı", en: "Fade architect" },
    bio: {
      tr: "Cihangir’de büyüdü. Skin fade’i bir çizgi sanatı gibi görür.",
      en: "Grew up in Cihangir. Treats a skin fade like line work.",
    },
    specialties: ["Skin fade", "Texture", "Tasarım"],
    active: true,
    rating: 4.9,
    reviewCount: 188,
    nextFreeLabel: { tr: "Yarın 14:00", en: "Tomorrow 14:00" },
    initials: "AD",
    tone: "#d7b58a",
  },
  {
    id: "ad-mira",
    name: "Mira Koç",
    title: { tr: "Renk & form", en: "Color & form" },
    bio: {
      tr: "Gri kapatmayı boya gibi değil, ışık gibi ele alır.",
      en: "Treats grey blending as light, not dye.",
    },
    specialties: ["Renk", "Şekil", "Danışmanlık"],
    active: true,
    rating: 4.8,
    reviewCount: 96,
    nextFreeLabel: { tr: "Perşembe 19:00", en: "Thursday 19:00" },
    initials: "MK",
    tone: "#8a3b1c",
  },
  {
    id: "ad-ege",
    name: "Ege Şen",
    title: { tr: "Sakal kalfası", en: "Beard journeyman" },
    bio: {
      tr: "Çene hattını bir mimari problem gibi çözer.",
      en: "Treats the jawline as an architectural problem.",
    },
    specialties: ["Sakal", "Tıraş", "Bakım"],
    active: true,
    rating: 4.6,
    reviewCount: 74,
    nextFreeLabel: { tr: "Bugün 18:30", en: "Today 18:30" },
    initials: "EŞ",
    tone: "#6b5344",
  },
];

const KLINIK_BUSINESS: BusinessProfile = {
  name: "Klinik Lumen",
  tagline: { tr: "Sakin ışık, net teşhis.", en: "Quiet light, clear diagnosis." },
  neighborhood: "Nişantaşı",
  city: "İstanbul",
  phone: "0212 240 18 40",
  email: "merhaba@kliniklumen.co",
  address: "Teşvikiye Cad. No: 48, Nişantaşı",
  hours: WEEK,
};

const ATELIER_BUSINESS: BusinessProfile = {
  name: "Atelier Demir",
  tagline: { tr: "Kesim bir zanaat, randevu bir ritim.", en: "The cut is craft; the booking is rhythm." },
  neighborhood: "Cihangir",
  city: "İstanbul",
  phone: "0212 293 55 10",
  email: "selam@atelierdemir.co",
  address: "Akarsu Yokuşu No: 12, Cihangir",
  hours: ATELIER_WEEK,
};

function klinikAppointments(): Appointment[] {
  return [
    {
      id: "ka-1",
      serviceId: "ks-check",
      staffId: "kd-elif",
      customerId: "c-ayse",
      startIso: isoAt(0, 11, 0),
      durationMin: 30,
      status: "confirmed",
      createdIso: isoAt(-4, 9, 0),
    },
    {
      id: "ka-2",
      serviceId: "ks-hygiene",
      staffId: "kd-mert",
      customerId: "c-mehmet",
      startIso: isoAt(0, 14, 30),
      durationMin: 45,
      status: "pending",
      createdIso: isoAt(-1, 18, 12),
    },
    {
      id: "ka-3",
      serviceId: "ks-child",
      staffId: "kd-zeynep",
      customerId: "c-elif",
      startIso: isoAt(1, 10, 0),
      durationMin: 30,
      status: "confirmed",
      notes: "Deniz, 6 yaş.",
      createdIso: isoAt(-8, 12, 0),
    },
    {
      id: "ka-4",
      serviceId: "ks-white",
      staffId: "kd-elif",
      customerId: "c-selin",
      startIso: isoAt(2, 16, 0),
      durationMin: 75,
      status: "confirmed",
      createdIso: isoAt(-2, 11, 40),
    },
    {
      id: "ka-5",
      serviceId: "ks-implant",
      staffId: "kd-can",
      customerId: "c-burak",
      startIso: isoAt(3, 15, 0),
      durationMin: 40,
      status: "pending",
      createdIso: isoAt(-0, 8, 20),
    },
    {
      id: "ka-6",
      serviceId: "ks-fill",
      staffId: "kd-elif",
      customerId: "c-deniz",
      startIso: isoAt(-6, 13, 30),
      durationMin: 60,
      status: "completed",
      createdIso: isoAt(-20, 10, 0),
    },
    {
      id: "ka-7",
      serviceId: "ks-check",
      staffId: "kd-zeynep",
      customerId: "c-mehmet",
      startIso: isoAt(-2, 9, 30),
      durationMin: 30,
      status: "cancelled",
      notes: "Uçuş kaydı.",
      createdIso: isoAt(-9, 14, 0),
    },
    {
      id: "ka-8",
      serviceId: "ks-hygiene",
      staffId: "kd-mert",
      customerId: "c-ayse",
      startIso: isoAt(0, 17, 0),
      durationMin: 45,
      status: "confirmed",
      createdIso: isoAt(-3, 16, 0),
    },
  ];
}

function atelierAppointments(): Appointment[] {
  return [
    {
      id: "aa-1",
      serviceId: "as-cut",
      staffId: "ad-kemal",
      customerId: "c-ayse",
      startIso: isoAt(1, 12, 0),
      durationMin: 45,
      status: "confirmed",
      createdIso: isoAt(-5, 19, 0),
    },
    {
      id: "aa-2",
      serviceId: "as-fade",
      staffId: "ad-atlas",
      customerId: "c-mehmet",
      startIso: isoAt(0, 16, 0),
      durationMin: 50,
      status: "confirmed",
      createdIso: isoAt(-1, 9, 10),
    },
    {
      id: "aa-3",
      serviceId: "as-shave",
      staffId: "ad-kemal",
      customerId: "c-burak",
      startIso: isoAt(0, 18, 30),
      durationMin: 40,
      status: "pending",
      createdIso: isoAt(0, 8, 5),
    },
    {
      id: "aa-4",
      serviceId: "as-groom",
      staffId: "ad-mira",
      customerId: "c-deniz",
      startIso: isoAt(5, 11, 0),
      durationMin: 120,
      status: "confirmed",
      notes: "Düğün prova.",
      createdIso: isoAt(-12, 21, 0),
    },
    {
      id: "aa-5",
      serviceId: "as-beard",
      staffId: "ad-ege",
      customerId: "c-selin",
      startIso: isoAt(2, 19, 0),
      durationMin: 30,
      status: "confirmed",
      createdIso: isoAt(-2, 13, 0),
    },
    {
      id: "aa-6",
      serviceId: "as-color",
      staffId: "ad-mira",
      customerId: "c-elif",
      startIso: isoAt(-4, 15, 0),
      durationMin: 35,
      status: "completed",
      createdIso: isoAt(-18, 11, 0),
    },
    {
      id: "aa-7",
      serviceId: "as-fade",
      staffId: "ad-atlas",
      customerId: "c-mehmet",
      startIso: isoAt(-1, 13, 0),
      durationMin: 50,
      status: "no_show",
      createdIso: isoAt(-6, 10, 0),
    },
    {
      id: "aa-8",
      serviceId: "as-cut",
      staffId: "ad-kemal",
      customerId: "c-ayse",
      startIso: isoAt(0, 11, 30),
      durationMin: 45,
      status: "confirmed",
      createdIso: isoAt(-7, 18, 0),
    },
  ];
}

const KLINIK_NOTES: NotificationItem[] = [
  {
    id: "kn-1",
    title: { tr: "Yarın 11:00 — Dt. Elif", en: "Tomorrow 11:00 — Dt. Elif" },
    body: { tr: "Kontrol randevunuz onaylı. 10 dakika erken gelin.", en: "Your check-up is confirmed. Arrive 10 minutes early." },
    timeLabel: { tr: "2 saat önce", en: "2 hours ago" },
    read: false,
    kind: "reminder",
  },
  {
    id: "kn-2",
    title: { tr: "Beyazlatma notu", en: "Whitening note" },
    body: { tr: "İşlemden 48 saat kahve ve kırmızı şarap yok.", en: "No coffee or red wine for 48 hours after treatment." },
    timeLabel: { tr: "Dün", en: "Yesterday" },
    read: false,
    kind: "confirm",
  },
  {
    id: "kn-3",
    title: { tr: "Klinik Lumen kış ışığı", en: "Klinik Lumen winter light" },
    body: { tr: "Kasım boyunca kontrol seanslarında tarama hediye.", en: "Complimentary scan with check-ups through November." },
    timeLabel: { tr: "3 gün önce", en: "3 days ago" },
    read: true,
    kind: "promo",
  },
];

const ATELIER_NOTES: NotificationItem[] = [
  {
    id: "an-1",
    title: { tr: "Atlas sizi bekliyor", en: "Atlas is expecting you" },
    body: { tr: "Bugün 16:00 skin fade. Kapı zili yok — içeri.", en: "Skin fade today at 16:00. No doorbell — walk in." },
    timeLabel: { tr: "Az önce", en: "Just now" },
    read: false,
    kind: "reminder",
  },
  {
    id: "an-2",
    title: { tr: "Damat paketi kilitlendi", en: "Groom package locked" },
    body: { tr: "Cumartesi prova saati Mira’da. Şampanya yok, espresso var.", en: "Saturday proofing with Mira. No champagne — espresso." },
    timeLabel: { tr: "Dün", en: "Yesterday" },
    read: true,
    kind: "confirm",
  },
  {
    id: "an-3",
    title: { tr: "Yeni ustura yağı", en: "New razor oil" },
    body: { tr: "Atelier Demir’in kış karışımı bu hafta rafta.", en: "Atelier Demir’s winter blend is on the shelf this week." },
    timeLabel: { tr: "5 gün önce", en: "5 days ago" },
    read: true,
    kind: "promo",
  },
];

export const SESSION_CUSTOMER_ID = "c-ayse";

export function createWorld(themeId: ThemeId): VerticalWorld {
  if (themeId === "atelier") {
    return {
      themeId,
      business: structuredClone(ATELIER_BUSINESS),
      services: structuredClone(ATELIER_SERVICES),
      staff: structuredClone(ATELIER_STAFF),
      customers: structuredClone(SHARED_CUSTOMERS).map((customer) => ({
        ...customer,
        notes: customer.id === "c-ayse" ? "Fade’de yüksek kontrast istemez." : customer.notes,
      })),
      appointments: atelierAppointments(),
      notifications: structuredClone(ATELIER_NOTES),
    };
  }
  return {
    themeId,
    business: structuredClone(KLINIK_BUSINESS),
    services: structuredClone(KLINIK_SERVICES),
    staff: structuredClone(KLINIK_STAFF),
    customers: structuredClone(SHARED_CUSTOMERS),
    appointments: klinikAppointments(),
    notifications: structuredClone(KLINIK_NOTES),
  };
}

export function hoursForDate(hours: DayHours[], date: Date) {
  const weekday = date.getDay() as DayHours["weekday"];
  return hours.find((item) => item.weekday === weekday) ?? null;
}

export function buildSlots(open: string, close: string, durationMin: number, step = 30) {
  const [openH, openM] = open.split(":").map(Number);
  const [closeH, closeM] = close.split(":").map(Number);
  const start = openH * 60 + openM;
  const end = closeH * 60 + closeM;
  const slots: string[] = [];
  for (let minute = start; minute + durationMin <= end; minute += step) {
    const h = Math.floor(minute / 60);
    const m = minute % 60;
    slots.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
  }
  return slots;
}

export function upcomingDays(count: number) {
  const days: string[] = [];
  const today = startOfDay(new Date());
  for (let i = 0; i < count; i += 1) {
    days.push(toDateIso(addDays(today, i)));
  }
  return days;
}

export function availableSlots(options: {
  dateIso: string;
  durationMin: number;
  staffId: string | null;
  hours: DayHours[];
  appointments: Appointment[];
}) {
  const date = new Date(`${options.dateIso}T00:00:00`);
  const hours = hoursForDate(options.hours, date);
  if (!hours?.open || !hours.close) return [];
  const all = buildSlots(hours.open, hours.close, options.durationMin);
  const taken = options.appointments.filter(
    (item) =>
      item.staffId === options.staffId &&
      item.status !== "cancelled" &&
      item.startIso.slice(0, 10) === options.dateIso,
  );
  return all.filter((slot) => {
    const [h, m] = slot.split(":").map(Number);
    const start = h * 60 + m;
    return !taken.some((item) => {
      const existing = new Date(item.startIso);
      const existingStart = existing.getHours() * 60 + existing.getMinutes();
      const existingEnd = existingStart + item.durationMin;
      return start < existingEnd && start + options.durationMin > existingStart;
    });
  });
}
