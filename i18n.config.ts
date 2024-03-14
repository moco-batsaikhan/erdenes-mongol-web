export const i18n = {
  defaultLocale: "mn",
  locales: ["en", "mn"],
} as const;

export type Locale = (typeof i18n)["locales"][number];
