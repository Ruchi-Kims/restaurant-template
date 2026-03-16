import { themeNoirOr } from "./theme-noir-or";
import { themeBlanc } from "./theme-blanc";
import { themeRouge } from "./theme-rouge";
import { config } from "@/config/restaurant.config";

const themes: Record<string, typeof themeNoirOr> = {
  "noir-or": themeNoirOr,
  "blanc": themeBlanc,
  "rouge": themeRouge,
};

export const theme = themes[config.theme] || themeNoirOr;