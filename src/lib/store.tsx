"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { combineDateAndSlot } from "./format";
import { createWorld, SESSION_CUSTOMER_ID } from "./mock-data";
import {
  DEFAULT_THEME,
  LOCALE_STORAGE_KEY,
  THEME_STORAGE_KEY,
  THEMES,
  isThemeId,
  parseThemeParam,
} from "./themes";
import type {
  Appointment,
  AppointmentStatus,
  BookingDraft,
  BusinessProfile,
  Locale,
  Service,
  Staff,
  ThemeId,
  VerticalWorld,
} from "./types";

type Toast = { id: string; message: string; tone: "ok" | "warn" | "danger" } | null;

type KronaStore = {
  themeId: ThemeId;
  locale: Locale;
  world: VerticalWorld;
  draft: BookingDraft;
  toast: Toast;
  loading: boolean;
  forceError: boolean;
  setThemeId: (id: ThemeId) => void;
  setLocale: (locale: Locale) => void;
  setDraft: (patch: Partial<BookingDraft>) => void;
  resetDraft: () => void;
  bookDraft: () => Appointment | null;
  cancelAppointment: (id: string) => void;
  setAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  toggleStaff: (id: string) => void;
  updateStaff: (id: string, patch: Partial<Staff>) => void;
  addStaff: (staff: Omit<Staff, "id">) => void;
  toggleService: (id: string) => void;
  updateService: (id: string, patch: Partial<Service>) => void;
  addService: (service: Omit<Service, "id">) => void;
  updateBusiness: (patch: Partial<BusinessProfile>) => void;
  markNotificationsRead: () => void;
  setForceError: (value: boolean) => void;
  clearToast: () => void;
  sessionCustomerId: string;
};

const EMPTY_DRAFT: BookingDraft = {
  serviceId: null,
  staffId: null,
  dateIso: null,
  slot: null,
};

const KronaContext = createContext<KronaStore | null>(null);

function worldsFromScratch(): Record<ThemeId, VerticalWorld> {
  return {
    klinik: createWorld("klinik"),
    atelier: createWorld("atelier"),
  };
}

function readStoredTheme(): ThemeId {
  if (typeof window === "undefined") return DEFAULT_THEME;
  const params = new URLSearchParams(window.location.search);
  const fromQuery = parseThemeParam(params.get("theme"));
  if (fromQuery) return fromQuery;
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  return isThemeId(stored) ? stored : DEFAULT_THEME;
}

function readStoredLocale(): Locale {
  if (typeof window === "undefined") return "tr";
  const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  return stored === "en" ? "en" : "tr";
}

function applyThemeToDocument(themeId: ThemeId) {
  const root = document.documentElement;
  root.dataset.theme = themeId;
  root.style.colorScheme = THEMES[themeId].id === "atelier" ? "dark" : "light";
}

const THEME_EVENT = "krona-theme";
const LOCALE_EVENT = "krona-locale";

