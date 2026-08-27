import type { ThemeId, ThemeMeta } from "./types";

export const THEME_STORAGE_KEY = "krona-theme";
export const LOCALE_STORAGE_KEY = "krona-locale";
export const DEFAULT_THEME: ThemeId = "klinik";

export const THEMES: Record<ThemeId, ThemeMeta> = {
  klinik: {
    id: "klinik",
    name: { tr: "Klinik", en: "Clinic" },
    vertical: { tr: "Diş hekimliği", en: "Dentistry" },
    mood: { tr: "Sakin klinik ışık", en: "Calm clinical light" },
    description: {
      tr: "Porselen yüzeyler, sage vurgu, yumuşak yarıçap. Tıbbi güven — lüks spa değil, sakin bir muayene.",
      en: "Porcelain surfaces, sage accent, soft radii. Medical trust rather than spa gloss.",
    },
    preview: {
      canvas: "#f3eee6",
      ink: "#1b2430",
      accent: "#2f6f68",
    },
  },
  atelier: {
    id: "atelier",
    name: { tr: "Atelier", en: "Atelier" },
    vertical: { tr: "Berber & zanaat", en: "Barber & craft" },
    mood: { tr: "Editorial sıcak mürekkep", en: "Editorial warm ink" },
    description: {
      tr: "Krem üzerine mürekkep, bakır vurgu, keskin köşe. Dergi kapağı gibi bir atölye — şablon pano değil.",
      en: "Ink on cream, copper accent, sharp corners. A magazine cover, not a dashboard template.",
    },
    preview: {
      canvas: "#120e0b",
      ink: "#f4ebdf",
      accent: "#c45c26",
    },
  },
};

export const THEME_IDS = Object.keys(THEMES) as ThemeId[];

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return value === "klinik" || value === "atelier";
}

export function parseThemeParam(value: string | null | undefined): ThemeId | null {
  if (!value) return null;
  const normalized = value.toLowerCase();
  if (normalized === "dentist" || normalized === "dental" || normalized === "clinic") {
    return "klinik";
  }
  if (normalized === "barber" || normalized === "barbershop" || normalized === "atelier") {
    return "atelier";
  }
  return isThemeId(normalized) ? normalized : null;
}
