import { z } from "zod";

export const languages = ["pl", "en"] as const;
export const languageSchema = z.enum(languages);
export type AppLanguage = z.infer<typeof languageSchema>;

export const themes = ["light", "dark"] as const;
export const themeSchema = z.enum(themes);
export type AppTheme = z.infer<typeof themeSchema>;

export const settingKeySchema = z.enum(["language", "theme"]);
export type SettingKey = z.infer<typeof settingKeySchema>;