function subscribeTheme(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(THEME_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function subscribeLocale(onChange: () => void) {
  window.addEventListener(LOCALE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(LOCALE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function persistTheme(id: ThemeId) {
  window.localStorage.setItem(THEME_STORAGE_KEY, id);
  applyThemeToDocument(id);
  const url = new URL(window.location.href);
  url.searchParams.set("theme", id);
  window.history.replaceState({}, "", url);
  window.dispatchEvent(new Event(THEME_EVENT));
}

function persistLocale(value: Locale) {
  window.localStorage.setItem(LOCALE_STORAGE_KEY, value);
  document.documentElement.lang = value === "tr" ? "tr" : "en";
  window.dispatchEvent(new Event(LOCALE_EVENT));
}

export function KronaProvider({ children }: { children: ReactNode }) {
  const themeId = useSyncExternalStore(subscribeTheme, readStoredTheme, () => DEFAULT_THEME);
  const locale = useSyncExternalStore(subscribeLocale, readStoredLocale, () => "tr" as Locale);
  const [worlds, setWorlds] = useState<Record<ThemeId, VerticalWorld>>(worldsFromScratch);
  const [draft, setDraftState] = useState<BookingDraft>(EMPTY_DRAFT);
  const [toast, setToast] = useState<Toast>(null);
  const [loading, setLoading] = useState(true);
  const [forceError, setForceError] = useState(false);

  useEffect(() => {
    applyThemeToDocument(themeId);
    const fromQuery = parseThemeParam(new URLSearchParams(window.location.search).get("theme"));
    if (fromQuery) {
      window.localStorage.setItem(THEME_STORAGE_KEY, fromQuery);
    }
  }, [themeId]);

  useEffect(() => {
    document.documentElement.lang = locale === "tr" ? "tr" : "en";
  }, [locale]);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 480);
    return () => window.clearTimeout(timer);
  }, []);

  const setThemeId = useCallback((id: ThemeId) => {
    persistTheme(id);
    setDraftState(EMPTY_DRAFT);
  }, []);

  const setLocale = useCallback((value: Locale) => {
    persistLocale(value);
  }, []);

  const mutateWorld = useCallback(
    (updater: (world: VerticalWorld) => VerticalWorld) => {
      setWorlds((current) => ({
        ...current,
        [themeId]: updater(current[themeId]),
      }));
    },
    [themeId],
  );

  const setDraft = useCallback((patch: Partial<BookingDraft>) => {
    setDraftState((current) => ({ ...current, ...patch }));
  }, []);

  const resetDraft = useCallback(() => setDraftState(EMPTY_DRAFT), []);

  const bookDraft = useCallback(() => {
    const world = worlds[themeId];
    if (!draft.serviceId || !draft.staffId || !draft.dateIso || !draft.slot) return null;
    const service = world.services.find((item) => item.id === draft.serviceId);
    if (!service) return null;
    const appointment: Appointment = {
      id: `book-${crypto.randomUUID()}`,
      serviceId: draft.serviceId,
      staffId: draft.staffId,
      customerId: SESSION_CUSTOMER_ID,
      startIso: combineDateAndSlot(draft.dateIso, draft.slot),
      durationMin: service.durationMin,
      status: "pending",
      createdIso: new Date().toISOString(),
    };
    mutateWorld((current) => ({
      ...current,
      appointments: [appointment, ...current.appointments],
      notifications: [
        {
          id: `n-${appointment.id}`,
          title: {
            tr: "Randevu isteği alındı",
            en: "Booking request received",
          },
          body: {
            tr: `${service.name.tr} için isteğiniz operatöre düştü.`,
            en: `Your request for ${service.name.en} is with the operator.`,
          },
          timeLabel: { tr: "Az önce", en: "Just now" },
          read: false,
          kind: "confirm",
        },
        ...current.notifications,
      ],
    }));
    setDraftState(EMPTY_DRAFT);
    setToast({
      id: appointment.id,
      message: locale === "tr" ? "Randevu isteği operatöre iletildi." : "Booking request sent to the operator.",
      tone: "ok",
    });
    return appointment;
  }, [draft, locale, mutateWorld, themeId, worlds]);

  const cancelAppointment = useCallback(
    (id: string) => {
      mutateWorld((current) => ({
        ...current,
        appointments: current.appointments.map((item) =>
          item.id === id ? { ...item, status: "cancelled" as const } : item,
        ),
      }));
      setToast({
        id,
        message: locale === "tr" ? "Randevu iptal edildi." : "Appointment cancelled.",
        tone: "warn",
      });
    },
    [locale, mutateWorld],
  );

  const setAppointmentStatus = useCallback(
    (id: string, status: AppointmentStatus) => {
      mutateWorld((current) => ({
        ...current,
        appointments: current.appointments.map((item) => (item.id === id ? { ...item, status } : item)),
      }));
    },
    [mutateWorld],
  );

  const toggleStaff = useCallback(
    (id: string) => {
      mutateWorld((current) => ({
        ...current,
        staff: current.staff.map((item) => (item.id === id ? { ...item, active: !item.active } : item)),
      }));
    },
    [mutateWorld],
  );

  const updateStaff = useCallback(
    (id: string, patch: Partial<Staff>) => {
      mutateWorld((current) => ({
        ...current,
        staff: current.staff.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      }));
    },
    [mutateWorld],
  );

  const addStaff = useCallback(
    (staff: Omit<Staff, "id">) => {
      mutateWorld((current) => ({
        ...current,
        staff: [{ ...staff, id: `st-${crypto.randomUUID()}` }, ...current.staff],
      }));
    },
    [mutateWorld],
  );

  const toggleService = useCallback(
    (id: string) => {
      mutateWorld((current) => ({
        ...current,
        services: current.services.map((item) => (item.id === id ? { ...item, active: !item.active } : item)),
      }));
    },
    [mutateWorld],
  );

  const updateService = useCallback(
    (id: string, patch: Partial<Service>) => {
      mutateWorld((current) => ({
        ...current,
        services: current.services.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      }));
    },
    [mutateWorld],
  );

  const addService = useCallback(
    (service: Omit<Service, "id">) => {
      mutateWorld((current) => ({
        ...current,
        services: [{ ...service, id: `sv-${crypto.randomUUID()}` }, ...current.services],
      }));
    },
    [mutateWorld],
  );

  const updateBusiness = useCallback(
    (patch: Partial<BusinessProfile>) => {
      mutateWorld((current) => ({
        ...current,
        business: { ...current.business, ...patch },
      }));
    },
    [mutateWorld],
  );

  const markNotificationsRead = useCallback(() => {
    mutateWorld((current) => ({
      ...current,
      notifications: current.notifications.map((item) => ({ ...item, read: true })),
    }));
  }, [mutateWorld]);

  const clearToast = useCallback(() => setToast(null), []);

  const value = useMemo<KronaStore>(
    () => ({
      themeId,
      locale,
      world: worlds[themeId],
      draft,
      toast,
      loading,
      forceError,
      setThemeId,
      setLocale,
      setDraft,
      resetDraft,
      bookDraft,
      cancelAppointment,
      setAppointmentStatus,
      toggleStaff,
      updateStaff,
      addStaff,
      toggleService,
      updateService,
      addService,
      updateBusiness,
      markNotificationsRead,
      setForceError,
      clearToast,
      sessionCustomerId: SESSION_CUSTOMER_ID,
    }),
    [
      addService,
      addStaff,
      bookDraft,
      cancelAppointment,
      clearToast,
      draft,
      forceError,
      loading,
      locale,
      markNotificationsRead,
      resetDraft,
      setAppointmentStatus,
      setDraft,
      setThemeId,
      themeId,
      toast,
      toggleService,
      toggleStaff,
      updateBusiness,
      updateService,
      updateStaff,
      worlds,
      setLocale,
    ],
  );

  return <KronaContext.Provider value={value}>{children}</KronaContext.Provider>;
}

export function useKrona() {
  const context = useContext(KronaContext);
  if (!context) throw new Error("useKrona must be used inside KronaProvider");
  return context;
}
